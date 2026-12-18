---
id: wlgf2024-thm3-1-ii
kind: result
result_scope: bsde_theory
bsde_role: central
aliases:
  - 无界解唯一性
  - quadratic BSDE uniqueness
paper: wang-li-gu-fan-2024
title: $\xi^+$ 有界且 $\xi^-$ 确定阶指数矩下的无界解唯一性（Theorem 3.1(ii)）
location: Wang–Li–Gu–Fan（2024，arXiv:2401.17560 修订稿），第 3 节定理 3.1(ii)（无待核原 PDF）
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
  integrability: bounded_upper_exp_lower
driver:
  y:
    - monotone
    - general_phi_growth
  z:
    - quadratic_growth
    - convex
assumptions:
  - $g$ 关于 $(y,z)$ 连续，满足 (EX) 与 (UN1)（**无需 (UN2)**！允许 $y>0$ 侧任意快一般增长 $\varphi(|y|)$）。
  - 存在 $p>\gamma$ 与 $M\ge 0$ 使 $\mathbb E[\exp(pe^{\beta T}(\xi^-+\int_0^T\overline\alpha_t\,\mathrm{d}t))]<\infty$ 且 $\xi^++\int_0^T\underline\alpha_t\,\mathrm{d}t\le M$。
solution:
  existence: 存在适应解 $(Y,Z)$ 满足式 (2.1) 及 $Y_\cdot\le K$（某常数 $K>0$）。
  uniqueness: 在满足式 (2.1) 且有上界常数 $K>0$ 使 $Y_\cdot\le K$ 的适应解类中唯一。
proof_links:
  - 命题 2.1(ii)
  - 定理 3.1(i) 方法
verification: verified_original
statement: 当终端与上侧自由项有界 $\xi^++\int_0^T\underline\alpha_t\,\mathrm{d}t\le M$ 且负部具确定阶指数矩 ($p>\gamma$) 时，无需假设 (UN2)，仅在 (EX)+(UN1) 下即得一维凸二次 BSDE 无界解的存在唯一性。
precise_statement: 设 $g$ 关于 $(y,z)$ 连续，满足 (EX) 与 (UN1)。若存在 $p>\gamma$ 与 $M\ge 0$ 使 $\mathbb E[\exp(pe^{\beta T}(\xi^-+\int_0^T\overline\alpha_t\,\mathrm{d}t))]<\infty$ 且 $\xi^++\int_0^T\underline\alpha_t\,\mathrm{d}t\le M$，则 BSDE (1.1) 存在唯一适应解 $(Y,Z)$ 满足式 (2.1) 以及对某常数 $K>0$ 有 $Y_\cdot\le K$。
hypotheses:
  - $d$ 维布朗运动滤过，$T>0$，(EX)+(UN1)（不要求 (UN2)），上界有界与负部确定阶指数矩。
hypotheses_detail: 由于去掉了 (UN2)，生成元在 $y>0$ 一侧可具指数等任意超线性增长（如例 3.3(ii) 中的 $\mathbf 1_{y\ge 0}e^y$）。
conclusion: 给出允许 $y$ 双向超线性增长且负部仅需确定阶指数矩的唯一性定理，直接作为周迅等（2026）非凸推广的出发点。
proof_idea: 存在性由命题 2.1(ii) 给出；因解满足 $Y_\cdot\le K$，由 (EX)(2)+(3) 在 $y\le K$ 上直接得共轭下界 $f(t,y,q)\ge-\overline\alpha_t-\varphi(K)-\beta y^-+\frac{1}{2\gamma}|q|^2$，从而不需 (UN2) 与 $\bar p$ 即可走完命题 3.4 与定理 3.1(i) 的测度变换论证。
proof_sketch: 对 $y\le K$，合并 (EX)(2)（$y\le 0$）与 (EX)(3)（$0<y\le K$）即得含常数项 $-\varphi(K)$ 的二次共轭下界；随后与定理 3.1(i) 同理证得 $\mathcal E(q^*)$ 一致可积与唯一性。
key_step: 利用有界上界 $Y_\cdot\le K$ 将 $y>0$ 侧的任意一般增长 $\varphi(Y^+_s)$ 压成常数 $\varphi(K)$，彻底省去假设 (UN2)。
proof_steps:
  - source: 第 3 节定理 3.1(ii) 证明
    detail: 在 $y\le K$ 区域导出 $f$ 的二次下界，复用命题 3.4 与定理 3.1(i) 的停时测度变换论证。
sources_of_steps:
  - Wang–Li–Gu–Fan（2024）arXiv 修订稿，第 3 节
relations:
  - target: wlgf2024-prop2-1
    type: requires
    note: 调用分支 (ii) 提供上界有界无界解存在性。
  - target: zzf2026-thm1-1
    type: extended_by
    note: 被周迅等（2026）推广至叠加有界一致连续非凸扰动 $g_2(t,z)$ 的情形。
publish: true
status: published
---

## 补充说明

源稿第 384 行定理 3.1(ii) 证明中将 $-\beta y^--\varphi(y^+)$ 漏印一个减号作 $-\beta y^-\varphi(y^+)$，实际应为减法。
