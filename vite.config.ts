import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';

export default defineConfig(() => {
  return {
    plugins: [
      // Copies unbundled root static assets and src/assets into dist/ so
      // root index.html + styles.css + script.js work identically both as a
      // standalone ZIP (zero build step) and in Vite production builds.
      {
        name: 'copy-static-portfolio-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          if (!fs.existsSync(distDir)) {
            return;
          }
          const srcAssets = path.resolve(__dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }
          const rootScript = path.resolve(__dirname, 'script.js');
          if (fs.existsSync(rootScript)) {
            fs.copyFileSync(rootScript, path.resolve(distDir, 'script.js'));
          }
        },
      },
    ],
    server: {
      hmr: process.env.DISABLE_HMR !== 'true',
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
