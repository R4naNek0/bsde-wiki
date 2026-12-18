---
id: hwwx2026-thm5-2
kind: result
result_scope: financial_economics
bsde_role: none
aliases:
  - 现金次可加风险
  - cash subadditive risk measures
paper: han-wang-wang-xia-2026
title: 二阶随机占优（SSD）一致现金次可加风险度量的下包络表示（Theorem 5.2）
location: Han–Wang–Wang–Xia（2026），第 5.2 节定理 5.2（thm:SSD）
source_url: https://doi.org/10.1287/moor.2022.0312
topics:
  - cash-subadditive
  - law-invariance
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
  - 概率空间 $(\Omega,\mathcal F,P)$ **无原子**。
  - $\rho:\mathcal X\to\mathbb R$ 为 $L^\infty$ 上的泛函（损失约定）。
solution:
  existence: not_applicable
  uniqueness: not_applicable
proof_links:
  - 引理 5.1
  - 引理 5.2
verification: verified_original
statement: 在无原子概率空间上，$\rho:L^\infty\to\mathbb R$ 是二阶随机占优（SSD）一致的现金次可加风险度量，当且仅当它可表示为某族分布不变、拟凸、现金次可加风险度量的极小值。
precise_statement: |-
  在无原子概率空间上，$\rho:\mathcal X\to\mathbb R$ 是 SSD 一致（即 $X\succeq_2 Y\implies\rho(X)\ge\rho(Y)$）的现金次可加风险度量，当且仅当存在一族分布不变、拟凸、现金次可加的风险度量 $\mathcal C$，使得对一切 $X\in\mathcal X$：
  $$\rho(X)=\min_{\psi\in\mathcal C}\psi(X).$$
  显式构造为 $\psi_Z(X):=\rho\bigl(Z+\sup_{t\in[0,1]}(\operatorname{ES}_t(X)-\operatorname{ES}_t(Z))\bigr)$。
hypotheses:
  - 无原子概率空间 $(\Omega,\mathcal F,P)$，$\mathcal X=L^\infty$。
hypotheses_detail: 引理 5.1 给出 $L^\infty$-连续风险度量下 SSD 一致、均值保序扩散一致、止损序一致、扩张单调与共单调最坏情形五者等价；引理 5.2 去掉了 [CMMM11, Thm. 5.1] 中的上连续性，证明拟凸 CS 风险度量的分布不变性等价于 SSD 一致性。
conclusion: 在现金次可加框架下完整推广 Mao–Wang（2020）定理 3.3；若再加上连续性，命题 5.2 给出基于可数可加测度与 $\operatorname{VaR}$ 积分的显式极小极大表示。
proof_idea: 将一般下包络中的逐点上确界 $\operatorname{ess\,sup}(X-Z)$ 替换为期望短缺差上确界 $\sup_{t\in[0,1]}(\operatorname{ES}_t(X)-\operatorname{ES}_t(Z))$，利用 $\operatorname{ES}_t$ 的凸性、分布不变性与引理 5.2 完成等价。
proof_sketch: 由 $\operatorname{ES}_t$ 刻画二阶随机占优知 $Z+m\succeq_2 X\iff m\ge\sup_{t\in[0,1]}(\operatorname{ES}_t(X)-\operatorname{ES}_t(Z))$，由此定义 $\psi_Z(X)$ 满足分布不变、拟凸、CS 且 $\psi_Z(X)\ge\rho(X)$，在 $Z=X$ 处取等号；反向由引理 5.2 证每个分布不变拟凸 CS 度量均 SSD 一致，取极小保持 SSD 一致性。
key_step: 借无原子空间的 $L^\infty$-条件期望平均逼近（引理 5.2）去掉上连续性假设，使分布不变拟凸 CS 与 SSD 一致性无条件等价。
proof_steps:
  - source: 第 5.2 节引理 5.2 与定理 5.2 证明
    detail: 证引理 5.2（分布不变拟凸 CS $\iff$ SSD 一致），再以 $\psi_Z$ 完成构造与极小包络验证。
sources_of_steps:
  - Han–Wang–Wang–Xia（2026）作者源稿，第 5.2 节
relations:
  - target: hwwx2026-thm4-1
    type: extends
    note: 将一般 CS 下包络细化至 SSD 一致与分布不变子类。
publish: true
status: published
---

## 补充说明

注：作者 `.tex` 稿定理 5.2 证明第 1627 行写作引用 `Lemma 5.2 (i)`，而引理 5.2 并无分项编号，阅读时应直接对应整条引理 5.2。若仅要求分布不变而不要求 SSD 一致，附录命题 A.2 与 A.3 改以共单调拟凸 CS 族及 $\operatorname{VaR}_t$ 上确界给出表示。
