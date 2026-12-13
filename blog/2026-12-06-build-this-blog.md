---
slug: /build-this-blog
title: 从零搭建这个技术博客：Docusaurus 3 + GitHub Pages
date: 2026-12-06
authors: [jayden]
tags: [site-building, docusaurus, github-pages]
description: 记录顾惠栋的技术笔记从技术选型、内容架构、本地搜索到 GitHub Pages 自动部署的完整搭建过程。
---

这个博客的第一篇文章，就用来记录它自己是怎么搭起来的。

目标并不复杂：有一个稳定、免费、可以长期维护的地方，存放软件测试、Python 和自动化工具链相关的实践记录。它既要有博客的时间线，也要有知识库的目录结构，还要能在手机上正常阅读。

{/* truncate */}

## 为什么选择 Docusaurus

静态博客的选择很多。Hexo 更偏纯博客，Hugo 构建很快，Next.js 自由度最高。最后选择 Docusaurus，是因为这个站点同时需要两种内容形态：

- **博客**：按时间记录问题、过程和复盘。
- **知识库**：按主题沉淀可以持续更新的长期笔记。

Docusaurus 原生支持 Markdown、MDX、博客、文档侧边栏、标签、归档和 RSS。站点最终仍然构建为静态文件，可以直接交给 GitHub Pages 托管，不需要维护服务器和数据库。

当前使用的主要技术栈如下：

| 组件 | 版本或方案 |
| --- | --- |
| 站点框架 | Docusaurus 3.10.2 |
| UI 运行时 | React 19.3.1 |
| 内容格式 | Markdown / MDX |
| 全文搜索 | `@easyops-cn/docusaurus-search-local` |
| 图标 | Lucide React |
| 托管 | GitHub Pages |
| 自动部署 | GitHub Actions |

## 项目结构

站点采用一个仓库管理全部源码和内容：

```text
galahad-2001.github.io/
├─ blog/                  # 按时间发布的文章
├─ docs/                  # 长期维护的知识库
├─ src/
│  ├─ components/         # 首页组件
│  ├─ css/                # 全局主题变量与样式
│  └─ pages/              # 首页等独立页面
├─ static/
│  └─ img/                # Logo、头像、社交卡片
├─ docusaurus.config.js   # 站点主配置
├─ sidebars.js            # 知识库侧边栏
└─ package.json
```

博客和知识库的职责需要明确区分：

- 一次性的实践过程、踩坑和版本变化写进 `blog/`。
- 可以反复查阅、持续修订的结论写进 `docs/`。
- 同一个主题可以在博客里记录过程，再把最终结论整理进知识库。

## 安装和启动

项目使用 npm 管理依赖。拉取代码后执行：

```bash
npm ci
npm run start
```

开发服务器默认运行在 `http://localhost:3000`。修改 Markdown 或 React 组件后，页面会自动刷新。

发布前执行生产构建：

```bash
npm run build
npm run serve
```

`npm run build` 会把静态文件输出到 `build/`，`npm run serve` 用来在本地检查生产版本。这样可以在推送前发现失效链接、缺失资源或样式问题。

## 首页不只是欢迎页

Docusaurus 的初始首页更像框架演示。这次改造后，首页承担三个作用：

1. 说明这个站点记录什么。
2. 提供知识库的主要入口。
3. 展示最新文章和当前建设进度。

视觉上保留了技术笔记需要的克制感：浅色页面、深色终端面板、青绿色主色和少量橙红色强调。首页不使用大幅插画，信息密度和阅读效率优先。

## 启用本地全文搜索

搜索没有依赖外部服务，而是在构建时生成本地索引：

```js
themes: [
  [
    require.resolve('@easyops-cn/docusaurus-search-local'),
    {
      hashed: 'filename',
      language: ['en', 'zh'],
      highlightSearchTermsOnTargetPage: true,
      explicitSearchResultPath: true,
    },
  ],
],
```

这样既能搜索中文，也能搜索英文和代码术语，并且不需要单独维护搜索服务器。代价是所有可搜索内容都要参与构建，因此文章数量很多以后需要关注索引体积。

## 使用 GitHub Actions 自动部署

站点仓库名为 `galahad-2001.github.io`，推送到 `main` 后由 GitHub Actions 构建并发布。

核心工作流如下：

```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches: [main]
  workflow_dispatch:

permissions:
  contents: read
  pages: write
  id-token: write

jobs:
  deploy:
    runs-on: ubuntu-latest
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    steps:
      - uses: actions/checkout@v7
      - uses: actions/setup-node@v7
        with:
          node-version: "24"
          cache: npm
      - run: npm ci
      - run: npm run build
      - uses: actions/upload-pages-artifact@v5
        with:
          path: ./build
      - id: deployment
        uses: actions/deploy-pages@v5
```

工作流保留 `workflow_dispatch`，所以除了自动发布，也可以在 GitHub 页面手动触发一次部署。

## 这次踩到的几个坑

### 搜索按钮不等于搜索功能

在 Docusaurus 导航栏放一个 `type: 'search'` 条目，只会创建搜索入口。如果没有配置 Algolia 或其他搜索插件，页面上最终不会出现可用的搜索框。

### 社交分享图必须真实存在

站点配置中的 `image` 指向分享卡片文件。文件不存在时普通页面仍能打开，但分享到聊天工具或社交平台时就没有预览图。构建成功不代表资源一定完整，发布前仍要检查关键静态资源。

### 移动端问题不只取决于媒体查询

首页按钮文字过长时会把容器撑宽，并进一步造成整页横向滚动。桌面端看起来正常，不代表手机端可用。最终通过缩短文案、允许换行和增加窄屏布局解决。

### 包管理器最好只保留一个

仓库最初同时存在 npm 的 `package-lock.json` 和 Yarn 的部署命令。这样会让本地、CI 和锁文件来源不一致。现在统一使用 npm，并把 CI 改成 `npm ci`。

## 接下来写什么

站点骨架已经搭好，接下来重点回到内容本身：

- 按 CTFL 4.0 七章结构整理 ISTQB 教学大纲与个人理解。
- 补齐 Pytest + Allure + Jenkins 自动化项目实践。
- 记录 Android、iOS、Windows 和串口设备的多端测试。
- 梳理 AI 协作测试、设备调度、根因分析和飞书 Agent 的实现过程。
- 把踩坑过程整理成可检索、可复用的知识库条目。

博客不需要一开始就有很多文章。先把结构搭对，再持续往里面放真实经验，这个站点才真正开始工作。
