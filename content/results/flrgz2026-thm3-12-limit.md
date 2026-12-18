---
id: flrgz2026-thm3-12-limit
kind: result
result_scope: bsde_theory
bsde_role: central
aliases:
  - 生成元恢复
  - BSDE generator recovery
paper: ferrari-laeven-rosazza-gianin-zullino-2026
title: 短时仿射布朗终值恢复 Lipschitz 生成元（Theorem 3.12(ii)，式 3.5）
location: Ferrari 等（arXiv:2611.35922v1），定理 3.12(ii)，式 3.5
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
    - lipschitz
  z:
    - lipschitz
assumptions:
  - $p\in(1,\infty)$，$\mu>0$，$A^\bullet$ 为 $L^p$ 中正则且满足带常数 $\mu$ 的 $(S^\bullet_{\mathrm{Lip}})$ 的分层接受族。
solution:
  existence: not_applicable
  uniqueness: not_applicable
proof_links:
  - 引理 3.14
verification: verified_original
statement: 在有限阶 $L^p$（$1<p<\infty$）空间中，可由短区间仿射布朗增量头寸的 $L^q$ 差商极限直接恢复生成元 $g(t,y,z)$。
precise_statement: |-
  在定理 3.12(i) 条件下，若 $p\in(1,\infty)$，则对每个 $(y,z)\in\mathbb R\times\mathbb R^d$、每个 $q\in[1,2)$ 与几乎所有 $t\in[0,T)$（记 $\Delta_\varepsilon W_t:=W_{t+\varepsilon}-W_t$），成立式（3.5）：
  $$g(t,y,z)=L^q\text{-}\lim_{\varepsilon\downarrow0}\frac{\rho^{A^\bullet}_{t,t+\varepsilon}(-y-z\cdot\Delta_\varepsilon W_t)-y}{\varepsilon}.$$
hypotheses:
  - 有限期限 $T>0$，满足通常条件的 $d$ 维布朗运动增广自然滤过 $\mathbb F=(\mathcal F_t)_{t\in[0,T]}$。
  - $p\in(1,\infty)$，$\mu>0$，$A^\bullet$ 正则且满足带常数 $\mu$ 的 $(S^\bullet_{\mathrm{Lip}})$。
hypotheses_detail: 本公式要求 $p<\infty$，以保证测试头寸 $-y-z\cdot\Delta_\varepsilon W_t$ 属于 $L^p(\mathcal F_{t+\varepsilon})\cap L^2(\mathcal F_{t+\varepsilon})$。BSDE（2.5）以 $-X$ 为终端，故测试头寸需带负号。
conclusion: 提供直接从接受集或诱导风险显式计算与唯一识别生成元的公式。
proof_idea: 经符号转换 $\mathcal E^g_{s,t}[\xi]=\rho^g_{s,t}(-\xi)$ 套用 Jiang（2008）引理 2.1。
proof_sketch: 因 $y+z\cdot\Delta_\varepsilon W_t\in L^p\cap L^2$，由事实 (F1) 知 $\rho^{A^\bullet}$ 与 $L^2$ 上的 $\rho^g$ 在该测试头寸处重合，从而式（3.7）直接化为式（3.5）。
key_step: 固定 $(y,z)$ 先得几乎所有 $t$ 处的 $L^q$ 极限，再在可数稠密集上取交并由 Lipschitz 连续性确定 $P\otimes dt$-a.e. 唯一版本。
proof_steps:
  - source: 原文
    detail: 给出式（3.5）并指明 $p=\infty$ 时需改用 $L^2$ 延拓 $\bar\rho$。
  - source: 原文
    detail: 由 Jiang 引理 2.1 得到式（3.7），并借助可数稠密集与连续性确立生成元唯一性。
sources_of_steps:
  - arXiv:2611.35922v1
  - arXiv:2611.35922v1
relations:
  - target: flrgz2026-thm3-12
    type: requires
    note: 提供 Lipschitz BSDE 表示。
  - target: jiang-2008
    type: requires
    note: 引理 2.1 为短时差商极限的直接来源。
  - target: flrgz2026-lemma3-14
    type: requires
    note: 处理 $p=\infty$ 情形需先经 $L^2$ 连续延拓。
  - target: short-time-driver-recovery
    type: used_in
    note: 短时仿射测试技术的核心定理。
publish: true
status: published
---

## 使用边界与回读

当 $p=\infty$ 且 $z\ne0$ 时，$z\cdot\Delta_\varepsilon W_t\notin L^\infty$，式（3.5）不能直接对原 $\rho^{A^\bullet}$ 书写，须将 $\rho^{A^\bullet}$ 替换为引理 3.14(b) 构造的 $L^2$ 延拓 $\bar\rho$ 后再取极限。
