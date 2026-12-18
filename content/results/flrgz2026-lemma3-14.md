---
id: flrgz2026-lemma3-14
kind: result
result_scope: financial_economics
aliases:
  - 风险与接受族
  - acceptance family and risk functional
paper: ferrari-laeven-rosazza-gianin-zullino-2026
title: 受控风险泛函在 Lᵖ 与 L² 之间的延拓与回传（Lemma 3.14）
location: Ferrari 等（arXiv:2611.35922v1），引理 3.14
source_url: https://arxiv.org/pdf/2611.35922v1
topics:
  - dynamic-risk-measures
  - acceptance-sets
  - lipschitz-bsde
goals:
  - stability
dimension_y: scalar
noise: brownian
terminal:
  boundedness: unbounded_allowed
  integrability: lp_gt_one
driver:
  y:
    - lipschitz
  z:
    - lipschitz
assumptions:
  - $p\in(1,\infty]$，$\mu>0$，$\rho$ 为 $L^p$ 上归一化、局部、时间一致且满足带常数 $\mu$ 的受控条件 `(Dom)` 的动态风险泛函。
solution:
  existence: not_applicable
  uniqueness: not_applicable
proof_links: []
verification: verified_original
statement: 满足受控条件的动态风险泛函在任意 $L^{p^\prime}$ 范数下 Lipschitz 连续，从而可唯一转移到 $L^2$ 空间，并在求得 BSDE 表示后无损回传至原 $L^p$ 空间。
precise_statement: |-
  1. 对每个 $p^\prime\in(1,\infty]$，存在常数 $C=C(p^\prime,\mu,T)>0$，使对一切 $0\le s\le t\le T$ 及满足 $X-X^\prime\in L^{p^\prime}(\mathcal F_t)$ 的 $X,X^\prime\in L^p(\mathcal F_t)$ 成立式（3.6）：
  $$\|\rho_{s,t}(X)-\rho_{s,t}(X^\prime)\|_{L^{p^\prime}}\le 2C\|X-X^\prime\|_{L^{p^\prime}}.$$
  2. 存在唯一的 $L^2$ 空间动态风险泛函 $\bar\rho$，使每个 $\bar\rho_{s,t}:L^2(\mathcal F_t)\to L^2(\mathcal F_s)$ 为 $L^2$-连续且在 $L^p(\mathcal F_t)\cap L^2(\mathcal F_t)$ 上与 $\rho_{s,t}$ 一致；$\bar\rho$ 仍保持单调性、归一化、局部性、时间一致性、$\bar\rho_{t,t}(X)=-X$、带常数 $\mu$ 的 `(Dom)`，以及 $\rho$ 原有的凸性。
  3. 若对某 $\mu$-Lipschitz 生成元 $g$ 在 $L^2$ 上有 $\bar\rho=\rho^g$，则在 $L^p$ 上亦有 $\rho=\rho^g$。
hypotheses:
  - 有限期限 $T>0$，满足通常条件的 $d$ 维布朗运动增广自然滤过 $\mathbb F=(\mathcal F_t)_{t\in[0,T]}$，$0\le s\le u\le t\le T$。
  - $p\in(1,\infty]$，$\mu>0$，$\rho$ 在 $L^p$ 上归一化、局部、时间一致且满足带常数 $\mu$ 的 `(Dom)`。
hypotheses_detail: 受控条件 `(Dom)` 为 $\rho_{s,t}(X)\le\rho_{s,t}(X^\prime)+\rho^{\bullet,\mu}_{s,t}(X-X^\prime)$（式 3.3），基准生成元为 $g^{\bullet,\mu}(y,z)=\mu(|y|+|z|)$。本引理是把一般 $p\in(1,\infty]$ 归约到 Peng（2005）所要求的 $p=2$ 框架的核心桥梁。
conclusion: 打通 $p\ne2$ 与 $L^2$ 表示定理之间的空间转换与回传。
proof_idea: 先由双侧受控估计（3.4）与 BSDE 稳定性 (F2) 得到 $L^{p^\prime}$-Lipschitz 估计，再用截断逼近传递全部结构性质。
proof_sketch: 对 $X\in L^2(\mathcal F_t)$ 取截断 $T_k(X)=(X\wedge k)\vee(-k)\in L^\infty(\mathcal F_t)$，则 $T_k(X)\to X$ 于 $L^2$。令 $\bar\rho_{s,t}(X)=L^2\text{-}\lim_k\rho_{s,t}(T_k(X))$，借外层 $L^2$-连续性传递时间一致性。
key_step: $p\in(1,2]$ 时 $\bar\rho$ 恰为 $\rho$ 在 $L^2$ 上的限制（回传靠 $L^2$ 在 $L^p$ 中的稠密性与 (3.6)）；$p\in(2,\infty]$ 时 $\bar\rho$ 为由稠密性得到的唯一 $L^2$-连续延拓。
proof_steps:
  - source: 原文
    detail: 结合式（3.4）与 (F1)–(F2) 证明式（3.6），给出 $L^2$ 范数下的 Lipschitz 连续性。
  - source: 原文
    detail: 利用截断序列 $T_k(X)$ 逐项将单调性、局部性、受控条件、凸性与时间一致性传递至 $\bar\rho$，并分 $p\ge2$ 与 $p<2$ 两种情形证回传。
sources_of_steps:
  - arXiv:2611.35922v1
relations:
  - target: flrgz2026-thm3-12
    type: used_in
    note: 将一般 $p\in(1,\infty]$ 归约至 Peng 定理 3.1 的 $L^2$ 定义域。
  - target: flrgz2026-thm3-12-limit
    type: used_in
    note: 使 $p=\infty$ 时可通过 $L^2$ 延拓 $\bar\rho$ 代入无界布朗增量测试头寸。
publish: true
status: published
---

## 使用边界与回读

注意此处的唯一性指 **$L^2$-连续延拓的唯一性**。当 $p=\infty$ 时，并非以 $L^\infty$ 范数逼近无界变量，而是利用 $L^\infty$ 在 $L^2$ 中的稠密性与 $L^2$-Lipschitz 估计（3.6）构造延拓。
