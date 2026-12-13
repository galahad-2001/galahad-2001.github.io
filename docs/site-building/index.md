---
sidebar_position: 1
title: 博客搭建与维护
description: Docusaurus、GitHub Pages、内容结构与个人技术博客的长期维护方法。
---

# 博客搭建与维护

这个分类记录当前站点的设计决策和日常维护方式。建站过程本身也是软件开发的一部分：有技术选型、目录结构、构建、部署、排错和持续迭代。

完整过程可以先阅读：[从零搭建这个技术博客](/blog/build-this-blog)。

## 当前技术方案

- Docusaurus 负责静态站点生成和内容组织。
- Markdown / MDX 负责文章与知识库。
- 本地搜索插件负责中英文全文检索。
- GitHub Actions 负责构建与部署。
- GitHub Pages 提供静态托管。

## 维护清单

发布文章前检查：

1. 本地执行 `npm run build`，确认没有失效链接。
2. 检查桌面端和移动端页面。
3. 确认新文章引用的图片和附件存在。
4. 检查标题、描述、作者和标签。
5. 推送后确认 GitHub Actions 部署成功。

## 后续改进

- 增加文章封面和更完整的分享卡片体系。
- 根据内容规模优化搜索索引。
- 建立每月归档和年度复盘。
- 定期升级 Docusaurus 与 GitHub Actions。
