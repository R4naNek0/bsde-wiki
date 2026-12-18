---
id: fht2026-thm3-2-ii
kind: result
result_scope: financial_economics
bsde_role: instantiated
aliases:
  - 动态效用对偶
  - dynamic concave utility representation
paper: fan-hu-tang-2026
title: 次二次增长核下无界动态凹效用的 BSDE 对偶表示与可达性（Theorem 3.2(ii)）
location: Fan–Hu–Tang（2026，SIFIN 修订稿），第 3 节定理 3.2(ii) 与第 4.3 节（当前解析稿无待核原 PDF）
source_url: https://arxiv.org/pdf/2404.14059v3
topics:
  - dynamic-concave-utility
  - dual-representation
  - sub-quadratic-bsde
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
  integrability: exp_subquadratic
driver:
  y:
    - none
  z:
    - sub_quadratic
    - convex
assumptions:
  - (A0) 成立，且 (A2)：$f(\omega,t,q)\ge\gamma^{-\frac{1}{\alpha-1}}|q|^{\alpha^*}$，其中 $\alpha\in(1,2)$、$\alpha^*=\frac{\alpha}{\alpha-1}>2$。
  - 终端禀赋 $\xi\in\bigcap_{\mu>0}\exp(\mu L^{2/\alpha^*})$（其中 $\frac{2}{\alpha^*}=\frac{2(\alpha-1)}{\alpha}\in(0,1)$）。
solution:
  existence: BSDE (3.3) 存在适应解满足 $Y^*\in\bigcap_{\mu>0}\exp(\mu L^{2/\alpha^*})$。
  uniqueness: 在 $Y^*\in\bigcap_{\mu>0}\exp(\mu L^{2/\alpha^*})$ 解类中唯一，且 $U_t(\xi)=Y_t$；最优核 $\tilde q_s\in\partial g(s,Z_s)$ 可达。
proof_links:
  - 命题 2.3
  - 命题 4.1
  - 命题 4.3
verification: verified_original
statement: 当凸核 $f$ 满足超二次幂下界 (A2)（共轭 $g$ 次二次增长 $|z|^\alpha$）且 $\xi\in\bigcap_{\mu>0}\exp(\mu L^{2/\alpha^*})$ 时，动态凹效用 $U_t(\xi)$ 等于次二次 BSDE (3.3) 唯一解且极小测度在次微分处可达。
precise_statement: 设 $\alpha\in(1,2)$、$\alpha^*=\frac{\alpha}{\alpha-1}>2$，$f$ 满足 (A0) 与 (A2)：$f(\omega,t,q)\ge\gamma^{-\frac{1}{\alpha-1}}|q|^{\alpha^*}$。则 $g=f^*$ 满足 (H0)+(H2)（$h=0$，$0\le g(t,z)\le\gamma|z|^\alpha$）。对任意 $\xi\in\bigcap_{\mu>0}\exp(\mu L^{2/\alpha^*})$，BSDE (3.3) 存在唯一适应解满足 $Y^*\in\bigcap_{\mu>0}\exp(\mu L^{2/\alpha^*})$，$U_t(\xi)=Y_t$，本质下确界在 $\tilde q_s\in\partial g(s,Z_s)\in Q(\xi,f)$ 处达到，且 $\{U_t\}$ 是该空间上的动态凹效用。
hypotheses:
  - $d$ 维布朗运动滤过，$T>0$；$\alpha\in(1,2)$；$f$ 满足 (A0)+(A2)；$\xi\in\bigcap_{\mu>0}\exp(\mu L^{2/\alpha^*})$。
hypotheses_detail: 因 $\frac{2}{\alpha^*}\in(0,1)$，空间 $\bigcap_{\mu>0}\exp(\mu L^{2/\alpha^*})$ 严格宽于任意阶指数矩空间 $\bigcap_{\mu>0}\exp(\mu L)$。例 3.3(vi) 给出 $f(q)=\frac14|q|^4\leftrightarrow g(z)=\frac34|z|^{4/3}$（$\frac{2}{\alpha^*}=\frac12$）。
conclusion: 在文献中首次建立次二次增长机制下无界动态凹效用的 BSDE 对偶表示与最优测度可达性（注 3.4）。
proof_idea: 以测试函数 $\bar l(x)=(e+x)[\ln(e+x)]^{\alpha^*/2}$ 的随机指数矩估计 (4.13) 替换二次情形的 $x\ln(1+x)$，配合 Young 不等式 (4.2)/(4.4) 完成下界与次微分可达性证明。
proof_sketch: 由 (A2) 与式 (4.13) 得 $\mathbb E[L^q_T(\ln(1+L^q_T))^{\alpha^*/2}]\le C\mathbb E^{\mathbb Q_q}[\int_0^T f(s,q_s)\,\mathrm{d}s]+C$；配合广义 Young 不等式 (4.4)（取 $\delta=2/\alpha^*$）把 $Y^*L^q_T$ 拆为 $\exp(\mu(Y^*)^{2/\alpha^*})$ 与 $L^q_T(\ln(1+L^q_T))^{\alpha^*/2}$，同时证得 $\mathbb E^{\mathbb Q_q}[Y^*]<\infty$ 与 $L^{\tilde q}_{\sigma_n}$ 的一致可积性。
key_step: 精确匹配 $L^q_T[\ln(1+L^q_T)]^{\alpha^*/2}$ 与 $\exp(\mu|Y^*|^{2/\alpha^*})$ 的对偶 Young 指数对 $(\alpha^*/2, 2/\alpha^*)$。
proof_steps:
  - source: 第 4.3 节定理 3.2(ii) 证明
    detail: 调用命题 2.3(ii)、式 (4.13) 与 (4.4) 证下界 $Y_t\le U_t(\xi)$ 及次微分核 $\tilde q\in Q(\xi,f)$ 可达。
sources_of_steps:
  - Fan–Hu–Tang（2026）SIFIN 修订稿，第 3 节与第 4.3 节
relations:
  - target: fht2026-prop2-3
    type: requires
    note: 调用分支 (ii)（Fan–Hu 2021）提供次二次 BSDE 适定性。
  - target: fht2026-prop4-3
    type: requires
    note: 调用估计式 (4.13) 控制 $L^q_T[\ln(1+L^q_T)]^{\alpha^*/2}$。
  - target: fht2026-thm3-2-i
    type: compared_with
    note: 较二次机制允许更重尾的无界终端 $\exp(\mu L^{2/\alpha^*})$。
publish: true
status: published
---

## 补充说明

该结果对应统一理论稿 `fan-hu-tang-2026-unified` 第 4.2 节定理 4.6 的动态效用应用，并补上了核心函数 $f$ 侧的对偶下确界可达性证明。
