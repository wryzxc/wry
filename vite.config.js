import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  // 👇 仓库名必须和GitHub上的仓库名完全一致！你的仓库是wry，所以这么写
  base: '/wry/',
  // 其他原有配置保持不变
})