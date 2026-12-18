---
id: infimal-cocycle-minimax
kind: technique
title: 下确界余循环条件与弱紧极小极大方法
summary: 针对现金次可加风险度量的子概率密度非唯一分解，结合下连续性导出的 Dunford–Pettis 弱紧性、Fan 极小极大定理与 Eberlein–Šmulian 定理，证明时间一致性等价于最小罚项的下确界余循环条件且下确界可达。
topics:
  - cash-subadditive
  - infimal-cocycle
  - time-consistency
  - dynamic-risk-measures
  - dual-representation
related_papers:
  - ferrari-laeven-rosazza-gianin-zullino-2026-cocycle
  - ferrari-laeven-rosazza-gianin-zullino-2026
related_results:
  - flrgz2026c-lemma3-5
  - flrgz2026c-thm3-10
  - flrgz2026c-thm3-14
  - flrgz2026c-prop4-1
  - flrgz2026-cor5-1
publish: true
---

## 要解决的问题

在现金可加情形，概率密度 $Z$ 沿中间时刻 $u$ 的分解 $Z=Z_1Z_2$ 唯一（限制分解），时间一致性直接等价于经典余循环等式。在现金次可加情形，对偶变量是条件子概率密度 $Z\in\mathcal Z_{s,t}$，折现因子可在 $[s,u]$ 与 $[u,t]$ 间以无穷多种方式分配，分解集 $\Phi_u(Z)$ 非单点，不能再靠接受集 Minkowski 和直接拆开最小罚项。

## 关键操作

1. **写为鞍点型 $\sup\text{-}\inf$ 问题**：先由 $\mathcal F_s$-粘贴归约到 $\mathbb E[c_{s,t}(Z)]<\infty$，利用时间一致性把 $\mathbb E[c_{s,t}(Z)]$ 改写为 $\sup_{X\in L^\infty}\inf_{Z_1\in\mathcal Z_{s,u}} f(X,Z_1)$，其中 $f(X,Z_1)=\mathbb E[-ZX-Z_1\rho_{u,t}(X)+c_{s,u}(Z_1)]$。
2. **用下连续性换取弱紧性**：由下连续性（在 $L^p$，$p<\infty$ 上自动满足）与 Dunford–Pettis 定理，证明期望罚项次水平集 $K^\kappa_{s,u}=\{Z_1\in\mathcal Z_{s,u}:\mathbb E[c_{s,u}(Z_1)]\le\kappa\}$ 是凸且 $\sigma(L^1,L^\infty)$-紧的。
3. **球截断与 Fan 极小极大交换**：在 $L^\infty$ 球 $B_r$ 上把 $\inf_{Z_1}$ 收紧至紧集 $K^{2r+1}_{s,u}$，对凹–凸泛函 $f$ 应用 Fan 极小极大定理交换 $\sup_{B_r}$ 与 $\inf_{Z_1}$。
4. **Eberlein–Šmulian 取弱极限**：所有近似极小元 $Z^1_r$ 一致落入固定紧集 $K^{C+1}_{s,u}$，抽弱收敛子列 $Z^1_{r_j}\to Z^*_1$，借弱下半连续性推出 $Z^*_1\ge Z_u$ 且 $(Z^*_1,Z\oslash Z^*_1)$ 达到 `(IC)` 中的本质下确界。

## 依赖条件与适用范围

- $L^\infty$ 上需要下连续性（蕴含上连续性）；$L^p$（$1\le p<\infty$）上经扩展 Namioka–Klee 与 Lebesgue 性质自动满足，无需额外连续性假设。
- 必须假定凸性而非仅拟凸性，因为拟凸性不在递归复合 $\rho_{s,u}(-\rho_{u,t}(\cdot))$ 下保持且无加性最小罚项。

## 典型例子

- 贴现条件期望 $\rho_{s,t}(X)=-e^{-r(t-s)}\mathbb E[X\mid\mathcal F_s]$：限制分解给出 $+\infty$，最优分解为 $(e^{-r(u-s)},e^{-r(t-u)})$。
- 二次惩罚利率 BSDE（Ferrari 等 2026 余循环稿例 4.5）：显式给出最优中间密度 $\sqrt{\Lambda^*_u}=\frac{t-u}{t-s}+\frac{u-s}{t-s}\sqrt{z}$，严格推迟折现。

## 失效边界与常见误区

- 误把经典限制分解 $(Z_u,Z\oslash Z_u)$ 当作现金次可加情形的余循环公式会导致必要条件失效。
- 在 $L^\infty$ 上若仅有上连续性而无下连续性，罚项次水平集未必弱紧，Fan 极小极大交换与可达性证明无法直接套用。
