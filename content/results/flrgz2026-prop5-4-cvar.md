---
id: flrgz2026-prop5-4-cvar
kind: result
result_scope: financial_economics
aliases:
  - 动态风险价值
  - dynamic value at risk
paper: ferrari-laeven-rosazza-gianin-zullino-2026
title: 动态 CVaR 接受族的公理检验（Proposition 5.4(ii)）
location: Ferrari 等（arXiv:2611.35922v1），命题 5.4(ii)
source_url: https://arxiv.org/pdf/2611.35922v1
topics:
  - dynamic-risk-measures
  - time-consistency
  - var-cvar
goals:
  - application
dimension_y: not_applicable
noise: brownian
terminal:
  boundedness: bounded
  integrability: l_infinity
driver:
  y:
    - not_applicable
  z:
    - not_applicable
assumptions:
  - $\alpha\in(0,1)$，$X\in L^\infty(\mathcal F_t)$，动态条件风险价值（CVaR）的接受族按式（5.2）定义为 $A^{\mathrm{CVaR},\alpha}_{s,t}:=\{X\in L^\infty(\mathcal F_t):E_Q[-X\mid\mathcal F_s]\le0,\ \forall Q\in\mathcal Q^\alpha_{s,t}\}$。
solution:
  existence: not_applicable
  uniqueness: not_applicable
proof_links:
  - 引理 4.3
verification: verified_original
statement: 动态 $\operatorname{CVaR}_\alpha$ 的接受族满足包括凸性、$\sigma(L^\infty,L^1)$-闭性与期望界在内的七条公理，唯独违反集合和分解 $(S_{\mathrm{dec}})$。
precise_statement: 对任意 $\alpha\in(0,1)$，接受族 $A^{\mathrm{CVaR},\alpha}_{s,t}$ 满足 $(S_{\mathrm{mon}})$、$(S_{\mathrm{cx}})$、$(S_{\mathrm{cone}})$、$(S_{\mathrm{nor}})$、$(S_{\mathrm{cl}})$、$(S_{\mathrm{loc}})$ 与 $(S_{\mathrm{exp}})$，但违反 $(S_{\mathrm{dec}})$。因此动态 $\operatorname{CVaR}_\alpha$ 同样不由任何 BSDE 诱导。
hypotheses:
  - 有限期限 $T>0$，满足通常条件的 $d$ 维布朗运动增广自然滤过 $\mathbb F=(\mathcal F_t)_{t\in[0,T]}$。
  - $\alpha\in(0,1)$，$X\in L^\infty(\mathcal F_t)$，按式（5.2）定义 $A^{\mathrm{CVaR},\alpha}_{s,t}$。
hypotheses_detail: 测试测度集定义为 $\mathcal Q^\alpha_{s,t}:=\{Q\in\mathcal Q^{\mathrm{ac}}_{s,t}:dQ/dP\le1/\alpha\}$。
conclusion: 与 $\operatorname{VaR}_\alpha$ 相比，$\operatorname{CVaR}_\alpha$ 补齐了凸性、弱星闭性与期望界，但仍因时间不一致而破坏 $(S_{\mathrm{dec}})$。
proof_idea: 将 $A^{\mathrm{CVaR},\alpha}_{s,t}$ 写成一族弱星闭凸锥半空间的交，并用 [KS09]、[Del06] 的时间不一致性与引理 4.3 判定违反 $(S_{\mathrm{dec}})$。
proof_sketch: 由式（5.2），$A^{\mathrm{CVaR},\alpha}_{s,t}=\bigcap_{Q\in\mathcal Q^\alpha_{s,t}}\bigcap_{D\in\mathcal F_s}\{X\in L^\infty(\mathcal F_t):E_Q[-X1_D]\le0\}$，每个半空间均为单调、$\sigma(L^\infty,L^1)$-闭的凸锥且对 $\mathcal F_s$ 拼接封闭；取 $Q=P\in\mathcal Q^\alpha_{s,T}$ 得 $(S_{\mathrm{exp}})$。
key_step: 闭凸半空间之交自动保证单期正则与一致性公理，但无法保证跨期测度族的 $m$-稳定性（对应时间一致性与 $(S_{\mathrm{dec}})$）。
proof_steps:
  - source: 原文
    detail: 结合引理 4.3 与 [KS09]、[Del06] 判定动态 $\operatorname{CVaR}_\alpha$ 违反 $(S_{\mathrm{dec}})$。
  - source: 原文
    detail: 将式（5.2）改写为弱星闭半空间的交并取 $Q=P$，一次性验证其余七条公理。
sources_of_steps:
  - arXiv:2611.35922v1
  - arXiv:2611.35922v1
relations:
  - target: flrgz2026-lemma4-3
    type: requires
    note: 将时间不一致性转化为违反集合和分解 $(S_{\mathrm{dec}})$。
  - target: flrgz2026-thm5-5
    type: compared_with
    note: 进一步表明控制 $\operatorname{CVaR}_\alpha$ 的时间一致现金可加上界只能是最坏情形风险度量。
publish: true
status: published
---

## 使用边界与回读

与命题 5.4(i) 相同，本结果针对固定水平 $\alpha\in(0,1)$ 的连续时间动态 $\operatorname{CVaR}_\alpha$；其非平凡时间一致替代需通过离散复合或重标度极限构造（注 5.7）。
