---
id: flrgz2026-prop5-4
kind: result
result_scope: financial_economics
aliases:
  - 动态风险价值
  - dynamic value at risk
paper: ferrari-laeven-rosazza-gianin-zullino-2026
title: 动态 VaR 接受族的公理检验与反例（Proposition 5.4(i)）
location: Ferrari 等（arXiv:2611.35922v1），命题 5.4(i)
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
  - $\alpha\in(0,1)$，$X\in L^\infty(\mathcal F_t)$，动态风险价值（VaR）的接受族按式（5.1）定义为 $A^{\mathrm{VaR},\alpha}_{s,t}:=\{X\in L^\infty(\mathcal F_t):P(X<0\mid\mathcal F_s)\le\alpha\}$。
solution:
  existence: not_applicable
  uniqueness: not_applicable
proof_links:
  - 引理 4.3
verification: verified_original
statement: 动态 $\operatorname{VaR}_\alpha$ 的货币型接受族满足单调性、锥性、归一化与局部性，但违反凸性、$\sigma(L^\infty,L^1)$-闭性、集合和分解与期望界。
precise_statement: 对任意 $\alpha\in(0,1)$，接受族 $A^{\mathrm{VaR},\alpha}_{s,t}$ 满足 $(S_{\mathrm{mon}})$、$(S_{\mathrm{cone}})$、$(S_{\mathrm{nor}})$ 与 $(S_{\mathrm{loc}})$，而同时违反 $(S_{\mathrm{cx}})$、$(S_{\mathrm{cl}})$、$(S_{\mathrm{dec}})$ 与 $(S_{\mathrm{exp}})$。特别地，因违反 $(S_{\mathrm{dec}})$，动态 $\operatorname{VaR}_\alpha$ 不由任何 BSDE 诱导。
hypotheses:
  - 有限期限 $T>0$，满足通常条件的 $d$ 维布朗运动增广自然滤过 $\mathbb F=(\mathcal F_t)_{t\in[0,T]}$。
  - $\alpha\in(0,1)$，$X\in L^\infty(\mathcal F_t)$，按式（5.1）定义 $A^{\mathrm{VaR},\alpha}_{s,t}$。
hypotheses_detail: 式（5.1）中亏损事件取严格不等号 $\{X<0\}$。反证 $(S_{\mathrm{cl}})$ 时利用布朗滤过在 $(0,t]$ 不相交子区间上可构造概率均为 $\alpha$ 的独立事件列 $(B_n)$。
conclusion: 系统定位动态 $\operatorname{VaR}_\alpha$ 违反的四条接受集公理，特别是跨期分解 $(S_{\mathrm{dec}})$ 的失效。
proof_idea: 正向四条公理由条件概率的初等性质直接验证；时间不一致性援引 [CS09] 并经引理 4.3 转为违反 $(S_{\mathrm{dec}})$；其余三条以显式指示函数反例否证。
proof_sketch: 取互斥事件 $C,D\in\mathcal F_t$ 满足 $P(C)=\alpha$、$0<P(D)\le\alpha\wedge(1-\alpha)$，则 $-1_C,-1_D\in A^{\mathrm{VaR},\alpha}_{0,t}$，但其任意严格凸组合在 $C\cup D$ 上严格为负且 $P(C\cup D)>\alpha$，否证 $(S_{\mathrm{cx}})$；$E[-1_C]=-\alpha<0$ 否证 $(S_{\mathrm{exp}})$。
key_step: 取概率为 $\alpha$ 的独立事件列 $B_n\in\mathcal F_t$，由正交性与 Bessel 不等式得 $1_{B_n}\to\alpha$ 于 $\sigma(L^\infty,L^1)$，于是 $-1_{B_n}\in A^{\mathrm{VaR},\alpha}_{0,t}$ 的弱星极限 $-\alpha$ 满足 $P(-\alpha<0)=1>\alpha$，否证弱星闭性 $(S_{\mathrm{cl}})$。
proof_steps:
  - source: 原文
    detail: 由式（5.1）直接验证 $(S_{\mathrm{mon}})$、$(S_{\mathrm{cone}})$、$(S_{\mathrm{nor}})$、$(S_{\mathrm{loc}})$，并结合引理 4.3 与 [CS09] 证违反 $(S_{\mathrm{dec}})$。
  - source: 原文
    detail: 分别用互斥事件与独立事件列构造反例，否证 $(S_{\mathrm{cx}})$、$(S_{\mathrm{exp}})$ 与 $(S_{\mathrm{cl}})$。
sources_of_steps:
  - arXiv:2611.35922v1
  - arXiv:2611.35922v1
relations:
  - target: flrgz2026-lemma4-3
    type: requires
    note: 将动态 $\operatorname{VaR}_\alpha$ 的时间不一致性等价转化为违反集合和分解 $(S_{\mathrm{dec}})$。
  - target: flrgz2026-thm5-5
    type: compared_with
    note: 进一步研究是否存在控制动态 $\operatorname{VaR}_\alpha$ 的非平凡时间一致上界。
publish: true
status: published
---

## 使用边界与回读

此处检验的是各区间固定同一尾概率 $\alpha$ 的连续时间动态 $\operatorname{VaR}_\alpha$；注 5.7 另讨论了离散时间一步复合与按时间步长重标度 $\alpha$ 后取 BSDE 极限（[Sta10]）的情形。
