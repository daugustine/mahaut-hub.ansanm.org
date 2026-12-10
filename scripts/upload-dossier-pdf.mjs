import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { put } from '@vercel/blob';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const WEBSITE_DIR = path.resolve(__dirname, '..');
const DEFAULT_PDF_PATH = path.resolve(
  WEBSITE_DIR,
  '..',
  'docs',
  'From Mahaut, With Love — Master White Paper (Reconciled 2027–2028 Edition).pdf'
);
const CANONICAL_BLOB_PATHNAME =
  'dossier/From-Mahaut-With-Love-Master-White-Paper-2027-2028.pdf';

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

async function main() {
  const customArg = process.argv[2];
  const pdfPath = customArg ? path.resolve(process.cwd(), customArg) : DEFAULT_PDF_PATH;

  if (!fs.existsSync(pdfPath)) {
    console.error(`PDF file not found at:\n  ${pdfPath}`);
    process.exit(1);
  }

  const token = loadEnvToken();
  if (!token) {
    console.error(
      [
        'Missing BLOB_READ_WRITE_TOKEN.',
        '',
        'Two easy ways to upload the PDF to your Vercel Blob store:',
        '',
        'Option A — Browser Upload in Vercel Dashboard (No CLI needed):',
        '  1. Open your project in https://vercel.com/dashboard -> Storage -> click your Blob store.',
        '  2. Click "Upload" and select:',
        `     ${pdfPath}`,
        '  3. Done! The app automatically detects and serves the PDF at /api/dossier-pdf.',
        '',
        'Option B — Upload from this terminal:',
        '  1. In Vercel Dashboard -> Storage -> your Blob store, copy BLOB_READ_WRITE_TOKEN',
        '     into website/.env.local (or run: npx vercel login && npx vercel link && npx vercel env pull .env.local).',
        '  2. Run: npm run upload:pdf',
      ].join('\n')
    );
    process.exit(1);
  }

  const fileBuffer = fs.readFileSync(pdfPath);
  const sizeMb = (fileBuffer.byteLength / (1024 * 1024)).toFixed(2);
  console.log(`Uploading "${path.basename(pdfPath)}" (${sizeMb} MB) to Vercel Blob...`);

  /** @type {'private' | 'public'} */
  let usedAccess = 'private';
  let result;

  try {
    result = await put(CANONICAL_BLOB_PATHNAME, fileBuffer, {
      access: 'private',
      addRandomSuffix: false,
      allowOverwrite: true,
      contentType: 'application/pdf',
      token,
    });
  } catch (err) {
    const msg = String(err?.message ?? err);
    if (/public|access|forbidden/i.test(msg)) {
      usedAccess = 'public';
      result = await put(CANONICAL_BLOB_PATHNAME, fileBuffer, {
        access: 'public',
        addRandomSuffix: false,
        allowOverwrite: true,
        contentType: 'application/pdf',
        token,
      });
    } else {
      throw err;
    }
  }

  console.log('');
  console.log('Upload complete!');
  console.log(`  Store Access Mode : ${usedAccess}`);
  console.log(`  Blob Pathname     : ${result.pathname}`);
  console.log(`  App Download Route: /api/dossier-pdf (protected by partner modal login)`);
}

main().catch((err) => {
  console.error('Failed to upload PDF to Vercel Blob:', err?.message || err);
  process.exit(1);
});
