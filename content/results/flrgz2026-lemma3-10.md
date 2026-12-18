---
id: flrgz2026-lemma3-10
kind: result
result_scope: financial_economics
aliases:
  - 风险与接受族
  - acceptance family and risk functional
paper: ferrari-laeven-rosazza-gianin-zullino-2026
title: 由分层集合支配推出风险受控条件（Lemma 3.10(a)）
location: Ferrari 等（arXiv:2611.35922v1），引理 3.10(a)
source_url: https://arxiv.org/pdf/2611.35922v1
topics:
  - dynamic-risk-measures
  - acceptance-sets
  - lipschitz-bsde
goals:
  - characterization
dimension_y: scalar
noise: brownian
terminal:
  boundedness: unbounded_allowed
  integrability: lp_gt_one
driver:
  y:
    - lipschitz
  z:
    - lipschitz
assumptions:
  - $p\in(1,\infty]$，$\mu>0$，$A^\bullet$ 为 $L^p$ 中的分层接受族。
  - 满足带常数 $\mu$ 的分层 Lipschitz 支配 $(S^\bullet_{\mathrm{Lip}})$：$A^m_{s,t}+A^{n,\mu}_{s,t}\subseteq A^{m+n}_{s,t}$。
solution:
  existence: not_applicable
  uniqueness: not_applicable
proof_links: []
verification: verified_original
statement: 分层集合支配无需水平右连续性即可直接推出风险泛函的受控条件 `(Dom)`（式 3.3）。
precise_statement: 记 $\rho:=\rho^{A^\bullet}$。若 $A^\bullet$ 满足带常数 $\mu$ 的 $(S^\bullet_{\mathrm{Lip}})$，则对一切 $0\le s\le t\le T$ 与 $X,X^\prime\in L^p(\mathcal F_t)$ 有 $\rho_{s,t}(X)\le\rho_{s,t}(X^\prime)+\rho^{\bullet,\mu}_{s,t}(X-X^\prime)$（式 3.3）。若 $\rho$ 同时归一化，则由注 3.7 知 $\rho$ 在 $L^p$ 中适定、单调，满足 $\rho_{t,t}(X)=-X$ 及双侧受控估计（3.4）。
hypotheses:
  - 有限期限 $T>0$，满足通常条件的 $d$ 维布朗运动增广自然滤过 $\mathbb F=(\mathcal F_t)_{t\in[0,T]}$，$0\le s\le t\le T$。
  - $p\in(1,\infty]$，$\mu>0$，$A^\bullet$ 满足带常数 $\mu$ 的 $(S^\bullet_{\mathrm{Lip}})$。
hypotheses_detail: 基准生成元取 $g^{\bullet,\mu}(y,z)=\mu(|y|+|z|)$，其诱导风险与分层接受族记为 $\rho^{\bullet,\mu}$ 与 $A^{\bullet,\mu}$。受控条件 `(Dom)` 为 $\rho_{s,t}(X)\le\rho_{s,t}(X^\prime)+\rho^{\bullet,\mu}_{s,t}(X-X^\prime)$（对应 Peng 2005 的 (A5)）。式（2.5）中 BSDE 终端取 $Y_t=-X$。
conclusion: 受控常数 $\mu$ 保持不变，且本方向不要求先恢复原接受集。
proof_idea: 将头寸差额 $X-X^\prime$ 放入基准接受族的最小水平 $b=\rho^{\bullet,\mu}_{s,t}(X-X^\prime)$。
proof_sketch: 对任意使 $X^\prime\in A^m_{s,t}$ 的水平 $m\in L^p(\mathcal F_s)$，因 $X-X^\prime\in A^{b,\mu}_{s,t}$，由 $(S^\bullet_{\mathrm{Lip}})$ 得 $X\in A^{m+b}_{s,t}$，从而 $\rho_{s,t}(X)\le m+b$；对 $m$ 取本质下确界即得式（3.3）。
key_step: 由事实 (F2) 保证 $b\in L^p(\mathcal F_s)$ 且在关于 $m$ 取本质下确界时为固定平移项。
proof_steps:
  - source: 原文
    detail: 令 $b=\rho^{\bullet,\mu}_{s,t}(X-X^\prime)$，结合集合加法支配并对 $m$ 取本质下确界。
sources_of_steps:
  - arXiv:2611.35922v1
relations:
  - target: flrgz2026-thm3-12
    type: used_in
    note: 导出 Peng 表示定理所需的受控条件 (A5)。
  - target: flrgz2026-cor3-13
    type: used_in
    note: 缺少水平右连续性时依然可直接推出适定性与受控条件。
publish: true
status: published
---

## 使用边界与回读

在归一化前提下，分别令 $X^\prime=0$ 或 $X=0$ 代入式（3.3）即得 $-\rho^{\bullet,\mu}_{s,t}(-X)\le\rho_{s,t}(X)\le\rho^{\bullet,\mu}_{s,t}(X)$，由此自动导出适定性、单调性与对角条件 $\rho_{t,t}(X)=-X$（注 3.7）。
