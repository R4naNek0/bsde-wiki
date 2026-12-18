---
id: flrgz2026-lemma3-2
kind: result
result_scope: financial_economics
aliases:
  - 风险与接受族
  - acceptance family and risk functional
paper: ferrari-laeven-rosazza-gianin-zullino-2026
title: 从分层接受族到诱导风险的对应字典（Lemma 3.2(a)）
location: Ferrari 等（arXiv:2611.35922v1），引理 3.2(a)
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
  - $1\le p\le\infty$，$A^\bullet$ 为 $L^p$ 中的分层接受族，记 $\rho:=\rho^{A^\bullet}$。
  - 恢复次水平集需额外满足水平单调性 $(S^\bullet_{\mathrm{lmon}})$、水平右连续性 $(S^\bullet_{\mathrm{lrc}})$ 与局部性 $(S^\bullet_{\mathrm{loc}})$。
solution:
  existence: not_applicable
  uniqueness: not_applicable
proof_links:
  - 引理 3.1
verification: verified_original
statement: 汇总分层接受族公理向诱导风险泛函的转化：在水平单调、右连续与局部性下，原各层恰为诱导风险的次水平集；风险在 $L^p$ 中适定当且仅当上下界同时成立。
precise_statement: |-
  恒有 $A^m_{s,t}\subseteq A^{m,\rho}_{s,t}:=\{X\in L^p(\mathcal F_t):\rho_{s,t}(X)\le m\}$，且 Lemma 3.2(a) 的全部 6 条对应如下：
  1. $(S^\bullet_{\mathrm{nor}})\iff\rho$ 归一化；$(S^\bullet_{\mathrm{exp}})\iff\rho_{s,t}(\cdot)+E[\cdot\mid\mathcal F_s]\ge0$；
  2. $(S^\bullet_{\mathrm{lmon}})+(S^\bullet_{\mathrm{lrc}})+(S^\bullet_{\mathrm{loc}})\Rightarrow A^m_{s,t}=A^{m,\rho}_{s,t}$；
  3. $(S^\bullet_{\mathrm{ub}})+(S^\bullet_{\mathrm{lb}})\iff\rho$ 在 $L^p$ 中适定；
  4. $(S^\bullet_{\mathrm{ub}})+(S^\bullet_{\mathrm{cx}})+(S^\bullet_{\mathrm{nor}})\Rightarrow(S^\bullet_{\mathrm{lb}})$；
  5. $(S^\bullet_{\mathrm{ub}})+(S^\bullet_{\mathrm{cx}})+(S^\bullet_{\mathrm{cc}})\Rightarrow\rho$ 现金可加。
hypotheses:
  - 有限期限 $T>0$，满足通常条件的滤过 $\mathbb F=(\mathcal F_t)_{t\in[0,T]}$，$0\le s\le t\le T$。
  - $1\le p\le\infty$，$A^\bullet$ 为 $L^p$ 中的分层接受族。
hypotheses_detail: 分层接受族记为 $A^m_{s,t}\subseteq L^p(\mathcal F_t)$（$m\in L^p(\mathcal F_s)$），$\rho_{s,t}(X)=\operatorname*{ess\,inf}\{m:X\in A^m_{s,t}\}$。水平右连续性指 $m_k\downarrow m$ $P$-a.s. 时 $\bigcap_k A^{m_k}_{s,t}\subseteq A^m_{s,t}$。上下界指每个 $X$ 至少有一个可接受水平 $(S^\bullet_{\mathrm{ub}})$，且所有可接受水平存在同一依赖 $X$ 的 $L^p(\mathcal F_s)$ 下界 $(S^\bullet_{\mathrm{lb}})$。
conclusion: 将「恢复各层集合」与「风险在 $L^p$ 中适定」清晰解耦，并给出由凸性与上界自动推出下界或现金可加性的判据。
proof_idea: 成员包含 $A^m\subseteq A^{m,\rho}$ 由定义直接成立；反向包含靠递减逼近与上取最大值构造。
proof_sketch: 若 $\rho_{s,t}(X)\le m$，由引理 3.1 取 $m_k\downarrow\rho_{s,t}(X)$，令 $n_k=m_k\vee m\in L^p(\mathcal F_s)$；由 $(S^\bullet_{\mathrm{lmon}})$ 得 $X\in A^{n_k}_{s,t}$ 且 $n_k\downarrow m$，再由 $(S^\bullet_{\mathrm{lrc}})$ 得 $X\in A^m_{s,t}$。
key_step: 取 $n_k=m_k\vee m$ 既维持可积性，又保证递减极限恰好等于目标水平 $m$。
proof_steps:
  - source: 原文
    detail: 列出 Lemma 3.2(a)–(c) 全部对应条目。
  - source: 原文
    detail: 附录 A.1 逐项证明次水平集恢复、凸性推下界，以及由凸性与条件保常性推出现金可加性。
sources_of_steps:
  - arXiv:2611.35922v1
  - arXiv:2611.35922v1
relations:
  - target: flrgz2026-lemma3-1
    type: requires
    note: 提供单调递减的可接受水平序列。
  - target: flrgz2026-prop3-4
    type: used_in
    note: 确立 $A^m=A^{m,\rho}$ 以便将时间一致性转化为成员等价条件。
  - target: flrgz2026-cor5-1
    type: used_in
    note: 由 $(S^\bullet_{\mathrm{ub}})+(S^\bullet_{\mathrm{cx}})+(S^\bullet_{\mathrm{nor}})$ 自动导出下界 $(S^\bullet_{\mathrm{lb}})$。
publish: true
status: published
---

## 使用边界与回读

本卡完整收录 Lemma 3.2(a) 的 6 条对应。 Lemma 3.2(b) 另列出单调性、条件保常性、正齐次性、星形性、现金次可加性、现金可加性、凸性与局部性的单向蕴含，Lemma 3.2(c) 给出 $p=\infty$ 下 $(S^\bullet_{\mathrm{mon}})+(S^\bullet_{\mathrm{cc}})\Rightarrow\|\rho_{s,t}(X)\|_{L^\infty}\le\|X\|_{L^\infty}$。
