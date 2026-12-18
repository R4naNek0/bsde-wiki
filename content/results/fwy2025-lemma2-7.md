---
id: fwy2025-lemma2-7
kind: result
result_scope: bsde_theory
bsde_role: central
aliases:
  - 先验界
  - BSDE a priori estimate
paper: fan-wang-yong-2025
title: 多维次二次与二次 BSDE 的统一指数先验估计（Lemma 2.7）
location: Fan–Wang–Yong（2025），第 2 节引理 2.7 与注 2.8，式 (2.19)–(2.21)
topics:
  - multidimensional-bsde
  - sub-quadratic-bsde
  - quadratic-bsde
  - a-priori-bound
  - test-function-method
  - exponential-moments
goals:
  - a_priori_bound
  - integrability
dimension_y: multidimensional
noise: brownian
terminal:
  boundedness: unbounded_allowed
  integrability: exp_subquadratic
driver:
  y:
    - none
  z:
    - diagonal_sub_quadratic
    - quadratic_growth
assumptions:
  - $\delta\in(0,1]$，$\beta>0$，$\alpha_0\in\bigcap_{\mu\ge 1}\mathcal E^{\mu,\frac{2\delta}{1+\delta}}_{\mathbb F}(\Omega;L^1(0,T;\mathbb R_+))$。
  - 多维 BSDE (2.7) 的解满足 $Y\in\bigcap_{\mu\ge 1}\mathcal E^{\mu,\frac{2\delta}{1+\delta}}_{\mathbb F}(\Omega;C([0,T];\mathbb R^n))$ 且对每个分量满足单侧对角增长（式 (2.19)）：$\operatorname{sgn}(Y^i(s))f^i(s,Y(s),Z(s))\le\alpha_0(s)+\beta|Z^i(s)|^{1+\delta}$。
solution:
  existence: not_applicable
  uniqueness: not_applicable
proof_links:
  - Itô–Tanaka 公式
  - Young 不等式
  - Doob 与 BDG 不等式
verification: verified_original
statement: 对满足单侧对角次二次或二次增长（$\delta\in(0,1]$）的多维 BSDE 解，统一导出关于 $e^{|Y^i(t)|^{\frac{2\delta}{1+\delta}}}$ 与 $\int_t^T|Z^i(s)|^2\,\mathrm{d}s$ 的条件及全区间 $L^p$ 先验估计；注 2.8 给出正部 $(Y^i)^+$ 版本。
precise_statement: |-
  在式 (2.19) 与相应指数可积假设下，存在仅依赖 $(\delta,\beta,T)$ 的常数 $K>0$ 与仅依赖 $(\delta,\beta,T,p)$ 的常数 $K_p>0$，使得对任意 $i=1,\dots,n$、$t\in[0,T]$ 与 $p>0$：
  $$e^{|Y^i(t)|^{\frac{2\delta}{1+\delta}}}+\mathbb E_t\!\left[\int_t^T|Z^i(s)|^2\,\mathrm{d}s\right]\le K\mathbb E_t\!\left[e^{K(|\xi^i|+\int_t^T\alpha_0(\tau)\,\mathrm{d}\tau)^{\frac{2\delta}{1+\delta}}}\right],$$
  $$\mathbb E\!\left[\sup_{s\in[t,T]}e^{p|Y^i(s)|^{\frac{2\delta}{1+\delta}}}\right]+\mathbb E\!\left[\Bigl(\int_t^T|Z^i(s)|^2\,\mathrm{d}s\Bigr)^{p/2}\right]\le K_p\mathbb E\!\left[e^{K_p(|\xi^i|+\int_t^T\alpha_0(\tau)\,\mathrm{d}\tau)^{\frac{2\delta}{1+\delta}}}\right].$$
  （注 2.8：若式 (2.19) 仅在 $\{Y^i(s)>0\}$ 上成立，则同型估计对正部 $(Y^i(t))^+$ 成立。）
hypotheses:
  - 一维（可推广至多维）布朗运动滤过，$n$ 维 BSDE (2.7)，$\delta\in(0,1]$，单侧对角增长式 (2.19)。
hypotheses_detail: 当 $\delta=1$ 时 $\frac{2\delta}{1+\delta}=1$（二次增长对应一阶指数矩）；当 $\delta\in(0,1)$ 时 $\frac{2\delta}{1+\delta}\in(0,1)$（与次二次指数 $\alpha=1+\delta$ 的 $2/\alpha^*$ 完全一致）。
conclusion: 为全篇第 3 节（有界 BMO 估计）与第 4 节（无界 Picard + $\theta$ 差分迭代）提供统一的核心先验引擎。
proof_idea: 对 $\mathcal Y^i(r)=|Y^i(r)|+k+\int_t^r\alpha_0(s)\,\mathrm{d}s$ 施用测试函数 $\varphi(r,\rho)=\exp(\mu(r)\rho^\theta)$ 与 Itô–Tanaka 公式，选临界幂次 $\theta=\frac{2\delta}{1+\delta}$ 使 Young 不等式闭合。
proof_sketch: 对 $\delta\in(0,1)$ 用 Young 不等式分离 $\varphi_\rho|Z^i|^{1+\delta}$ 与 $\frac12\varphi_{\rho\rho}|Z^i|^2$，要求 $\frac{2-\theta(1+\delta)}{1-\delta}\le 2$ 精确锁定 $\theta=\frac{2\delta}{1+\delta}$；对 $\delta=1$ 直接取 $\theta=1$；再由 Doob 极大不等式与 BDG 不等式导出上确界与 $Z^i$ 的 $L^p$ 界 (2.21)。
key_step: 证明测试函数 $\exp(\mu(r)\rho^{\frac{2\delta}{1+\delta}})$ 同时覆盖次二次 $\delta\in(0,1)$ 与二次 $\delta=1$ 且可逐分量处理多维对角增长。
proof_steps:
  - source: 第 2 节引理 2.7 证明
    detail: 分 $\delta\in(0,1)$ 与 $\delta=1$ 两情形应用 Itô–Tanaka、Young 不等式、Doob 与 BDG 不等式导出 (2.20)–(2.21)。
sources_of_steps:
  - Fan–Wang–Yong（2025）JDE 接收稿，第 2 节
relations:
  - target: fht2026u-thm2-8
    type: compared_with
    note: 与 Fan–Hu–Tang 统一理论稿定理 2.8 的次二次指数测试函数标度 $\frac{2}{\alpha^*}=\frac{2\delta}{1+\delta}$ 同源，此处推广至多维并补充 $Z^i$ 的 $L^p(\Omega;L^2)$ 估计。
  - target: fwy2025-prop3-1
    type: used_in
    note: 用于有界对角严格二次解耦 BSVIE 的第一步估计。
  - target: fwy2025-thm4-2
    type: used_in
    note: 注 2.8 正部估计是无界 BSVIE $\theta$ 差分迭代的核心武器。
publish: true
status: published
---

## 补充说明

原文 OCR 在引理 2.7 证明中有少量字符错识（如 $\alpha_0$ 误作 $x_0$、$\mathcal Y^i$ 误作 $\mathcal V^i$），本卡已按数学原意核正。
