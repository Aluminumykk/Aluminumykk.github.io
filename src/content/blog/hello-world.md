---
title: "博客开通了"
description: "本站博客功能上线:文章以中文为主,部分提供英文版本,可在文章页一键切换语言。"
pubDate: "2026-12-13"
heroImage: "/post_img.webp"
tags: ["站务公告"]
translation: "/blog/en/hello-world"
---

博客功能正式上线。本站文章以中文为主,部分提供英文版本——点击文章顶部的 **中文 / EN** 按钮,即可在同篇文章的语言版本之间切换;没有对应译文的文章,按钮会跳转到另一语言的列表页。

## 写作方式

文章就是 Markdown 文件:中文放在 `src/content/blog/`,英文放在 `src/content/blogEn/`。文件名即网址,push 后自动构建发布。

中英版本使用**相同的文件名**(如 `hello-world.md`),切换按钮就能自动配对;文件名不一致时,在题头加一行 `translation: "/blog/en/对应路径"` 手动指定即可。

---

*批注:本博客由作者与 AI 共创,本地 Qwen4-35B-A3B,你值得拥有。*
