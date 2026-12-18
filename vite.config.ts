import fs from 'node:fs';
import path from 'node:path';
import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

const MIME_TYPES: Record<string, string> = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif': 'image/gif',
  '.webp': 'image/webp',
  '.avif': 'image/avif',
  '.svg': 'image/svg+xml',
};

/**
 * Serves the untouched ../public/portal (and ../public/styles/request.css)
 * during `vite dev` / `vite preview` so Portal Login works out-of-the-box locally
 * without modifying any administrative portal files.
 */
function legacyPortalDevBridge(): Plugin {
  const legacyPublicRoot = path.resolve(__dirname, '..', 'public');

  const attachMiddleware = (middlewares: {
    use: (
      handler: (
        req: { url?: string },
        res: {
          statusCode: number;
          setHeader: (name: string, val: string) => void;
          end: (body: Buffer | string) => void;
        },
        next: () => void,
      ) => void,
    ) => void;
  }) => {
    middlewares.use((req, res, next) => {
      const rawUrl = (req.url || '').split('?')[0];
      if (!rawUrl.startsWith('/portal') && rawUrl !== '/styles/request.css') {
        next();
        return;
      }

      let relPath = rawUrl === '/portal' || rawUrl === '/portal/' ? '/portal/login.html' : rawUrl;
      if (!path.extname(relPath) && relPath.startsWith('/portal/')) {
        relPath = `${relPath}.html`;
      }

      const candidate = path.normalize(path.join(legacyPublicRoot, relPath));
      if (!candidate.startsWith(legacyPublicRoot) || !fs.existsSync(candidate) || fs.statSync(candidate).isDirectory()) {
        next();
        return;
      }

      const ext = path.extname(candidate).toLowerCase();
      res.statusCode = 200;
      res.setHeader('Content-Type', MIME_TYPES[ext] || 'application/octet-stream');
      res.end(fs.readFileSync(candidate));
    });
  };

  return {
    name: 'legacy-portal-dev-bridge',
    configureServer(server) {
      attachMiddleware(server.middlewares);
    },
    configurePreviewServer(server) {
      attachMiddleware(server.middlewares);
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), legacyPortalDevBridge()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  build: {
    outDir: 'dist',
    rollupOptions: {
      output: {
        manualChunks: {
          react: ['react', 'react-dom', 'react-router-dom'],
          firebase: ['firebase/app', 'firebase/database'],
          motion: ['framer-motion'],
        },
      },
    },
  },
});
