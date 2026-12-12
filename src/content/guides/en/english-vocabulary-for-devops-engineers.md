---
title: "DevOps vocabulary for describing alerts, rollbacks and recovery"
description: "Build a small vocabulary around one incident timeline. Learn each phrase with the measurement or action it describes so your update preserves the evidence."
published: "2026-12-12"
updated: "2026-12-12"
category: "developer"
related: ["english-for-remote-software-engineers", "read-kubernetes-documentation-in-english", "build-an-english-vocabulary-list"]
---

Build a small vocabulary around one incident timeline. Learn each phrase with the measurement or action it describes so your update preserves the evidence.

## Annotate a rollback sentence

“The deployment was rolled back due to an unexpected increase in error rates.” *Roll back* is the action of reverting a change. *Due to* introduces the reason for that decision. An *unexpected increase* is a rise relative to expectations. An *error rate* needs a denominator or time unit: failed requests as a fraction of all requests is different from errors per minute. The sentence explains why the team reverted; it does not establish the root cause of the errors.

## Choose a verb for each stage

An alert *fired* when a threshold was crossed. A responder *acknowledged* it, meaning someone took notice. The team *mitigated* the impact by reducing traffic; the underlying defect may still exist. A service *recovered* when its user-facing behavior returned to the expected level. Put these four verbs in order and add one observation beside each.

## Rewrite an incident update

Exercise: “Errors went up, so we fixed it.” Given fictional measurements, write “The share of failed requests rose from 1% to 3%. After the rollback it returned to 1%. The cause is under investigation.” That is a rise of two **percentage points**, not two percent. Save *returned to baseline* with the measured signal. For practice in a handoff, ask which clause communicates impact and which still requires investigation.

Use those verbs in [an asynchronous incident handoff](../english-for-remote-software-engineers/).
