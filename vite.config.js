import { defineConfig } from 'vite'

// base 设为相对路径 './'，保证部署到 GitHub Pages 子路径（/<仓库名>/）下资源仍能正确加载
export default defineConfig({
  base: './',
  build: {
    target: 'es2019',
    chunkSizeWarningLimit: 1200
  }
})
