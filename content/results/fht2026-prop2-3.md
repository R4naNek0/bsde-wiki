---
id: fht2026-prop2-3
kind: result
result_scope: bsde_theory
bsde_role: central
aliases:
  - 解的适定性
  - BSDE well-posedness
paper: fan-hu-tang-2026
title: 四类增长机制下凸 BSDE 无界解的适定性汇总（Proposition 2.3）
location: Fan–Hu–Tang（2026，SIFIN 修订稿），第 2 节命题 2.3，式 (2.1)（当前解析稿无待核原 PDF）
source_url: https://arxiv.org/pdf/2404.14059v3
topics:
  - quadratic-bsde
  - sub-quadratic-bsde
  - super-linear-bsde
  - convex-generator
  - unbounded-terminal
  - exponential-moments
goals:
  - existence
  - uniqueness
  - integrability
dimension_y: scalar
noise: brownian
terminal:
  boundedness: unbounded_allowed
  integrability: exponential_all_orders
driver:
  y:
    - none
  z:
    - convex
    - quadratic_growth
    - sub_quadratic
    - logarithmic_quasi_linear
    - linear_growth
assumptions:
  - (H0)：$g(\omega,t,\cdot)$ 几乎处处凸；分别附加 (H1) 二次、(H2) 次二次、(H3) 对数超线性或 (H4) 线性增长上界。
  - $\bar\xi:=|\xi|+\int_0^T h_t\,\mathrm{d}t$ 分别落入四类匹配的无界可积空间。
solution:
  existence: 四类机制下均存在适应解 $(Y,Z)$，其中 $Y^*$（或 $|Y_t|$ 的加权函数）落入与终端匹配的指数矩/Orlicz 类。
  uniqueness: 在各自对应的无界解类（(i)–(ii) 为 $Y^*$ 指数矩类，(iii)–(iv) 为加权 $(D)$ 类）中唯一。
proof_links:
  - Briand–Hu 2008 推论 6
  - Doob 极大不等式
verification: verified_original
statement: 汇总凸生成元标量 BSDE (2.1) 在二次、次二次、对数超线性与线性四种 $z$ 增长机制下无界适应解的存在唯一性与上确界可积性估计。
precise_statement: |-
  考虑标量 BSDE $Y_t=\xi-\int_t^T g(s,Z_s)\,\mathrm{d}s+\int_t^T Z_s\cdot\mathrm{d}B_s$（式 (2.1)），记 $\bar\xi:=|\xi|+\int_0^T h_t\,\mathrm{d}t$，$Y^*:=\sup_{t\in[0,T]}|Y_t|$。设 (H0) 成立：
  (i) 若 (H1)（$|g|\le h_t+\frac\gamma2|z|^2$）且 $\bar\xi\in\bigcap_{\mu>0}\exp(\mu L)$，则存在唯一解满足 $Y^*\in\bigcap_{\mu>0}\exp(\mu L)$；
  (ii) 若 (H2)（$|g|\le h_t+\gamma|z|^\alpha,\ \alpha\in(1,2)$）且 $\bar\xi\in\bigcap_{\mu>0}\exp(\mu L^{2/\alpha^*})$，则存在唯一解满足 $Y^*\in\bigcap_{\mu>0}\exp(\mu L^{2/\alpha^*})$；
  (iii) 若 (H3)（$|g|\le h_t+\gamma|z|(\ln(e+|z|))^\lambda,\ \lambda>0$）且 $\bar\xi\in\bigcap_{\mu>0}L\exp[\mu(\ln L)^{(\frac12+\lambda)\vee(2\lambda)}]$，则存在唯一解使 $|Y_t|\exp(\mu(\ln(1+|Y_t|))^{(\frac12+\lambda)\vee(2\lambda)})$ 属 $(D)$ 类（$\forall\mu>0$）；若进一步 $\bar\xi\in L\exp[\bar\mu(\ln L)^{1+2\lambda}]$，则 $Y^*\in L\exp[\tilde\mu(\ln L)^{1+2\lambda}]$（$\forall 0<\tilde\mu<\bar\mu$）；
  (iv) 若 (H4)（$|g|\le h_t+\gamma|z|$）且 $\bar\xi\in L\exp[\mu(\ln L)^{1/2}]$（$\mu>\gamma\sqrt{2T}$），则存在唯一解使 $|Y_t|\exp(\tilde\mu\sqrt{\ln(1+|Y_t|)})$ 属 $(D)$ 类；若对一切 $\bar\mu>0$ 成立，则对一切 $\bar\mu>0$ 属 $(D)$ 类。
hypotheses:
  - 有限期限 $T>0$，$d$ 维布朗运动滤过；生成元 $g(\omega,t,z)$ 独立于 $y$ 且关于 $z$ 凸。
hypotheses_detail: 本命题的筛选字段因涵盖四类分支而以二次机制为代表标注；各分支精确可积类以上述精确陈述为准。注 2.2 指出 (H0)+(H4) 自动蕴含 $g$ 关于 $z$ 为 $\gamma$-利普希茨连续。
conclusion: 为定理 3.2(i)–(iv) 提供四类无界 BSDE 的先验适定性与上确界可积性底座。
proof_idea: 分别引用 Briand–Hu（2008 推论 6）、Fan–Hu（2021 定理 3.1）、Fan–Hu–Tang（2023 SPA 定理 2.4）与 Hu–Tang（2018）/ Buckdahn–Hu–Tang（2018），并在 (iii) 中补用 Doob 极大不等式导出 $Y^*$ 的略降阶指数可积性。
proof_sketch: 前作给出逐点 $(D)$ 类与指数矩存在唯一性；(iii) 中将先验条件期望界提升至 $\sup_{t\in[0,T]}$ 时，由 Doob $L^p$ 极大不等式以略小的 $\tilde\mu<\bar\mu$ 控制 $Y^*$。
key_step: 在四类增长下统一控制 $Y^*=\sup_{t\in[0,T]}|Y_t|$ 的可积性，为后续在 Girsanov 测度 $\mathbb Q_q$ 下验证 $\mathbb E^{\mathbb Q_q}[Y^*]<\infty$ 铺路。
proof_steps:
  - source: 第 2 节命题 2.3
    detail: 汇总四篇前作的无界 BSDE 适定性结论，并在 (iii) 补充 Doob 极大不等式提升至 $Y^*$。
sources_of_steps:
  - Fan–Hu–Tang（2026）SIFIN 修订稿，第 2 节
relations:
  - target: bh2008-cor6
    type: requires
    note: 分支 (i) 直接来自 Briand–Hu（2008）推论 6。
  - target: fht2026u-thm3-15
    type: compared_with
    note: 与统一理论稿定理 3.15（及定理 3.13）的适定性体系直接对应。
  - target: fht2026-thm3-2-i
    type: used_in
    note: 支撑定理 3.2 四类对偶表示的 BSDE 存在唯一性步骤。
publish: true
status: published
---

## 补充说明

本命题将四类无界凸 BSDE 的解类并列对照，是查阅不同增长阶数对应终端空间与 $Y^*$ 范数的便捷入口。
