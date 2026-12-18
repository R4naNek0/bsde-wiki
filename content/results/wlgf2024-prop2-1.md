---
id: wlgf2024-prop2-1
kind: result
result_scope: bsde_theory
bsde_role: central
aliases:
  - 无界解存在性
  - unbounded BSDE existence
paper: wang-li-gu-fan-2024
title: 单侧二次增长与一般 $y$ 增长 BSDE 的无界解存在性（Proposition 2.1）
location: Wang–Li–Gu–Fan（2024，arXiv:2401.17560 修订稿），第 2 节命题 2.1，式 (2.1)–(2.3)（无待核原 PDF）
source_url: https://arxiv.org/abs/2401.17560
topics:
  - quadratic-bsde
  - unbounded-terminal
  - exponential-moments
  - localization
goals:
  - existence
  - a_priori_bound
dimension_y: scalar
noise: brownian
terminal:
  boundedness: unbounded_allowed
  integrability: single_exponential_moment
driver:
  y:
    - general_phi_growth
    - unilateral_linear
  z:
    - quadratic_growth
assumptions:
  - $g$ 关于 $(y,z)$ 连续且满足 (EX)：(1) $-\mathbf 1_{y>0}g\le\underline\alpha_t+\beta|y|+\frac\gamma2|z|^2$；(2) $\mathbf 1_{y\le 0}g\le\overline\alpha_t+\beta|y|+\frac\gamma2|z|^2$；(3) $|g|\le\overline\alpha_t+\varphi(|y|)+\frac\gamma2|z|^2$。
  - 存在 $p>\gamma$ 使 $\mathbb E[\exp(pe^{\beta T}(\xi^-+\int_0^T\overline\alpha_t\,\mathrm{d}t))]<\infty$。
  - (i) 存在 $\bar p>\gamma$ 使 $\mathbb E[\exp(\bar pe^{\beta T}(\xi^++\int_0^T\underline\alpha_t\,\mathrm{d}t))]<\infty$；或 (ii) $\xi^++\int_0^T\underline\alpha_t\,\mathrm{d}t\le M$。
solution:
  existence: (i) 存在解 $(Y,Z)$ 满足式 (2.1)、(2.2) 与 $Z\in\mathcal M^2$；(ii) 存在解满足式 (2.1)、$Y_\cdot\le K$ 与 $Z\in\mathcal M^2$。
  uniqueness: not_claimed
proof_links:
  - Itô–Tanaka 指数变换
  - Briand–Hu 2008 命题 3 局部化
  - Doob 极大不等式
verification: verified_original
statement: 在非对称单侧增长假设 (EX) 与负部确定阶指数矩（$p>\gamma$）下，只要正部具确定阶指数矩（$\bar p>\gamma$）或有界，一维二次 BSDE (1.1) 至少存在一个满足对应非对称上确界指数矩估计与 $Z\in\mathcal M^2$ 的无界适应解。
precise_statement: |-
  设 $g$ 关于 $(y,z)$ 连续、满足 (EX)，且对某 $p>\gamma$ 有 $\mathbb E[\exp(pe^{\beta T}(\xi^-+\int_0^T\overline\alpha_t\,\mathrm{d}t))]<\infty$。记 $A_\beta(t):=e^{\beta t}(Y^-_t+\int_0^t\overline\alpha_s\,\mathrm{d}s)$ 与 $\overline A_\beta(t):=e^{\beta t}(Y^+_t+\int_0^t\underline\alpha_s\,\mathrm{d}s)$：
  (i) 若存在 $\bar p>\gamma$ 使 $\mathbb E[\exp(\bar pe^{\beta T}(\xi^++\int_0^T\underline\alpha_t\,\mathrm{d}t))]<\infty$，则 BSDE (1.1) 存在适应解 $(Y,Z)$ 满足式 (2.1) $\mathbb E[\exp(p\sup_t A_\beta(t))]<\infty$、式 (2.2) $\mathbb E[\exp(\bar p\sup_t\overline A_\beta(t))]<\infty$ 及 $Z\in\mathcal M^2$；
  (ii) 若 $\xi^++\int_0^T\underline\alpha_t\,\mathrm{d}t\le M$，则 BSDE (1.1) 存在适应解 $(Y,Z)$ 满足式 (2.1)、$Y_\cdot\le K$（某常数 $K>0$）及 $Z\in\mathcal M^2$。
hypotheses:
  - $d$ 维布朗运动滤过，$T>0$，BSDE (1.1)（$-\int g\,\mathrm{d}s+\int Z\cdot\mathrm{d}B_s$），(EX) 与非对称指数矩条件。
hypotheses_detail: 本命题仅声称存在性与先验估计，不声称唯一性。分支 (ii) 被周迅–张雅琦–范胜君（2026）直接调用以获取非凸二次 BSDE 的存在性。
conclusion: 精细分离 $\xi^+$ 与 $\xi^-$ 的上/下侧增长过程 $\underline\alpha_t,\overline\alpha_t$ 及指数矩阶数 $\bar p,p$，为第 3–4 节唯一性定理与后续非凸工作提供存在性基础。
proof_idea: 对 $Y^+_t,Y^-_t$ 分别施用单侧指数函数 $\psi(s,x;l,\kappa,\lambda)=\exp(\lambda e^{\kappa s}x+\lambda\int_0^s l(r)e^{\kappa r}\,\mathrm{d}r)$ 与 Itô–Tanaka 导出先验界 (2.3)，再按 Briand–Hu 局部化与 Doob 极大不等式过极限。
proof_sketch: 对 $Y^+_t$ 用 (EX)(1) 与 $\psi(\cdot;\underline\alpha,\beta,\bar p)$、对 $Y^-_t$ 用 (EX)(2) 与 $\psi(\cdot;\overline\alpha,\beta,p)$ 分别得条件指数矩界 (2.3)；分支 (ii) 在 (2.3) 中取 $\bar p=2\gamma$ 即得 $2\gamma Y^+_t\le\exp(2\gamma e^{\beta T}M)$ 导出上界常数 $K$。
key_step: 将正部 $Y^+$ 与负部 $Y^-$ 的单侧指数变换彻底解耦，使各自独立采用不同的主导过程 $(\underline\alpha,\overline\alpha)$ 与指数阶 $(\bar p,p)$。
proof_steps:
  - source: 第 2 节命题 2.1 证明
    detail: 分别对 $Y^+$ 和 $Y^-$ 构造单侧指数下鞅界 (2.3)，再用局部化与 Doob 极大不等式完成 (i)–(ii)。
sources_of_steps:
  - Wang–Li–Gu–Fan（2024）arXiv 修订稿，第 2 节
relations:
  - target: bh2006-thm2
    type: extends
    note: 将双向对称指数估计细化为正负部解耦的非对称估计与一般双侧增长 $\varphi(|y|)$。
  - target: wlgf2024-thm3-1-i
    type: used_in
    note: 提供定理 3.1(i)–(iii) 与定理 4.1 的解存在性。
  - target: zzf2026-thm1-1
    type: used_in
    note: 分支 (ii) 被周迅等（2026）直接用于证明非凸二次 BSDE 的解存在性。
publish: true
status: published
---

## 补充说明

注 2.2 说明当 $\underline\alpha=\overline\alpha$ 时，(EX)(1) 与 (EX)(2) 合并为常见的单侧增长条件 $-\operatorname{sgn}(y)g(t,y,z)\le\overline\alpha_t+\beta|y|+\frac\gamma2|z|^2$。
