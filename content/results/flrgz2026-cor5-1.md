---
id: flrgz2026-cor5-1
kind: result
result_scope: financial_economics
aliases:
  - 时间一致风险
  - risk measure time consistency
paper: ferrari-laeven-rosazza-gianin-zullino-2026
title: 层分解与最小罚项下确界余循环条件的等价性（Corollary 5.1）
location: Ferrari 等（arXiv:2611.35922v1），推论 5.1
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
  - $p\in[1,\infty)$，$A^\bullet$ 为 $L^p$ 中的分层接受族，满足 $(S^\bullet_{\mathrm{lmon}})$、$(S^\bullet_{\mathrm{lrc}})$、$(S^\bullet_{\mathrm{csa}})$、$(S^\bullet_{\mathrm{ub}})$、$(S^\bullet_{\mathrm{mon}})$、$(S^\bullet_{\mathrm{cx}})$、$(S^\bullet_{\mathrm{nor}})$ 与 $(S^\bullet_{\mathrm{loc}})$。
solution:
  existence: not_applicable
  uniqueness: not_applicable
proof_links:
  - 命题 3.4
verification: verified_original
statement: 对 $L^p$（$1\le p<\infty$）上的凸、现金次可加分层接受族，层分解、时间一致性与罚项的下确界余循环条件三者等价，且下确界可达。
precise_statement: |-
  记条件子概率密度族 $\mathcal Z_{s,t}:=\{Z\in L^1_+(\mathcal F_t):E[Z\mid\mathcal F_s]\le1\}$，并定义 $A^\bullet$ 的罚项为
  $$c^{A^\bullet}_{s,t}(Z):=\operatorname*{ess\,sup}\big\{E[-ZX\mid\mathcal F_s]-m:m\in L^p(\mathcal F_s),\ X\in A^m_{s,t}\cap L^\infty(\mathcal F_t)\big\},\qquad Z\in\mathcal Z_{s,t}.$$
  在所列八条公理下，以下三项等价：(i) $A^\bullet$ 满足层分解 $(S^\bullet_{\mathrm{dec}})$；(ii) $\rho^{A^\bullet}$ 时间一致；(iii) $c^{A^\bullet}$ 满足下确界余循环条件 `(IC)`：对一切 $0\le s\le u\le t\le T$ 与 $Z\in\mathcal Z_{s,t}$，
  $$c^{A^\bullet}_{s,t}(Z)=\operatorname*{ess\,inf}_{(Z^1,Z^2)\in\Phi_u(Z)}\Big\{c^{A^\bullet}_{s,u}(Z^1)+E\big[Z^1 c^{A^\bullet}_{u,t}(Z^2)\,\big|\,\mathcal F_s\big]\Big\},$$
  其中 $\Phi_u(Z):=\{(Z^1,Z^2)\in\mathcal Z_{s,u}\times\mathcal Z_{u,t}:Z=Z^1Z^2\}$。此时 `(IC)` 中的本质下确界可达。
hypotheses:
  - 有限期限 $T>0$，满足通常条件的滤过 $\mathbb F=(\mathcal F_t)_{t\in[0,T]}$，$0\le s\le u\le t\le T$。
  - $p\in[1,\infty)$，$A^\bullet$ 满足所列八条分层公理（无需预先假定下界 $(S^\bullet_{\mathrm{lb}})$）。
hypotheses_detail: 本推论严格限定 $p\in[1,\infty)$。下界 $(S^\bullet_{\mathrm{lb}})$ 由引理 3.2(a) 经 $(S^\bullet_{\mathrm{ub}})+(S^\bullet_{\mathrm{cx}})+(S^\bullet_{\mathrm{nor}})$ 自动推出，从而诱导风险 $\rho^{A^\bullet}$ 在 $L^p$ 中适定。
conclusion: 在一般滤过下建立分层接受集层分解与现金次可加对偶罚项分解的精确等价。
proof_idea: 先证明由接受集定义的 $c^{A^\bullet}$ 与 [FLRGZ26b] 中由风险度量定义的罚项完全一致，再串联命题 3.4 与前作定理 3.14(b)。
proof_sketch: 对固定 $X\in L^\infty(\mathcal F_t)$，因 $A^m_{s,t}=A^{m,\rho}_{s,t}$，$E[-ZX\mid\mathcal F_s]-m$ 在满足 $X\in A^m_{s,t}$ 的水平 $m$ 上于 $m=\rho_{s,t}(X)$ 处取得最大，故 $c^{A^\bullet}_{s,t}(Z)=\operatorname*{ess\,sup}_{X\in L^\infty(\mathcal F_t)}(E[-ZX\mid\mathcal F_s]-\rho_{s,t}(X))$。
key_step: 子概率密度的乘积分解 $Z=Z^1Z^2$ 一般不唯一，因此余循环条件必须对全部因子分解 $\Phi_u(Z)$ 取本质下确界。
proof_steps:
  - source: 原文
    detail: 由引理 3.2 验证适定性与罚项恒等式，再结合命题 3.4 与 [FLRGZ26b] 定理 3.14(b) 完成等价性与可达性证明。
sources_of_steps:
  - arXiv:2611.35922v1
relations:
  - target: flrgz2026-prop3-4-c
    type: requires
    note: 确立层分解 $(S^\bullet_{\mathrm{dec}})$ 与时间一致性的等价。
  - target: ferrari-laeven-rosazza-gianin-zullino-2026-cocycle
    type: requires
    note: 定理 3.14(b) 提供时间一致性与下确界余循环条件 `(IC)` 及其可达性的等价。
  - target: flrgz2026c-thm3-14
    type: requires
    note: 直接提供 $L^p$（$1\le p<\infty$）空间时间一致性与下确界余循环条件 `(IC)` 及其可达性的等价。
  - target: flrgz2026c-prop3-13
    type: requires
    note: 解释为何 $L^p$ 空间上的最小罚项仅需在有界头寸 $L^\infty$ 上测试。
publish: true
status: published
---

## 使用边界与回读

注意此处的 $Z\in\mathcal Z_{s,t}$ 表示条件子概率密度（满足 $Z\ge0$、$E[Z\mid\mathcal F_s]\le1$），与 BSDE 解对 $(Y,Z)$ 中的扩散敞口过程符号相同但含义不同。
