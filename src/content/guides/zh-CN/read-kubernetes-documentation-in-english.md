---
title: "从执行者和状态变化读 Kubernetes 英文文档"
description: "读 controller 相关段落时，先标明资源、执行协调的组件和状态。把名词放回句子的角色，Deployment、ReplicaSet 和 Pod 就不容易混淆。"
published: "2026-12-12"
updated: "2026-12-15"
category: "developer"
related: ["learn-english-reading-technical-documentation", "english-vocabulary-for-devops-engineers", "learn-english-vocabulary-in-context"]
---

读 controller 相关段落时，先标明资源、执行协调的组件和状态。把名词放回句子的角色，Deployment、ReplicaSet 和 Pod 就不容易混淆。

## 从 Deployment 概念页入手

打开官方 Deployment 页面，找更新 Pod template 的说明。在笔记里分三栏：用户改了什么，controller 做了什么，Pod 出现什么变化。API 对象名和字段路径保留英文，方便回原文定位。<a href="https://kubernetes.io/docs/concepts/workloads/controllers/deployment/" rel="noopener noreferrer">Kubernetes Deployments</a>

## 把期望和观测分开

练习句：“The Deployment requests three replicas, but only two Pods are available.”。requests 表达期望状态，are available 是当前观察。这里没说第三个 Pod 被删除，也没解释不可用的原因。翻译时把 but 前后一起选中，复述时保留原因未知这一点。

把下面的示例粘贴到 <a href="https://tools.kakacn.com/yaml-to-json-converter" rel="noopener noreferrer" data-event="related_project_click" data-position="article">IT Tools · YAML to JSON</a>，看看生成的 JSON。requests 和 are available 分别对应哪个字段？指着两个数字，把原句再读一遍。

```yaml
spec:
  replicas: 3
status:
  availableReplicas: 2
```

## 找到代词的指向

在 “The controller creates a new ReplicaSet and scales it up” 中，把 it 换成 the new ReplicaSet。再读 roll out an update 和 roll back an update，各画一支箭头表示方向。最后写一句能用示意图核验的话，如 “Both ReplicaSets belong to the same Deployment.”。练习只需要阅读公开文档。

若卡在条件句上，可[先把文档整理成判断表](../learn-english-reading-technical-documentation/)。
