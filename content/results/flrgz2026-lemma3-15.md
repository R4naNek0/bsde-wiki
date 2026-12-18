---
id: flrgz2026-lemma3-15
kind: result
result_scope: financial_economics
aliases:
  - 风险与接受族
  - acceptance family and risk functional
paper: ferrari-laeven-rosazza-gianin-zullino-2026
title: 诱导风险的六项结构性质在 Lᵖ 与 L² 间的等价性（Lemma 3.15）
location: Ferrari 等（arXiv:2611.35922v1），引理 3.15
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
  - $p\in(1,\infty]$，$\mu>0$，$g$ 为 $\mu$-Lipschitz 生成元（满足 $g(\cdot,0,0)=0$ 且 $|g(\cdot,y,z)-g(\cdot,y^\prime,z^\prime)|\le\mu(|y-y^\prime|+|z-z^\prime|)$）。
solution:
  existence: not_applicable
  uniqueness: not_applicable
proof_links: []
verification: verified_original
statement: 对给定 $\mu$-Lipschitz 生成元 $g$，诱导风险度量 $\rho^g$ 的六项主要结构性质逐一在 $L^p$ 与 $L^2$ 上等价。
precise_statement: 凸性、星形性、条件保常性、现金次可加性、现金可加性以及期望下界 $\rho^g_{s,t}(\cdot)+E[\cdot\mid\mathcal F_s]\ge0$（对一切 $0\le s\le t\le T$），每一项在 $L^p$ 上对 $\rho^g$ 成立当且仅当其在 $L^2$ 上对 $\rho^g$ 成立。
hypotheses:
  - 有限期限 $T>0$，满足通常条件的 $d$ 维布朗运动增广自然滤过 $\mathbb F=(\mathcal F_t)_{t\in[0,T]}$，$0\le s\le t\le T$。
  - $p\in(1,\infty]$，$\mu>0$，$g$ 为 $\mu$-Lipschitz 生成元。
hypotheses_detail: 固定同一生成元 $g$，比较其诱导风险度量 $\rho^g$ 在 $L^p$ 与 $L^2$ 上的行为。由事实 (F1)，$\rho^g_{s,t}(X)$ 在 $L^p\cap L^2$ 上与 $p$ 无关。
conclusion: 定理 3.12(iii) 中全部生成元结构刻画只需在 $L^2$ 空间完成证明。
proof_idea: 通过对头寸或 $\mathcal F_s$-可测现金作有界截断，将检验集中到交集 $L^\infty\subseteq L^p\cap L^2$ 上。
proof_sketch: 以条件保常性为例：对 $\eta\in L^p(\mathcal F_s)$ 令 $\eta_n=(\eta\wedge n)\vee(-n)\in L^\infty(\mathcal F_s)$，由 (F1) 有 $\rho^g_{s,t}(\eta_n)=-\eta_n$；$p<\infty$ 时由 (F2) 沿 $L^p$ 连续性取极限。
key_step: $p=\infty$ 时截断序列在 $n\ge\|\eta\|_{L^\infty}$ 后恒等于原变量，无需取范数极限。
proof_steps:
  - source: 原文
    detail: 利用有界截断、跨空间一致性 (F1) 与 $L^p$-连续性 (F2) 完成 $L^2\Rightarrow L^p$，交换两空间角色即得逆向。
sources_of_steps:
  - arXiv:2611.35922v1
relations:
  - target: flrgz2026-thm3-12-properties
    type: used_in
    note: 将一般 $L^p$ 上的结构刻画归约到 $L^2$ 情形以便使用短时极限公式（3.7）。
publish: true
status: published
---

## 使用边界与回读

本引理面向**已经由给定 Lipschitz 生成元 $g$ 诱导**的动态风险度量 $\rho^g$，通过交换 $L^p$ 与 $L^2$ 即可双向成立。
