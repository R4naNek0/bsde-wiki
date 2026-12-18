---
id: flrgz2026-cor5-2-q
kind: result
result_scope: financial_economics
bsde_role: instantiated
aliases:
  - 接受集与风险表示
  - BSDE risk representation
paper: ferrari-laeven-rosazza-gianin-zullino-2026
title: 分布不变的凸二次货币型接受族分类（Corollary 5.2(ii)）
location: Ferrari 等（arXiv:2611.35922v1），推论 5.2(ii)
source_url: https://arxiv.org/pdf/2611.35922v1
topics:
  - dynamic-risk-measures
  - acceptance-sets
  - law-invariance
  - quadratic-bsde
goals:
  - application
  - characterization
dimension_y: scalar
noise: brownian
terminal:
  boundedness: bounded
  integrability: l_infinity
driver:
  y:
    - none
  z:
    - quadratic_growth
    - convex
assumptions:
  - $p=\infty$，$\gamma>0$，$A$ 为 $L^\infty$ 中满足定理 4.10 全部公理（正则性、$(S_{\mathrm{mon}})$、$(S_{\mathrm{cx}})$、$(S_{\mathrm{exp}})$ 与带常数 $\gamma$ 的 $(S_{\mathrm{quad}})$）的货币型接受族。
solution:
  existence: not_applicable
  uniqueness: not_applicable
proof_links:
  - 定理 4.10
verification: verified_original
statement: 在凸二次 BSDE 接受族类中，全期分布不变性等价于全部子区间的条件分布不变性，且仅余条件期望族 $A^E$ 与风险厌恶系数 $\gamma^\prime\in(0,\gamma]$ 的动态熵风险族 $A^{\gamma^\prime}$。
precise_statement: 在所列条件下，以下三项等价：(a) $A_{0,T}$ 分布不变；(b) 对一切 $0\le s\le t\le T$，$A_{s,t}$ 为 $\mathcal F_s$-条件分布不变；(c′) 要么 $A=A^E$，要么存在 $\gamma^\prime\in(0,\gamma]$ 使 $A=A^{\gamma^\prime}$，其中 $A^{\gamma^\prime}_{s,t}:=\{X\in L^\infty(\mathcal F_t):E[e^{-\gamma^\prime X}\mid\mathcal F_s]\le1\}$。
hypotheses:
  - 有限期限 $T>0$，满足通常条件的 $d$ 维布朗运动增广自然滤过 $\mathbb F=(\mathcal F_t)_{t\in[0,T]}$（$\mathcal F_0$ 平凡）。
  - $p=\infty$，$\gamma>0$，$A$ 满足定理 4.10 的全部公理。
hypotheses_detail: 本推论是 Kupper–Schachermayer（2009）时间一致分布不变风险度量分类定理在连续时间接受集框架下的对应版本；与 [BDMS26] 定理 4.1 相比，既不预先假定风险度量给定，也无需额外假设严格单调性或对偶可达性（均由引理 2.6 自动推出，见注 5.3）。
conclusion: 给出连续时间凸二次接受族分布不变性的完整分类（条件期望或熵风险度量）。
proof_idea: 先由定理 4.10 得凸二次生成元 $0\le g(t,z)\le\frac\gamma2|z|^2$，借引理 2.6 的可达最优等价测度证严格单调性，再调用 [BDMS26] 定理 3.2 锁定 $g=k|z|^2$（$0\le k\le\gamma/2$）。
proof_sketch: 对 $X\ge X^\prime$，取引理 2.6 中为 $X$ 达到式（2.6）最大值的等价测度 $Q\in\mathcal Q_{s,t}$，则 $\rho^g_{s,t}(X^\prime)\ge\rho^g_{s,t}(X)+E_Q[X-X^\prime\mid\mathcal F_s]$；由 $Q\sim P$ 知只要 $P(X>X^\prime)>0$ 便有严格不等式。再结合凸性与二次界得一致局部 Lipschitz 性，调用 [BDMS26] 得 $g=k|z|^2$（$0\le k\le\gamma/2$），取 $\gamma^\prime=2k$。
key_step: 引理 2.6 保证对偶最大值在**等价测度** $Q\sim P$ 处达到，从而自动导出严格单调性，无需另外假定。
proof_steps:
  - source: 原文
    detail: 由定理 4.10 取得凸二次生成元表示 $A=A^g$，并导出 $\rho^g_{0,T}$ 的分布不变性。
  - source: 原文
    detail: 用凸性配二次界证局部一致 Lipschitz 性，借引理 2.6 证严格单调性，再由 [BDMS26] 分类得 $k\in[0,\gamma/2]$。
sources_of_steps:
  - arXiv:2611.35922v1
  - arXiv:2611.35922v1
relations:
  - target: flrgz2026-thm4-10
    type: requires
    note: 提供带常数 $\gamma$ 的凸二次 BSDE 表示。
  - target: bensaid-dumitrescu-matoussi-sabbagh-2026
    type: requires
    note: 定理 3.2 与注 3.2 给出分布不变 BSDE 生成元分类。
publish: true
status: published
---

## 使用边界与回读

本推论的分类前提是满足定理 4.10 的全部公理；注 5.3 详细对比了本结果与 [KS09]、[BDMS26] 定理 4.1 的条件差异。
