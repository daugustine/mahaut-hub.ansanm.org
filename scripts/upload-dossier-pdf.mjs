import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { put } from '@vercel/blob';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const WEBSITE_DIR = path.resolve(__dirname, '..');
const DOCS_DIR = path.resolve(WEBSITE_DIR, '..', 'docs');

const DEFAULT_ASSETS = [
  {
    label: 'Ansanm DXM Strategic Roadmap Presentation Deck (24 Slides)',
    localPath: path.join(
      DOCS_DIR,
      'interactive-dossier-digital-assets',
      'Ansanm Mahaut - MVP - Presentation.pdf'
    ),
    blobPathname: 'Ansanm Mahaut - MVP - Presentation.pdf',
    contentType: 'application/pdf',
    route: '/api/presentation-pdf',
  },
  {
    label: 'Ansanm DXM Overview Video (MP4)',
    localPath: path.join(
      DOCS_DIR,
      'interactive-dossier-digital-assets',
      'Ansanm Mahaut - MVP - Video.mp4'
    ),
    blobPathname: 'Ansanm Mahaut - MVP - Video.mp4',
    contentType: 'video/mp4',
    route: '/api/overview-video',
  },
  {
    label: 'Master White Paper PDF',
    localPath: path.join(
      DOCS_DIR,
      'From Mahaut, With Love — Master White Paper (Reconciled 2027–2028 Edition).pdf'
    ),
    blobPathname: 'dossier/From-Mahaut-With-Love-Master-White-Paper-2027-2028.pdf',
    contentType: 'application/pdf',
    route: '/api/dossier-pdf',
  },
];

function loadEnvToken() {
  if (process.env.BLOB_READ_WRITE_TOKEN?.trim()) {
    return process.env.BLOB_READ_WRITE_TOKEN.trim();
  }
  for (const envName of ['.env.local', '.env']) {
    const envPath = path.join(WEBSITE_DIR, envName);
    if (!fs.existsSync(envPath)) continue;
    const content = fs.readFileSync(envPath, 'utf8');
    for (const rawLine of content.split(/\r?\n/)) {
      const line = rawLine.trim();
      if (!line || line.startsWith('#')) continue;
      const match = /^BLOB_READ_WRITE_TOKEN\s*=\s*(.+)$/.exec(line);
      if (match) {
        return match[1].trim().replace(/^['"]|['"]$/g, '');
      }
    }
  }
  return '';
}

async function uploadSingleAsset(token, item) {
  const stat = fs.statSync(item.localPath);
  const sizeMb = (stat.size / (1024 * 1024)).toFixed(2);
  console.log(`Uploading "${path.basename(item.localPath)}" (${sizeMb} MB) -> ${item.blobPathname}...`);

  const useMultipart = stat.size > 4.5 * 1024 * 1024;
  /** @type {'private' | 'public'} */
  let usedAccess = 'private';
  let result;

  try {
    result = await put(item.blobPathname, fs.createReadStream(item.localPath), {
      access: 'private',
      addRandomSuffix: false,
      allowOverwrite: true,
      contentType: item.contentType,
      multipart: useMultipart,
      token,
    });
  } catch (err) {
    const msg = String(err?.message ?? err);
    if (/public|access|forbidden/i.test(msg)) {
      usedAccess = 'public';
      result = await put(item.blobPathname, fs.createReadStream(item.localPath), {
        access: 'public',
        addRandomSuffix: false,
        allowOverwrite: true,
        contentType: item.contentType,
        multipart: useMultipart,
        token,
      });
    } else {
      throw err;
    }
  }

  console.log(`  Uploaded (${usedAccess}) -> ${result.pathname} (served at ${item.route})`);
}

async function main() {
  const customArg = process.argv[2];
  const assetsToUpload = customArg
    ? [
        {
          label: path.basename(customArg),
          localPath: path.resolve(process.cwd(), customArg),
          blobPathname: customArg.toLowerCase().endsWith('.mp4')
            ? 'media/Ansanm_DXM_Overview_Video.mp4'
            : 'media/Ansanm_DXM_Strategic_Roadmap.pdf',
          contentType: customArg.toLowerCase().endsWith('.mp4')
            ? 'video/mp4'
            : 'application/pdf',
          route: customArg.toLowerCase().endsWith('.mp4')
            ? '/api/overview-video'
            : '/api/presentation-pdf',
        },
      ]
    : DEFAULT_ASSETS.filter((item) => fs.existsSync(item.localPath));

  if (assetsToUpload.length === 0) {
    console.error('No matching local digital assets found to upload.');
    process.exit(1);
  }

  const token = loadEnvToken();
  if (!token) {
    console.error(
      [
        'Missing BLOB_READ_WRITE_TOKEN.',
        '',
        'Two easy ways to upload digital assets to your Vercel Blob store:',
        '',
        'Option A — Browser Upload in Vercel Dashboard (No CLI needed):',
        '  1. Open your project in https://vercel.com/dashboard -> Storage -> click your Blob store.',
        '  2. Click "Upload" and select the files in docs/interactive-dossier-digital-assets/:',
        ...assetsToUpload.map((a) => `     - ${a.localPath}`),
        '',
        'Option B — Upload from this terminal:',
        '  1. Copy BLOB_READ_WRITE_TOKEN into website/.env.local (or run: npx vercel env pull .env.local).',
        '  2. Run: npm run upload:assets',
      ].join('\n')
    );
    process.exit(1);
  }

  for (const item of assetsToUpload) {
    await uploadSingleAsset(token, item);
  }
  console.log('\nAll digital assets uploaded and ready!');
}

main().catch((err) => {
  console.error('Failed to upload digital assets to Vercel Blob:', err?.message || err);
  process.exit(1);
});
