---
title: "Blog is Live"
description: "The blog is up: posts are written in Chinese, with English versions for selected articles and a one-click language switch."
pubDate: "Dec 13 2026"
heroImage: "/post_img.webp"
tags: ["announcement"]
translation: "/blog/hello-world"
---

Welcome to the blog. Posts are written in Chinese by default, with English versions for selected articles — use the **中文 / EN** button at the top of a post to switch between language versions of the same article.

## How it works

Posts are plain Markdown files: Chinese in `src/content/blog/`, English in `src/content/blogEn/`. The filename becomes the URL, and everything is built and published automatically on every push.

Keep the **same filename** for both language versions (e.g. `hello-world.md`) and the switcher will pair them automatically. If the filenames differ, add a line like `translation: "/blog/hello-world"` to the frontmatter to link them manually.

---

*Note: this blog is co-created by the author and AI — local Qwen4-35B-A3B, you deserve it.*
