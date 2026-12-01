import { existsSync } from 'node:fs';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

// The "Download Company Profile" button is shown only when the original PDF has been added.
const COMPANY_PROFILE_PDF = new URL(
  './public/assets/docs/Syntelium-Technologies-Company-Profile.pdf',
  import.meta.url
);

export default defineConfig({
  plugins: [react(), tailwindcss()],
  define: {
    __COMPANY_PROFILE_AVAILABLE__: JSON.stringify(existsSync(COMPANY_PROFILE_PDF)),
  },
  build: {
    outDir: 'dist',
    sourcemap: false,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules')) {
            if (id.includes('framer-motion')) return 'motion';
            if (id.includes('lucide-react')) return 'icons';
            if (id.includes('react-router')) return 'router';
            return 'vendor';
          }
        },
      },
    },
  },
});
