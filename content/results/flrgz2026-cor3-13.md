---
id: flrgz2026-cor3-13
kind: result
result_scope: financial_economics
bsde_role: instantiated
aliases:
  - 接受集与风险表示
  - BSDE risk representation
paper: ferrari-laeven-rosazza-gianin-zullino-2026
title: 去掉水平右连续性时的 Lipschitz 风险表示（Corollary 3.13）
location: Ferrari 等（arXiv:2611.35922v1），推论 3.13
source_url: https://arxiv.org/pdf/2611.35922v1
topics:
  - dynamic-risk-measures
  - acceptance-sets
  - lipschitz-bsde
goals:
  - characterization
  - existence
  - uniqueness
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
  - 满足归一化 $(S^\bullet_{\mathrm{nor}})$、局部性 $(S^\bullet_{\mathrm{loc}})$、层分解 $(S^\bullet_{\mathrm{dec}})$ 以及带常数 $\mu$ 的分层 Lipschitz 支配 $(S^\bullet_{\mathrm{Lip}})$（不要求水平右连续性 $(S^\bullet_{\mathrm{lrc}})$）。
solution:
  existence: 对每个 $X\in L^p(\mathcal F_t)$，BSDE（2.5）存在解 $(Y,Z)$ 满足 $\sup_{r\le t}|Y_r|\in L^p$（即 $Y\in\mathcal S^p$）。
  uniqueness: 在 $Y\in\mathcal S^p$ 解类中解唯一；诱导 $\rho^{A^\bullet}$ 的 $\mu$-Lipschitz 生成元 $g$ 在 $P\otimes dt$-a.e. 下唯一。
proof_links:
  - 引理 3.1
  - 引理 3.10
  - 定理 3.12
verification: verified_original
statement: 即使不假定水平右连续性，诱导风险仍由唯一的 $\mu$-Lipschitz 生成元表示，原各层包含于生成元诱导的次水平族中。
precise_statement: 在所列四条公理下，$\rho^{A^\bullet}=\rho^g$ 于 $L^p$ 对唯一的 $\mu$-Lipschitz 生成元 $g$ 成立，且 $A^\bullet\subseteq A^{\bullet,g}$；等号 $A^\bullet=A^{\bullet,g}$ 成立当且仅当 $A^\bullet$ 满足水平右连续性 $(S^\bullet_{\mathrm{lrc}})$。
hypotheses:
  - 有限期限 $T>0$，满足通常条件的 $d$ 维布朗运动增广自然滤过 $\mathbb F=(\mathcal F_t)_{t\in[0,T]}$，$0\le s\le u\le t\le T$。
  - $p\in(1,\infty]$，$\mu>0$，$A^\bullet$ 满足 $(S^\bullet_{\mathrm{nor}})$、$(S^\bullet_{\mathrm{loc}})$、$(S^\bullet_{\mathrm{dec}})$ 与 $(S^\bullet_{\mathrm{Lip}})$。
hypotheses_detail: 本推论剥离了水平右连续性 $(S^\bullet_{\mathrm{lrc}})$，说明它在定理 3.12 中仅用于保证精确恢复原接受集 $A^\bullet$，而恢复诱导风险 $\rho^{A^\bullet}$ 可由 $(S^\bullet_{\mathrm{Lip}})$ 替代逼近误差控制。
conclusion: 将「恢复诱导风险度量」与「精确恢复原接受集边界」分离开来。
proof_idea: 在缺少 $(S^\bullet_{\mathrm{lrc}})$ 时，用引理 3.1 取递减逼近列，并借 $(S^\bullet_{\mathrm{Lip}})$ 对逼近误差定价，从而先证 $\rho$ 时间一致，再对次水平族 $A^{\bullet,\rho}$ 调用定理 3.12。
proof_sketch: 对 $-\rho_{u,t}(X)\in A^m_{s,u}$，由引理 3.1 取 $m_k\downarrow\rho_{u,t}(X)$ 使 $X\in A^{m_k}_{u,t}$；令 $\delta_k=m_k-\rho_{u,t}(X)\ge0$、$e_k=\rho^{\bullet,\mu}_{s,u}(-\delta_k)$，由 $(S^\bullet_{\mathrm{Lip}})$ 与 $(S^\bullet_{\mathrm{dec}})$ 得 $\rho_{s,t}(X)\le m+e_k$。
key_step: 由控制收敛定理得 $\delta_k\to0$（$p<\infty$ 于 $L^p$，$p=\infty$ 于 $L^2$），再由 (F1)–(F2) 知 $e_k\to0$ 沿子列 $P$-a.s.，从而证得时间一致性。
proof_steps:
  - source: 原文
    detail: 由 $(S^\bullet_{\mathrm{nor}})$、引理 3.10(a) 与注 3.7 先得适定性与 `(Dom)`；再用引理 3.1 与 $(S^\bullet_{\mathrm{Lip}})$ 证时间一致性，最后对 $A^{\bullet,\rho}$ 应用定理 3.12。
sources_of_steps:
  - arXiv:2611.35922v1
relations:
  - target: flrgz2026-lemma3-1
    type: requires
    note: 提供单调递减的可接受水平逼近列。
  - target: flrgz2026-lemma3-10
    type: requires
    note: 无需水平右连续性即得受控条件 `(Dom)`。
  - target: flrgz2026-thm3-12
    type: requires
    note: 应用于自动补齐边界的次水平族 $A^{\bullet,\rho}$。
  - target: flrgz2026-cor4-8
    type: used_in
    note: 导出货币型无闭性推论的直接依据。
publish: true
status: published
---

## 使用边界与回读

在未假定 $(S^\bullet_{\mathrm{lrc}})$ 时，不能直接假设 $X\in A^{\rho_{u,t}(X)}_{u,t}$，否则会循环使用已被移除的条件；必须借助 $(S^\bullet_{\mathrm{Lip}})$ 控制 $m_k-\rho_{u,t}(X)$ 的误差。
