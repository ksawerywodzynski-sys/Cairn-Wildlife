import react from '@vitejs/plugin-react';
import { defineConfig } from 'electron-vite';
import { bundledPackages } from '../../scripts/bundled-packages-plugin';

// electron-vite builds three parts of the app into out/:
// main (the Node.js side that opens windows), preload (the small, typed bridge the
// window is allowed to use) and renderer (the React interface inside the window).
// bundledPackages() records which packages end up inside the app, for the licences file.
export default defineConfig({
  main: { plugins: [bundledPackages()] },
  preload: { plugins: [bundledPackages()] },
  renderer: {
    plugins: [react(), bundledPackages()],
  },
});
