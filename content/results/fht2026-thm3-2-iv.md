---
id: fht2026-thm3-2-iv
kind: result
result_scope: financial_economics
bsde_role: instantiated
aliases:
  - 动态效用对偶
  - dynamic concave utility representation
paper: fan-hu-tang-2026
title: 有界核（线性增长）下无界动态凹效用的 BSDE 对偶表示与可达性（Theorem 3.2(iv)）
location: Fan–Hu–Tang（2026，SIFIN 修订稿），第 3 节定理 3.2(iv) 与第 4.5 节（当前解析稿无待核原 PDF）
source_url: https://arxiv.org/pdf/2404.14059v3
topics:
  - dynamic-concave-utility
  - dual-representation
  - lipschitz-bsde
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
    - lipschitz
    - linear_growth
    - convex
assumptions:
  - (A0) 成立，且 (A4)：对一切 $|q|>\gamma$ 有 $f(\omega,t,q)=+\infty$（故 $|\bar q_t|\le\gamma$）。
  - 终端禀赋 $\xi\in\bigcap_{\bar\mu>0}L\exp[\bar\mu(\ln L)^{1/2}]$（严格宽于 $\bigcup_{p>1}L^p$）。
solution:
  existence: BSDE (3.3) 存在适应解满足 $|Y_t|\exp(\bar\mu\sqrt{\ln(1+|Y_t|)})$ 对一切 $\bar\mu>0$ 属 $(D)$ 类。
  uniqueness: 在上述加权 $(D)$ 类中唯一，且 $U_t(\xi)=Y_t$；最优有界核 $\tilde q_s\in\partial g(s,Z_s)$（$|\tilde q_s|\le\gamma$）自动属于 $Q(\xi,f)$ 并达到本质下确界。
proof_links:
  - 命题 2.3
  - 命题 4.1
  - Novikov 条件
verification: verified_original
statement: 当凸核 $f$ 支集有界 $|q|\le\gamma$（共轭 $g$ 为 $\gamma$-利普希茨线性增长）且 $\xi\in\bigcap_{\bar\mu>0}L\exp[\bar\mu(\ln L)^{1/2}]$ 时，动态凹效用 $U_t(\xi)$ 等于线性增长 BSDE (3.3) 的唯一解且极小测度在有界次微分核处可达。
precise_statement: 设 $f$ 满足 (A0) 与 (A4)：$|q|>\gamma\Rightarrow f(\omega,t,q)=+\infty$。则 $g=f^*$ 满足 (H0)+(H4)（$h=0$，$-\gamma|z|\le g(t,z)\le\gamma|z|$，且 $g$ 关于 $z$ 为 $\gamma$-利普希茨连续）。对任意 $\xi\in\bigcap_{\bar\mu>0}L\exp[\bar\mu(\ln L)^{1/2}]$，BSDE (3.3) 存在唯一适应解使 $|Y_t|\exp(\bar\mu\sqrt{\ln(1+|Y_t|)})$ 对每个 $\bar\mu>0$ 属 $(D)$ 类，$U_t(\xi)=Y_t$，本质下确界由有界次微分核 $\tilde q_s\in\partial g(s,Z_s)$（$|\tilde q_s|\le\gamma$）达到，且 $\{U_t\}$ 是该空间上的动态凹效用。
hypotheses:
  - $d$ 维布朗运动滤过，$T>0$；$\gamma>0$；$f$ 满足 (A0)+(A4)；$\xi\in\bigcap_{\bar\mu>0}L\exp[\bar\mu(\ln L)^{1/2}]$。
hypotheses_detail: 空间 $\bigcap_{\bar\mu>0}L\exp[\bar\mu(\ln L)^{1/2}]$ 严格包含 $\bigcup_{p>1}L^p$（从而包含所有 $L^2$ 及一般利普希茨 SDE 终值），将 Chen–Peng 的 $g$-期望与 Huber 截断核从 $L^2$ 显著推广。
conclusion: 在线性增长机制下给出超出 $L^p$（$p>1$）的极宽无界对偶表示与自动一致可积的最优有界核。
proof_idea: 因 $|q|\le\gamma$，Novikov 条件自动保证 $L^q$ 是一致可积鞅且具任意阶高斯型尾部估计；结合 Young 不等式 (4.7) 与 Hu–Tang（2018 引理 2.6）证下界与可达性。
proof_sketch: 任意 $q\in Q(\xi,f)$ 必须几乎处处满足 $|q_s|\le\gamma$（否则积分罚项为 $+\infty$），故 $Q(\xi,f)=\bar Q(\xi,f)$。由 $L^q$ 的高斯尾界、Young 不等式 (4.7) 及 [42, Lem. 2.6] 证 $\mathbb E^{\mathbb Q_q}[\sup_t|Y_t|]<\infty$（或条件一致可积）导出下界；因 $g$ 为 $\gamma$-利普希茨，任何 $\tilde q_s\in\partial g(s,Z_s)$ 自动满足 $|\tilde q_s|\le\gamma$，由 Novikov 立即得 $\tilde q\in Q(\xi,f)$ 并达到等号。
key_step: 利用 $g$ 的 $\gamma$-利普希茨性使次微分核自动有界 $|\tilde q_s|\le\gamma$，从而绕开复杂的熵闭环直接满足 Novikov 条件。
proof_steps:
  - source: 第 4.5 节定理 3.2(iv) 证明
    detail: 归约至有界核集 $\bar Q(\xi,f)$，利用式 (4.7) 与 Hu–Tang（2018）引理完成下界与可达性证明。
sources_of_steps:
  - Fan–Hu–Tang（2026）SIFIN 修订稿，第 3 节与第 4.5 节
relations:
  - target: fht2026-prop2-3
    type: requires
    note: 调用分支 (iv)（Hu–Tang 2018 / Buckdahn–Hu–Tang 2018）。
  - target: fht2026u-thm3-13
    type: compared_with
    note: 与统一理论稿 $\delta=0,\lambda=0$ 线性增长结果对应。
publish: true
status: published
---

## 补充说明

源稿式 (4.75) 分母印为 $T-t$，结合上下文应为 $T$（待核对正式版）。在特例 $f(q)=0$（$|q|\le\gamma$）、$+\infty$（$|q|>\gamma$）下（例 3.3(ii)），本定理将经典 $g$-期望 $g(z)=\gamma|z|$ 推广到严格大于 $\bigcup_{p>1}L^p$ 的空间。
