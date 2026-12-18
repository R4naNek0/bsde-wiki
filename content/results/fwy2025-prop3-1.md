---
id: fwy2025-prop3-1
kind: result
result_scope: bsvie_theory
aliases:
  - 倒向随机沃尔泰拉积分方程
  - backward stochastic Volterra integral equation
paper: fan-wang-yong-2025
title: 有界解耦对角严格二次 BSVIE 的不变球与 BMO 估计（Proposition 3.1）
location: Fan–Wang–Yong（2025），第 3.1 节命题 3.1，式 (3.2)–(3.10)、(3.25)–(3.28)（解析稿无待核 JDE 版）
topics:
  - bsvie
  - quadratic-bsde
  - bmo-martingales
  - a-priori-bound
goals:
  - existence
  - uniqueness
  - a_priori_bound
  - bmo
dimension_y: multidimensional
noise: brownian
terminal:
  boundedness: bounded
  integrability: l_infinity
driver:
  y:
    - general_phi_growth
  z:
    - diagonally_strictly_quadratic
    - sub_quadratic
assumptions:
  - (H3.1)：生成元满足对角严格二次下界 $+\gamma|z^i|^2$、上界 $\beta|z^i|^2$、非对角次二次耦合 $\beta\sum_{j\ne i}|z^j|^{1+\delta}$（$\delta\in[0,1)$）及局部利普希茨条件 (3.3)。
  - 有界自由项 $\psi\in L^\infty_{\mathcal F_T}(0,T;\mathbb R^n)$，冻结过程 $y\in L^\infty_{\mathbb F}(0,T;\mathbb R^n)$。
solution:
  existence: 解耦 BSVIE (3.6) 存在解 $(Y,Z)\in L^\infty_{\mathbb F}(0,T;\mathbb R^n)\times\overline{\mathrm{BMO}}(\Delta^*[0,T];\mathbb R^n)$。
  uniqueness: 在 $L^\infty_{\mathbb F}(0,T;\mathbb R^n)\times\overline{\mathrm{BMO}}(\Delta^*[0,T];\mathbb R^n)$ 中唯一，且存在常数 $K_0,\bar K_0$ 使指数增长球 $\|y(t)\|_\infty\le K_0 e^{K_0(T-t)}$ 保持不变。
proof_links:
  - 命题 2.2
  - 引理 2.7
  - John–Nirenberg 不等式
verification: verified_original
statement: 在有界自由项与对角严格二次假设 (H3.1) 下，冻结 $y$ 的解耦多维 BSVIE 在 $L^\infty\times\overline{\mathrm{BMO}}(\Delta^*[0,T])$ 中适定，且映射 $y\mapsto(Y,Z)$ 保持显式指数型有界球与一致 BMO 球不变。
precise_statement: |-
  在 (H3.1) 下，对任意 $\psi\in L^\infty_{\mathcal F_T}(0,T;\mathbb R^n)$ 与 $y\in L^\infty_{\mathbb F}(0,T;\mathbb R^n)$，解耦 BSVIE (3.6) 通过参数化 BSDE (3.10)（$Y(t)=\eta(t,t),\ Z(t,s)=\zeta(t,s)$）在 $L^\infty_{\mathbb F}(0,T;\mathbb R^n)\times\overline{\mathrm{BMO}}(\Delta^*[0,T];\mathbb R^n)$ 中有唯一解。更进一步，存在仅依赖 $(\psi,\alpha,\beta,\gamma,\delta,n,T)$ 的常数 $K_0>0$ 与 $\bar K_0:=\sqrt{nK_0}\exp(K_0 e^{K_0 T})$，使得只要 $\|y(t)\|_\infty\le K_0 e^{K_0(T-t)}$ a.e.，则必有
  $$\|Y(t)\|_\infty\le K_0 e^{K_0(T-t)}\ \text{a.e.},\qquad \|Z\|_{\overline{\mathrm{BMO}}(\Delta^*[0,T])}\le\bar K_0.$$
hypotheses:
  - (H3.1)（或经符号翻转等价的 (H3.1)'），$\delta\in[0,1)$，$\beta\ge\gamma>0$，有界 $\psi,y$。
hypotheses_detail: 本命题依赖严格二次下界 $\gamma|z^i|^2$ 与非对角次二次 $\delta<1$ 以在有界非小数据情形闭合 BMO 估计。
conclusion: 构造出全区间 $[0,T]$ 上对解耦算子封闭的不变球 $\mathcal B$，直接打通定理 3.3 的压缩映射证明。
proof_idea: 借命题 2.2 解出参数化 BSDE；先用 John–Nirenberg + 引理 2.7 估 $\eta$，再用严格二次下界与三因子 Hölder 不等式（$\varepsilon_0=\frac{2\gamma}{9}$）使 $3\varepsilon_0=\frac{2\gamma}{3}<\gamma$，将 $\|\eta(t,r)\|_\infty$ 吸回左端得线性 Gronwall 界 (3.28)。
proof_sketch: 步骤 1 由 John–Nirenberg 控制 $\mathbb E_t[\exp(k\int|\zeta|^{1+\delta}\,\mathrm{d}s)]<\infty$ 并调引理 2.7；步骤 2 利用严格二次下界 $\gamma|z^i|^2$ 构造鞅指数 $H^{t,r,i}_m$ 并以 $\varepsilon_0=\frac{2\gamma}{9}$ 做三因子 Hölder 得式 (3.25)；步骤 3 合并前两步，由 $3\varepsilon_0<\gamma$ 吸收 $\|\eta\|_\infty$ 得 $\|\eta(t,r)\|_\infty\le K_0(1+\int_r^T\|y(s)\|_\infty\,\mathrm{d}s)$，导出不变性。
key_step: 精选指数 $\varepsilon_0=\frac{2\gamma}{9}$ 使 $3\varepsilon_0=\frac{2\gamma}{3}<\gamma$，从而在非小数据下强行吸收右端的 $\|\eta(t,r)\|_\infty$ 并建立线性型 Gronwall 不变球。
proof_steps:
  - source: 第 3.1 节命题 3.1 证明
    detail: 分三步（引理 2.7、严格二次三因子 Hölder、吸收 $\|\eta\|_\infty$）推出式 (3.28) 与不变球。
sources_of_steps:
  - Fan–Wang–Yong（2025）JDE 接收稿，第 3.1 节
relations:
  - target: fwy2025-lemma2-7
    type: requires
    note: 用于步骤 1 控制 $\eta$ 的指数矩上界。
  - target: fwy2025-thm3-3
    type: used_in
    note: 提供定理 3.3 压缩映射的不变闭凸球 $\mathcal B$。
publish: true
status: published
---

## 补充说明

原文第 797 行在命题 3.1 陈述中误将 $Y(\cdot)$ 空间印为 $L^\infty_{\mathbb F}(\Omega;C([t,T];\mathbb R^n))$，实际应为 $L^\infty_{\mathbb F}(0,T;\mathbb R^n)$（连续性属于参数化过程 $\eta(t,\cdot)$）。
