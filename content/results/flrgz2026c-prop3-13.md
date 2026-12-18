---
id: flrgz2026c-prop3-13
kind: result
result_scope: financial_economics
aliases:
  - 风险对偶罚项
  - risk measure penalty
paper: ferrari-laeven-rosazza-gianin-zullino-2026-cocycle
title: $L^p$ 空间上的对偶表示与最小罚项（Proposition 3.13）
location: Ferrari 等（2026，余循环稿），第 3.4 节命题 3.13 及附录 A，式 (A.1)–(A.3)（当前解析稿无待核原 PDF）
source_url: https://arxiv.org/pdf/2611.34192v2
topics:
  - dynamic-risk-measures
  - cash-subadditive
  - dual-representation
goals:
  - dual_representation
  - integrability
dimension_y: not_applicable
noise: general
terminal:
  boundedness: unbounded_allowed
  integrability: lp_finite
driver:
  y:
    - not_applicable
  z:
    - not_applicable
assumptions:
  - $p\in[1,\infty)$，$\rho$ 为 $L^p$ 上局部、凸、现金次可加且归一化的动态风险度量（无需连续性假设）。
solution:
  existence: not_applicable
  uniqueness: not_applicable
proof_links:
  - 引理 3.12
  - 命题 3.4
verification: verified_original
statement: 在 $L^p$（$1\le p<\infty$）上，即使不假定任何连续性，仅在有界头寸 $L^\infty$ 上定义的最小罚项 $c_{s,t}$ 仍给出全体 $L^p(\mathcal F_t)$ 上的对偶表示，且有限罚项密度自动对 $L^p$ 头寸可积。
precise_statement: |-
  设 $p\in[1,\infty)$，$\rho$ 为 $L^p$ 上局部、凸、现金次可加且归一化的动态风险度量，$c_{s,t}$ 仍按式 (3.1) 仅在 $L^\infty(\mathcal F_t)$ 上定义。则：
  (a) 对一切 $Z\in\mathcal Z_{s,t}$ 与 $X\in L^p(\mathcal F_t)$，在事件 $\{c_{s,t}(Z)<\infty\}$ 上有 $\mathbb E[Z|X|\mid\mathcal F_s]<\infty$；
  (b) 对偶表示式 (3.2) 对一切 $X\in L^p(\mathcal F_t)$ 成立，且 $c_{s,t}$ 为最小罚项（从而最小罚项不依赖 $p$，只需在有界头寸上测试）。
hypotheses:
  - $p\in[1,\infty)$，一般滤过概率空间，$0\le s\le t$。
  - $\rho$ 在 $L^p$ 上局部、凸、现金次可加、归一化。
hypotheses_detail: 由引理 3.12（扩展 Namioka–Klee 定理），$L^p$ 上的有限值单调凸风险度量自动具有范数连续性与 Lebesgue 性质，无需额外连续性假设。
conclusion: 证明无界 $L^p$ 头寸的对偶表示仍由 $L^\infty$ 最小罚项完全决定。
proof_idea: 对 $X\in L^p(\mathcal F_t)$ 作截断 $X_k=(X\wedge k)\vee(-k)$，借一致罚项界 (A.1)–(A.3) 与引理 3.12(a) 的 Lebesgue 性质取极限 $k\to\infty$。
proof_sketch: 先证 (A.1) 说明 $c_{s,t}(Z)<\infty$ 蕴含 $Z|X|$ 条件可积；再对截断列 $X_k$ 使用 $L^\infty$ 对偶表示并通过一致罚项估计与 Lebesgue 性质完成上下界闭合。
key_step: 验证 $c_{s,t}$ 仅需在 $L^\infty$ 上测试即可控制全体 $L^p$ 头寸（这正是姊妹篇推论 5.1 得以只在 $A^m_{s,t}\cap L^\infty$ 上定义罚项的直接依据）。
proof_steps:
  - source: 附录 A 命题 3.13 证明
    detail: 借测试头寸截断证 $\mathbb E[Z|X|\mid\mathcal F_s]<\infty$ 于 $\{c_{s,t}(Z)<\infty\}$。
  - source: 附录 A 命题 3.13 证明
    detail: 用 $X_k=(X\wedge k)\vee(-k)$ 与 Lebesgue 性质将 $L^\infty$ 对偶表示延拓到 $L^p$。
sources_of_steps:
  - Ferrari 等（2026）预印本源稿，第 3.4 节与附录 A
relations:
  - target: flrgz2026c-prop3-4
    type: extends
    note: 将 $L^\infty$ 对偶表示推广至 $L^p$（$p<\infty$）且去掉连续性假设。
  - target: flrgz2026c-thm3-14
    type: used_in
    note: 保证 $L^p$ 风险度量与限制到 $L^\infty$ 共享同一最小罚项。
  - target: flrgz2026-cor5-1
    type: used_in
    note: 解释姊妹篇推论 5.1 为何只需在有界头寸上测试分层接受集罚项。
publish: true
status: published
---

## 补充说明

该命题直接回答了姊妹篇 `ferrari-laeven-rosazza-gianin-zullino-2026` 推论 5.1 中的关键技术疑问：为何 $L^p$ 空间上的罚项定义只需对 $X\in A^m_{s,t}\cap L^\infty(\mathcal F_t)$ 取上确界。
