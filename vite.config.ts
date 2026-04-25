import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';
import path from 'path';

const libSrcPath = path.resolve(
  __dirname,
  'submodule/vue-lib-exo-nico-corrected/src',
);

export default defineConfig({
  plugins: [vue()],
  resolve: {
    alias: [
      { find: '@', replacement: path.resolve(__dirname, 'src') },
      {
        find: '@vueLibExo/',
        replacement: `${libSrcPath}/`,
      },
    ],
  },
  server: {
    fs: {
      allow: [path.resolve(__dirname), libSrcPath],
    },
  },
  css: {
    preprocessorOptions: {
      scss: {
        additionalData: `@use "${path.join(libSrcPath, 'styles/vue-lib-exo-corrected.scss').split(path.sep).join('/')}" as *;`,
      },
    },
  },
});
