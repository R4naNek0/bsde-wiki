---
id: flrgz2026-thm5-5
kind: result
result_scope: financial_economics
aliases:
  - 动态风险价值
  - dynamic value at risk
paper: ferrari-laeven-rosazza-gianin-zullino-2026
title: 动态 VaR 与 CVaR 的时间一致上界必为最坏情形风险度量（Theorem 5.5）
location: Ferrari 等（arXiv:2611.35922v1），定理 5.5
source_url: https://arxiv.org/pdf/2611.35922v1
topics:
  - dynamic-risk-measures
  - time-consistency
  - var-cvar
goals:
  - application
  - characterization
dimension_y: not_applicable
noise: brownian
terminal:
  boundedness: bounded
  integrability: l_infinity
driver:
  y:
    - not_applicable
  z:
    - not_applicable
assumptions:
  - $\alpha\in(0,1)$，$\rho$ 为 $L^\infty$ 上归一化、时间一致、现金可加的动态风险度量（即适定且单调）。
  - 对一切 $s\in[0,T]$ 与 $X\in L^\infty(\mathcal F_T)$，满足式（5.3）：$\rho_{s,T}(X)\ge\operatorname{VaR}^\alpha_{s,T}(X)$。
solution:
  existence: not_applicable
  uniqueness: not_applicable
proof_links:
  - 引理 B.1
verification: verified_original
statement: 在连续鞅滤过下，任何控制动态 $\operatorname{VaR}_\alpha$（或 $\operatorname{CVaR}_\alpha$）的归一化、时间一致、现金可加动态风险度量，必退化为条件最坏情形风险度量。
precise_statement: |-
  在所列条件下，对一切 $0\le s\le t\le T$ 与 $X\in L^\infty(\mathcal F_t)$ 成立式（5.4）：
  $$\rho_{s,t}(X)=\operatorname*{ess\,sup}(-X\mid\mathcal F_s):=\operatorname*{ess\,inf}\{Y\in L^\infty(\mathcal F_s):Y\ge-X\}.$$
  特别地，将式（5.3）中的 $\operatorname{VaR}^\alpha$ 替换为 $\operatorname{CVaR}^\alpha$ 时结论依然成立，且动态 $\operatorname{VaR}_\alpha$ 与 $\operatorname{CVaR}_\alpha$ 均不能被任何归一化现金可加 BSDE 诱导风险度量所控制。
hypotheses:
  - 有限期限 $T>0$，满足通常条件的 $d$ 维布朗运动增广自然滤过 $\mathbb F=(\mathcal F_t)_{t\in[0,T]}$（证明仅需 $\mathcal F_0$ 平凡且所有 $\mathbb F$-鞅连续）。
  - $\alpha\in(0,1)$，$\rho$ 为 $L^\infty$ 上归一化、时间一致、现金可加的动态风险度量，且满足式（5.3）。
hypotheses_detail: $\operatorname{VaR}^\alpha_{s,T}(X)=\operatorname*{ess\,inf}\{m\in L^\infty(\mathcal F_s):P(m+X<0\mid\mathcal F_s)\le\alpha\}$。本定理不要求 $\rho$ 凸或上连续，也不要求任何 BSDE 假设。
conclusion: 在连续鞅滤过中，不存在非平凡的时间一致现金可加动态风险度量（尤其是 BSDE 诱导风险度量）能够从上方控制动态 $\operatorname{VaR}_\alpha$ 或 $\operatorname{CVaR}_\alpha$。
proof_idea: 将结论归约到式（5.6）：对任意 $b>0$ 与正概率事件 $A\in\mathcal F_T$ 均有全额计提 $\rho_{0,T}(-b1_A)=b$；再对连续鞅 $M_u=P(A\mid\mathcal F_u)$ 的触发阈值 $x\in(0,1)$ 做几何递降归纳。
proof_sketch: 令 $R_u=\rho_{u,T}(-b1_A)$、$M_u=P(A\mid\mathcal F_u)$。基例：对任取的初始阈值 $x_0\in(\alpha,1)$，由式（5.3）与（5.5）得在 $\{M_s\ge x_0\}$ 上 $R_s=b$。归纳步：固定 $x\in(0,1)$、$\beta=(1+\alpha)/2\in(\alpha,1)$，令 $x^\prime=\beta x$，选 $y\in(x,\min(1,x^\prime/\alpha))$；在 $\{x^\prime\le M_s\le x\}$ 上，由连续鞅的可选抽样定理得 $P(\sup_{u\in[s,T]}M_u>x\mid\mathcal F_s)\ge M_s/y\ge x^\prime/y>\alpha$。
key_step: 利用连续路径与二进网格 $\pi_n$ 上的首达有限值停时 $\tau_n$，调用引理 B.1 的停时递归与式（5.3）、（5.5），将全额计提阈值由 $x$ 降至 $\beta x$；迭代 $\beta^k x_0\to0$ 即覆盖全部 $\{M_s>0\}$，特别得 $s=0$ 处的 $\rho_{0,T}(-b1_A)=b$。
proof_steps:
  - source: 原文（Step 1–2）
    detail: 归约至证式（5.6）$\rho_{0,T}(-b1_A)=b$，并由式（5.5）建立初始阈值 $x_0\in(\alpha,1)$ 的归纳基例。
  - source: 原文（Step 3）
    detail: 在二进网格上定义有限值停时 $\tau_n$，结合引理 B.1 与连续鞅可选抽样证明式（5.8）及归纳步 $(L_x)\Rightarrow(L_{\beta x})$。
sources_of_steps:
  - arXiv:2611.35922v1
  - arXiv:2611.35922v1
relations:
  - target: flrgz2026-lemmab-1
    type: requires
    note: 对二进网格上的有限值停时 $\tau_n$ 提供非线性可选抽样递归等式。
  - target: flrgz2026-prop5-4
    type: compared_with
    note: 命题 5.4 指出 $\operatorname{VaR}_\alpha$ 本身违反 $(S_{\mathrm{dec}})$，本定理进一步排除任何非平凡时间一致上界。
  - target: flrgz2026-prop5-4-cvar
    type: compared_with
    note: 由 $\operatorname{CVaR}^\alpha\ge\operatorname{VaR}^\alpha$ 直接涵盖 $\operatorname{CVaR}_\alpha$ 情形。
publish: true
status: published
---

## 使用边界与回读

注 5.7 指出：取 $A=\{z\cdot W_T>0\}$（$z\ne0$），最坏情形风险度量对 $-1_A$ 在 $t<T$ 时恒等于 $1$ 而到期突变为 $1_A$，不存在连续修正，故不能由 BSDE 诱导。此外，本证明本质依赖**所有鞅路径连续**；在离散时间或带跳滤过中，鞅 $M$ 可能跳过阈值，此时一步复合 $\operatorname{VaR}_\alpha$/$\operatorname{CVaR}_\alpha$ 可构造出非最坏情形的时间一致上界。
