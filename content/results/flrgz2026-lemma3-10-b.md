---
id: flrgz2026-lemma3-10-b
kind: result
result_scope: financial_economics
aliases:
  - 风险与接受族
  - acceptance family and risk functional
paper: ferrari-laeven-rosazza-gianin-zullino-2026
title: 分层集合支配与风险受控条件的等价性（Lemma 3.10(b)）
location: Ferrari 等（arXiv:2611.35922v1），引理 3.10(b)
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
  - $A^\bullet$ 满足水平单调性 $(S^\bullet_{\mathrm{lmon}})$、水平右连续性 $(S^\bullet_{\mathrm{lrc}})$ 与局部性 $(S^\bullet_{\mathrm{loc}})$。
solution:
  existence: not_applicable
  uniqueness: not_applicable
proof_links:
  - 引理 3.2
verification: verified_original
statement: 当各层恰为诱导风险的次水平集时，分层集合支配 $(S^\bullet_{\mathrm{Lip}})$ 与风险受控条件 `(Dom)` 完全等价。
precise_statement: 在所列三条公理下，诱导风险泛函 $\rho:=\rho^{A^\bullet}$ 满足带常数 $\mu$ 的受控条件 `(Dom)`（式 3.3），当且仅当 $A^\bullet$ 满足带同一常数 $\mu$ 的分层 Lipschitz 支配 $A^m_{s,t}+A^{n,\mu}_{s,t}\subseteq A^{m+n}_{s,t}$。
hypotheses:
  - 有限期限 $T>0$，满足通常条件的 $d$ 维布朗运动增广自然滤过 $\mathbb F=(\mathcal F_t)_{t\in[0,T]}$，$0\le s\le t\le T$。
  - $p\in(1,\infty]$，$\mu>0$，$A^\bullet$ 满足 $(S^\bullet_{\mathrm{lmon}})$、$(S^\bullet_{\mathrm{lrc}})$ 与 $(S^\bullet_{\mathrm{loc}})$。
hypotheses_detail: 基准生成元取 $g^{\bullet,\mu}(y,z)=\mu(|y|+|z|)$。受控条件 `(Dom)` 为 $\rho_{s,t}(X)\le\rho_{s,t}(X^\prime)+\rho^{\bullet,\mu}_{s,t}(X-X^\prime)$。由引理 3.2(a)，三条前提保证 $A^m_{s,t}=A^{m,\rho}_{s,t}$。
conclusion: 从风险不等式回到集合包含关系必须依赖次水平集恢复。
proof_idea: 任取 $X^\prime\in A^m_{s,t}$ 与 $Y\in A^{n,\mu}_{s,t}$，对和头寸 $X^\prime+Y$ 应用式（3.3）。
proof_sketch: 由 $\rho_{s,t}(X^\prime)\le m$ 与 $\rho^{\bullet,\mu}_{s,t}(Y)\le n$，式（3.3）给出 $\rho_{s,t}(X^\prime+Y)\le m+n$；再由引理 3.2(a) 恢复成员关系 $X^\prime+Y\in A^{m+n}_{s,t}$。
key_step: 边界不等号 $\rho\le m+n$ 能否写回 $A^{m+n}_{s,t}$ 依赖水平右连续性 $(S^\bullet_{\mathrm{lrc}})$。
proof_steps:
  - source: 原文
    detail: 正向由引理 3.10(a) 给出；反向对 $X=X^\prime+Y$ 应用 `(Dom)` 并借引理 3.2(a) 回到集合包含。
sources_of_steps:
  - arXiv:2611.35922v1
relations:
  - target: flrgz2026-lemma3-10
    type: requires
    note: 提供由集合支配推出风险受控的正向结论。
  - target: flrgz2026-lemma3-2
    type: requires
    note: 将弱不等式 $\rho\le m+n$ 还原为接受集成员关系。
publish: true
status: published
---

## 使用边界与回读

此等价适用于一般非现金可加的分层接受族，因此基准生成元必须保留状态变量项 $\mu|y|$；在货币型情形下可进一步化简为只含 $\mu|z|$ 的 $(S_{\mathrm{Lip}})$（见注 4.6）。
