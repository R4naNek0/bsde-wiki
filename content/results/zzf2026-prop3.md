---
id: zzf2026-prop3
kind: result
result_scope: probability_theory
bsde_role: auxiliary
aliases:
  - 一致可积鞅
  - Girsanov kernel uniform integrability
paper: zhou-zhang-fan-2026
title: 非凸扰动下凸部分次微分 Girsanov 核的一致可积性（命题 3）
location: 周迅–张雅琦–范胜君（2026），第 3 节命题 3，式 (8)–(15)（当前解析稿无待核发表版 PDF）
topics:
  - quadratic-bsde
  - nonconvex-generator
  - legendre-fenchel
  - girsanov
  - unbounded-terminal
goals:
  - integrability
  - a_priori_bound
dimension_y: scalar
noise: brownian
terminal:
  boundedness: unbounded_allowed
  integrability: bounded_upper_exp_lower
driver:
  y:
    - monotone
    - general_phi_growth
  z:
    - convex_plus_uc_bounded
    - quadratic_growth
assumptions:
  - 生成元 $g=g_1+g_2$ 满足 (A1)（按证明实际采用的 $\frac{\gamma}{2}|z|^2$ 增长，$\gamma>0$）与 (A2)（$|g_2|\le b$）。
  - 适应解 $(Y,Z)$ 满足 $\mathbb E[\exp(p\sup_{t\in[0,T]}(e^{\beta t}Y_t)^-)]<\infty$（某 $p>\gamma$）且 $Y_\cdot\le K$。
solution:
  existence: not_applicable
  uniqueness: not_applicable
proof_links:
  - Fenchel 不等式
  - de La Vallée Poussin 引理
verification: verified_original
statement: 在非凸有界扰动 $g_2$ 存在时，只要解满足负部确定阶指数矩 ($p>\gamma$) 与上界有界 $Y_\cdot\le K$，凸主部 $g_1$ 的任意次微分过程 $q^*_s\in\partial_z g_1(s,Y_s,Z_s)$ 仍诱导一致可积鞅 $\mathcal E(q^*)$ 且满足 $\mathbb E_{\mathbb Q^*}[\int_0^T|q^*_s|^2\,\mathrm{d}s]<\infty$。
precise_statement: |-
  在定理 1 假设下，设 $(Y,Z)$ 为 BSDE (1) 的适应解，满足式 (3)（某 $p>\gamma$）且 $Y_\cdot\le K$。对任意循序可测选择 $q^*_s\in\partial_z g_1(s,Y_s,Z_s)$，随机指数 $M^*_t:=\mathcal E_t(q^*)$ 是一致可积鞅，从而定义等价概率测度 $\mathrm d\mathbb Q_*/\mathrm d\mathbb P:=M^*_T$，且有式 (8)：
  $$\mathbb E_{\mathbb Q_*}\!\left[\int_0^T|q^*_s|^2\,\mathrm{d}s\right]=2\mathbb E[M^*_T\ln M^*_T]<+\infty.$$
hypotheses:
  - $d$ 维布朗运动滤过，$T>0$，(A1)（$\frac{\gamma}{2}|z|^2$ 系数口径）+(A2)，解满足式 (3)（$p>\gamma$）且 $Y_\cdot\le K$。
hypotheses_detail: 注意证明式 (9) 使用 $f_1(t,y,q)\ge-\alpha-\beta y^--\psi(y^+)+\frac{1}{2\gamma}|q|^2$，依赖 $\frac{\gamma}{2}|z|^2$ 而非 (A1)(iii) 印刷的 $\gamma|z|^2$。
conclusion: 把 Wang–Li–Gu–Fan（2024 命题 3.4）的次微分 Girsanov 测度一致可积性推广到叠加有界非凸扰动 $g_2$ 的情形。
proof_idea: 在停时局部测度 $\mathbb Q^*_n$ 下对 $e^{\beta s}Y_s$ 用 Itô 公式，用 $-g_2\ge -b$ 与 $\psi(Y^+)\le\psi(K)$ 控住非凸与一般增长项，再以 Fenchel 不等式与 $p>\gamma$ 闭合相对熵界并应用 de La Vallée Poussin 引理。
proof_sketch: 由 $f_1$ 下界 (9) 与 $|g_2|\le b$ 得 $Y_0\ge -C+\frac12(\frac1\gamma-\frac1p)\mathbb E_{\mathbb Q^*_n}[\int_0^{\tau_n}|q^*_s|^2\,\mathrm{d}s]$；因为 $p>\gamma$ 系数为正，导出 $\sup_n\mathbb E[M^*_{\tau_n}\ln M^*_{\tau_n}]<\infty$，由引理 1（de La Vallée Poussin）与 Fatou 引理完成证明。
key_step: 利用 $Y_\cdot\le K$ 与 $|g_2|\le b$ 把非局部利普希茨项 $\psi(Y^+)$ 与非凸项 $g_2$ 同时压成常数，使 $\frac12(\frac1\gamma-\frac1p)>0$ 依然主导相对熵估计。
proof_steps:
  - source: 第 3 节命题 3 证明（式 (8)–(15)）
    detail: 导出 $f_1$ 二次下界 (9)，停时局部化 + Itô 公式 + Fenchel 不等式 + de La Vallée Poussin 与 Fatou 引理。
sources_of_steps:
  - 周迅–张雅琦–范胜君（2026）修订稿，第 3 节
relations:
  - target: wlgf2024-prop3-4
    type: extends
    note: 在 $Y_\cdot\le K$ 设定下允许额外叠加有界非凸项 $g_2(t,z)$。
  - target: zzf2026-thm1-1
    type: used_in
    note: 为定理 1 第一部分提供第一次换测度 $\mathbb Q^*$。
  - target: zzf2026-thm1-2
    type: used_in
    note: 为定理 1 第二部分证最优控制 $q^*\in\mathcal A$。
publish: true
status: published
---

## 补充说明

源稿引理 1 陈述 de La Vallée Poussin 判别法时误印 $\lim_{x\to+\infty}xh(x)=+\infty$，正确条件为 $\lim_{x\to+\infty}h(x)/x=+\infty$（此处取 $h(x)=x\ln x$）。
