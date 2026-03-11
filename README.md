# 小崔编程学习笔记

个人编程学习笔记网站，记录前端、AI、全栈等技术学习内容。无社交功能，纯内容展示。

## 技术栈

- Next.js 14 (App Router)
- Tailwind CSS
- MDX
- TypeScript

## 开发

```bash
npm install
npm run dev
```

访问 [http://localhost:3000](http://localhost:3000) 预览。

## 构建与部署

静态导出，适合部署到服务器：

```bash
npm run build
```

构建完成后，`out/` 目录包含所有静态文件。可：

1. **Nginx 静态托管**：将 `out/` 内容上传到服务器，配置 Nginx 指向该目录。
2. **Node 服务**：运行 `npm run start` 启动 Next.js 服务（需先构建）。

## 添加文章

在 `content/` 目录下按分类创建 `.mdx` 文件：

- `content/frontend/` - 前端
- `content/ai/` - AI
- `content/fullstack/` - 全栈

每篇文章需包含 frontmatter：

```yaml
---
title: "文章标题"
date: "2025-03-10"
category: "frontend"  # frontend | ai | fullstack
excerpt: "摘要"
---
```
