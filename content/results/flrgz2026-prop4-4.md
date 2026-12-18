---
id: flrgz2026-prop4-4
kind: result
result_scope: financial_economics
aliases:
  - 风险对偶罚项
  - risk measure penalty
paper: ferrari-laeven-rosazza-gianin-zullino-2026
title: L∞ 正则凸接受族最小罚项的积分表示（Proposition 4.4）
location: Ferrari 等（arXiv:2611.35922v1），命题 4.4
source_url: https://arxiv.org/pdf/2611.35922v1
topics:
  - dynamic-risk-measures
  - acceptance-sets
  - time-consistency
goals:
  - characterization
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
  - $p=\infty$，$A$ 为 $L^\infty$ 中的正则货币型接受族（满足 $(S_{\mathrm{nor}})$、$(S_{\mathrm{loc}})$、$(S_{\mathrm{dec}})$、$(S_{\mathrm{cl}})$）。
  - 同时满足单调性 $(S_{\mathrm{mon}})$、凸性 $(S_{\mathrm{cx}})$ 与期望界 $(S_{\mathrm{exp}})$。
solution:
  existence: not_applicable
  uniqueness: not_applicable
proof_links:
  - 引理 4.2
  - 引理 4.5
verification: verified_original
statement: 在布朗滤过下，$L^\infty$ 中正则、单调、凸且满足期望界的货币型接受族，其最小罚项可表为 Girsanov 核的积分泛函。
precise_statement: |-
  $\rho^A$ 是 $L^\infty$ 上归一化、条件凸、局部、时间一致且上连续的现金可加动态风险度量。存在 $\mathcal P\otimes\mathcal B(\mathbb R^d)$-可测函数 $f:\Omega\times[0,T]\times\mathbb R^d\to[0,+\infty]$，对每个 $(\omega,u)\in\Omega\times[0,T]$，函数 $q\mapsto f(\omega,u,q)$ 为真凸下半连续函数且 $f(\omega,u,0)=0$，使得对一切 $0\le s\le t\le T$，式（4.3）–（4.5）成立：
  $$c^A_{s,t}(Q)=E_Q\left[\int_s^t f(u,q_u)\,du\,\Big|\,\mathcal F_s\right],\qquad \rho^A_{s,t}(X)=\operatorname*{ess\,sup}_{Q\in\mathcal Q_{s,t}}E_Q\left[-X-\int_s^t f(u,q_u)\,du\,\Big|\,\mathcal F_s\right],$$
  其中 $c^A_{s,t}$ 限制在 $\mathcal Q_{s,t}$ 上是 $\rho^A_{s,t}$ 的最小罚项，且 $A_{s,t}=A^{\rho^A}_{s,t}=\{X\in L^\infty(\mathcal F_t):E_Q[-X\mid\mathcal F_s]\le c^A_{s,t}(Q),\ \forall Q\in\mathcal Q_{s,t}\}$。
hypotheses:
  - 有限期限 $T>0$，满足通常条件的 $d$ 维布朗运动增广自然滤过 $\mathbb F=(\mathcal F_t)_{t\in[0,T]}$，$0\le s\le u\le t\le T$。
  - $p=\infty$，$A$ 为 $L^\infty$ 中的货币型接受族，满足 $(S_{\mathrm{nor}})$、$(S_{\mathrm{loc}})$、$(S_{\mathrm{dec}})$、$(S_{\mathrm{cl}})$、$(S_{\mathrm{mon}})$、$(S_{\mathrm{cx}})$ 与 $(S_{\mathrm{exp}})$。
hypotheses_detail: 货币型接受族 $A_{s,t}\subseteq L^\infty(\mathcal F_t)$ 诱导 $\rho^A_{s,t}(X)=\operatorname*{ess\,inf}\{m\in L^\infty(\mathcal F_s):m+X\in A_{s,t}\}$。期望界 $(S_{\mathrm{exp}})$ 仅要求对所有 $s\in[0,T]$ 及 $X\in A_{s,T}$ 有 $E[X\mid\mathcal F_s]\ge0$。$\mathcal Q_{s,t}$ 为在 $\mathcal F_t$ 上与 $P$ 等价且在 $\mathcal F_s$ 上等于 $P$ 的概率测度族，$q$ 为对应的 Girsanov 核。
conclusion: 直接从接受集公理建立最小罚项的积分表示与接受集的逐测度判据。
proof_idea: 先借引理 4.5 将确定时刻风险度量延拓至停时族，再调用 [DPRG10] 定理 3.2 与命题 3.6 获取可预测的罚项被积函数 $f$。
proof_sketch: 由引理 4.1 得 $c^A_{t,T}(P)=0$ 与 $c^A_{s,t}(P)<+\infty$；引理 4.5 构造停时动态凹效用 $u_{\sigma,\tau}=-\widehat\rho_{\sigma,\tau}$ 满足 [DPRG10] 的 (a)–(h)，由此得到式（4.4）中的 $f$；在可预测零测集上重设 $f(\omega,t,\cdot)\equiv0$ 不改变积分，再由引理 4.2(c)(iv) 得式（4.3）与（4.5）。
key_step: 利用 [DPRG10] 命题 3.6 的截断表示 $f=\inf_n f_n$（$f_n=\sup_{z\in\mathbb Q^d}\{q\cdot z-g_n\}$）确保 $f$ 具有 $\mathcal P\otimes\mathcal B(\mathbb R^d)$-可测版本。
proof_steps:
  - source: 原文
    detail: 由引理 4.1–4.3 验证 $\rho^A$ 的各项性质与参考测度罚项条件，并借引理 4.5 完成停时延拓。
  - source: 原文
    detail: 调用 [DPRG10] 定理 3.2 与命题 3.6 选取可预测真凸下半连续版本 $f$，代回引理 4.2(c)(iv) 完成（4.3）–（4.5）。
sources_of_steps:
  - arXiv:2611.35922v1
  - arXiv:2611.35922v1
relations:
  - target: flrgz2026-lemma4-5
    type: requires
    note: 构造满足 [DPRG10] 假设的停时延拓。
  - target: flrgz2026-lemma4-2-dual
    type: requires
    note: 提供等价测度对偶表示与罚项最小性。
  - target: delbaen-peng-rosazza-gianin-2010
    type: requires
    note: 停时动态凹效用的最小罚项积分表示。
  - target: flrgz2026-lemma4-9
    type: used_in
    note: 将全期熵接受集包含转化为 $f$ 的逐点二次下界。
publish: true
status: published
---

## 使用边界与回读

原文明确指出，命题 4.4 本身**尚未**刻画 BSDE 诱导的风险度量：罚项被积函数 $f$ 可以取 $+\infty$，其凸共轭 $f^*$ 也未必处处有限；必须叠加额外的增长控制（如 $(S_{\mathrm{Lip}})$ 或 $(S_{\mathrm{quad}})$），才能恢复实值 BSDE 生成元。
