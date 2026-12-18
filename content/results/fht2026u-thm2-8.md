---
id: fht2026u-thm2-8
kind: result
result_scope: bsde_theory
bsde_role: central
aliases:
  - 无界解存在性
  - unbounded BSDE existence
paper: fan-hu-tang-2026-unified
title: 次二次与二次增长 BSDE 的无界解存在性（Theorem 2.8）
location: Fan–Hu–Tang（2026，统一理论稿），第 2.3 节定理 2.8（thm:2.6），式 (13)
source_url: https://arxiv.org/abs/2309.06233
topics:
  - sub-quadratic-bsde
  - quadratic-bsde
  - test-function-method
  - unbounded-terminal
  - exponential-moments
goals:
  - existence
  - a_priori_bound
dimension_y: scalar
noise: brownian
terminal:
  boundedness: unbounded_allowed
  integrability: exp_subquadratic
driver:
  y:
    - unilateral_linear
  z:
    - sub_quadratic
    - quadratic_growth
assumptions:
  - (EX1)–(EX3) 对式 (9) 且 $\delta=0,\ \lambda=0,\ \alpha\in(1,2]$ 成立，记共轭指数 $\alpha^*=\frac{\alpha}{\alpha-1}\ge 2$。
  - 终端与自由项数据满足 $|\xi|+\int_0^T f_s\,\mathrm{d}s\in\bigcap_{\mu>0}\exp(\mu L^{2/\alpha^*})$（特别地若属 $L^\infty$ 则解有界）。
solution:
  existence: 存在适应解 $(Y,Z)$ 使 $\exp(\mu|Y_t|^{2/\alpha^*})$ 对一切 $\mu>0$ 属 $(D)$ 类；若数据属 $L^\infty$，则 $Y\in\mathcal S^\infty([0,T];\mathbb R)$。
  uniqueness: not_claimed
proof_links:
  - 定理 2.2
  - Young 不等式
verification: verified_original
statement: 对单侧线性 $y$ 增长且关于 $z$ 具次二次或二次增长（$\alpha\in(1,2]$）的一维 BSDE，只要数据具任意阶 $\exp(\mu L^{2/\alpha^*})$ 指数矩，则存在解使 $\exp(\mu|Y_t|^{2/\alpha^*})$ 对一切 $\mu>0$ 属 $(D)$ 类；数据有界时存在有界解。
precise_statement: 设 (EX1)–(EX3) 对 $h(t,x,\bar x)=\beta x+\gamma\bar x^\alpha$（$\alpha\in(1,2]$，$\alpha^*=\frac{\alpha}{\alpha-1}\ge 2$）成立。若 $|\xi|+\int_0^T f_s\,\mathrm{d}s\in\bigcap_{\mu>0}\exp(\mu L^{2/\alpha^*})$，则 BSDE (1) 存在适应解 $(Y,Z)$，使得 $(\exp(\mu|Y_t|^{2/\alpha^*}))_{t\in[0,T]}$ 对一切 $\mu>0$ 均属 $(D)$ 类。特别地，若 $|\xi|+\int_0^T f_s\,\mathrm{d}s\in L^\infty$，则存在解满足 $Y\in\mathcal S^\infty([0,T];\mathbb R)$。
hypotheses:
  - $d$ 维布朗运动滤过，$T>0$，(EX1)–(EX3)（$\delta=0,\lambda=0,\alpha\in(1,2]$）。
  - $|\xi|+\int_0^T f_s\,\mathrm{d}s\in\bigcap_{\mu>0}\exp(\mu L^{2/\alpha^*})$。
hypotheses_detail: 当 $\alpha=2$ 时 $\frac{2}{\alpha^*}=1$，即经典任意阶指数矩 $\bigcap_{\mu>0}\exp(\mu L)$；当 $\alpha\in(1,2)$ 时 $\frac{2}{\alpha^*}=\frac{2(\alpha-1)}{\alpha}\in(0,1)$。不声称唯一性。
conclusion: 用同一测试函数框架无缝衔接次二次 BSDE（Fan–Hu 2021）与二次 BSDE（Briand–Hu 2006 / Kobylanski 2000）的存在性。
proof_idea: $\alpha=2$ 时取指数测试函数 $\exp(c_1 e^{c_2 s}x)$；$\alpha\in(1,2)$ 时用 Young 不等式消去 $\bar x^\alpha$ 得纯 $(s,x)$ 不等式 `eq:2.10`，取分数幂指数测试函数 $\exp(c_1 e^{c_2 s}(x+k)^{2/\alpha^*})$ 并调用定理 2.2。
proof_sketch: $\alpha=2$ 时直接取 $c_1\ge 2\gamma,c_2\ge\beta$；$\alpha\in(1,2)$ 时用 Young 不等式得 $-\beta\varphi_x x-\frac{(2\gamma\varphi_x)^{2/(2-\alpha)}}{\varphi_{xx}^{\alpha/(2-\alpha)}}+\varphi_s\ge 0$，代入 $\varphi(s,x)=\exp(c_1 e^{c_2 s}(x+k)^{2/\alpha^*})$ 并选足大的 $k,c_2$ 验证即得。
key_step: 次二次指数 $\frac{2}{\alpha^*}$ 由使 $\varphi_x^{2/(2-\alpha)}/\varphi_{xx}^{\alpha/(2-\alpha)}$ 与 $\varphi_s$ 同阶的标度平衡唯一确定。
proof_steps:
  - source: 第 2.3 节定理 2.8 证明
    detail: 分别对 $\alpha=2$ 与 $\alpha\in(1,2)$ 验证显式测试函数并调用定理 2.2。
sources_of_steps:
  - Fan–Hu–Tang（2026）统一理论稿，第 2.3 节
relations:
  - target: fht2026u-thm2-2
    type: requires
    note: 调用一般测试函数存在性定理。
  - target: bh2006-thm2
    type: compared_with
    note: $\alpha=2$ 情形与 BH2006 相比要求任意阶指数矩而非单一阈值 $\mu=2\gamma e^{\beta T}$（例 2.10），但统一覆盖了次二次区间与更弱的局部控制 (EX2)。
  - target: fht2026u-thm3-15
    type: used_in
    note: 与定理 3.10(ii) 结合导出统一存在唯一性定理 3.15。
publish: true
status: published
---

## 补充说明

例 2.10 说明当 $g(z)=\frac12|z|^2$ 时，$e^\xi\in L^1$ 为存在解的充要条件；表 1 与例 2.10 的系数差 2 倍源于 $\frac\gamma2|z|^2$ 与 $\gamma|z|^2$ 记法差异。
