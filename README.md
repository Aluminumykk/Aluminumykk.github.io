# 云吞 YKK | 个人主页

自动化工程师(综合监控 SCADA/ISCS 与工业自动化方向)的个人主页:项目展示、简历、中英双语博客与术语表。

- 线上地址:https://blog.ykk.cloudarth.com
- 技术栈:Astro 4 + Tailwind CSS + daisyUI,基于 Astrofy 模板改造
- 部署:GitHub Pages(GitHub Actions 自动构建)

## 本地开发

```bash
npm install --ignore-scripts
npm run dev      # 本地预览
npm run build    # 构建
```

## 目录速览

- `src/pages/` — 页面(中文在根,英文版在 `en/` 子目录,全站双语)
- `src/content/blog/` · `src/content/blogEn/` — 中英博客文章(Markdown)
- `src/data/glossary.ts` — 术语库(名词解释器词条,中英双字段)
- `docs/写作指引.md` — 写作与术语库使用指南

## 许可

站点内容保留所有权利;代码框架部分基于 [Astrofy](https://github.com/manuelernestog/astrofy)(MIT)。
