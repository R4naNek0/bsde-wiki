---
id: flrgz2026-lemma4-2
kind: result
result_scope: financial_economics
aliases:
  - 风险与接受族
  - acceptance family and risk functional
paper: ferrari-laeven-rosazza-gianin-zullino-2026
title: 货币型接受族向诱导现金可加风险的对应（Lemma 4.2(a)）
location: Ferrari 等（arXiv:2611.35922v1），引理 4.2(a)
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
  - $p\in[1,\infty]$，$A$ 为 $L^p$ 中的货币型接受族。
  - 精确恢复 $A=A^{\rho^A}$ 需满足单调性 $(S_{\mathrm{mon}})$、闭性 $(S_{\mathrm{cl}})$ 与局部性 $(S_{\mathrm{loc}})$。
solution:
  existence: not_applicable
  uniqueness: not_applicable
proof_links:
  - 引理 3.2
verification: verified_original
statement: 货币型接受族自动诱导现金可加风险；在单调性、闭性与局部性下，可从风险的零水平精确恢复原接受族。
precise_statement: 诱导风险 $\rho^A$ 恒满足现金可加性且 $A\subseteq A^{\rho^A}$。Lemma 4.2(a) 给出四条对应：$(S_{\mathrm{mon}})+(S_{\mathrm{cl}})+(S_{\mathrm{loc}})\Rightarrow A=A^{\rho^A}$；$(S_{\mathrm{nor}})\iff\rho^A$ 归一化；$(S_{\mathrm{ub}})+(S_{\mathrm{lb}})\iff\rho^A$ 在 $L^p$ 中适定；$A\subseteq A^E\Rightarrow(S_{\mathrm{lb}})$。
hypotheses:
  - 有限期限 $T>0$，满足通常条件的滤过 $\mathbb F=(\mathcal F_t)_{t\in[0,T]}$，$0\le s\le t\le T$。
  - $p\in[1,\infty]$，$A$ 为 $L^p$ 中的货币型接受族。
hypotheses_detail: 闭性 $(S_{\mathrm{cl}})$ 对 $p<\infty$ 指 $L^p$ 范数闭，对 $p=\infty$ 指 $\sigma(L^\infty,L^1)$-闭（弱星闭）。由注 2.2，$(S_{\mathrm{cl}})$ 蕴含对几乎处处单调递减极限封闭，从而诱导分层族 $A^m_{s,t}=A_{s,t}-m$ 满足水平右连续性 $(S^\bullet_{\mathrm{lrc}})$。
conclusion: 在现金可加框架下只需维护零水平接受集即可完整刻画风险。
proof_idea: 通过嵌入 $A^m_{s,t}=A_{s,t}-m$ 直接套用分层版本的引理 3.2(a)。
proof_sketch: 由注 2.2，$(S_{\mathrm{mon}})\Rightarrow(S^\bullet_{\mathrm{lmon}})$ 且 $(S_{\mathrm{cl}})\Rightarrow(S^\bullet_{\mathrm{lrc}})$；在引理 3.2(a) 中取 $m=0$ 即得 $A_{s,t}=A^{\rho^A}_{s,t}$。
key_step: 在 $p=\infty$ 情形下，对 $X+m_k\downarrow X+m$ 利用控制收敛定理得 $\sigma(L^\infty,L^1)$ 收敛，故弱星闭性自动推出水平右连续性。
proof_steps:
  - source: 原文
    detail: 陈述货币型接受族到 $\rho^A$ 的对应字典（a）–（c）。
  - source: 原文
    detail: 附录 A.2 经嵌入 $A^m_{s,t}=A_{s,t}-m$ 调用引理 3.2，并由 $A\subseteq A^E$ 得 $\rho^A_{s,t}(X)\ge E[-X\mid\mathcal F_s]$ 推出 $(S_{\mathrm{lb}})$。
sources_of_steps:
  - arXiv:2611.35922v1
  - arXiv:2611.35922v1
relations:
  - target: flrgz2026-lemma3-2
    type: requires
    note: 经现金平移嵌入归约至分层版本。
  - target: flrgz2026-prop4-4
    type: used_in
    note: 验证 $A=A^{\rho^A}$ 以写出接受集的逐测度判据（4.5）。
publish: true
status: published
---

## 使用边界与回读

本卡涵盖 Lemma 4.2(a)；Lemma 4.2(b) 给出单调、凸、正齐次、星形、局部性的单向蕴含，Lemma 4.2(c) 的 $L^\infty$ 对偶表示另见 [flrgz2026-lemma4-2-dual](../flrgz2026-lemma4-2-dual/)。
