---
id: fht2026u-prop2-7
kind: result
result_scope: analysis_pde
bsde_role: auxiliary
aliases:
  - 杨氏不等式
  - logarithmic Young inequality
paper: fan-hu-tang-2026-unified
title: 对数型 Young 关键不等式（Proposition 2.7）
location: Fan–Hu–Tang（2026，统一理论稿），第 2.2 节命题 2.7（pro:2.5）与附录 A，式 (11)
source_url: https://arxiv.org/abs/2309.06233
topics:
  - logarithmic-growth
  - test-function-method
  - a-priori-bound
goals:
  - a_priori_bound
dimension_y: not_applicable
noise: not_applicable
terminal:
  boundedness: not_applicable
  integrability: not_applicable
driver:
  y:
    - not_applicable
  z:
    - not_applicable
assumptions:
  - $p>1$，$\lambda\in\mathbb R$。
solution:
  existence: not_applicable
  uniqueness: not_applicable
proof_links:
  - 附录 A 初等微积分分析
verification: verified_original
statement: 对任意 $p>1$ 与 $\lambda\in\mathbb R$，存在阈值 $k_{\lambda,p}\ge e$ 使 $2xy(\ln(k+y))^\lambda\le px^2(\ln(k+x))^{2\lambda}+y^2$ 对一切 $k\ge k_{\lambda,p}$ 和 $x,y>0$ 成立；而当 $p=1$ 且 $\lambda\ne 0$ 时不存在这样的 $k$。
precise_statement: |-
  对任意 $p>1$ 与 $\lambda\in\mathbb R$，存在常数 $k_{\lambda,p}\ge e$，使得对任意 $k\ge k_{\lambda,p}$ 与任意 $x,y>0$，有式 (11)：
  $$2xy\bigl(\ln(k+y)\bigr)^\lambda\le p x^2\bigl(\ln(k+x)\bigr)^{2\lambda}+y^2.$$
  反之，当 $p=1$ 时，除非 $\lambda=0$，否则不存在满足上式的常数 $k$。
hypotheses:
  - $p>1$，$\lambda\in\mathbb R$，$x,y>0$。
hypotheses_detail: 注 A.1 指出，该不等式既简化了 Fan–Hu–Tang（2023 SCL 命题 3.2）对 $\lambda<0$ 的证明，又把 Fan–Hu–Tang（2023 SPA 命题 3.2）对 $\lambda>1$ 要求的 $p>4^{(\lambda-1)^+}$ 改进至任意 $p>1$。
conclusion: 为全部对数拟线性 BSDE（$\lambda\in\mathbb R$）的测试函数法提供统一的分离不等式。
proof_idea: 按 $y$ 相对 $x$ 的大小分区讨论，利用 $t\mapsto t/(\ln(k+t))^{|\lambda|}$ 在 $k$ 足够大时的单调性与经典 $2ab\le a^2+b^2$ 配平。
proof_sketch: 在定理 2.3 中取 $p=2$、$x=\frac{\gamma\varphi_x}{\varphi_{xx}}$、$y=\bar x$，直接把 $-\varphi_x\gamma\bar x(\ln(k+\bar x))^\lambda+\frac12\varphi_{xx}\bar x^2$ 放缩为 $-\frac{\gamma^2\varphi_x^2}{\varphi_{xx}}(\ln(k+\frac{\gamma\varphi_x}{\varphi_{xx}}))^{2\lambda}$，彻底消去 $\bar x$。
key_step: 以足够大的偏移量 $k\ge k_{\lambda,p}$ 压平对数因子在 $y\gg x$ 或 $y\ll x$ 时的失配，对任意 $\lambda\in\mathbb R$ 做到 $p>1$ 尖锐成立。
proof_steps:
  - source: 附录 A 命题 2.7 证明
    detail: 对 $\lambda>0$ 与 $\lambda<0$ 分别按 $y$ 与 $x$ 的比值分区证明，并构造 $p=1,\lambda\ne 0$ 时的反例。
sources_of_steps:
  - Fan–Hu–Tang（2026）统一理论稿，第 2.2 节与附录 A
relations:
  - target: fht2026u-thm2-3
    type: used_in
    note: 将式 (3) 化为纯 $(s,x)$ 微分不等式式 (12) 的唯一桥梁。
publish: true
status: published
---

## 补充说明

该初等不等式具高度独立复用价值，适用于任何含 $|z|(\ln(e+|z|))^\lambda$ 增长的 BSDE、FBSDE 或半线性 PDE 先验估计。
