---
id: flrgz2026c-lemma3-5
kind: result
result_scope: analysis_pde
aliases:
  - 弱紧性
  - weak compactness
paper: ferrari-laeven-rosazza-gianin-zullino-2026-cocycle
title: 罚项次水平集的弱紧性（Lemma 3.5）
location: Ferrari 等（2026，余循环稿），第 3.1 节引理 3.5（当前解析稿无待核原 PDF）
source_url: https://arxiv.org/pdf/2611.34192v2
topics:
  - dynamic-risk-measures
  - cash-subadditive
  - dual-representation
goals:
  - integrability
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
  - $\rho$ 为 $L^\infty$ 上局部、凸、现金次可加、归一化动态风险度量。
  - 前句需上连续性；弱紧性结论需下连续性（continuity from below）。
solution:
  existence: not_applicable
  uniqueness: not_applicable
proof_links:
  - 命题 3.4
  - Dunford–Pettis 定理
verification: verified_original
statement: 在上连续性下期望罚项 $Z\mapsto\mathbb E[c_{s,t}(Z)]$ 凸且 $\sigma(L^1,L^\infty)$-下半连续；若再满足下连续性，则其次水平集 $K^\kappa_{s,t}$ 是凸且 $\sigma(L^1,L^\infty)$-弱紧的。
precise_statement: |-
  在上连续性下，泛函 $Z\mapsto\mathbb E[c_{s,t}(Z)]$ 在 $\mathcal Z_{s,t}$ 上凸且 $\sigma(L^1,L^\infty)$-下半连续。若 $\rho_{s,t}$ 进一步满足下连续性，则对任意 $\kappa\ge 0$，次水平集
  $$K^\kappa_{s,t}:=\bigl\{Z\in\mathcal Z_{s,t}:\mathbb E[c_{s,t}(Z)]\le\kappa\bigr\}$$
  是凸且 $\sigma(L^1,L^\infty)$-紧的。
hypotheses:
  - $\rho$ 在 $L^\infty$ 上局部、凸、现金次可加、归一化。
  - 下连续性（在 $L^\infty$ 上蕴含上连续性）。
hypotheses_detail: 下连续性指 $X_n\uparrow X$ 蕴含 $\rho_{s,t}(X_n)\downarrow\rho_{s,t}(X)$ a.s.。
conclusion: 为 Fan 极小极大定理与 Eberlein–Šmulian 抽弱收敛子列提供必需的弱紧性。
proof_idea: 通过式 (3.4) 将 $\mathbb E[c_{s,t}(Z)]$ 表为弱连续仿射泛函的上确界，再用测试头寸 $X=-\lambda\mathbf 1_{B_n}$、Borel–Cantelli 与 Dunford–Pettis 定理证一致可积性。
proof_sketch: 由引理 3.2(a) 与式 (3.4) 得 $K^\kappa_{s,t}$ 凸且 $\sigma(L^1,L^\infty)$-闭；反证一致可积性失败时，取测度递减事件 $B_n$ 与测试头寸 $-\lambda\mathbf 1_{B_n}$，利用下连续性与 Borel–Cantelli 导出与 $\mathbb E[c_{s,t}(Z)]\le\kappa$ 的矛盾。
key_step: 用下连续性控制 $\mathbb E[\rho_{s,t}(-\lambda\mathbf 1_{B_n})]\to 0$，从而借 Dunford–Pettis 导出 $K^\kappa_{s,t}$ 的弱紧性。
proof_steps:
  - source: 第 3.1 节引理 3.5 证明
    detail: 由式 (3.4) 推出凸性与 $\sigma(L^1,L^\infty)$-下半连续性，故 $K^\kappa_{s,t}$ 凸且弱闭。
  - source: 第 3.1 节引理 3.5 证明
    detail: 用测试头寸 $-\lambda\mathbf 1_{B_n}$ 与下连续性证 $K^\kappa_{s,t}$ 一致可积，调用 Dunford–Pettis 得弱紧。
sources_of_steps:
  - Ferrari 等（2026）预印本源稿，第 3.1 节
relations:
  - target: flrgz2026c-prop3-4
    type: requires
    note: 使用期望恒等式 (3.4)。
  - target: flrgz2026c-thm3-10
    type: used_in
    note: 在 Fan 极小极大交换与 Eberlein–Šmulian 取极限两步均依赖 $K^\kappa_{s,u}$ 弱紧性。
publish: true
status: published
---

## 补充说明

若仅具上连续性而无下连续性，$K^\kappa_{s,t}$ 仅弱闭未必弱紧，这正是定理 3.10(c) 必须额外要求下连续性的根源。
