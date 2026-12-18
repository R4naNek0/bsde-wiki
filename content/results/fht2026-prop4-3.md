---
id: fht2026-prop4-3
kind: result
result_scope: probability_theory
bsde_role: auxiliary
aliases:
  - 密度矩估计
  - stochastic exponential moments
paper: fan-hu-tang-2026
title: 随机指数鞅的熵型与指数型矩估计（Proposition 4.3）
location: Fan–Hu–Tang（2026，SIFIN 修订稿），第 4.1 节命题 4.3，式 (4.12)–(4.14)（当前解析稿无待核原 PDF）
source_url: https://arxiv.org/pdf/2404.14059v3
topics:
  - girsanov
  - a-priori-bound
  - dual-representation
  - exponential-moments
goals:
  - a_priori_bound
  - integrability
dimension_y: not_applicable
noise: brownian
terminal:
  boundedness: not_applicable
  integrability: not_applicable
driver:
  y:
    - not_applicable
  z:
    - not_applicable
assumptions:
  - $q$ 为 $\mathbb R^d$ 值循序可测过程且 $\int_0^T|q_s|^2\,\mathrm{d}s<\infty$ $\mathbb P$-a.s.。
  - $L^q_t:=\exp(\int_0^t q_s\cdot\mathrm{d}B_s-\frac12\int_0^t|q_s|^2\,\mathrm{d}s)$ 为 Doléans–Dade 随机指数。
solution:
  existence: not_applicable
  uniqueness: not_applicable
proof_links:
  - Itô 公式
  - Gronwall 不等式
  - Fatou 引理
verification: verified_original
statement: 给出随机指数 $L^q_T$ 在三类广义熵函数（$x\ln(1+x)$、$x[\ln(1+x)]^{\alpha^*/2}$、$x\exp(\mu[\ln(1+x)]^{\frac{1}{1+2\lambda}})$）下的期望上界，分别由 $L^q_t|q_t|^2$、$L^q_t|q_t|^{\alpha^*}$ 与 $L^q_t\exp(\frac{2}{\gamma\lambda}|q_t|^{1/\lambda})$ 的时间积分期望控制。
precise_statement: |-
  设 $L^q_t=\mathcal E(\int q\cdot\mathrm{d}B)_t$，其中 $\int_0^T|q_s|^2\,\mathrm{d}s<\infty$ $\mathbb P$-a.s.。则：
  1. 式 (4.12)：$\mathbb E[L^q_T\ln(1+L^q_T)]\le\frac12\mathbb E[\int_0^T L^q_t|q_t|^2\,\mathrm{d}t]+\ln 2$；
  2. 对 $\alpha^*>2$，式 (4.13)：$\mathbb E[L^q_T[\ln(1+L^q_T)]^{\alpha^*/2}]\le C_{\alpha,T}\mathbb E[\int_0^T L^q_t|q_t|^{\alpha^*}\,\mathrm{d}t]+C_{\alpha,T}$；
  3. 对 $\mu,\varepsilon,\gamma,\lambda>0$，式 (4.14)：$\mathbb E[L^q_T\exp(\mu[\ln(1+L^q_T)]^{\frac{1}{1+2\lambda}})]\le\varepsilon\mathbb E[\int_0^T L^q_t\exp(\frac{2\gamma^{-1}}{\lambda}|q_t|^{1/\lambda})\,\mathrm{d}t]+\tilde C_{\mu,\varepsilon,\gamma,\lambda,T}$。
hypotheses:
  - $d$ 维布朗运动滤过，$T>0$，$q$ 循序可测且 $\int_0^T|q_s|^2\,\mathrm{d}s<\infty$ a.s.。
hypotheses_detail: 无需预先假定 $L^q$ 是一致可积鞅——恰恰相反，本命题结合 de La Vallée Poussin 定理正是用来证明 $L^q$ 是一致可积鞅的核心引擎！
conclusion: 建立三类增长机制下测度密度矩与惩罚核积分之间的统一控制桥梁。
proof_idea: 分别对三个递增凸测试函数 $l(x)=x\ln(1+x)$、$\bar l(x)=(e+x)[\ln(e+x)]^{\alpha^*/2}$、$\tilde l(x)=(\tilde k+x)\exp(\mu[\ln(\tilde k+x)]^{\frac{1}{1+2\lambda}})$ 沿停时序列施用 Itô 公式、Young 不等式、Gronwall 引理与 Fatou 引理。
proof_sketch: 因 $\mathrm dL^q_t=L^q_t q_t\cdot\mathrm{d}B_t$，对 $\Phi(L^q_t)$ 用 Itô 公式仅产生漂移项 $\frac12\Phi'(L^q_t)(L^q_t)^2|q_t|^2\,\mathrm{d}t$。按三类 $\Phi'(x)x^2$ 的增长结构分别应用 Young 不等式分离出 $\Phi(L^q_t)$（由 Gronwall 吸收）与核增长项，再令局部停时趋于 $T$ 并用 Fatou 引理收尾。
key_step: 针对随机指数的二次变差项 $\frac12\Phi'(L^q_t)(L^q_t)^2|q_t|^2$ 定制三类测试函数 $\Phi$，使二阶导数正好与 (A1)–(A3) 的核下界通过 Young 不等式配对。
proof_steps:
  - source: 第 4.1 节命题 4.3 证明
    detail: 依次对 $l,\bar l,\tilde l$ 施用局部化 Itô 公式、Young 不等式、Gronwall 不等式与 Fatou 引理导出 (4.12)–(4.14)。
sources_of_steps:
  - Fan–Hu–Tang（2026）SIFIN 修订稿，第 4.1 节
relations:
  - target: fht2026-thm3-2-i
    type: used_in
    note: 式 (4.12) 驱动二次机制的下界与可达性证明。
  - target: fht2026-thm3-2-ii
    type: used_in
    note: 式 (4.13) 驱动次二次机制的下界与可达性证明。
  - target: fht2026-thm3-2-iii
    type: used_in
    note: 式 (4.14) 驱动对数超线性机制的下界与可达性证明。
publish: true
status: published
---

## 补充说明

源稿式 (4.19) 左侧 $[\ln(\tilde k+x)]$ 指数印刷为 $+\frac{2\lambda}{1+2\lambda}$，对照式 (4.18) 应为 $-\frac{2\lambda}{1+2\lambda}$。
