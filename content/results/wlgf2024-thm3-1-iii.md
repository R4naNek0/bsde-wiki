---
id: wlgf2024-thm3-1-iii
kind: result
result_scope: bsde_theory
bsde_role: central
aliases:
  - 解的控制表示
  - BSDE control representation
paper: wang-li-gu-fan-2024
title: 强化增长条件下的对偶 BSDE 下确界表示与可达性（Theorem 3.1(iii)）
location: Wang–Li–Gu–Fan（2024，arXiv:2401.17560 修订稿），第 3 节定理 3.1(iii)，式 (3.2)、(3.12)（无待核原 PDF）
source_url: https://arxiv.org/abs/2401.17560
topics:
  - quadratic-bsde
  - convex-generator
  - legendre-fenchel
  - dual-representation
  - unbounded-terminal
goals:
  - existence
  - uniqueness
  - control_representation
  - dual_representation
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
  - $g$ 连续，满足 (EX)、(UN1) 以及强化条件 (UN2')：$\mathbf 1_{y>0}(g(t,y,z)-g(t,0,z))\le\overline\alpha_t+\beta|y|$ 且 $|g(t,y,z)-g(t,0,z)|\le\overline\alpha_t+\varphi(|y|)$。
  - 负部具确定阶指数矩（$p>\gamma$），正部具任意阶指数矩（$\forall\bar p>\gamma$）。
solution:
  existence: 存在适应解 $(Y,Z)$ 满足式 (2.1) 与 (2.2)（$\forall\bar p>\gamma$），且对每个 $q\in\mathcal A$ 对偶 BSDE (3.2) 有唯一 $(D)$ 类解 $Y^q$。
  uniqueness: 解 $(Y,Z)$ 唯一，且 $Y_\cdot=\operatorname*{ess\,inf}_{q\in\mathcal A}Y^q_\cdot=Y^{q^*}_\cdot$（最优控制 $q^*\in\mathcal A$ 存在）。
proof_links:
  - Briand 等 2003 定理 6.2
  - 命题 3.4
verification: verified_original
statement: 将 (UN2) 强化为差值控制 (UN2') 后，凸二次 BSDE (1.1) 的唯一无界解不仅存在唯一，还可表示为单调一般增长对偶 BSDE (3.2) 族解的本质下确界，且最优控制由次微分核 $q^*\in\partial_z g(s,Y_s,Z_s)$ 达到。
precise_statement: |-
  在 (EX)、(UN1)、(UN2'') 及与定理 3.1(i) 相同的非对称指数矩条件下，BSDE (1.1) 存在唯一满足 (2.1)–(2.2) 的解 $(Y,Z)$，且有
  $$Y_\cdot=\operatorname*{ess\,inf}_{q\in\mathcal A}Y^q_\cdot=Y^{q^*}_\cdot\quad\mathrm d\mathbb P\times\mathrm dt\text{-a.e.},$$
  其中对每个 $q\in\mathcal A$，$(Y^q,Z^q)$ 为 $\mathbb Q$ 下对偶 BSDE (3.2)：$Y^q_t=\xi+\int_t^T f(s,Y^q_s,q_s)\,\mathrm{d}s+\int_t^T Z^q_s\cdot\mathrm{d}B^q_s$ 的唯一 $(D)$ 类适应解。
hypotheses:
  - $d$ 维布朗运动滤过，$T>0$，(EX)+(UN1)+(UN2') 与非对称指数矩条件。
hypotheses_detail: 在 (UN2') 下，共轭函数 $f(t,y,q)$ 满足 $|f(t,y,q)-f(t,0,q)|\le\overline\alpha_t+\varphi(|y|)$ 且关于 $y$ 单调，从而保证 Briand–Delyon–Hu–Pardoux–Stoica（2003 定理 6.2）适用于对偶 BSDE (3.2)。
conclusion: 在保留 $y$ 非局部利普希茨一般增长的同时（如例 3.3(iii)），首次建立对偶随机控制下确界表示与次微分可达性。
proof_idea: 借 (UN2') 确保对偶 BSDE (3.2) 在 $\mathbb Q$ 下 $(D)$ 类适定；对 $e^{\beta s}(Y_s-Y^q_s)^+$ 用 Itô–Tanaka 证 $Y\le Y^q$；再用命题 3.4 与式 (3.12) 验证次微分核 $q^*\in\mathcal A$ 且 $Y=Y^{q^*}$。
proof_sketch: 步骤 1 由 Itô–Tanaka 于 $e^{\beta s}(Y_s-Y^q_s)^+$ 得 $Y\le Y^q$；步骤 2–3 取 $q^*_s\in\partial_z g(s,Y_s,Z_s)$，调用命题 3.4 证 $\mathcal E(q^*)$ 一致可积与 $L^2(\mathbb Q^*)$，再由 $f(t,0,q)\le f(t,y,q)+\overline\alpha_t+\beta|y|$（式 (3.12)）证 $\mathbb E^{\mathbb Q^*}[\int_0^T|f(s,0,q^*_s)|\,\mathrm{d}s]<\infty$，完成 $q^*\in\mathcal A$ 与可达性验证。
key_step: 用 (UN2') 同时保证对偶方程 (3.2) 满足 [BDHPS03] $L^1$ 理论的增长界并给出式 (3.12) 的 $f(t,0,q^*)$ 可积性估计。
proof_steps:
  - source: 第 3 节定理 3.1(iii) 证明（式 (3.12)）
    detail: 证 (3.2) 适定、证 $Y\le Y^q$、证次微分核 $q^*\in\mathcal A$ 并达等号。
sources_of_steps:
  - Wang–Li–Gu–Fan（2024）arXiv 修订稿，第 3 节
relations:
  - target: wlgf2024-thm3-1-i
    type: extends
    note: 以更强的 (UN2') 换取对偶 BSDE 随机控制表示与可达性。
  - target: wlgf2024-prop3-4
    type: requires
    note: 验证最优控制 $q^*$ 的测度变换合法性。
publish: true
status: published
---

## 补充说明

**待核对细节**：源稿第 390–392 行指出 (EX)+(UN2') 推得带 $2\overline\alpha_t$ 的 (UN2)，但后续直接按 $\overline\alpha_t$ 调用命题 3.4，存在 2 倍系数滑移需在引用时留意；此外第 412/421/428 行停时 $\tau$ 应理解为 $\tau^t_m$ 或 $T$。
