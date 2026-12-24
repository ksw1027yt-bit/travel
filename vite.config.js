import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base './' 로 두면 저장소 이름(예: /travel/)과 상관없이 GitHub Pages에서 파일을 찾을 수 있습니다.
export default defineConfig({
  plugins: [react()],
  base: './',
})
