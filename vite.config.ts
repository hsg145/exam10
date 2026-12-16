import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  /* Sub-path hosting (GitHub Pages serves the project at /exam10/) needs a
     matching base; root hosts such as Vercel keep the default "/". */
  base: process.env.VITE_BASE || '/',
  plugins: [react()],
  server: { host: true, port: 5173 },
  build: {
    /* es2019 keeps every phone from the last ~7 years working */
    target: 'es2019',
    cssCodeSplit: true,
    reportCompressedSize: false,
    rollupOptions: {
      input: {
        main: 'index.html',
        challenge: 'challenge.html',
      },
      output: {
        // Student bundle stays tiny: the whole teacher console is a separate chunk
        // that is only fetched when /admin is opened.
        manualChunks(id) {
          if (id.includes('node_modules')) {
            if (id.includes('@supabase')) return 'vendor-rt';
            if (id.includes('react-dom') || id.includes('/react/') || id.includes('scheduler'))
              return 'vendor-react';
            return 'vendor';
          }
          if (id.includes('src/admin')) return 'admin';
          if (id.includes('src/data')) return 'bank';
          return undefined;
        },
      },
    },
  },
});