---
title: "Identity Multiplexer"
date: 2026-08-14
weight: 30
format: project
description: "A proxy for keeping multiple sessions with one identity provider separate on the same browser origin."
repository: "4nass/idmux-proxy"
---

I wanted to switch between accounts with the same identity provider in one browser, while still being able to sign out of each account independently. A small Go proxy sits in front of the provider and handles session selection. That lets me test account switching and logout against the provider’s existing login flow.
