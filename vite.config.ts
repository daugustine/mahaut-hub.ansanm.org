import { defineConfig, loadEnv, type Connect } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { checkSiteAccess, privateHeaders } from './middleware.js';

export default defineConfig(({ mode }) => {
  const { SITE_PASSWORD } = loadEnv(mode, process.cwd(), 'SITE_PASSWORD');
  const requirePassword: Connect.NextHandleFunction = (req, res, next) => {
    const denial = checkSiteAccess(req.headers.authorization, SITE_PASSWORD);
    if (!denial) return next();
    res.writeHead(denial.status, denial.headers);
    res.end(denial.body);
  };

  return {
    plugins: [
      {
        name: 'site-password',
        configureServer(server) { server.middlewares.use(requirePassword); },
        configurePreviewServer(server) { server.middlewares.use(requirePassword); },
      },
      react(),
      tailwindcss(),
    ],
    server: { headers: privateHeaders },
    preview: { headers: privateHeaders },
  };
});
