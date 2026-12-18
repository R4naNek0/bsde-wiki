---
id: hwwx2026-thm4-1
kind: result
result_scope: financial_economics
bsde_role: none
aliases:
  - 现金次可加风险
  - cash subadditive risk measures
paper: han-wang-wang-xia-2026
title: 一般现金次可加风险度量的拟凸下包络表示（Theorem 4.1）
location: Han–Wang–Wang–Xia（2026），第 4 节定理 4.1（thm:1），式 (4.1)–(4.2)
source_url: https://doi.org/10.1287/moor.2022.0312
topics:
  - cash-subadditive
  - dual-representation
goals:
  - characterization
dimension_y: not_applicable
noise: not_applicable
terminal:
  boundedness: bounded
  integrability: l_infinity
driver:
  y:
    - not_applicable
  z:
    - not_applicable
assumptions:
  - $\rho:\mathcal X\to\mathbb R$ 为 $L^\infty$ 上的实值泛函（损失符号约定）。
solution:
  existence: not_applicable
  uniqueness: not_applicable
proof_links:
  - 引理 4.1
verification: verified_original
statement: 泛函 $\rho:L^\infty\to\mathbb R$ 是现金次可加风险度量，当且仅当它可表示为某族拟凸现金次可加风险度量的逐点极小值（且极小值可达）。
precise_statement: |-
  泛函 $\rho:\mathcal X\to\mathbb R$ 是现金次可加风险度量，当且仅当存在一族拟凸、现金次可加风险度量 $\mathcal C$，使得对任意 $X\in\mathcal X$：
  $$\rho(X)=\min_{\psi\in\mathcal C}\psi(X).$$
  具体地，可取 $\mathcal C=\{\rho_Z:Z\in\mathcal X\}$，其中 $\rho_Z(X):=\rho(Z+\operatorname{ess\,sup}(X-Z))$，且最大表示族为 $\{\psi\text{ 拟凸 CS}:\psi\ge\rho\}$（式 (4.2)）。
hypotheses:
  - 静态概率空间 $(\Omega,\mathcal F,P)$，$\mathcal X=L^\infty$（无需无原子性，无需额外连续性）。
hypotheses_detail: 注 4.1 指出，若去掉现金次可加性，同一构造说明任意单调泛函均为拟凸风险度量的极小值。
conclusion: 完全摆脱凸性与拟凸性，给出全部现金次可加风险度量的通用拟凸下包络结构。
proof_idea: 借引理 4.1 构造 $\rho_Z(X)=\rho(Z+\operatorname{ess\,sup}(X-Z))$，验证其满足单调性、拟凸性与 CS，并在 $Z=X$ 处取到最小值。
proof_sketch: 充分性由拟凸 CS 族取下确界保持单调与 CS 立得；必要性取 $\rho_Z(X)=\rho(Z+\operatorname{ess\,sup}(X-Z))$，利用 $\operatorname{ess\,sup}$ 的凸性与平移不变性直接验证 $\rho_Z$ 拟凸且 CS，再由引理 4.1 得 $\rho(X)=\min_Z\rho_Z(X)$。
key_step: 用本质上确界偏移 $Z+\operatorname{ess\,sup}(X-Z)$ 自动制造拟凸包络分支 $\rho_Z$，无需任何凸分析分离定理。
proof_steps:
  - source: 第 4 节引理 4.1 与定理 4.1 证明
    detail: 证 $\rho(X)=\min_Z\rho_Z(X)$ 并逐项验证每个 $\rho_Z$ 拟凸、单调且现金次可加。
sources_of_steps:
  - Han–Wang–Wang–Xia（2026）作者源稿，第 4 节
relations:
  - target: hwwx2026-prop4-1
    type: used_in
    note: 与 [CMMM11, Thm. 3.1] 结合立即导出极小极大数值对偶表示。
  - target: hwwx2026-thm5-1
    type: compared_with
    note: 附加归一化与拟星形性后，须改用接受集凸包构造以保持归一化。
publish: true
status: published
---

## 补充说明

附录命题 A.1 表明，当 $\rho$ 满足现金可加性时，本定理的同一套引理 4.1 构造立即还原 Jia–Xia–Zhao（2020）定理 3.1：$\rho(X)=\min_{Z\in\mathcal A_\rho}\operatorname{ess\,sup}(X-Z)$。
