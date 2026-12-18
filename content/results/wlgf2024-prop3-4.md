---
id: wlgf2024-prop3-4
kind: result
result_scope: probability_theory
bsde_role: auxiliary
aliases:
  - 一致可积鞅
  - Girsanov kernel uniform integrability
paper: wang-li-gu-fan-2024
title: 次微分 Girsanov 核的一致可积性与 $L^2(\mathbb Q^*)$ 估计（Proposition 3.4）
location: Wang–Li–Gu–Fan（2024，arXiv:2401.17560 修订稿），第 3 节命题 3.4，式 (3.3)–(3.7)（无待核原 PDF）
source_url: https://arxiv.org/abs/2401.17560
topics:
  - quadratic-bsde
  - convex-generator
  - legendre-fenchel
  - girsanov
  - exponential-moments
goals:
  - integrability
  - a_priori_bound
dimension_y: scalar
noise: brownian
terminal:
  boundedness: unbounded_allowed
  integrability: asymmetric_exp_moment
driver:
  y:
    - monotone
    - general_phi_growth
  z:
    - quadratic_growth
    - convex
assumptions:
  - $g$ 满足 (EX)、(UN1)（$y$ 单调 + $z$ 凸）与 (UN2)（$\mathbf 1_{y>0}g\le\overline\alpha_t+\beta|y|+\frac\gamma2|z|^2$）。
  - 适应解 $(Y,Z)$ 满足式 (2.1)（某 $p>\gamma$）与式 (2.2)（对一切 $\bar p>\gamma$）。
solution:
  existence: not_applicable
  uniqueness: not_applicable
proof_links:
  - Fenchel 不等式
  - de La Vallée Poussin 引理
verification: verified_original
statement: 在 (EX)+(UN1)+(UN2) 及解满足非对称指数矩 (2.1)–(2.2) 下，任意循序可测次微分核 $q^*_s\in\partial_z g(s,Y_s,Z_s)$ 诱导一致可积鞅 $\mathcal E(q^*)$ 且满足 $\mathbb E^{\mathbb Q^*}[\int_0^T|q^*_s|^2\,\mathrm{d}s]<\infty$。
precise_statement: |-
  设 $g$ 满足 (EX)、(UN1) 与 (UN2)，$(Y,Z)$ 为 BSDE (1.1) 满足式 (2.1)（某 $p>\gamma$）及式 (2.2)（对一切 $\bar p>\gamma$）的解。则对任意循序可测选择 $q^*_s\in\partial_z g(s,Y_s,Z_s)$，随机指数 $M_t:=\mathcal E_t(q^*)$ 是一致可积鞅，定义等价测度 $\mathrm d\mathbb Q^*/\mathrm d\mathbb P:=M_T$，且有式 (3.3)：
  $$\mathbb E^{\mathbb Q^*}\!\left[\int_0^T|q^*_s|^2\,\mathrm{d}s\right]<+\infty.$$
hypotheses:
  - $d$ 维布朗运动滤过，$T>0$，(EX)+(UN1)+(UN2)，解满足 (2.1)（$p>\gamma$）与 (2.2)（$\forall\bar p>\gamma$）。
hypotheses_detail: 由证明式 (3.7) 可见，实际上只需存在单一 $\bar p>\frac{2\beta Tp\gamma}{p-\gamma}$ 即可使系数 $\frac1\gamma-\frac1p-\frac{2\beta T}{\bar p}>0$。
conclusion: 为定理 3.1(i) 与 (iii) 的唯一性及最优控制验证提供合法的等价测度变换 $\mathbb Q^*\sim\mathbb P$ 与 $L^2(\mathbb Q^*)$ 积分估计。
proof_idea: 在局部停时测度 $\mathbb Q^*_n$ 下对 $e^{\beta s}Y_s$ 施用 Itô 公式，利用相对熵恒等式 (3.4) 与 Fenchel 不等式得到式 (3.7)，选足够大 $\bar p$ 使二次项系数严格为正，再以 de La Vallée Poussin 与 Fatou 收尾。
proof_sketch: 由 (EX)(2)+(UN2) 得 $f(t,y,q)\ge-\overline\alpha_t-\beta|y|+\frac{1}{2\gamma}|q|^2$；对停时 $\tau_n$ 用 Itô 公式于 $e^{\beta s}Y_s$ 并结合 Fenchel 不等式导出式 (3.7)：$Y_0\ge -C_p-2\beta TC_{\bar p}+\frac12(\frac1\gamma-\frac1p-\frac{2\beta T}{\bar p})\mathbb E^{\mathbb Q^*_n}[\int_0^{\tau_n}|q^*_s|^2\,\mathrm{d}s]$，从而 $\sup_n\mathbb E[M_{\tau_n}\ln M_{\tau_n}]<\infty$，由 de La Vallée Poussin 与 Fatou 完成。
key_step: 借指数平移 $e^{\beta s}Y_s$ 把 $\beta y^-$ 吸收掉、仅余 $2\beta Y^+_s$ 用足够大 $\bar p$ 控制，从而在 $\frac1\gamma-\frac1p>0$ 下闭合相对熵界。
proof_steps:
  - source: 第 3 节命题 3.4 证明（式 (3.3)–(3.7)）
    detail: 证 $f$ 二次下界、局部停时测度下对 $e^{\beta s}Y_s$ 用 Itô 与 Fenchel 导出 (3.7)，再用 de La Vallée Poussin 与 Fatou。
sources_of_steps:
  - Wang–Li–Gu–Fan（2024）arXiv 修订稿，第 3 节
relations:
  - target: wlgf2024-thm3-1-i
    type: used_in
    note: 提供定理 3.1(i) 与 (iii) 所需的等价测度 $\mathbb Q^*$。
  - target: zzf2026-prop3
    type: extended_by
    note: 被周迅等（2026）推广到叠加有界非凸扰动 $g_2$ 的情形。
publish: true
status: published
---

## 补充说明

本命题是全篇的技术心脏，亦是技术卡 `legendre-fenchel-girsanov-uniqueness` 的典型范例。
