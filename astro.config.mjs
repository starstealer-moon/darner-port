import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// 部署前把下面的地址改成你的线上地址：
// 阶段一用 Vercel 免费地址，例如 https://darner-port.vercel.app
// 阶段二换成自己的域名，例如 https://darnerportguide.com
export default defineConfig({
  site: 'https://darner-port.vercel.app',
  trailingSlash: 'always',
  integrations: [sitemap()],
});
