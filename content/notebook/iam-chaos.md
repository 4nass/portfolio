---
title: "IAM Chaos"
date: 2024-10-11
weight: 20
format: project
description: "Repeatable tests for identity lifecycle and synchronisation across IAM systems."
repository: "4nass/iam-chaos"
---

An identity sync can look fine until updates arrive out of order. I built IAM Chaos around repeatable scenarios, with synthetic identities and an expected result for each test. When something breaks, I can replay the same sequence and turn the failure into a regression test.
