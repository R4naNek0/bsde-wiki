---
id: flrgz2026-prop3-4-c
kind: result
result_scope: financial_economics
aliases:
  - 时间一致风险
  - risk measure time consistency
paper: ferrari-laeven-rosazza-gianin-zullino-2026
title: 时间一致性与跨期层分解的等价性（Proposition 3.4(c)）
location: Ferrari 等（arXiv:2611.35922v1），命题 3.4(c)
source_url: https://arxiv.org/pdf/2611.35922v1
topics:
  - dynamic-risk-measures
  - acceptance-sets
  - time-consistency
goals:
  - characterization
dimension_y: not_applicable
noise: general
terminal:
  boundedness: not_applicable
  integrability: not_applicable
driver:
  y:
    - not_applicable
  z:
    - not_applicable
assumptions:
  - $1\le p\le\infty$，分层接受族 $A^\bullet$ 满足 $(S^\bullet_{\mathrm{lmon}})$、$(S^\bullet_{\mathrm{lrc}})$、$(S^\bullet_{\mathrm{ub}})$、$(S^\bullet_{\mathrm{lb}})$、$(S^\bullet_{\mathrm{loc}})$ 以及头寸单调性 $(S^\bullet_{\mathrm{mon}})$。
solution:
  existence: not_applicable
  uniqueness: not_applicable
proof_links: []
verification: verified_original
statement: 在头寸单调性下，动态风险度量的时间一致性完全等价于分层接受族的跨期层分解公理 $(S^\bullet_{\mathrm{dec}})$。
precise_statement: |-
  记 $\rho:=\rho^{A^\bullet}$。在所列条件下，$\rho$ 时间一致当且仅当对一切 $0\le s\le u\le t\le T$ 与 $m\in L^p(\mathcal F_s)$ 满足层分解 $(S^\bullet_{\mathrm{dec}})$：
  $$A^m_{s,t}=\bigcup_{n\in A^m_{s,u}} A^{-n}_{u,t}.$$
  特别地，$L^p$ 上的局部动态风险度量 $\rho$ 时间一致当且仅当其诱导分层接受族 $A^{\bullet,\rho}$ 满足 $(S^\bullet_{\mathrm{dec}})$。
hypotheses:
  - 有限期限 $T>0$，满足通常条件的滤过 $\mathbb F=(\mathcal F_t)_{t\in[0,T]}$，$0\le s\le u\le t\le T$。
  - $1\le p\le\infty$，分层接受族 $A^\bullet$ 满足 $(S^\bullet_{\mathrm{lmon}})$、$(S^\bullet_{\mathrm{lrc}})$、$(S^\bullet_{\mathrm{ub}})$、$(S^\bullet_{\mathrm{lb}})$、$(S^\bullet_{\mathrm{loc}})$ 与头寸单调性 $(S^\bullet_{\mathrm{mon}})$。
hypotheses_detail: 头寸单调性 $(S^\bullet_{\mathrm{mon}})$ 指 $A^m_{s,t}+L^p_+(\mathcal F_t)\subseteq A^m_{s,t}$。本刻画不要求条件保常性，因而涵盖带折现的现金次可加风险度量。
conclusion: 可在不知道诱导风险表达式的情形下直接于接受集上检验时间一致性。
proof_idea: 将规范中间头寸取为 $n=-\rho_{u,t}(X)$。
proof_sketch: 若存在见证 $n\in A^m_{s,u}$ 使 $X\in A^{-n}_{u,t}$，则 $\rho_{u,t}(X)\le -n$，即 $-\rho_{u,t}(X)\ge n$；由 $(S^\bullet_{\mathrm{mon}})$ 得 $-\rho_{u,t}(X)\in A^m_{s,u}$。反之直接取 $n=-\rho_{u,t}(X)$。
key_step: 从任意见证 $n$ 过渡到规范选择 $-\rho_{u,t}(X)$ 依赖头寸单调性 $(S^\bullet_{\mathrm{mon}})$，无法用水平单调性 $(S^\bullet_{\mathrm{lmon}})$ 替代。
proof_steps:
  - source: 原文
    detail: 结合命题 3.4(a)–(b) 与式（3.2），双向验证 $(S^\bullet_{\mathrm{dec}})$ 与式（3.1）的等价性。
sources_of_steps:
  - arXiv:2611.35922v1
relations:
  - target: flrgz2026-prop3-4
    type: requires
    note: 调用递归性与中间头寸判据（3.1）的等价性。
  - target: flrgz2026-thm3-12
    type: used_in
    note: 在调用 Peng 表示定理前确立诱导风险的时间一致性。
  - target: flrgz2026-cor5-1
    type: used_in
    note: 连接层分解与最小罚项的下确界余循环性质。
publish: true
status: published
---

## 使用边界与回读

在现金可加情形代入 $A^m_{s,t}=A_{s,t}-m$，层分解立即化为 $\bigcup_{n\in A_{s,u}-m}(A_{u,t}+n)=A_{s,u}+A_{u,t}-m$，从而自然退化为货币型接受族的经典集合和分解 $A_{s,t}=A_{s,u}+A_{u,t}$。
