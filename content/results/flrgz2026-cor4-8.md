---
id: flrgz2026-cor4-8
kind: result
result_scope: financial_economics
bsde_role: instantiated
aliases:
  - 接受集与风险表示
  - BSDE risk representation
paper: ferrari-laeven-rosazza-gianin-zullino-2026
title: 去掉闭性时的货币型 Lipschitz 风险表示（Corollary 4.8）
location: Ferrari 等（arXiv:2611.35922v1），推论 4.8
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
    - none
  z:
    - lipschitz
assumptions:
  - $p\in(1,\infty]$，$\mu>0$，$A$ 为 $L^p$ 中的货币型接受族。
  - 满足归一化 $(S_{\mathrm{nor}})$、局部性 $(S_{\mathrm{loc}})$、集合和分解 $(S_{\mathrm{dec}})$ 以及带常数 $\mu$ 的货币型 Lipschitz 支配 $(S_{\mathrm{Lip}})$（不要求闭性 $(S_{\mathrm{cl}})$）。
solution:
  existence: 对每个 $X\in L^p(\mathcal F_t)$，BSDE（2.5）有解 $(Y,Z)$ 满足 $\sup_{r\le t}|Y_r|\in L^p$（即 $Y\in\mathcal S^p$）。
  uniqueness: 在 $Y\in\mathcal S^p$ 解类中解唯一；诱导 $\rho^A$ 的 $\mu$-Lipschitz 货币型生成元 $g(v,z)$ 在 $P\otimes dt$-a.e. 下唯一。
proof_links:
  - 推论 3.13
verification: verified_original
statement: 即使不检验接受集闭性，归一化、局部性、集合和分解与 $(S_{\mathrm{Lip}})$ 仍足以唯一确定与 $y$ 无关的 Lipschitz 生成元以表示诱导风险。
precise_statement: 在所列四条公理下，存在在 $P\otimes dt$-a.e. 下唯一的 $\mu$-Lipschitz 货币型生成元 $g(v,z)$，使得 $\rho^A=\rho^g$ 于 $L^p$ 且 $A\subseteq A^g$；若 $A$ 另满足闭性 $(S_{\mathrm{cl}})$（$p<\infty$ 为 $L^p$ 范数闭，$p=\infty$ 为 $\sigma(L^\infty,L^1)$-闭），则取等号 $A=A^g$。
hypotheses:
  - 有限期限 $T>0$，满足通常条件的 $d$ 维布朗运动增广自然滤过 $\mathbb F=(\mathcal F_t)_{t\in[0,T]}$，$0\le s\le u\le t\le T$。
  - $p\in(1,\infty]$，$\mu>0$，$A$ 为 $L^p$ 中满足 $(S_{\mathrm{nor}})$、$(S_{\mathrm{loc}})$、$(S_{\mathrm{dec}})$ 与 $(S_{\mathrm{Lip}})$ 的货币型接受族。
hypotheses_detail: 货币型 $\mu$-Lipschitz 生成元指与 $y$ 无关的可预测函数 $g(v,z)$，满足 $g(\cdot,0)=0$ 且 $|g(\cdot,z)-g(\cdot,z^\prime)|\le\mu|z-z^\prime|$。本推论在构造性金融应用（如例 5.9 的有限切换基准）中尤为实用，可避免事先验证接受集闭性。
conclusion: 无需闭性即可恢复唯一货币型 BSDE 生成元与资本要求，原接受集仅可能遗漏边界点。
proof_idea: 嵌入为分层接受族 $A^m_{s,t}:=A_{s,t}-m$，套用推论 3.13 后由现金可加性导出生成元为货币型。
proof_sketch: 由注 2.2 与注 4.6，嵌入族满足推论 3.13 的全部条件，故 $\rho^A=\rho^{\hat g}$；因 $\rho^A$ 现金可加，由引理 3.3 与定理 3.12(iii) 知 $\hat g$ 与 $y$ 无关，且在 $(S_{\mathrm{cl}})$ 下由注 2.2 得 $(S^\bullet_{\mathrm{lrc}})$ 从而取等。
key_step: 闭性 $(S_{\mathrm{cl}})$ 仅作为 $A=A^g$ 的充分条件；恢复 $\rho^A=\rho^g$ 本身完全不需要闭性。
proof_steps:
  - source: 原文
    detail: 平移嵌入后调用推论 3.13 恢复风险度量与生成元，再借现金可加性确认生成元与 $y$ 无关。
sources_of_steps:
  - arXiv:2611.35922v1
relations:
  - target: flrgz2026-cor3-13
    type: requires
    note: 提供无水平右连续性前提下的分层 Lipschitz 表示。
  - target: flrgz2026-cor4-8-closure
    type: used_in
    note: 在 $p<\infty$ 时进一步给出精确的 $L^p$-闭包公式。
  - target: benchmark-switching
    type: used_in
    note: 例 5.9 中无需事先证明有限切换基准集闭即可直接建 BSDE。
publish: true
status: published
---

## 使用边界与回读

在例 5.9（批准基准切换模型）中，允许的策略仅作有限次切换，难以直接验证集合闭性或最优策略可达性；推论 4.8 使我们无需检验闭性即可直接获得单条 BSDE 表示。
