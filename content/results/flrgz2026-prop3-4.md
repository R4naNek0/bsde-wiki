---
id: flrgz2026-prop3-4
kind: result
result_scope: financial_economics
aliases:
  - 时间一致风险
  - risk measure time consistency
paper: ferrari-laeven-rosazza-gianin-zullino-2026
title: 时间一致性与中间时点判据（Proposition 3.4(a)–(b)）
location: Ferrari 等（arXiv:2611.35922v1），命题 3.4(a)–(b)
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
  - $1\le p\le\infty$，分层接受族 $A^\bullet$ 满足 $(S^\bullet_{\mathrm{lmon}})$、$(S^\bullet_{\mathrm{lrc}})$、$(S^\bullet_{\mathrm{ub}})$、$(S^\bullet_{\mathrm{lb}})$ 与 $(S^\bullet_{\mathrm{loc}})$。
solution:
  existence: not_applicable
  uniqueness: not_applicable
proof_links:
  - 引理 3.2
verification: verified_original
statement: 诱导风险的时间一致性（递归性）等价于将终端头寸替换为中间时点风险负值后各层接受判定不变。
precise_statement: 记 $\rho:=\rho^{A^\bullet}$。$\rho$ 满足时间一致性（对一切 $0\le s\le u\le t\le T$ 与 $X\in L^p(\mathcal F_t)$ 有 $\rho_{s,t}(X)=\rho_{s,u}(-\rho_{u,t}(X))$），当且仅当对所有上述 $s,u,t$、$m\in L^p(\mathcal F_s)$ 及 $X\in L^p(\mathcal F_t)$ 成立式（3.1）：$X\in A^m_{s,t}\iff -\rho_{u,t}(X)\in A^m_{s,u}$。
hypotheses:
  - 有限期限 $T>0$，满足通常条件的滤过 $\mathbb F=(\mathcal F_t)_{t\in[0,T]}$，$0\le s\le u\le t\le T$。
  - $1\le p\le\infty$，分层接受族 $A^\bullet$ 满足 $(S^\bullet_{\mathrm{lmon}})$、$(S^\bullet_{\mathrm{lrc}})$、$(S^\bullet_{\mathrm{ub}})$、$(S^\bullet_{\mathrm{lb}})$ 与 $(S^\bullet_{\mathrm{loc}})$。
hypotheses_detail: 由引理 3.2(a)，所列五条公理保证 $\rho$ 在 $L^p$ 中适定（故 $-\rho_{u,t}(X)\in L^p(\mathcal F_u)$）且 $A^m_{a,b}=A^{m,\rho}_{a,b}$ 对一切 $a\le b$ 成立。
conclusion: 此等价无需头寸单调性，也无需条件保常性。
proof_idea: 两个随机变量相等当且仅当它们拥有完全相同的次水平集。
proof_sketch: 借式（3.2）将 $X\in A^m_{s,t}$ 与 $-\rho_{u,t}(X)\in A^m_{s,u}$ 分别改写为 $\rho_{s,t}(X)\le m$ 与 $\rho_{s,u}(-\rho_{u,t}(X))\le m$，正向直接代换，反向对 $m$ 取本质下确界。
key_step: 传递到前段区间 $[s,u]$ 的中间头寸是后段风险的相反数 $-\rho_{u,t}(X)$。
proof_steps:
  - source: 原文
    detail: 利用式（3.2）在区间 $[s,t]$ 与 $[s,u]$ 上改写成员关系。
  - source: 原文
    detail: 反向对相同的可接受水平集合取本质下确界即恢复递归等式。
sources_of_steps:
  - arXiv:2611.35922v1
relations:
  - target: flrgz2026-lemma3-2
    type: requires
    note: 确立适定性与次水平集恒等式（3.2）。
  - target: flrgz2026-prop3-4-c
    type: used_in
    note: 附加头寸单调性 $(S^\bullet_{\mathrm{mon}})$ 后进一步等价于纯集合层分解 $(S^\bullet_{\mathrm{dec}})$。
publish: true
status: published
---

## 使用边界与回读

例 3.5（贴现条件期望 $\rho_{s,t}(X)=-e^{-r(t-s)}E[X\mid\mathcal F_s]$）满足时间一致性，但对 $\eta\in L^p(\mathcal F_s)$ 给出的资本要求为 $-e^{-r(t-s)}\eta\ne-\eta$，违反条件保常性与限制性质（注 3.6）。
