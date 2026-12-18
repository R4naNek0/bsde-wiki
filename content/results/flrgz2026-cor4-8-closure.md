---
id: flrgz2026-cor4-8-closure
kind: result
result_scope: financial_economics
bsde_role: instantiated
aliases:
  - 接受集与风险表示
  - BSDE risk representation
paper: ferrari-laeven-rosazza-gianin-zullino-2026
title: 有限阶 Lᵖ 中 BSDE 诱导族恰为原接受集的范数闭包（Corollary 4.8，闭包）
location: Ferrari 等（arXiv:2611.35922v1），推论 4.8（闭包）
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
  integrability: lp_finite
driver:
  y:
    - none
  z:
    - lipschitz
assumptions:
  - $p\in(1,\infty)$，$\mu>0$，$A$ 为 $L^p$ 中的货币型接受族。
  - 满足归一化 $(S_{\mathrm{nor}})$、局部性 $(S_{\mathrm{loc}})$、集合和分解 $(S_{\mathrm{dec}})$ 以及带常数 $\mu$ 的 $(S_{\mathrm{Lip}})$。
solution:
  existence: not_applicable
  uniqueness: not_applicable
proof_links:
  - 引理 3.1
verification: verified_original
statement: 当 $1<p<\infty$ 时，推论 4.8 所得 BSDE 生成元诱导的接受族 $A^g$ 恰好等于原接受族 $A$ 在 $L^p$ 范数下的闭包。
precise_statement: 设 $g$ 为推论 4.8 所确定的唯一 $\mu$-Lipschitz 货币型生成元。若 $p\in(1,\infty)$，则对一切 $0\le s\le t\le T$ 有 $A^g_{s,t}=\overline{A_{s,t}}^{\,L^p}$。
hypotheses:
  - 有限期限 $T>0$，满足通常条件的 $d$ 维布朗运动增广自然滤过 $\mathbb F=(\mathcal F_t)_{t\in[0,T]}$，$0\le s\le u\le t\le T$。
  - $p\in(1,\infty)$，$\mu>0$，$A$ 满足 $(S_{\mathrm{nor}})$、$(S_{\mathrm{loc}})$、$(S_{\mathrm{dec}})$ 与 $(S_{\mathrm{Lip}})$。
hypotheses_detail: 本结论严格要求 $p<\infty$，以便利用控制收敛定理将几乎处处单调递减收敛提升为 $L^p$ 范数收敛。
conclusion: BSDE 诱导的接受集中的任何头寸均可由原接受规则认可的头寸在 $L^p$ 范数意义下任意逼近。
proof_idea: 一侧由 $\rho^g_{s,t}$ 的 $L^p$-连续性知 $A^g_{s,t}$ 闭且含 $A_{s,t}$；反向对 $X\in A^g_{s,t}$ 用引理 3.1 构造 $A_{s,t}$ 中的逼近列。
proof_sketch: 任取 $X\in A^g_{s,t}$（即 $\rho^A_{s,t}(X)\le0$）。由引理 3.1 取 $m_k\in L^p(\mathcal F_s)$ 使 $X+m_k\in A_{s,t}$ 且 $m_k\downarrow\rho^A_{s,t}(X)$ $P$-a.s.；因 $-\rho^A_{s,t}(X)\ge0$ 且由注 4.6 知 $A$ 满足 $(S_{\mathrm{mon}})$，故 $X_k:=X+m_k-\rho^A_{s,t}(X)\in A_{s,t}$。
key_step: 误差满足 $0\le X_k-X=m_k-\rho^A_{s,t}(X)\le m_1-\rho^A_{s,t}(X)\in L^p$，由控制收敛定理得 $X_k\to X$ 于 $L^p$。
proof_steps:
  - source: 原文
    detail: 由 (F2) 知 $A^g_{s,t}$ 在 $L^p$ 中闭；反向结合引理 3.1、单调性与控制收敛定理证 $A^g_{s,t}\subseteq\overline{A_{s,t}}^{\,L^p}$。
sources_of_steps:
  - arXiv:2611.35922v1
relations:
  - target: flrgz2026-cor4-8
    type: requires
    note: 提供唯一货币型生成元 $g$ 与包含关系 $A\subseteq A^g$。
  - target: flrgz2026-lemma3-1
    type: requires
    note: 构造单调递减的可接受现金序列 $m_k$。
publish: true
status: published
---

## 使用边界与回读

几乎处处单调递减收敛并不蕴含 $L^\infty$ 范数收敛，因此原文未将该闭包等式推广到 $p=\infty$。
