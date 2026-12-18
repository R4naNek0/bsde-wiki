---
id: wlgf2024-thm3-1-i
kind: result
result_scope: bsde_theory
bsde_role: central
aliases:
  - 无界解唯一性
  - quadratic BSDE uniqueness
paper: wang-li-gu-fan-2024
title: $y$ 单调一般增长且 $z$ 凸二次 BSDE 的无界解唯一性（Theorem 3.1(i)）
location: Wang–Li–Gu–Fan（2024，arXiv:2401.17560 修订稿），第 3 节定理 3.1(i)（无待核原 PDF）
source_url: https://arxiv.org/abs/2401.17560
topics:
  - quadratic-bsde
  - convex-generator
  - unbounded-terminal
  - uniqueness
  - girsanov
goals:
  - existence
  - uniqueness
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
  - $g$ 关于 $(y,z)$ 连续，满足 (EX)、(UN1)（$y$ 单调 + $z$ 凸）与 (UN2)（$\mathbf 1_{y>0}g\le\overline\alpha_t+\beta|y|+\frac\gamma2|z|^2$）。
  - 存在 $p>\gamma$ 使 $\mathbb E[\exp(pe^{\beta T}(\xi^-+\int_0^T\overline\alpha_t\,\mathrm{d}t))]<\infty$，且对一切 $\bar p>\gamma$ 有 $\mathbb E[\exp(\bar pe^{\beta T}(\xi^++\int_0^T\underline\alpha_t\,\mathrm{d}t))]<\infty$。
solution:
  existence: 存在适应解 $(Y,Z)$ 满足式 (2.1)（该 $p>\gamma$）与式 (2.2)（对一切 $\bar p>\gamma$）。
  uniqueness: 在满足式 (2.1)（某 $p>\gamma$）且对一切 $\bar p>\gamma$ 满足式 (2.2) 的适应解类中唯一。
proof_links:
  - 命题 2.1(i)
  - 命题 3.4
  - 指数平移 + 首次相遇停时
verification: verified_original
statement: 对关于 $y$ 仅具单调性与一般增长（不必局部利普希茨）、关于 $z$ 凸二次且满足 (EX)+(UN2) 的一维 BSDE，在 $\xi^-$ 具确定阶指数矩、$\xi^+$ 具任意阶指数矩时，无界适应解存在且唯一。
precise_statement: 设 $g$ 关于 $(y,z)$ 连续，满足 (EX)、(UN1) 与 (UN2)。若 $\mathbb E[\exp(pe^{\beta T}(\xi^-+\int_0^T\overline\alpha_t\,\mathrm{d}t))]<\infty$（某 $p>\gamma$）且 $\mathbb E[\exp(\bar pe^{\beta T}(\xi^++\int_0^T\underline\alpha_t\,\mathrm{d}t))]<\infty$（$\forall\bar p>\gamma$），则 BSDE (1.1) 存在唯一适应解 $(Y,Z)$ 满足式 (2.1) 及对一切 $\bar p>\gamma$ 满足式 (2.2)。
hypotheses:
  - $d$ 维布朗运动滤过，$T>0$，(EX)+(UN1)+(UN2)，非对称指数矩条件。
hypotheses_detail: 注 3.2(ii) 说明借助 Delbaen–Hu–Richou（2011 引理 3.4）的时间区间分割技巧，「对一切 $\bar p>\gamma$」可放宽至「存在充分大的 $\tilde p>\gamma$」；注 3.2(iii) 说明若 (EX)(1) 为次二次 $\frac\gamma2|z|^\alpha$（$\alpha<2$），则正部仅需任意小 $\varepsilon_0 e^{\beta T}$ 指数矩。
conclusion: 突破 Delbaen–Hu–Richou（2011）对 $y$ 的一致利普希茨与线性增长限制，例 3.3(i) 给出可适用本定理的典型非局部利普希茨生成元。
proof_idea: 存在性由命题 2.1(i) 给出；唯一性对两解在 $A=\{Y_t<Y'_t\}$ 上取首次相遇停时 $\tau$，于命题 3.4 的测度 $\mathbb Q^*$ 下对 $e^{\beta s}\mathbf 1_A(Y_s-Y'_s)$ 施用 Itô 公式同时消去 $y$ 单调差项与 $z$ 凸差项。
proof_sketch: 在 $\mathbb Q^*$ 下，于 $[t,\tau]$ 上恒有 $Y_s\le Y'_s$，由 $z$ 凸性配 $q^*\in\partial_z g(s,Y_s,Z_s)$ 与 $y$ 单调性得 $\mathrm d[e^{\beta s}\mathbf 1_A(Y_s-Y'_s)]\le -e^{\beta s}\mathbf 1_A(Z_s-Z'_s)\cdot\mathrm dB^{q^*}_s$；由 Fenchel 不等式与 (3.3) 控住 $\sup|\widehat Y_s|\in L^1(\mathbb Q^*)$，局部化后用控制收敛得 $\mathbf 1_A(Y_t-Y'_t)\ge 0$，故 $Y\ge Y'$，对称即唯一。
key_step: 用 $A=\{Y_t<Y'_t\}$ 与首次相遇停时 $\tau$ 把差过程符号锁定为非正，使单调条件 (UN1)(1) 与指数平移 $e^{\beta s}$ 精确抵消而不依赖局部利普希茨性。
proof_steps:
  - source: 第 3 节定理 3.1(i) 证明
    detail: 在 $\mathbb Q^*$ 下结合 $A,\tau$、指数平移 $e^{\beta s}$ 与 $L^1(\mathbb Q^*)$ 控制收敛证 $Y_t\ge Y'_t$。
sources_of_steps:
  - Wang–Li–Gu–Fan（2024）arXiv 修订稿，第 3 节
relations:
  - target: wlgf2024-prop2-1
    type: requires
    note: 提供无界解存在性。
  - target: wlgf2024-prop3-4
    type: requires
    note: 提供次微分测度 $\mathbb Q^*$ 与 $L^2(\mathbb Q^*)$ 界。
  - target: delbaen-hu-richou-2011
    type: generalizes
    note: 将 $y$-一致利普希茨放宽至 $y$-单调与一般增长。
  - target: wlgf2024-thm5-2
    type: used_in
    note: 支撑下卷积逼近后的唯一性识别，从而推出比较定理 5.2。
publish: true
status: published
---

## 补充说明

注 3.2(i) 强调：在 (EX)+(UN1)+(UN2) 下，对偶 BSDE (3.2) 本身未必有解，因此不能像分支 (iii) 那样走随机控制验证路线，必须采用此处直接对两解作差与停时 $\tau$ 测度变换的方法。
