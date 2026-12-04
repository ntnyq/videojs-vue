import { defineConfig } from 'tsdown'

export default defineConfig({
  clean: true,
  copy: [
    {
      from: 'src/video/skins/legacy.css',
      to: 'dist/video/skins',
    },
  ],
  dts: true,
  entry: ['src/**/*.ts'],
  platform: 'browser',
  root: 'src',
  target: 'chrome90',
  unbundle: true,
})
