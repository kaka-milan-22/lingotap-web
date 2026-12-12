---
title: "Learn English from GitHub projects by following one change"
description: "Read a README, an issue and its linked pull request as three accounts of the same problem. Track how the language changes from a user report to a proposed fix."
published: "2026-12-12"
updated: "2026-12-12"
category: "developer"
related: ["learn-english-reading-technical-documentation", "english-for-remote-software-engineers", "learn-english-phrasal-verbs-in-context"]
---

Read a README, an issue and its linked pull request as three accounts of the same problem. Track how the language changes from a user report to a proposed fix.

## Choose a thread with a beginning and an end

Start with a project you understand. Find the README section describing one feature, then look for a closed issue about that feature with a linked PR. A thread with a short reproduction and a maintainer reply is easier to study than a long design debate. GitHub's contribution guide explains how issues, branches and pull requests fit together. <a href="https://docs.github.com/en/get-started/exploring-projects-on-github/contributing-to-a-project" rel="noopener noreferrer">GitHub Docs</a>

## Separate a symptom from a claim about its cause

Imagine the issue says “The menu disappears when I switch tabs.” The PR says “Keep the menu open when the active tab changes.” The first sentence reports what someone saw. The imperative *keep* in the second describes the intended change. Neither sentence proves why the old menu disappeared. Collect *when the active tab changes* as a reusable condition rather than memorizing *active* alone.

## Draft a review comment without posting it

Write two lines: “I can reproduce this when …” and “Does this also cover …?” Complete them with a condition from the thread and one boundary case, such as switching back to the original tab. Compare your draft with the maintainer's response. If the PR is still a proposal, describe it with *would*; check the merge and release status before saying users already have the fix.

For reference material linked from a README, [trace the conditions in a manual](../learn-english-reading-technical-documentation/).
