---
name: 🐛 Bug Report
about: Report a reproducible bug to help us improve
title: "fix: "
labels: ["bug", "needs-triage"]
assignees: ""
---

## 🐛 Bug Description

<!-- A clear and concise description of what the bug is. -->

## 🌿 Branch Info

| Field | Value |
|---|---|
| **Affected branch** | `main` |
| **Fix branch name** | `bugfix/<short-description>` |

> **Branch note:** Fixes branch off `main` using the `bugfix/` prefix and are merged back into `main` via a pull request.

## 🔁 Steps to Reproduce

1. Go to '...'
2. Click on '...'
3. Scroll down to '...'
4. See error

## ✅ Expected Behavior

<!-- What you expected to happen. -->

## ❌ Actual Behavior

<!-- What actually happened. Include screenshots or logs if applicable. -->

## 🖥️ Environment

| Property | Value |
|---|---|
| OS | e.g. macOS 14, Windows 11 |
| Browser / Runtime | e.g. Chrome 124, Node 20 |
| App Version / Commit | e.g. v1.2.3 / `abc1234` |

## 📋 Additional Context

<!-- Add any other context about the problem here. Stack traces, related issues, etc. -->

## ✔️ Definition of Done

- [ ] Bug is reproducible and root cause identified
- [ ] Fix branch `bugfix/<name>` created from `main`
- [ ] Unit / regression test added to prevent recurrence
- [ ] PR opened targeting `main`
- [ ] Version bumped and `CHANGELOG.md` updated (if applicable)
