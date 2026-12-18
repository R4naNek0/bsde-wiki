---
id: fht2026u-thm2-2
kind: result
result_scope: bsde_theory
bsde_role: central
aliases:
  - 无界解存在性
  - unbounded BSDE existence
paper: fan-hu-tang-2026-unified
title: 测试函数法的一般无界解存在性定理（Theorem 2.2）
location: Fan–Hu–Tang（2026，统一理论稿），第 2.1 节定理 2.2（thm:2.2），式 (3)–(5)
source_url: https://arxiv.org/abs/2309.06233
topics:
  - test-function-method
  - unbounded-terminal
  - a-priori-bound
  - localization
goals:
  - existence
  - a_priori_bound
dimension_y: scalar
noise: brownian
terminal:
  boundedness: unbounded_allowed
  integrability: phi_0_moment
driver:
  y:
    - general_phi_growth
  z:
    - quadratic_growth
assumptions:
  - (EX1)：$g(\omega,t,\cdot,\cdot)$ 几乎处处连续。
  - (EX2)：局部二次控制 $|g(\omega,t,y,z)|\le H(\omega,t,|y|)+\Gamma(\omega,t,|y|)|z|^2$，$H,\Gamma$ 关于 $x$ 非减，$\Gamma$ 左连续且 $\int_0^T H(t,x)\,\mathrm{d}t+\sup_t\Gamma(t,x)<\infty$ a.s.。
  - (EX3)：存在 $h\in\bar{\mathbf S}$ 使 $\operatorname{sgn}(y)g(\omega,t,y,z)\le f_t(\omega)+h(t,|y|,|z|)$。
  - 存在 $g$ 的测试函数 $\varphi\in\mathbf S$（满足式 (3)）使 $\mathbb E[\varphi(T,|\xi|+\int_0^T f_s\,\mathrm{d}s)]<\infty$（式 (4)）。
solution:
  existence: 存在适应解 $(Y,Z)$ 使 $\varphi(t,|Y_t|+\int_0^t f_s\,\mathrm{d}s)$ 为 $(D)$ 类下鞅且满足先验估计式 (5)。
  uniqueness: not_claimed
proof_links:
  - Itô–Tanaka 公式
  - Kobylanski 2000
  - Briand–Hu 2006 局部化
verification: verified_original
statement: 只要生成元满足连续性 (EX1)、局部二次控制 (EX2) 与单侧增长 (EX3)，且存在满足式 (3) 的测试函数 $\varphi\in\mathbf S$ 使终端数据 $\varphi$-可积，则一维 BSDE 至少存在一个使 $\varphi(t,|Y_t|+\int_0^t f_s\,\mathrm{d}s)$ 为 $(D)$ 类下鞅的适应解。
precise_statement: |-
  设 $\xi$ 为 $\mathcal F_T$-可测随机变量，$g$ 满足 (EX1)–(EX3)，且存在测试函数 $\varphi\in\mathbf S$（$\varphi_s\ge 0,\varphi_x>0,\varphi_{xx}>0$，满足 $-\varphi_x(s,x)h(s,x,\bar x)+\frac12\varphi_{xx}(s,x)|\bar x|^2+\varphi_s(s,x)\ge 0$）使得
  $$\mathbb E\!\left[\varphi\!\left(T,|\xi|+\int_0^T f_s\,\mathrm{d}s\right)\right]<+\infty.$$
  则 BSDE$(\xi,g)$（式 (1)）存在适应解 $(Y,Z)$，使得 $(\varphi(t,|Y_t|+\int_0^t f_s\,\mathrm{d}s))_{t\in[0,T]}$ 是 $(D)$ 类下鞅；特别地，对一切 $t\in[0,T]$：
  $$\varphi\!\left(t,|Y_t|+\int_0^t f_s\,\mathrm{d}s\right)\le\mathbb E\!\left[\varphi\!\left(T,|\xi|+\int_0^T f_s\,\mathrm{d}s\right)\,\Big|\,\mathcal F_t\right].$$
hypotheses:
  - $d$ 维布朗运动滤过，$T>0$；BSDE (1) 采用 $+\int_t^T g\,\mathrm{d}s-\int_t^T Z\cdot\mathrm{d}B_s$。
  - (EX1)–(EX3) 及测试函数可积条件式 (4)。
hypotheses_detail: 本定理仅声称存在性与先验界，不声称唯一性。(EX2) 中允许 $H,\Gamma$ 为随机过程且 $\Gamma$ 仅需左连续，弱于早期文献的确定性局部有界条件（注 2.4、2.9）。
conclusion: 建立一套与具体增长阶数解耦的抽象无界存在性引擎：任何增长机制只需构造一个测试函数 $\varphi\in\mathbf S$ 即可直接套用。
proof_idea: 先对有界解用 Itô–Tanaka 导出一致下鞅先验界，再按 Briand–Hu（2006）作双向截断 $\xi^{n,p},g^{n,p}$、用 Kobylanski（2000）取极大有界解、借双停时 $\tau_m,\sigma_{m,l}$ 与有界二次稳定性过极限。
proof_sketch: 令 $\bar Y_t=|Y_t|+\int_0^t f_s\,\mathrm{d}s$，Itô–Tanaka 与测试函数不等式 (3) 给出 $\mathrm d\varphi(s,\bar Y_s)\ge\varphi_x\bar Z_s\cdot\mathrm{d}B_s$。对双截断 $(\xi^{n,p},g^{n,p})$ 取 Kobylanski 极大有界解 $(Y^{n,p},Z^{n,p})$，其在 $n$ 递增、$p$ 递减且一致受控于条件期望上界。定义 $\tau_m$ 控制 $|Y^{n,p}|$ 界为 $m$，$\sigma_{m,l}$ 控制 $\int H(\cdot,m)+\sup\Gamma(\cdot,m)\le l$，在 $[0,\sigma_{m,l}]$ 上调用 Luo–Fan（2018 命题 3.1）过极限并由停时一致性拼接出全局解 $(Y,Z)$。
key_step: 引入双层停时 $(\tau_m,\sigma_{m,l})$ 同时锁住解振幅 $|Y^{n,p}|\le m$ 与随机局部二次系数 $\Gamma(s,m)\le l$，将抽象测试函数界接入有界二次 BSDE 稳定性理论。
proof_steps:
  - source: 第 2.1 节定理 2.2 证明第 1 步
    detail: 对有界解应用 Itô–Tanaka 与测试函数微分不等式 (3)，导出先验估计式 (5)。
  - source: 第 2.1 节定理 2.2 证明第 2 步
    detail: 双截断 + Kobylanski 极大解 + 双停时 $(\tau_m,\sigma_{m,l})$ 局部化 + 稳定性过极限并验证 $(D)$ 类下鞅。
sources_of_steps:
  - Fan–Hu–Tang（2026）统一理论稿，第 2.1 节
relations:
  - target: bh2006-thm2
    type: generalizes
    note: 将 Briand–Hu（2006）的指数变换与局部化推广至任意测试函数 $\varphi\in\mathbf S$。
  - target: fht2026u-thm2-3
    type: used_in
    note: 通过代入四类显式测试函数导出对数拟线性存在性。
  - target: fht2026u-thm2-8
    type: used_in
    note: 通过代入次二次/二次测试函数导出定理 2.8。
  - target: test-function-a-priori
    type: used_in
    note: 测试函数法的核心抽象定理。
publish: true
status: published
---

## 补充说明

本定理在抽象层面彻底分离了「存在性构造（固定模板）」与「测试函数构造（依增长机制定制）」。
