---
title: "Read Kubernetes documentation through actors and state changes"
description: "Read a controller paragraph by naming the resource, the actor reconciling it and the state being described. This keeps similar nouns from blurring together."
published: "2026-12-12"
updated: "2026-12-15"
category: "developer"
related: ["learn-english-reading-technical-documentation", "english-vocabulary-for-devops-engineers", "learn-english-vocabulary-in-context"]
---

Read a controller paragraph by naming the resource, the actor reconciling it and the state being described. This keeps similar nouns from blurring together.

## Start at the Deployment overview

Open the official Deployment concept page and find the discussion of updating a Pod template. Make a three-column note: *what the user changes*, *what the controller does*, *what happens to Pods*. Keep API names and field paths in English so you can find them again. <a href="https://kubernetes.io/docs/concepts/workloads/controllers/deployment/" rel="noopener noreferrer">Kubernetes Deployments</a>

## Compare a desired state with an observation

Use this original reading exercise: “The Deployment requests three replicas, but only two Pods are available.” *Requests* expresses desired state. *Are available* describes an observation. The sentence doesn't say a third Pod was deleted or explain why it isn't available. Translate the entire contrast, including *but*, and check that your paraphrase leaves the cause open.

Try converting this sample with <a href="https://tools.kakacn.com/yaml-to-json-converter" rel="noopener noreferrer" data-event="related_project_click" data-position="article">IT Tools · YAML to JSON</a>. In the JSON output, which field matches *requests* and which matches *are available*? Read the sentence again, pointing to each number as you go.

```yaml
spec:
  replicas: 3
status:
  availableReplicas: 2
```

## Follow what a pronoun refers to

In “The controller creates a new ReplicaSet and scales it up,” replace *it* with *the new ReplicaSet*. Now contrast *roll out an update* with *roll back an update*. In each case draw an arrow indicating the direction of the change. Finish by writing one sentence that a diagram could verify, such as “Both ReplicaSets belong to the same Deployment.” This exercise needs only the public documentation; no cluster changes are required.

If the difficulty is a condition rather than an API object, [build a decision table](../learn-english-reading-technical-documentation/).
