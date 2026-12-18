import { Readable } from 'node:stream';
import { defineConfig, loadEnv, type Connect } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { handleSiteRequest, privateHeaders } from './middleware.js';

function readNodeBody(req: Connect.IncomingMessage): Promise<Buffer> {
  return new Promise((resolve, reject) => {
    const chunks: Buffer[] = [];
    req.on('data', (chunk) => chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk)));
    req.on('end', () => resolve(Buffer.concat(chunks)));
    req.on('error', reject);
  });
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');

  const requireSessionModal: Connect.NextHandleFunction = async (req, res, next) => {
    try {
      const host = req.headers.host || 'localhost:5173';
      const protoHeader = req.headers['x-forwarded-proto'];
      const proto = Array.isArray(protoHeader)
        ? protoHeader[0]
        : protoHeader?.split(',')[0]?.trim() || 'http';
      const url = `${proto}://${host}${req.url || '/'}`;

      const headers = new Headers();
      for (const [key, val] of Object.entries(req.headers)) {
        if (Array.isArray(val)) {
          for (const v of val) headers.append(key, v);
        } else if (val !== undefined) {
          headers.set(key, val);
        }
      }

      const method = req.method || 'GET';
      const hasBody = method !== 'GET' && method !== 'HEAD';
      const bodyBuf = hasBody ? await readNodeBody(req) : undefined;

      const webRequest = new Request(url, {
        method,
        headers,
        body: bodyBuf && bodyBuf.length > 0 ? new Uint8Array(bodyBuf) : undefined,
      });

      const response = await handleSiteRequest(webRequest, {
        siteUsersJson: env.SITE_USERS_JSON,
        sitePassword: env.SITE_PASSWORD,
        sessionSecret: env.SESSION_SECRET,
        blobToken: env.BLOB_READ_WRITE_TOKEN,
        dossierBlobUrl: env.DOSSIER_PDF_BLOB_URL,
        overviewVideoBlobUrl: env.OVERVIEW_VIDEO_BLOB_URL,
        presentationBlobUrl: env.PRESENTATION_PDF_BLOB_URL,
      });

      if (!response) {
        res.setHeader('Cache-Control', privateHeaders['Cache-Control']);
        return next();
      }

      res.statusCode = response.status;
      response.headers.forEach((val, key) => {
        res.setHeader(key, val);
      });

      if (!response.body || method === 'HEAD') {
        res.end();
        return;
      }

      const nodeStream = Readable.fromWeb(response.body as any);
      nodeStream.on('error', () => {
        if (!res.writableEnded) res.end();
      });
      res.on('close', () => {
        nodeStream.destroy();
      });
      nodeStream.pipe(res);
    } catch (err) {
      next(err);
    }
  };

  return {
    plugins: [
      {
        name: 'site-modal-login',
        configureServer(server) {
          server.middlewares.use(requireSessionModal);
        },
        configurePreviewServer(server) {
          server.middlewares.use(requireSessionModal);
        },
      },
      react(),
      tailwindcss(),
    ],
    server: { headers: privateHeaders },
    preview: { headers: privateHeaders },
  };
});
