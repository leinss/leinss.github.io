---
title: "Now"
slug: "/now"
description: "What I'm working on right now."
date: "2026-12-09"
---

Three things have my attention: the infrastructure under a blockchain protocol, a loyalty app for the shops of one Berlin district, and a set of privacy-first apps that run on your own device. AI agents run through all three.

## The day job

I work at [Gnosis](https://www.gnosis.io), on two products.

**[Circles](https://aboutcircles.com)**, since October 2025. I own the backend services and the whole platform under them, from service code through deployment to monitoring: six hosts serving over 1.5 million requests a day, seven public services sitting at 99.99% uptime.

Most of what I've built there falls into three buckets. Four backend services written from the first commit, in TypeScript on PostgreSQL. Most of the protocol indexer, a C# plugin inside the execution client, whose query layer I rebuilt: p95 response times came down by between 5x and 141x depending on the call. And the platform itself, which moved off managed cloud onto bare metal, replacing Terraform and Kubernetes with thirty-eight Ansible roles that deploy blockchain nodes and PostgreSQL with automated failover, replication and pooling, host by host without downtime. Monthly cost fell by two thirds, and a merged change now reaches production in 10 to 20 minutes.

I care about the observability more than is probably normal. Two-tier health checks pull an unhealthy node out of DNS within 90 seconds, and a year of metrics means a regression is a question with an answer rather than an argument.

**[hiir](https://hiir.world)**, since August 2026: a loyalty app for the neighbourhood shops of Berlin-Kreuzberg. There I work across the whole product, from the React Native app and the backoffice the shops use to the API, analytics and CI.

## AI in the daily loop

I build with AI agents every day, and I build the tooling around them. Claude Code does most of the work, with OpenCode and Codex beside it, and my own hooks and skills hold all of them to the same rules; the hooks have a test suite of their own. For Circles I wrote MCP servers that give an agent the protocol's debugging tools, its marketplace and its trust scores. At hiir, Hiiro, the team's assistant in Slack, reads a thread and files the ticket in Linear in one message.

In my own apps the models run on the device. Ten of them use local models, so the default path needs neither a key nor a network.

## The apps

Alongside that I build **privacy-first apps**: tools that run on your own device, work without accounts or a backend, and reach the cloud only if *you* choose to bring your own AI key. No telemetry, no data collection, no lock-in.

Most of that time goes into [TobiBoard](/projects/TobiBoard), an Android keyboard whose AI voice-to-text and text fixing run on the phone itself, with no account and no API key, and [TobiReader](/projects/TobiReader), a local-first RSS reader with on-device read-aloud and optional AI summaries. TobiBoard ships from my own [F-Droid repository](https://leinss.xyz/TobiBoard/repo). Around those sits a small portfolio: a cross-platform screen recorder, macOS voice-to-text and menu-bar utilities, and a few AI-assisted side projects. The full list is on the [projects page](/projects).

The thread through all of it is seeing how far useful, AI-flavoured software can go while keeping user data on the user's own hardware. In practice that's two patterns: run models locally wherever it's feasible, which on TobiBoard now covers both the speech recognition and the text-fix LLM, and bring-your-own-key for the rest, so anything cloud-bound uses *your* API key and endpoint, never mine.

Based in Bangkok, Thailand. The tools behind all of this are on the [uses page](/uses). This is a [now page](https://nownownow.com/about); last updated December 2026.
