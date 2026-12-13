---
sidebar_position: 1
title: 自动化工具链
description: Pytest、Allure、Jenkins、GitHub Actions 与自动化测试工程实践。
---

# 自动化工具链

自动化测试的价值不只来自测试框架，而来自一整套可运行、可观察、可持续维护的工具链。

这里会围绕 Python 自动化测试，整理从用例执行到结果反馈的完整流程。

## 工具链分层

| 层级 | 主要职责 | 当前工具 |
| --- | --- | --- |
| 测试执行 | 组织用例、管理夹具、生成结果 | Pytest |
| 结果展示 | 汇总步骤、附件与失败信息 | Allure |
| 持续集成 | 定时触发、参数化执行、保留日志 | Jenkins / GitHub Actions |
| 通知反馈 | 将结果发送给相关人员 | 邮件、IM 或 Webhook |
| 版本管理 | 管理代码、配置和变更记录 | Git |

## 计划覆盖的主题

- Pytest 项目结构、Fixture、参数化、标记和插件。
- Allure 环境信息、步骤、附件、分类和报告发布。
- Jenkins Pipeline 的构建、参数、工作区和制品管理。
- GitHub Actions 的缓存、矩阵构建和 Pages 部署。
- 自动化用例分层、稳定性和维护成本控制。

工具会变化，但“执行、观测、反馈、维护”这四个环节不会变。
