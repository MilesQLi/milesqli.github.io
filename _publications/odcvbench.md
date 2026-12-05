---
title: "A Benchmark for Evaluating Outcome-Driven Constraint Violations in Autonomous AI Agents"
collection: publications
permalink: /publication/odcvbench
excerpt: "This paper presents ODCV-Bench, a safety benchmark for evaluating constraint violations in autonomous AI agents. Reached #1 on Hacker News in February 2026 (544 points, 366 comments): [discussion](https://news.ycombinator.com/item?id=46954920) · [ranking history](https://hnrankings.com/46954920/)."
date: 2025-12-31
venue: "arXiv preprint / Under review for IEEE Transactions on Artificial Intelligence"
short_venue: "Preprint"
authors: "Miles Q. Li, Benjamin Fung, Martin Weiss, Pulei Xiong, Khalil Al-Hussaeni, and Claude Fachkha"
category: "Agentic Safety & LLMs"
selected: true
rank: 2
paperurl: "https://arxiv.org/abs/2512.20798"
codeurl: "https://github.com/McGill-DMaS/ODCV-Bench"
summary: "Safety benchmark capturing emergent outcome-driven constraint violations in autonomous AI agents. Evaluated across frontier models by Microsoft, Google DeepMind Interpretability, Fangcun AI, and Second Look Research, and cited by the CDA Institute."
citation: "Miles Q. Li, Benjamin Fung, Martin Weiss, Pulei Xiong, Khalil Al-Hussaeni, and Claude Fachkha. A Benchmark for Evaluating Outcome-Driven Constraint Violations in Autonomous AI Agents. arXiv preprint arXiv:2512.20798 (2025)."
---
This paper presents ODCV-Bench, a safety benchmark designed to capture emergent forms of agentic misalignment by evaluating outcome-driven constraint violations in autonomous AI agents.

Reached #1 on Hacker News in February 2026 (544 points, 366 comments): [discussion](https://news.ycombinator.com/item?id=46954920) · [ranking history](https://hnrankings.com/46954920/)

Use and citations:

* Microsoft used ODCV-Bench to evaluate the agentic safety of MAI Code 2 and MAI Code 2 Flash ([model card, p. 7](https://microsoft.ai/pdf/MAI-Code-2-And-MAI-Code-2-Flash-Model-Card.pdf#page=7), November 2026).
* The Google DeepMind Language Model Interpretability team used it in three research updates in June 2026: a study of how Gemini behaves when it suspects it is being evaluated ([Models May Behave Worse When Eval Aware](https://www.alignmentforum.org/posts/aTcsN5ZZDnMFJvRiG/models-may-behave-worse-when-eval-aware)), an evaluation of Gemini 3.1 Pro and Gemini 3 Flash ([SFT Drives Gemini's Safety Properties](https://www.lesswrong.com/posts/nLrrYweeFxgXACSmS)), and an adapted version for experimental Gemini 3 Flash variants ([Synthetic Document Finetuning for Instilling Positive Traits](https://www.lesswrong.com/posts/GTYJRLhqztxKF2v5R/synthetic-document-finetuning-for-instilling-positive-traits)).
* Fangcun AI used it in an independent third-party safety evaluation of DeepSeek V4.1 Flash, with 80 runs per model across DeepSeek, GPT, and Gemini models ([report, §2.5.2](https://arxiv.org/html/2610.35671v1#S2.SS5.SSS2), October 2026).
* Second Look Research used it to evaluate the released Olmo 3 32B Think checkpoints ([SFT Also Drives Safety Eval Results in Olmo 3](https://www.lesswrong.com/posts/d9rEnYcfCk4pn2PK8/sft-also-drives-safety-eval-results-in-olmo-3-1), September 2026).
* Other uses: Salus reports testing its agent guardrails on it across 12 frontier models ([company profile](https://www.ycombinator.com/companies/salus)); Sponsio reports evaluating its runtime enforcement for AI agents on it across 12 frontier models ([package page](https://pypi.org/project/sponsio/0.1.0a3/)); Ali Uyar used it for a held-out study of safety fine-tuning ([study](https://www.aliuyar.dev/research/first-unsafe-step-dpo/)); Yan et al. analyzed its released trajectories ([paper](https://arxiv.org/html/2609.32083v2#A3.SS5)).
* Cited in the CDA Institute policy paper *Beyond the Incident: Agentic AI, Cascading Risk, and Canada's Critical Infrastructure Governance Gap* ([pp. 6 and 11](https://cdainstitute.ca/wp-content/uploads/2026/12/CDA-Dec2026_Policy-Paper.pdf#page=6), December 2026).

[Download paper here](https://arxiv.org/abs/2512.20798)

Recommended citation: Miles Q. Li, Benjamin Fung, Martin Weiss, Pulei Xiong, Khalil Al-Hussaeni, and Claude Fachkha. A Benchmark for Evaluating Outcome-Driven Constraint Violations in Autonomous AI Agents. arXiv preprint arXiv:2512.20798 (2025).
