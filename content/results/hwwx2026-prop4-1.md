---
id: hwwx2026-prop4-1
kind: result
result_scope: financial_economics
bsde_role: none
aliases:
  - 现金次可加风险
  - cash subadditive risk measures
paper: han-wang-wang-xia-2026
title: 现金次可加风险度量的极小极大数值表示（Proposition 4.1）
location: Han–Wang–Wang–Xia（2026），第 4 节命题 4.1（prop:class）
source_url: https://doi.org/10.1287/moor.2022.0312
topics:
  - cash-subadditive
  - dual-representation
goals:
  - dual_representation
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
  - $\rho:\mathcal X\to\mathbb R$ 为 $L^\infty$ 上的泛函，$\mathcal M_f$ 为关于 $P$ 绝对连续的有限可加概率测度集。
solution:
  existence: not_applicable
  uniqueness: not_applicable
proof_links:
  - 定理 4.1
verification: verified_original
statement: 泛函 $\rho:L^\infty\to\mathbb R$ 为现金次可加风险度量，当且仅当它具极小极大对偶表示 $\min_{R\in\mathcal R}\max_{Q\in\mathcal M_f}R(\mathbb E_Q[X],Q)$。
precise_statement: |-
  泛函 $\rho:\mathcal X\to\mathbb R$ 是现金次可加风险度量，当且仅当存在一族函数 $\mathcal R$（其中每个 $R:\mathbb R\times\mathcal M_f\to\mathbb R$ 关于第一变元上半连续、拟凹、递增且 $1$-利普希茨连续），使得对一切 $X\in\mathcal X$：
  $$\rho(X)=\min_{R\in\mathcal R}\max_{Q\in\mathcal M_f}R\bigl(\mathbb E_Q[X],Q\bigr).$$
hypotheses:
  - 静态概率空间 $(\Omega,\mathcal F,P)$，$\mathcal X=L^\infty$。
hypotheses_detail: 若未假定上连续性，对偶测度空间为有限可加概率集 $\mathcal M_f$；在无原子空间且 SSD 一致与上连续条件下，命题 5.2 进一步将测度集收紧为可数可加概率集 $\mathcal M$ 并写成 $\operatorname{VaR}$ 积分形式。
conclusion: 将非拟凸现金次可加风险度量完整接入概率测度与拟凹得分函数 $R$ 的极小极大对偶框架。
proof_idea: 将定理 4.1 中的每支拟凸 CS 风险度量 $\psi\in\mathcal C$ 直接代入 [CMMM11, Thm. 3.1] 的极大表示。
proof_sketch: 由定理 4.1 得 $\rho=\min_{\psi\in\mathcal C}\psi$，再对每个拟凸 CS 度量 $\psi$ 应用 [CMMM11, Thm. 3.1] 写为 $\max_{Q\in\mathcal M_f}R_\psi(\mathbb E_Q[X],Q)$ 即得。
key_step: 将定理 4.1 的几何下包络与 [CMMM11] 的拟凸对偶定理串联，一步跨越拟凸性障碍。
proof_steps:
  - source: 第 4 节命题 4.1
    detail: 结合定理 4.1 与 [CMMM11, Thm. 3.1] 完成充要性证明。
sources_of_steps:
  - Han–Wang–Wang–Xia（2026）作者源稿，第 4 节
relations:
  - target: hwwx2026-thm4-1
    type: requires
    note: 提供拟凸 CS 下包络分解。
publish: true
status: published
---

## 补充说明

与凸现金次可加情形的线性加性罚项表示（如 El Karoui–Ravanelli 2009、Ferrari 等 2026）不同，拟凸与非拟凸情形中测度与期望之间通过一般的 $1$-利普希茨拟凹函数 $R(\mathbb E_Q[X],Q)$ 耦合。
