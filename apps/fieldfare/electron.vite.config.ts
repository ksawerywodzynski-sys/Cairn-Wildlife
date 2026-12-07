import react from '@vitejs/plugin-react';
import { defineConfig } from 'electron-vite';

// electron-vite builds three parts of the app into out/:
// main (the Node.js side that opens windows), preload (the small, typed bridge the
// window is allowed to use) and renderer (the React interface inside the window).
export default defineConfig({
  main: {},
  preload: {},
  renderer: {
    plugins: [react()],
  },
});
