import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  // 👇 核心配置：仓库名必须和GitHub上的仓库名完全一致！你的仓库名是wry，所以这么写
  base: '/wry/',
  // 其他配置保持不变即可
})