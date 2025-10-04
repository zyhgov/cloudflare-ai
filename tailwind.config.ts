// tailwind.config.ts
import type { Config } from 'tailwindcss'

const config: Config = {
  // 关键：确保 Tailwind 扫描您的 React 文件以生成样式
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      // 可以在这里添加您想要的自定义颜色、字体等，例如：
      // colors: {
      //   'primary-brand': '#0E7490', // 类似 Cloudflare/OpenAI 的蓝色调
      // }
    },
  },
  plugins: [],
}

export default config