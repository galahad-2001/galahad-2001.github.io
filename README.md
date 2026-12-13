# 顾惠栋的技术笔记

基于 Docusaurus 3 与 GitHub Pages 的个人技术博客，记录软件测试、ISTQB 教学大纲、自动化工具链和 AI 协作测试实践。

## 本地开发

```bash
npm ci
npm run start
```

默认地址为 `http://localhost:3000`。

## 构建与预览

```bash
npm run build
npm run serve
```

## 内容组织

- `blog/`：按时间发布的实践记录与问题复盘。
- `docs/`：持续维护的知识库，覆盖 ISTQB、软件测试、Python、自动化、AI 协作测试和站点建设。
- `src/pages/`：首页等独立页面。
- `src/components/`：首页和主题使用的 React 组件。
- `static/`：Logo、头像、社交卡片等静态资源。

## 发布

推送到 `main` 分支后，GitHub Actions 会自动执行 `npm ci`、构建并发布到 GitHub Pages。工作流也支持手动触发。

站点地址：<https://galahad-2001.github.io/>
