---
id: flrgz2026-cor5-2
kind: result
result_scope: financial_economics
bsde_role: instantiated
aliases:
  - 接受集与风险表示
  - BSDE risk representation
paper: ferrari-laeven-rosazza-gianin-zullino-2026
title: 分布不变的 Lipschitz 货币型接受族分类（Corollary 5.2(i)）
location: Ferrari 等（arXiv:2611.35922v1），推论 5.2(i)
source_url: https://arxiv.org/pdf/2611.35922v1
topics:
  - dynamic-risk-measures
  - acceptance-sets
  - law-invariance
  - lipschitz-bsde
goals:
  - application
  - characterization
dimension_y: scalar
noise: brownian
terminal:
  boundedness: unbounded_allowed
  integrability: lp_gt_one
driver:
  y:
    - none
  z:
    - lipschitz
assumptions:
  - $p\in(1,\infty]$，$\mu>0$，$A$ 为 $L^p$ 中正则且满足货币型 Lipschitz 支配 $(S_{\mathrm{Lip}})$ 的货币型接受族。
solution:
  existence: not_applicable
  uniqueness: not_applicable
proof_links:
  - 定理 4.7
verification: verified_original
statement: 对满足 Lipschitz 支配的正则货币型接受族，全期接受集 $A_{0,T}$ 的分布不变性迫使生成元恒为零，即整族必退化为条件期望族 $A^E$。
precise_statement: 在所列条件下，以下三项等价：(a) $A_{0,T}$ 分布不变；(b) 对一切 $0\le s\le t\le T$，$A_{s,t}$ 为 $\mathcal F_s$-条件分布不变；(c) $A=A^E$，其中 $A^E_{s,t}:=\{X\in L^p(\mathcal F_t):E[X\mid\mathcal F_s]\ge0\}$。
hypotheses:
  - 有限期限 $T>0$，满足通常条件的 $d$ 维布朗运动增广自然滤过 $\mathbb F=(\mathcal F_t)_{t\in[0,T]}$（$\mathcal F_0$ 平凡）。
  - $p\in(1,\infty]$，$\mu>0$，$A$ 为 $L^p$ 中正则且满足 $(S_{\mathrm{Lip}})$ 的货币型接受族。
hypotheses_detail: 集合 $C\subseteq L^p(\mathcal F_t)$ 称为 $\mathcal F_s$-条件分布不变，是指若 $X\in C$ 且 $\operatorname{Law}(X\mid\mathcal F_s)=\operatorname{Law}(Y\mid\mathcal F_s)$ 则 $Y\in C$；当 $s=0$ 时退化为普通分布不变性。
conclusion: 仅在初始全期 $(0,T)$ 施加分布不变性，便足以在所有子区间锁定条件期望风险度量。
proof_idea: 先由定理 4.7 得货币型 $\mu$-Lipschitz 生成元 $g(t,z)$，验证严格单调性后调用 [BDMS26] 定理 3.2 得 $g(t,z)=k|z|^2$，全局 Lipschitz 性迫使 $k=0$。
proof_sketch: 由定理 4.7 得 $\rho^A=\rho^g$ 且 $A=A^g$；利用 Lipschitz BSDE 严格比较定理（[EKPQ97] 定理 2.2）验证严格单调性，结合局部性与条件保常性调用 [BDMS26] 定理 3.2 / 注 3.2 得 $g=k|z|^2$ $P\otimes dt$-a.e.，而全局 Lipschitz 连续性仅容许 $k=0$。
key_step: 严格单调性由 Lipschitz BSDE 的严格比较定理直接保证，无需额外假设。
proof_steps:
  - source: 原文
    detail: 由 $\mathcal F_0$ 平凡与 $A_{0,T}=A^{\rho^A}_{0,T}$ 将 $A_{0,T}$ 分布不变转化为 $\rho^g_{0,T}$ 在 $L^\infty(\mathcal F_T)$ 上的分布不变性。
  - source: 原文
    detail: 验证 [BDMS26] 注 3.2 所需全部前提（增长与连续性、严格单调、局部性与保常性），导出 $g=k|z|^2$ 并由 Lipschitz 性锁定 $k=0$。
sources_of_steps:
  - arXiv:2611.35922v1
  - arXiv:2611.35922v1
relations:
  - target: flrgz2026-thm4-7
    type: requires
    note: 提供唯一 $\mu$-Lipschitz 货币型生成元表示。
  - target: bensaid-dumitrescu-matoussi-sabbagh-2026
    type: requires
    note: 定理 3.2 与注 3.2 给出分布不变 BSDE 生成元的确定性二次分类。
publish: true
status: published
---

## 使用边界与回读

本分类在定理 4.7 的 Lipschitz 货币型框架内成立；若放宽全局 Lipschitz 增长为凸二次增长，则除 $A^E$ 外还会出现熵风险接受族 $A^{\gamma^\prime}$（见 [flrgz2026-cor5-2-q](../flrgz2026-cor5-2-q/)）。
