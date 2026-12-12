---
title: "沿着一次 GitHub 变更读懂工程英语"
description: "选一个项目，从 README 读到一个 issue，再读关联的 pull request。围绕同一件事比较「预期行为」「用户观察」与「修改提案」三种说法。"
published: "2026-12-12"
updated: "2026-12-12"
category: "developer"
related: ["learn-english-reading-technical-documentation", "english-for-remote-software-engineers", "learn-english-phrasal-verbs-in-context"]
---

选一个项目，从 README 读到一个 issue，再读关联的 pull request。围绕同一件事比较「预期行为」「用户观察」与「修改提案」三种说法。

## 找一条能读到结局的讨论

挑自己了解的项目，先读 README 中一个功能的小节，再找与它有关、带关联 PR 的已关闭 issue。带有简短复现描述和维护者回复的讨论更适合开始。GitHub 的贡献指南解释了 issue、branch 和 pull request 的关系。<a href="https://docs.github.com/en/get-started/exploring-projects-on-github/contributing-to-a-project" rel="noopener noreferrer">GitHub Docs</a>

## 区分现象和原因

假设 issue 写着 “The menu disappears when I switch tabs.”，PR 写着 “Keep the menu open when the active tab changes.”。前一句报告用户所见，后一句开头的 keep 描述希望实现的改变。两句都没解释菜单为什么消失。收藏 when the active tab changes 这样的条件表达，比只记 active 更容易迁移。

## 在笔记里写 review

用 “I can reproduce this when …” 写一条观察，再用 “Does this also cover …?” 询问切回原标签页会怎样。对照维护者的回复，检查自己写的是观察、建议还是疑问。尚未合并的提案可以用 would 描述；要说用户已经拿到修复，还得确认发布状态。

遇到 README 链接的手册，可[追踪技术文档的条件从句](../learn-english-reading-technical-documentation/)。
