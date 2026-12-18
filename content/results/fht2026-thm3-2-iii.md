---
id: fht2026-thm3-2-iii
kind: result
result_scope: financial_economics
bsde_role: instantiated
aliases:
  - 动态效用对偶
  - dynamic concave utility representation
paper: fan-hu-tang-2026
title: 对数超线性增长核下无界动态凹效用的 BSDE 对偶表示与可达性（Theorem 3.2(iii)）
location: Fan–Hu–Tang（2026，SIFIN 修订稿），第 3 节定理 3.2(iii) 与第 4.4 节（当前解析稿无待核原 PDF）
source_url: https://arxiv.org/pdf/2404.14059v3
topics:
  - dynamic-concave-utility
  - dual-representation
  - super-linear-bsde
  - logarithmic-growth
  - convex-generator
  - unbounded-terminal
goals:
  - dual_representation
  - existence
  - uniqueness
  - application
dimension_y: scalar
noise: brownian
terminal:
  boundedness: unbounded_allowed
  integrability: l_exp_log_p
driver:
  y:
    - none
  z:
    - logarithmic_quasi_linear
    - convex
assumptions:
  - (A0) 成立，且 (A3)：$f(\omega,t,q)\ge c\exp(\frac{2\gamma^{-1}}{\lambda}|q|^{1/\lambda})-c$（$c,\gamma,\lambda>0$）。
  - 终端禀赋 $\xi\in\bigcup_{\mu>0}L\exp[\mu(\ln L)^{1+2\lambda}]$。
solution:
  existence: 当 $\xi\in L\exp[\bar\mu(\ln L)^{1+2\lambda}]$ 时，BSDE (3.3) 存在适应解满足 $Y^*\in L\exp[\tilde\mu(\ln L)^{1+2\lambda}]$（$\forall 0<\tilde\mu<\bar\mu$）。
  uniqueness: 在加权 $(D)$ 类解中唯一，且 $U_t(\xi)=Y_t$；最优核 $\tilde q_s\in\partial g(s,Z_s)\in Q(\xi,f)$ 可达。
proof_links:
  - 命题 2.3
  - 命题 4.1
  - 命题 4.3
verification: verified_original
statement: 当凸核 $f$ 满足指数型下界 (A3)（共轭 $g$ 为对数超线性增长）且 $\xi\in\bigcup_{\mu>0}L\exp[\mu(\ln L)^{1+2\lambda}]$ 时，动态凹效用 $U_t(\xi)$ 等于 BSDE (3.3) 唯一解且极小测度可达。
precise_statement: 设 $c,\gamma,\lambda>0$，$f$ 满足 (A0) 与 (A3)：$f(\omega,t,q)\ge c\exp(\frac{2\gamma^{-1}}{\lambda}|q|^{1/\lambda})-c$。则 $g=f^*$ 满足 (H0)+(H3)（含常数 $h=C_{c,\gamma,\lambda}>0$）。对任意 $\xi\in\bigcup_{\mu>0}L\exp[\mu(\ln L)^{1+2\lambda}]$（例如几何布朗运动欧式看涨期权支付 $(X_T-K)^+$，当 $\lambda\in(0,1/2]$），BSDE (3.3) 存在唯一适应解，$U_t(\xi)=Y_t$，极小值在 $\tilde q_s\in\partial g(s,Z_s)\in Q(\xi,f)$ 处达到，且 $\{U_t\}$ 为该线性空间上的动态凹效用。
hypotheses:
  - $d$ 维布朗运动滤过，$T>0$；$c,\gamma,\lambda>0$；$f$ 满足 (A0)+(A3)；$\xi\in\bigcup_{\mu>0}L\exp[\mu(\ln L)^{1+2\lambda}]$。
hypotheses_detail: 空间 $\bigcup_{\mu>0}L\exp[\mu(\ln L)^{1+2\lambda}]$ 严格包含于 $L^p$（$p>1$）的某些子集但显著宽于次二次指数矩空间，足以容纳对数正态期权支付（例 2.1）。
conclusion: 在指数惩罚核与对数超线性 BSDE 机制下首次建立无界动态凹效用对偶表示与可达性。
proof_idea: 借测试函数 $\tilde l(x)=(\tilde k+x)\exp(\mu[\ln(\tilde k+x)]^{\frac{1}{1+2\lambda}})$ 的随机指数估计 (4.14) 与广义 Young 不等式 (4.3)/(4.5) 闭环控制 $Y^*L^q_T$ 与 $L^{\tilde q}_{\sigma_n}$。
proof_sketch: 先由命题 2.3(iii) 与 Doob 极大不等式得 $Y^*\in L\exp[\tilde\mu(\ln L)^{1+2\lambda}]$（$\tilde\mu<\bar\mu$）；再用式 (4.14)（含任意小参数 $\varepsilon$）配合 Young 不等式 (4.5) 分别完成任意 $q\in Q(\xi,f)$ 下的 $\mathbb E^{\mathbb Q_q}[Y^*]<\infty$ 与次微分核 $\tilde q$ 的一致可积性证明。
key_step: 以 $\frac{1}{1+2\lambda}$ 与 $1+2\lambda$ 这一对互为倒数的对数幂指数完成 Young 分离。
proof_steps:
  - source: 第 4.4 节定理 3.2(iii) 证明
    detail: 结合命题 2.3(iii)、式 (4.14) 与式 (4.5) 证明下界与次微分核可达性。
sources_of_steps:
  - Fan–Hu–Tang（2026）SIFIN 修订稿，第 3 节与第 4.4 节
relations:
  - target: fht2026-prop2-3
    type: requires
    note: 调用分支 (iii)（Fan–Hu–Tang 2023 SPA + Doob）控制 $Y^*$。
  - target: fht2026-prop4-3
    type: requires
    note: 调用估计式 (4.14) 控制 $L^q_T\exp(\mu[\ln(1+L^q_T)]^{\frac{1}{1+2\lambda}})$。
publish: true
status: published
---

## 补充说明

**待核对源稿细节**：第 4.4 节式 (4.60)–(4.63) 在证明中直接写了 $\bar\mu$ 而非略小的 $\tilde\mu$（尽管式 (4.56) 仅保证 $Y^*\in L\exp[\tilde\mu(\ln L)^{1+2\lambda}]$）；将式 (4.14) 中的参数 $\mu$ 改选为 $\tilde\mu^{-\frac{1}{1+2\lambda}}$ 即可严格无误地闭合证明。
