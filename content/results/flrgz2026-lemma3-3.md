---
id: flrgz2026-lemma3-3
kind: result
result_scope: financial_economics
aliases:
  - 风险与接受族
  - acceptance family and risk functional
paper: ferrari-laeven-rosazza-gianin-zullino-2026
title: 由适定风险泛函生成分层族及双向等价（Lemma 3.3）
location: Ferrari 等（arXiv:2611.35922v1），引理 3.3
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
  - $1\le p\le\infty$，动态风险泛函 $\rho$ 在 $L^p$ 中适定（即 $\rho_{s,t}(L^p(\mathcal F_t))\subseteq L^p(\mathcal F_s)$）。
solution:
  existence: not_applicable
  uniqueness: not_applicable
proof_links: []
verification: verified_original
statement: 适定动态风险泛函的次水平族自动满足水平单调性、水平右连续性与上下界，且回代可精确恢复原泛函并使全部性质双向等价。
precise_statement: 设 $\rho$ 在 $L^p$ 中适定，定义 $A^{m,\rho}_{s,t}:=\{X\in L^p(\mathcal F_t):\rho_{s,t}(X)\le m\}$。则 $A^{\bullet,\rho}$ 自动满足 $(S^\bullet_{\mathrm{lmon}})$、$(S^\bullet_{\mathrm{lrc}})$、$(S^\bullet_{\mathrm{ub}})$ 与 $(S^\bullet_{\mathrm{lb}})$，满足 $\rho^{A^{\bullet,\rho}}=\rho$，且引理 3.2(b) 中的全部性质（单调性、条件保常性、正齐次性、星形性、现金次可加性、现金可加性、凸性与局部性）均与对应集合公理等价。
hypotheses:
  - 有限期限 $T>0$，满足通常条件的滤过 $\mathbb F=(\mathcal F_t)_{t\in[0,T]}$，$0\le s\le t\le T$。
  - $1\le p\le\infty$，动态风险泛函 $\rho$ 在 $L^p$ 中适定。
hypotheses_detail: 次水平族由式（2.2）给出 $A^{m,\rho}_{s,t}=\{X\in L^p(\mathcal F_t):\rho_{s,t}(X)\le m\}$。本引理不要求 $\rho$ 为凸或拟凸泛函。
conclusion: 建立适定风险泛函与其诱导次水平族之间的无损往返对应。
proof_idea: 直接验证 $\rho_{s,t}(X)$ 本身就是可接受水平集的最小元。
proof_sketch: 因 $\rho_{s,t}(X)\in L^p(\mathcal F_s)$，故 $X\in A^{m,\rho}_{s,t}\iff m\ge\rho_{s,t}(X)$，由此立得 $(S^\bullet_{\mathrm{ub}})$、$(S^\bullet_{\mathrm{lb}})$ 与 $\rho^{A^{\bullet,\rho}}=\rho$。
key_step: 适定性保证最小水平 $\rho_{s,t}(X)$ 落在允许的水平空间 $L^p(\mathcal F_s)$ 内。
proof_steps:
  - source: 原文
    detail: 给出从 $\rho$ 到 $A^{\bullet,\rho}$ 的性质双向对应。
  - source: 原文
    detail: 附录 A.1 验证水平右连续性、回代恒等式及各项公理的逆向推导。
sources_of_steps:
  - arXiv:2611.35922v1
  - arXiv:2611.35922v1
relations:
  - target: flrgz2026-lemma3-2
    type: compared_with
    note: 从任意分层接受族出发时，反向恢复需要额外的水平右连续性等边界条件。
  - target: flrgz2026-cor3-13
    type: used_in
    note: 构造补齐边界后的次水平族 $A^{\bullet,\rho}$ 以调用定理 3.12。
publish: true
status: published
---

## 使用边界与回读

注意分层凸性 $(S^\bullet_{\mathrm{cx}})$ 必须同时凸组合头寸与水平（$\lambda A^m_{s,t}+(1-\lambda)A^n_{s,t}\subseteq A^{\lambda m+(1-\lambda)n}_{s,t}$），仅要求单层 $A^m_{s,t}$ 凸（对应拟凸性）不足以推出 $\rho$ 凸；详见表 1。
