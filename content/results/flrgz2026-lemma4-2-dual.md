---
id: flrgz2026-lemma4-2-dual
kind: result
result_scope: financial_economics
aliases:
  - 风险对偶罚项
  - risk measure penalty
paper: ferrari-laeven-rosazza-gianin-zullino-2026
title: L∞ 凸风险度量的等价测度对偶表示与最小罚项（Lemma 4.2(c)(iv)）
location: Ferrari 等（arXiv:2611.35922v1），引理 4.2(c)(iv)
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
  boundedness: bounded
  integrability: l_infinity
driver:
  y:
    - not_applicable
  z:
    - not_applicable
assumptions:
  - $p=\infty$，货币型接受族 $A$ 在 $L^\infty$ 中满足单调性 $(S_{\mathrm{mon}})$、归一化 $(S_{\mathrm{nor}})$、$\sigma(L^\infty,L^1)$-闭性 $(S_{\mathrm{cl}})$、局部性 $(S_{\mathrm{loc}})$、凸性 $(S_{\mathrm{cx}})$，且 $c^A_{s,t}(P)<+\infty$。
solution:
  existence: not_applicable
  uniqueness: not_applicable
proof_links:
  - 引理 4.1
verification: verified_original
statement: 在有界空间 $L^\infty$ 上，当参考测度罚项有限时，诱导动态凸风险度量可在等价概率测度族 $\mathcal Q_{s,t}$ 上作稳健对偶表示，且 $c^A_{s,t}$ 为其最小罚项。
precise_statement: |-
  记 $c^A_{s,t}(Q):=\operatorname*{ess\,sup}_{U\in A_{s,t}}E_Q[-U\mid\mathcal F_s]$。在所列条件下，$\rho^A$ 为归一化、局部、条件凸且上连续的现金可加动态风险度量，满足 $\|\rho^A_{s,t}(X)\|_{L^\infty}\le\|X\|_{L^\infty}$；进一步 $c^A_{s,t}$ 限制在 $\mathcal Q_{s,t}$ 上是 $\rho^A_{s,t}$ 的最小罚项，即对一切 $X\in L^\infty(\mathcal F_t)$ 成立式（4.2）：
  $$\rho^A_{s,t}(X)=\operatorname*{ess\,sup}_{Q\in\mathcal Q_{s,t}}\big\{E_Q[-X\mid\mathcal F_s]-c^A_{s,t}(Q)\big\},$$
  且对任何给出同一表示的罚项 $\alpha:\mathcal Q_{s,t}\to L^0(\mathcal F_s;[0,+\infty])$，均有 $c^A_{s,t}(Q)\le\alpha(Q)$ $P$-a.s.。
hypotheses:
  - 有限期限 $T>0$，满足通常条件的滤过 $\mathbb F=(\mathcal F_t)_{t\in[0,T]}$，$0\le s\le t\le T$。
  - $p=\infty$，$A$ 为 $L^\infty$ 中的货币型接受族，满足 $(S_{\mathrm{mon}})$、$(S_{\mathrm{nor}})$、$(S_{\mathrm{cl}})$、$(S_{\mathrm{loc}})$、$(S_{\mathrm{cx}})$ 与 $c^A_{s,t}(P)<+\infty$。
hypotheses_detail: 货币型接受族 $A_{s,t}\subseteq L^\infty(\mathcal F_t)$ 诱导 $\rho^A_{s,t}(X)=\operatorname*{ess\,inf}\{m\in L^\infty(\mathcal F_s):m+X\in A_{s,t}\}$。$\mathcal Q_{s,t}$ 表示在 $\mathcal F_t$ 上与 $P$ 等价且在 $\mathcal F_s$ 上等于 $P$ 的概率测度族（本引理对一般滤过成立，不依赖布朗运动或 Girsanov 核）。
conclusion: 给出等价测度族 $\mathcal Q_{s,t}$ 上的最小罚项对偶表示，但不声称本质上确界可达。
proof_idea: 先由 $(S_{\mathrm{mon}})+(S_{\mathrm{nor}})$ 得 1-Lipschitz 性与局部性，再依次推出条件凸性与上连续性，最后结合 [DS05] 定理 1 与 [FP06] 引理 3.5 从 $\mathcal Q^{\mathrm{ac}}_{s,t}$ 缩至 $\mathcal Q_{s,t}$。
proof_sketch: 若 $X_n\downarrow X$ 于 $L^\infty(\mathcal F_t)$ 且 $\rho^A_{s,t}(X_n)\uparrow R\le\rho^A_{s,t}(X)$，则 $X_n+R\in A_{s,t}$；由弱星闭性得 $X+R\in A_{s,t}$，即 $\rho^A_{s,t}(X)\le R$，证得上连续性。
key_step: 条件 $c^A_{s,t}(P)<+\infty$ 保证可调用 [FP06] 引理 3.5 将对偶集由绝对连续测度 $\mathcal Q^{\mathrm{ac}}_{s,t}$ 收紧为等价测度 $\mathcal Q_{s,t}$。
proof_steps:
  - source: 原文
    detail: 陈述 $p=\infty$ 下条件凸性、条件正齐次性、上连续性与等价测度对偶式（4.2）。
  - source: 原文
    detail: 附录 A.2 先由 [DS05] 得 $\mathcal Q^{\mathrm{ac}}_{s,t}$ 表示，再借 $c^A_{s,t}(P)<+\infty$ 与 [FP06] 引理 3.5 缩至 $\mathcal Q_{s,t}$，最小性由式（4.1）给出。
sources_of_steps:
  - arXiv:2611.35922v1
  - arXiv:2611.35922v1
relations:
  - target: flrgz2026-lemma4-1
    type: requires
    note: 提供最小罚项的凸共轭恒等式（4.1）。
  - target: flrgz2026-lemma4-2
    type: requires
    note: 确立 $A=A^{\rho^A}$ 以证上连续性。
  - target: flrgz2026-prop4-4
    type: used_in
    note: 进一步将最小罚项 $c^A_{s,t}(Q)$ 表示为 Girsanov 核的时间积分。
publish: true
status: published
---

## 使用边界与回读

原文明确区分了绝对连续测度族 $\mathcal Q^{\mathrm{ac}}_{s,t}$ 与等价测度族 $\mathcal Q_{s,t}$：仅在 $c^A_{s,t}(P)<+\infty$ 时，本质上确界才可限制到等价测度族 $\mathcal Q_{s,t}$。上连续性（Fatou 性质）指 $X_n\downarrow X$ $P$-a.s. 蕴含 $\rho^A_{s,t}(X_n)\uparrow\rho^A_{s,t}(X)$。
