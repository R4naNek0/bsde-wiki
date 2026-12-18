---
id: flrgz2026-lemmab-1
kind: result
result_scope: financial_economics
aliases:
  - 停时风险度量
  - risk measures at stopping times
paper: ferrari-laeven-rosazza-gianin-zullino-2026
title: 有限值停时上的非线性可选抽样与递归性（Lemma B.1）
location: Ferrari 等（arXiv:2611.35922v1），引理 B.1
source_url: https://arxiv.org/pdf/2611.35922v1
topics:
  - dynamic-risk-measures
  - acceptance-sets
  - time-consistency
goals:
  - characterization
dimension_y: not_applicable
noise: general
terminal:
  boundedness: bounded
  integrability: l_infinity
driver:
  y:
    - not_applicable
  z:
    - not_applicable
assumptions:
  - $\rho$ 为 $L^\infty$ 上归一化、时间一致、现金可加的动态风险度量；$\theta,\theta^\prime\in\Theta_f$ 为取值于 $[0,T]$ 有限网格的 $\mathbb F$-停时。
solution:
  existence: not_applicable
  uniqueness: not_applicable
proof_links: []
verification: verified_original
statement: 确定时刻的现金可加时间一致风险度量可自然延拓到有限值停时族，保持全部基本性质并满足非线性可选抽样递归等式（B.2）。
precise_statement: |-
  按式（B.1）定义 $\rho_{\theta,T}(X):=\sum_{j=1}^m 1_{\{\theta=t_j\}}\rho_{t_j,T}(X)$（$X\in L^\infty(\mathcal F_T)$）。则：
  (a) $\rho_{\theta,T}:L^\infty(\mathcal F_T)\to L^\infty(\mathcal F_\theta)$ 适定、单调、归一化、$\mathcal F_\theta$-现金可加且关于 $\mathcal F_\theta$ 局部；若每个 $\rho_{t,T}$ 凸、上连续或满足 $\rho_{t,T}(X)\ge E[-X\mid\mathcal F_t]$，则对应性质对 $\rho_{\theta,T}$（以 $\mathcal F_\theta$ 代 $\mathcal F_t$）同样成立。
  (b) 若 $\theta\le\theta^\prime$，则对一切 $X\in L^\infty(\mathcal F_T)$ 成立式（B.2）：
  $$\rho_{\theta,T}\big(-\rho_{\theta^\prime,T}(X)\big)=\rho_{\theta,T}(X).$$
  若此外对一切 $t$ 有 $\rho_{t,T}(X)\ge E[-X\mid\mathcal F_t]$，则 $E[\rho_{\theta^\prime,T}(X)\mid\mathcal F_\theta]\le\rho_{\theta,T}(X)$（即具有超鞅性）。
hypotheses:
  - 有限期限 $T>0$，满足通常条件的滤过 $\mathbb F=(\mathcal F_t)_{t\in[0,T]}$。
  - $\rho$ 为 $L^\infty$ 上归一化、时间一致、现金可加的动态风险度量；$\theta,\theta^\prime\in\Theta_f$。
hypotheses_detail: $\Theta_f$ 表示在 $[0,T]$ 中仅取有限个值的 $\mathbb F$-停时集合。本引理的递归等式（B.2）不要求凸性或上连续性。
conclusion: 为定理 5.5 的网格首达停时论证及引理 4.5 的一般停时延拓提供基础非线性可选抽样工具。
proof_idea: 将 $\theta$ 与 $\theta^\prime$ 的全部取值并入同一有限时间网格 $u_1<\dots<u_m=T$，直接化归为 [CDK06] 的离散时间动态货币效用理论。
proof_sketch: 在网格滤过 $(\mathcal F_{u_j})_{j=1}^m$ 上定义离散动态效用 $\varphi_j(Y):=-\rho_{u_j,T}(Y_m)$，则 $\rho_{\theta,T}(X)=-\varphi_\theta(X1_{[m,\infty)})$，由 [CDK06] 命题 3.3、4.5 与注 4.3 即得 (a) 与 (B.2)。
key_step: 由 (B.2) 并对 $-\rho_{\theta^\prime,T}(X)$ 应用 (a) 中的条件期望下界，直接导出离散停时超鞅不等式 $E[\rho_{\theta^\prime,T}(X)\mid\mathcal F_\theta]\le\rho_{\theta,T}(X)$。
proof_steps:
  - source: 原文
    detail: 构造包含 $\theta,\theta^\prime$ 取值的有限网格，经 [CDK06] 的离散动态效用框架完成 (a) 与 (b) 的证明。
sources_of_steps:
  - arXiv:2611.35922v1
relations:
  - target: flrgz2026-lemma4-5
    type: used_in
    note: 结合超鞅正则化与二进停时逼近推广至一般停时族 $\Theta$。
  - target: flrgz2026-thm5-5
    type: used_in
    note: 在二进网格首达停时 $\tau_n$ 上执行递归倒推。
publish: true
status: published
---

## 使用边界与回读

定理 5.5 的证明仅需有限值停时（无需凸性与上连续性）；而引理 4.5 延拓至一般停时 $\Theta$ 时，则必须附加条件凸性、上连续性与期望下界。
