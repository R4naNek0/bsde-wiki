---
id: flrgz2026-lemma4-3
kind: result
result_scope: financial_economics
aliases:
  - 时间一致风险
  - risk measure time consistency
paper: ferrari-laeven-rosazza-gianin-zullino-2026
title: 现金可加风险的时间一致性与集合和分解（Lemma 4.3）
location: Ferrari 等（arXiv:2611.35922v1），引理 4.3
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
  boundedness: not_applicable
  integrability: not_applicable
driver:
  y:
    - not_applicable
  z:
    - not_applicable
assumptions:
  - $p\in[1,\infty]$，$\rho$ 为 $L^p$ 中适定的现金可加动态风险泛函（时间一致性等价还需单调性与局部性）。
solution:
  existence: not_applicable
  uniqueness: not_applicable
proof_links:
  - 命题 3.4
verification: verified_original
statement: 现金可加动态风险泛函与其零水平接受族满足无损双向对应；在单调且局部时，时间一致性等价于集合和分解 $(S_{\mathrm{dec}})$。
precise_statement: 设 $\rho$ 在 $L^p$ 中适定且现金可加，记 $A^\rho_{s,t}:=\{X\in L^p(\mathcal F_t):\rho_{s,t}(X)\le0\}$。则 $A^\rho$ 满足 $(S_{\mathrm{ub}})$ 与 $(S_{\mathrm{lb}})$，$\rho^{A^\rho}=\rho$，且引理 4.2(b) 中全部性质（单调、凸、正齐次、星形、局部）均为双向等价。此外，若 $\rho$ 单调且局部，则 $\rho$ 时间一致当且仅当对一切 $0\le s\le u\le t\le T$ 成立 $A^\rho_{s,t}=A^\rho_{s,u}+A^\rho_{u,t}$。
hypotheses:
  - 有限期限 $T>0$，满足通常条件的滤过 $\mathbb F=(\mathcal F_t)_{t\in[0,T]}$，$0\le s\le u\le t\le T$。
  - $p\in[1,\infty]$，$\rho$ 为 $L^p$ 中适定的现金可加动态风险泛函（刻画时间一致性时另需单调且局部）。
hypotheses_detail: 本引理是引理 3.3 与命题 3.4(c) 在现金可加框架下的特化。
conclusion: 将分层接受族的并集分解简化为货币型接受集的经典集合和分解。
proof_idea: 借现金可加性把任意水平次水平集写为平移 $A^{m,\rho}_{s,t}=A^\rho_{s,t}-m$，直接套用命题 3.4。
proof_sketch: 由现金可加性有 $X+m\in A^\rho_{s,t}\iff m\ge\rho_{s,t}(X)$，从而 $\rho^{A^\rho}=\rho$；时间一致性直接由命题 3.4 应用于 $A^{m,\rho}_{s,t}=A^\rho_{s,t}-m$ 得出。
key_step: 分解 $A^\rho_{s,t}=A^\rho_{s,u}+A^\rho_{u,t}$ 中，前段分量须属 $\mathcal F_u$-可测空间 $L^p(\mathcal F_u)$。
proof_steps:
  - source: 原文
    detail: 给出从 $\rho$ 到 $A^\rho$ 的双向对应与时间一致性判据。
  - source: 原文
    detail: 附录 A.2 验证 $\rho^{A^\rho}=\rho$ 并经命题 3.4 完成集合和分解的等价性证明。
sources_of_steps:
  - arXiv:2611.35922v1
  - arXiv:2611.35922v1
relations:
  - target: flrgz2026-prop3-4-c
    type: requires
    note: 应用于平移生成的分层族 $A^\rho-m$。
  - target: flrgz2026-prop5-4
    type: used_in
    note: 由动态 $\operatorname{VaR}_\alpha$、$\operatorname{CVaR}_\alpha$ 的时间不一致性直接判定其违反 $(S_{\mathrm{dec}})$。
publish: true
status: published
---

## 使用边界与回读

对于一般非现金可加的风险度量，不能用零水平集合和检验时间一致性，必须回到命题 3.4(c) 的分层并集分解 $(S^\bullet_{\mathrm{dec}})$。
