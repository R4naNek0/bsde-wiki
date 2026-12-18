---
id: flrgz2026-lemma3-1
kind: result
result_scope: financial_economics
aliases:
  - 风险与接受族
  - acceptance family and risk functional
paper: ferrari-laeven-rosazza-gianin-zullino-2026
title: 可接受水平的单调递减逼近（Lemma 3.1）
location: Ferrari 等（arXiv:2611.35922v1），引理 3.1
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
  - $1\le p\le\infty$，分层接受族 $A^\bullet$ 满足局部性 $(S^\bullet_{\mathrm{loc}})$，且 $\rho^{A^\bullet}_{s,t}(X)<+\infty$ $P$-a.s.。
solution:
  existence: not_applicable
  uniqueness: not_applicable
proof_links: []
verification: verified_original
statement: 局部性保证可接受水平集合向下有向，从而诱导风险可由一列可接受水平单调递减逼近。
precise_statement: 对任意满足 $\rho^{A^\bullet}_{s,t}(X)<+\infty$ 的 $X\in L^p(\mathcal F_t)$，存在序列 $(m_k)_{k\in\mathbb N}\subset L^p(\mathcal F_s)$，使得对每个 $k$ 有 $X\in A^{m_k}_{s,t}$ 且 $m_k\downarrow\rho^{A^\bullet}_{s,t}(X)$ $P$-a.s.。
hypotheses:
  - 有限期限 $T>0$，满足通常条件的滤过 $\mathbb F=(\mathcal F_t)_{t\in[0,T]}$，$0\le s\le t\le T$。
  - $1\le p\le\infty$，分层接受族 $A^\bullet$ 满足局部性 $(S^\bullet_{\mathrm{loc}})$，且 $\rho^{A^\bullet}_{s,t}(X)<+\infty$ $P$-a.s.。
hypotheses_detail: 分层接受族记为 $A^m_{s,t}\subseteq L^p(\mathcal F_t)$（$m\in L^p(\mathcal F_s)$），诱导动态风险泛函为 $\rho^{A^\bullet}_{s,t}(X)=\operatorname*{ess\,inf}\{m\in L^p(\mathcal F_s):X\in A^m_{s,t}\}$。
conclusion: 将本质下确界转化为几乎处处单调递减的序列极限。
proof_idea: 利用局部性证明可接受水平集对取极小值运算封闭（向下有向性）。
proof_sketch: 对 $m,n\in D^X_{s,t}$，在事件 $B=\{m\le n\}\in\mathcal F_s$ 及其补集上均取头寸 $X$，由 $(S^\bullet_{\mathrm{loc}})$ 得 $X\in A^{m\wedge n}_{s,t}$。
key_step: 向下有向族的本质下确界总可由族中单调递减序列达到（[FS16] 定理 A.37(b)）。
proof_steps:
  - source: 原文
    detail: 在 $\{m\le n\}\in\mathcal F_s$ 上拼接两个可接受水平，验证 $m\wedge n$ 仍为可接受水平，从而应用向下有向族定理。
sources_of_steps:
  - arXiv:2611.35922v1
relations:
  - target: flrgz2026-lemma3-2
    type: used_in
    note: 用于证明各层可由诱导风险的次水平集恢复。
  - target: flrgz2026-cor3-13
    type: used_in
    note: 缺少水平右连续性时用递减列逼近下确界。
publish: true
status: published
---

## 使用边界与回读

本引理不保证极限 $\rho^{A^\bullet}_{s,t}(X)$ 本身属于可接受水平；附录 A.1 需额外借助水平右连续性 $(S^\bullet_{\mathrm{lrc}})$ 才将递减逼近提升为包含关系。
