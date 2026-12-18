---
id: bh2008-prop1
kind: result
result_scope: bsde_theory
bsde_role: central
aliases:
  - 先验界
  - BSDE a priori estimate
topics:
  - quadratic-bsde
  - unbounded-terminal
paper: briand-hu-2008
location: Briand–Hu 2008 命题 1
source_url: https://arxiv.org/pdf/math/0703423
goals:
  - a_priori_bound
  - integrability
dimension_y: scalar
noise: brownian
terminal:
  boundedness: unbounded_allowed
  integrability: class_D_exponential_condition
driver:
  y:
    - monotone
    - general_phi_growth
  z:
    - quadratic_growth
  envelope_integral: integrable_alpha
assumptions:
  - （A.1）
  - （D）类条件
solution:
  existence: 几乎处处给出 $|Y_t|$ 的显式上界（$t\in[0,T]$）
  uniqueness: not_applicable
proof_links:
  - Itô–Tanaka
  - ODE v(u;t,x)
  - class (D)
verification: verified_original
publish: true
title: 解的先验上界（Proposition 1）
statement: 在 (A.1) 下，若解满足一个可积性条件，则任意时刻 t 的 |Y_t| 被一个由终端 ξ 与 α 的指数条件期望给出的显式上界控制。
hypotheses:
  - f 满足 (A.1)：对 y 单调、关于 z 二次增长、关于 y 由连续非减 φ 控制
  - exp(γe^{βT}|Y_t| + γ∫_0^T α(r)e^{βr}dr) 属于 (D) 类
  - (Y,Z) 是 BSDE(1) 的解
conclusion: a.s. 对任意 t∈[0,T]，|Y_t| ≤ (1/γ) ln E[exp(γe^{β(T−t)}|ξ| + γ∫_t^T α(r)e^{β(r−t)}dr) | F_t]。
proof_idea: 对 U(t,|Y_t|)=e^{γψ(t,|Y_t|)} 用 Itô–Tanaka 公式；选 ψ 解一阶 PDE，使二次 z 项与漂移正好抵消，得到 U(s,|Y_s|) 受控于终端；取条件期望并用 (D) 类保证可取极限。
precise_statement: |
  设 $(Y,Z)$ 是 BSDE(1) 的解，且随机过程
  $$\exp\Big(\gamma e^{\beta T}|Y_t|+\gamma\int_0^T\alpha(r)e^{\beta r}\,dr\Big)$$
  属于 (D) 类。则 $\mathbb P$-a.s.，对所有 $t\in[0,T]$，
  $$|Y_t|\le\frac1\gamma\log\mathbb E\Big[\exp\Big(\gamma e^{\beta(T-t)}|\xi|+\gamma\int_t^T\alpha(r)e^{\beta(r-t)}\,dr\Big)\,\Big|\,\mathcal F_t\Big].\tag{4}$$
hypotheses_detail: |
  (A.1) 要求 $|f(t,y,z)|\le\alpha(t)+\phi(|y|)+\frac\gamma2|z|^2$，且 $y(f(t,y,z)-f(t,0,z))\le\beta|y|^2$。证明只需要 (A.1)(ii)–(iii) 的增量版本
  $$\operatorname{sgn}(y)\big(f(t,y,z)-f(t,0,z)\big)\le\alpha(t)+\beta|y|+\frac\gamma2|z|^2,$$
  以及 $\alpha$ 可积、$f$ 连续以保证随机积分与局部时理论适用。
proof_sketch: |
  令 $h(t,x)=\alpha(t)+\beta x$，定义 $\psi(t,x)=v(t;T,x)$，其中 $v$ 解特征线方程 $v(u;t,x)=x+\int_u^t h(r,v(r))dr$。于是 $\psi$ 满足 $\psi_t-h\psi_x=0$、$\psi_x\ge1$、$\psi_{xx}\ge0$。对 $U(t,|Y_t|)=e^{\gamma\psi(t,|Y_t|)}$ 用 Itô–Tanaka，二次变差项由 $\gamma U\psi_x^2|Z|^2$ 与 $+\frac{\gamma}{2}...$ 组合后被 $\psi_{xx}\ge0$ 和二次增长吸收；再用 $\psi_x\ge1$ 控制符号项，得到 $U(s,|Y_s|)\le U(\sigma,|Y_\sigma|)-$ 鞅项。局部化后取条件期望，令 $\sigma\uparrow T$，(D) 类保证极限，得到 $\psi(s,|Y_s|)\le\frac1\gamma\log\mathbb E[e^{\gamma\psi(T,|\xi|)}|\mathcal F_s]$；代入 $\psi(T,x)=x$ 与显式 $v(s;T,x)=xe^{\beta(T-s)}+\int_s^T\alpha(r)e^{\beta(r-s)}dr$ 即得。
proof_steps:
  - source: ，Proposition 1 证明
    detail: 对 |Y| 用 Tanaka 公式并代入 sgn(Y)f ≤ h(t,|Y|)+γ/2|Z|²。
  - source: ，Itô 公式与 PDE
    detail: 构造 ψ 满足 ψ_t − hψ_x = 0，ψ_x≥1，ψ_xx≥0；Itô 展开 U=e^{γψ} 后二次项被 ψ_xx≥0 与增长假设抵消。
  - source: ，局部化与条件期望
    detail: 得到 e^{γ|Y_s|} ≤ e^{γψ(T,|Y_σ|)} − 局部鞅；停时局部化后取条件期望并用 (D) 类。
key_step: 特征线给出 v(u;t,x)=x e^{β(t−u)}+∫_u^t α(r)e^{β(r−u)}dr，且 ψ_x=e^{β(T−t)}≥1，正好把 sgn(y)f 中的二次项和 β|y| 吸收进 PDE。
sources_of_steps:
  - BH2008（Proposition 1，式 (2)–(4)）
relations:
  - target: bh2008-prop3
    type: used_in
    note: Prop 3 对截断问题 (Y^n) 使用 Prop 1 得到与 n 无关的界 X_t。
  - target: bh2008-cor4
    type: used_in
    note: Cor 4 用 (5) 得到 Y 的指数矩和 Z 的 M^p 估计。
  - target: bh2006-thm2
    type: compared_with
    note: 对应 BH2006 Theorem 2 的双边 φ_t 估计；这里写成 (A.1) 下的一般形式。
status: published
---
