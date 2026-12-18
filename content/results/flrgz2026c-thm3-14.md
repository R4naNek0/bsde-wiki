---
id: flrgz2026c-thm3-14
kind: result
result_scope: financial_economics
aliases:
  - 时间一致风险
  - risk measure time consistency
paper: ferrari-laeven-rosazza-gianin-zullino-2026-cocycle
title: $L^p$ 空间时间一致性与下确界余循环性质等价（Theorem 3.14）
location: Ferrari 等（arXiv:2611.34192v2），第 3.4 节定理 3.14（原参考卡已核定理 3.14(b) 位于 v2；其余位置按解析稿第 3.4 节核对）
source_url: https://arxiv.org/pdf/2611.34192v2
topics:
  - dynamic-risk-measures
  - cash-subadditive
  - infimal-cocycle
  - time-consistency
  - dual-representation
goals:
  - characterization
  - dual_representation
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
  - $p\in[1,\infty)$，$\rho$ 为 $L^p$ 上局部、凸、现金次可加且归一化的动态风险度量（无连续性假设）。
solution:
  existence: not_applicable
  uniqueness: not_applicable
proof_links:
  - 引理 3.12
  - 命题 3.13
  - 定理 3.10
verification: verified_original
statement: 对 $L^p$（$1\le p<\infty$）上任意局部、凸、现金次可加且归一化的动态风险度量，无需任何连续性假设，时间一致性等价于最小罚项满足下确界余循环性质 `(IC)` 且本质下确界可达。
precise_statement: |-
  设 $p\in[1,\infty)$，$\rho$ 为 $L^p$ 上局部、凸、现金次可加且归一化的动态风险度量。
  (a) 若 $\rho$ 时间一致，则最小罚项满足次余循环不等式 (3.6)；
  (b) $\rho$ 时间一致当且仅当最小罚项 $c_{s,t}$ 满足下确界余循环性质 `(IC)`，且此时对每个 $Z\in\mathcal Z_{s,t}$，`(IC)` 中的本质下确界均可达。
hypotheses:
  - $p\in[1,\infty)$，一般滤过概率空间 $(\Omega,\mathcal F,\mathbb F,\mathbb P)$，$0\le s\le u\le t$。
  - $\rho$ 在 $L^p$ 上局部、凸、现金次可加、归一化。
hypotheses_detail: 相比定理 3.10 完全去掉了连续性假设；注意仅适用于有限 $p\in[1,\infty)$，不包含 $p=\infty$。
conclusion: 给出 $L^p$（$1\le p<\infty$）上现金次可加动态风险度量时间一致性的无附加连续性充要刻画与可达性。
proof_idea: 证明 $\rho$ 在 $L^p$ 上时间一致当且仅当其限制 $\tilde\rho$ 在 $L^\infty$ 上时间一致，然后调用定理 3.10(a),(c)。
proof_sketch: 由引理 3.12，$\rho$ 具 Lebesgue 性质且 $\tilde\rho$ 在 $L^\infty$ 上自动上下连续。对任意 $X\in L^p(\mathcal F_t)$ 取截断 $X_k=(X\wedge k)\vee(-k)$，由 $|\rho_{u,t}(X_k)|\le k$ 与控制收敛知 $\rho_{u,t}(X_k)\to\rho_{u,t}(X)$ 且被 $L^p$ 函数控制，再由 Lebesgue 性质推出 $\rho_{s,u}(-\rho_{u,t}(X_k))\to\rho_{s,u}(-\rho_{u,t}(X))$，从而将时间一致性归约至 $\tilde\rho$ 并应用定理 3.10。
key_step: 用 $L^p$ 的 Lebesgue 性质和双向截断把 $L^p$ 上的时间一致性无损降回 $L^\infty$ 上的下连续情形。
proof_steps:
  - source: 第 3.4 节引理 3.12 与定理 3.14 证明
    detail: 证明 $\rho$ 具 Lebesgue 性质且限制 $\tilde\rho$ 自动满足定理 3.10(c) 的全部条件。
  - source: 第 3.4 节定理 3.14 证明
    detail: 通过截断 $X_k$ 证明 $\rho$ 时间一致 $\iff$ $\tilde\rho$ 时间一致，套用定理 3.10 完证。
sources_of_steps:
  - Ferrari 等（2026）预印本源稿，第 3.4 节
  - arXiv:2611.34192v2，定理 3.14(b)
relations:
  - target: flrgz2026c-thm3-10
    type: requires
    note: 在限制风险度量 $\tilde\rho$ 上直接调用 $L^\infty$ 空间主定理。
  - target: flrgz2026c-prop3-13
    type: requires
    note: 确保 $\rho$ 与 $\tilde\rho$ 具有相同的最小罚项 $c_{s,t}$。
  - target: flrgz2026-cor5-1
    type: used_in
    note: 被姊妹篇推论 5.1 直接调用以连接分层接受集层分解与 `(IC)`。
publish: true
status: published
---

## 补充说明

本定理是姊妹篇 `ferrari-laeven-rosazza-gianin-zullino-2026` 推论 5.1 的直接上游依据（已由原参考卡核对 arXiv:2611.34192v2 定理 3.14(b)）。
