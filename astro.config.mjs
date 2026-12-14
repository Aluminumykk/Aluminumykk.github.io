import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import tailwind from "@astrojs/tailwind";

// 个人站点,自定义域名 blog.ykk.cloudarth.com(GitHub Pages CNAME 托管)
export default defineConfig({
  site: 'https://blog.ykk.cloudarth.com',
  integrations: [mdx(), sitemap(), tailwind()]
});