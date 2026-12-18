---
id: fht2026-thm3-2-i
kind: result
result_scope: financial_economics
bsde_role: instantiated
aliases:
  - 动态效用对偶
  - dynamic concave utility representation
paper: fan-hu-tang-2026
title: 二次增长核下无界动态凹效用的 BSDE 对偶表示与可达性（Theorem 3.2(i)）
location: Fan–Hu–Tang（arXiv:2404.14059v3；SIFIN 修订稿第 3 节定理 3.2(i)，式 (3.1)–(3.4)）
source_url: https://arxiv.org/pdf/2404.14059v3
topics:
  - dynamic-concave-utility
  - dual-representation
  - quadratic-bsde
  - convex-generator
  - unbounded-terminal
  - exponential-moments
goals:
  - dual_representation
  - existence
  - uniqueness
  - application
dimension_y: scalar
noise: brownian
terminal:
  boundedness: unbounded_allowed
  integrability: exponential_all_orders
driver:
  y:
    - none
  z:
    - quadratic_growth
    - convex
assumptions:
  - (A0)：$f(\omega,t,\cdot)\ge 0$ 下半连续且凸，存在循序可测 $\bar q_t$ 使 $f(\omega,t,\bar q_t)=0$ a.e.。
  - (A1)：$f(\omega,t,q)\ge\frac{1}{2\gamma}|q|^2$（$\gamma>0$，故 $\bar q_t=0$）。
  - 终端禀赋 $\xi\in\bigcap_{\mu>0}\exp(\mu L)$（任意阶指数矩）。
solution:
  existence: BSDE (3.3) 存在适应解 $(Y,Z)$ 满足 $Y^*\in\bigcap_{\mu>0}\exp(\mu L)$，且 $Q(\xi,f)$ 非空。
  uniqueness: 在 $Y^*\in\bigcap_{\mu>0}\exp(\mu L)$ 解类中唯一，且 $U_t(\xi)=Y_t$；最优核 $\tilde q_s\in\partial g(s,Z_s)$ 属于 $Q(\xi,f)$ 并达到本质下确界。
proof_links:
  - 命题 2.3
  - 命题 4.1
  - 命题 4.3
  - de La Vallée Poussin 定理
verification: verified_original
statement: 当非负凸核 $f$ 满足二次下界 (A1) 且无界禀赋 $\xi$ 具任意阶指数矩时，动态凹效用 $U_t(\xi)$ 恰为共轭二次 BSDE (3.3) 的唯一解，且极小等价测度在次微分核 $\tilde q_s\in\partial g(s,Z_s)$ 处可达。
precise_statement: |-
  设 $f$ 满足 (A0) 与 (A1)：$f(\omega,t,q)\ge\frac{1}{2\gamma}|q|^2$。则其 Fenchel–Legendre 共轭 $g(\omega,t,z):=\sup_{q\in\mathbb R^d}(z\cdot q-f(\omega,t,q))$ 满足 (H0)+(H1)（$h=0$，$0\le g(t,z)\le\frac\gamma2|z|^2$）。对任意 $\xi\in\bigcap_{\mu>0}\exp(\mu L)$：
  1. BSDE $Y_t=\xi-\int_t^T g(s,Z_s)\,\mathrm{d}s+\int_t^T Z_s\cdot\mathrm{d}B_s$ 存在唯一适应解满足 $Y^*\in\bigcap_{\mu>0}\exp(\mu L)$；
  2. $\bar q=0\in Q(\xi,f)$ 非空，且对一切 $t\in[0,T]$ 有 $U_t(\xi)=Y_t$；
  3. 存在循序可测过程 $\tilde q_s\in\partial g(s,Z_s)$ 满足 $\tilde q\in Q(\xi,f)$ 并达到式 (3.2) 的本质下确界；
  4. $\{U_t(\cdot)\}_{t\in[0,T]}$ 是线性空间 $\bigcap_{\mu>0}\exp(\mu L)$ 上的动态凹效用。
hypotheses:
  - $d$ 维布朗运动滤过，$T>0$；$f$ 满足 (A0)+(A1)；$\xi\in\bigcap_{\mu>0}\exp(\mu L)$。
hypotheses_detail: 容许集 $Q(\xi,f)$ 要求 $L^q$ 为一致可积鞅且 $\mathbb E^{\mathbb Q_q}[|\xi|+\int_0^T f(s,q_s)\,\mathrm{d}s]<\infty$。注意 BSDE (3.3) 采用 $-\int g\,\mathrm{d}s+\int Z\cdot\mathrm{d}B_s$。
conclusion: 将 Delbaen–Hu–Bao（2011）的有界对偶表示推广至任意阶指数矩无界禀赋，并首次在无界设定下严格证明最优等价测度可达。
proof_idea: 先借 Briand–Hu（2008 推论 6）得唯一解，再用 Fenchel 不等式 (4.6)/(4.9) 与命题 4.3 式 (4.12) 控制相对熵 $\mathbb E[L^q_T\ln(1+L^q_T)]$ 证下界与次微分核一致可积性。
proof_sketch: 对任意 $q\in Q(\xi,f)$，式 (4.12) 与 (A1) 控制 $\mathbb E[L^q_T\ln(1+L^q_T)]<\infty$，配 Fenchel 不等式与 $Y^*\in\bigcap_{\mu>0}\exp(\mu L)$ 得 $\mathbb E^{\mathbb Q_q}[Y^*]<\infty$，由控制收敛得 $Y_t\le U_t(\xi)$。对 $\tilde q_s\in\partial g(s,Z_s)$，在停时 $\sigma_n$ 上利用 $Y_0=\mathbb E^{\mathbb Q^{\tilde q}_n}[Y_{\sigma_n}+\int_0^{\sigma_n}f(s,\tilde q_s)\,\mathrm{d}s]$ 与式 (4.12)+(4.6) 吸收 $\frac{1}{2\gamma}|\tilde q|^2$ 项，得 $\sup_n\mathbb E[L^{\tilde q}_{\sigma_n}\ln(1+L^{\tilde q}_{\sigma_n})]<\infty$，由 de La Vallée Poussin 证 $\tilde q\in Q(\xi,f)$ 且取等号。
key_step: 在局部停时 $\sigma_n$ 上用相对熵估计 (4.12) 配合 Fenchel 不等式的小参数 $\mu$ 吸收二次罚项，由 de La Vallée Poussin 导出次微分鞅 $L^{\tilde q}$ 的一致可积性。
proof_steps:
  - source: 第 4.2 节定理 3.2(i) 证明
    detail: 由命题 2.3(i) 得唯一解，用式 (4.12) 与 Fenchel 不等式证 $Y_t\le U_t(\xi)$。
  - source: 第 4.2 节定理 3.2(i) 证明
    detail: 取 $\tilde q_s\in\partial g(s,Z_s)$，停时局部化 + 相对熵闭环 + de La Vallée Poussin 证 $\tilde q\in Q(\xi,f)$ 与可达性。
sources_of_steps:
  - arXiv:2404.14059v3
  - Fan–Hu–Tang（2026）SIFIN 修订稿，第 3 节与第 4.2 节
relations:
  - target: fht2026-prop2-3
    type: requires
    note: 调用分支 (i)（Briand–Hu 2008 推论 6）获取 BSDE 唯一解。
  - target: fht2026-prop4-3
    type: requires
    note: 调用熵估计式 (4.12) 控制 $L^q\ln(1+L^q)$。
  - target: flrgz2026-lemma2-6
    type: used_in
    note: 被 Ferrari 等（2026，接受集稿）引理 2.6 直接调用以获得凸二次 BSDE 对偶可达性。
  - target: unbounded-dynamic-concave-utility
    type: used_in
    note: 二次机制核心应用定理。
publish: true
status: published
---

## 补充说明

本条是 `fan-hu-tang-2026` 从参考卡原位升级为正式论文后的核心目标结果，直接承接 `ferrari-laeven-rosazza-gianin-zullino-2026` 引理 2.6 的外部依赖。
