---
id: flrgz2026-lemma4-1
kind: result
result_scope: financial_economics
aliases:
  - 风险对偶罚项
  - risk measure penalty
paper: ferrari-laeven-rosazza-gianin-zullino-2026
title: 货币型接受集的支撑函数与最小罚项公式（Lemma 4.1，式 4.1）
location: Ferrari 等（arXiv:2611.35922v1），引理 4.1，式 4.1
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
  - $p\in[1,\infty]$，$A$ 为 $L^p$ 中的货币型接受族。
  - $Q\in\mathcal Q^{\mathrm{ac}}_{s,t}$ 且密度 $dQ/dP\in L^q(\mathcal F_t)$，其中 $q$ 为 $p$ 的共轭指数（$\frac1p+\frac1q=1$）。
solution:
  existence: not_applicable
  uniqueness: not_applicable
proof_links: []
verification: verified_original
statement: 不要求接受集凸，接受集上的最坏条件期望损失恒等于诱导现金可加风险的条件凸共轭。
precise_statement: |-
  对一切 $0\le s\le t\le T$ 与满足 $dQ/dP\in L^q(\mathcal F_t)$ 的 $Q\in\mathcal Q^{\mathrm{ac}}_{s,t}$，成立式（4.1）：
  $$c^A_{s,t}(Q):=\operatorname*{ess\,sup}_{X\in A_{s,t}}E_Q[-X\mid\mathcal F_s]=\operatorname*{ess\,sup}_{X\in L^p(\mathcal F_t)}\big(E_Q[-X\mid\mathcal F_s]-\rho^A_{s,t}(X)\big)\in L^0(\mathcal F_s;[-\infty,+\infty]).$$
  此外：
  - $(S_{\mathrm{nor}})\Rightarrow c^A_{s,t}(Q)\in[0,+\infty]$；
  - $(S_{\mathrm{nor}})+(S_{\mathrm{exp}})\Rightarrow c^A_{s,T}(P)=0$；
  - $(S_{\mathrm{nor}})+(S_{\mathrm{exp}})+(S_{\mathrm{dec}})\Rightarrow 0\le c^A_{s,t}(P)\le E[Y\mid\mathcal F_s]$，对任意 $Y\in A_{t,T}\cap L^p(\mathcal F_t)$ 成立。
hypotheses:
  - 有限期限 $T>0$，满足通常条件的滤过 $\mathbb F=(\mathcal F_t)_{t\in[0,T]}$，$0\le s\le t\le T$。
  - $p\in[1,\infty]$，$Q\in\mathcal Q^{\mathrm{ac}}_{s,t}$（$Q\ll P$ 于 $\mathcal F_t$ 且 $Q=P$ 于 $\mathcal F_s$），$dQ/dP\in L^q(\mathcal F_t)$。
hypotheses_detail: 货币型接受族 $A_{s,t}\subseteq L^p(\mathcal F_t)$ 诱导 $\rho^A_{s,t}(X)=\operatorname*{ess\,inf}\{m\in L^p(\mathcal F_s):m+X\in A_{s,t}\}$。第三条补充不等式用于保证中间区间的参考测度罚项有限（$c^A_{s,t}(P)<+\infty$）。
conclusion: 在扩展实数意义下统一了接受集支撑函数与风险度量条件凸共轭两种罚项定义。
proof_idea: 将任意头寸平移至接受集内，利用 $Q=P$ 于 $\mathcal F_s$ 使现金项移入条件期望。
proof_sketch: 对 $m\in M^X_{s,t}:=\{m\in L^p(\mathcal F_s):X+m\in A_{s,t}\}$，有 $E_Q[-X\mid\mathcal F_s]-m=E_Q[-(X+m)\mid\mathcal F_s]\le c^A_{s,t}(Q)$；反方向直接由 $A_{s,t}\subseteq A^{\rho^A}_{s,t}$ 得 $\rho^A_{s,t}(X)\le0$（$X\in A_{s,t}$）。
key_step: 反方向仅需 $\rho^A(X)\le0$ 于 $A_{s,t}$ 之上，不依赖凸性或闭性。
proof_steps:
  - source: 原文
    detail: 给出式（4.1）及参考测度 $P$ 下罚项非负、为零或有限的三条判据。
  - source: 原文
    detail: 附录 A.2 借 $X+m\in A_{s,t}$ 证明双向不等式，并用 $(S_{\mathrm{dec}})$ 推得 $c^A_{s,t}(P)\le E[Y\mid\mathcal F_s]$。
sources_of_steps:
  - arXiv:2611.35922v1
  - arXiv:2611.35922v1
relations:
  - target: flrgz2026-lemma4-2-dual
    type: used_in
    note: 识别 $c^A_{s,t}$ 为有界凸风险度量的最小罚项。
  - target: flrgz2026-prop4-4
    type: used_in
    note: 给出 $c^A_{s,T}(P)=0$ 与 $c^A_{s,t}(P)<+\infty$。
publish: true
status: published
---

## 使用边界与回读

式（4.1）本身仅表明 $c^A$ 是 $\rho^A$ 的凸共轭，并不保证 $\rho^A$ 等于其双共轭；要建立稳健对偶表示，还需凸性与 $\sigma(L^\infty,L^1)$-闭性（见引理 4.2(c)(iv)）。
