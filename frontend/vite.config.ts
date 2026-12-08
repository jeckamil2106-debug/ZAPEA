import { existsSync, readFileSync } from 'node:fs';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import basicSsl from '@vitejs/plugin-basic-ssl';

const localKeyPath = './192.168.18.42+2-key.pem';
const localCertPath = './192.168.18.42+2.pem';

const hasLocalCertificates =
  existsSync(localKeyPath) && existsSync(localCertPath);

export default defineConfig({
  plugins: [
    react(),
    // Use local LAN certificates when present. Otherwise use a development
    // certificate; production builds do not depend on local certificate files.
    ...(!hasLocalCertificates ? [basicSsl()] : []),
  ],

  server: {
    host: '0.0.0.0',
    port: 5173,
    https: hasLocalCertificates
      ? {
          key: readFileSync(localKeyPath),
          cert: readFileSync(localCertPath),
        }
      : undefined,
    proxy: {
      '/api': {
        target: 'http://localhost:3000',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\\/api/, ''),
      },
    },
  },
});
