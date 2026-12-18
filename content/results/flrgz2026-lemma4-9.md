---
id: flrgz2026-lemma4-9
kind: result
result_scope: financial_economics
aliases:
  - 风险对偶罚项
  - risk measure penalty
paper: ferrari-laeven-rosazza-gianin-zullino-2026
title: 全期熵接受集包含与罚项被积函数逐点二次下界的等价性（Lemma 4.9）
location: Ferrari 等（arXiv:2611.35922v1），引理 4.9
source_url: https://arxiv.org/pdf/2611.35922v1
topics:
  - dynamic-risk-measures
  - acceptance-sets
  - quadratic-bsde
goals:
  - characterization
  - measurable_selection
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
  - $p=\infty$，$A$ 为 $L^\infty$ 中正则且满足 $(S_{\mathrm{mon}})$、$(S_{\mathrm{cx}})$ 与 $(S_{\mathrm{exp}})$ 的货币型接受族。
  - $\gamma>0$，$f$ 为命题 4.4 给出的最小罚项被积函数。
solution:
  existence: not_applicable
  uniqueness: not_applicable
proof_links:
  - 命题 4.4
verification: verified_original
statement: 在最小罚项积分表示下，仅在全期 $(0,T)$ 检验熵接受集包含 $A^\gamma_{0,T}\subseteq A_{0,T}$，即等价于所有子区间上的包含，也等价于罚项被积函数 $f$ 在统一零测集外满足逐点二次下界。
precise_statement: |-
  以下三项等价：
  1. 存在与 $q$ 无关的可预测 $P\otimes dt$-零测集 $N\in\mathcal P$，使得对一切 $(\omega,u)\notin N$ 与全部 $q\in\mathbb R^d$ 有 $f(\omega,u,q)\ge\frac{1}{2\gamma}|q|^2$；
  2. 对一切 $0\le s\le t\le T$ 成立 $A^\gamma_{s,t}:=\{X\in L^\infty(\mathcal F_t):E[e^{-\gamma X}\mid\mathcal F_s]\le1\}\subseteq A_{s,t}$；
  3. 仅在全期 $(0,T)$ 成立 $(S_{\mathrm{quad}})$：$A^\gamma_{0,T}\subseteq A_{0,T}$。
hypotheses:
  - 有限期限 $T>0$，满足通常条件的 $d$ 维布朗运动增广自然滤过 $\mathbb F=(\mathcal F_t)_{t\in[0,T]}$。
  - $p=\infty$，$A$ 为 $L^\infty$ 中正则且满足 $(S_{\mathrm{mon}})$、$(S_{\mathrm{cx}})$ 与 $(S_{\mathrm{exp}})$ 的货币型接受族，$\gamma>0$。
hypotheses_detail: $A^\gamma$ 为动态熵风险度量 $e^\gamma_{s,t}(X)=\frac1\gamma\log E[e^{-\gamma X}\mid\mathcal F_s]$ 诱导的货币型接受族，对应二次生成元 $g^\gamma(z)=\frac\gamma2|z|^2$ 及其共轭 $(g^\gamma)^*(q)=\frac{1}{2\gamma}|q|^2$。
conclusion: 将全期单次集合包含条件精确等价转化为可预测统一零测集外的逐点二次下界。
proof_idea: 利用接受集包含反转支撑函数大小得到有界 Girsanov 核上的积分不等式（式 4.8），再用可测选择排除正测度违反集。
proof_sketch: 由 $(S_{\mathrm{quad}})$，对任一具全期有界 Girsanov 核 $q$ 的 $Q\in\mathcal Q_{0,T}$ 有 $E_Q[\int_0^T f(u,q_u)\,du]=c^A_{0,T}(Q)\ge c^\gamma_{0,T}(Q)=\frac{1}{2\gamma}E_Q[\int_0^T|q_u|^2\,du]$。对违反集 $\Gamma=\{(\omega,u,q):f(\omega,u,q)<|q|^2/(2\gamma)\}$ 作可测选择得可预测过程 $\tilde q$，截断于 $B_n=\{|\tilde q|\le n\}\cap\Gamma$ 并令 $q^n=\tilde q 1_{B_n}$。
key_step: 由 Novikov 条件得等价测度 $Q^n\in\mathcal Q_{0,T}$；因 $f(\cdot,0)=0$，集外对积分无贡献，故若 $(P\otimes dt)(B_n)>0$ 则式（4.8）左侧减右侧严格为负，导出矛盾。
proof_steps:
  - source: 原文
    detail: 由式（2.6）与（4.5）直接证 (i)⇒(ii)⇒(iii)。
  - source: 原文
    detail: 建立有界 Girsanov 核上的积分不等式（4.8），再结合可测选择定理（[Aum69]、[AB06]）与 Novikov 条件证 (iii)⇒(i)。
sources_of_steps:
  - arXiv:2611.35922v1
  - arXiv:2611.35922v1
relations:
  - target: flrgz2026-prop4-4
    type: requires
    note: 提供最小罚项被积函数 $f$ 与逐测度判据（4.5）。
  - target: flrgz2026-thm4-10
    type: used_in
    note: 对逐点下界取 Fenchel 凸共轭得到生成元的二次增长上界。
  - target: entropic-penalty-duality
    type: used_in
    note: 逐点化与可测选择的核心步骤。
publish: true
status: published
---

## 使用边界与回读

仅对单一固定等价测度成立的积分不等式无法逐点化；此处的论证关键在于式（4.8）对**全体有界可预测 Girsanov 核**同时成立，从而允许用可测选择构造定向测试测度 $Q^n$。
