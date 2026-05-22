import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';
import { resolve } from 'node:path';

export default defineConfig({
  plugins: [vue()],
  build: {
    lib: {
      entry: resolve(__dirname, 'src/index.ts'),
      name: 'XcTaskMap',
      fileName: (format) => (format === 'es' ? 'xc-task-map.js' : 'xc-task-map.cjs'),
      formats: ['es', 'cjs'],
    },
    rollupOptions: {
      external: [
        'vue',
        'vue-i18n',
        /^mapbox-gl(\/.*)?$/,
        /^@studiometa\/vue-mapbox-gl(\/.*)?$/,
        /^chart\.js(\/.*)?$/,
        /^igc-parser(\/.*)?$/,
        /^@mapbox\/timespace(\/.*)?$/,
        /^xc-task-optimizer(\/.*)?$/,
      ],
      output: {
        globals: {
          vue: 'Vue',
          'vue-i18n': 'VueI18n',
          'mapbox-gl': 'mapboxgl',
          'chart.js': 'Chart',
        },
      },
    },
  },
});
