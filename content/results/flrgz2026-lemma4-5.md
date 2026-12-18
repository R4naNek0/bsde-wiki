---
id: flrgz2026-lemma4-5
kind: result
result_scope: financial_economics
aliases:
  - 停时风险度量
  - risk measures at stopping times
paper: ferrari-laeven-rosazza-gianin-zullino-2026
title: 确定时刻动态风险度量的 càdlàg 修正与停时延拓（Lemma 4.5）
location: Ferrari 等（arXiv:2611.35922v1），引理 4.5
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
  boundedness: bounded
  integrability: l_infinity
driver:
  y:
    - not_applicable
  z:
    - not_applicable
assumptions:
  - $L^\infty$ 上归一化、条件凸、时间一致、现金可加且上连续的动态风险度量 $\rho$。
  - 对一切 $t\in[0,T]$ 与 $X\in L^\infty(\mathcal F_T)$，满足期望下界 $\rho_{t,T}(X)\ge E[-X\mid\mathcal F_t]$。
solution:
  existence: not_applicable
  uniqueness: not_applicable
proof_links:
  - 引理 B.1
verification: verified_original
statement: 确定时刻给定的 $L^\infty$ 凸风险过程自动存在 càdlàg 修正，并可延拓为满足 [DPRG10] 全部假设的停时动态风险度量族。
precise_statement: 对每个 $X\in L^\infty(\mathcal F_T)$，过程 $(\rho_{t,T}(X))_{t\in[0,T]}$ 存在 càdlàg 修正 $(\bar\rho_t(X))_{t\in[0,T]}$；令 $\widehat\rho_{\sigma,\tau}(X):=\bar\rho_\sigma(X)$（$X\in L^\infty(\mathcal F_\tau)$，$\sigma\le\tau$ 为取值于 $[0,T]$ 的 $\mathbb F$-停时），则 $\widehat\rho$ 在确定时刻与原 $\rho$ 重合，且 $u_{\sigma,\tau}:=-\widehat\rho_{\sigma,\tau}$ 是满足 [DPRG10] 第 3 节假设 (a)–(h) 的停时动态凹效用。
hypotheses:
  - 有限期限 $T>0$，满足通常条件的滤过 $\mathbb F=(\mathcal F_t)_{t\in[0,T]}$。
  - $\rho$ 为 $L^\infty$ 上归一化、条件凸、时间一致、现金可加、上连续的动态风险度量，且 $\rho_{t,T}(X)\ge E[-X\mid\mathcal F_t]$。
hypotheses_detail: 「动态风险度量」已隐含在 $L^\infty$ 中适定且单调。停时族记为 $\Theta$（取值于 $[0,T]$）。
conclusion: 消除了确定时刻接受集公理与停时罚项表示定理之间的指标集鸿沟。
proof_idea: 先由超鞅正则化存在定理构造 càdlàg 修正，再通过二进逼近停时与罚项下半连续性把时间一致性与上连续性传递至一般停时。
proof_sketch: 由引理 B.1 知 $(\rho_{t,T}(X))$ 为超鞅，借停时密度截断的罚项单调性证 $t\mapsto E[\rho_{t,T}(X)]$ 右连续，依 [KS91] 得 càdlàg 修正 $\bar\rho(X)$；对二进逼近 $\tau_n\downarrow\tau$，上连续性给出 $\rho_s(-\bar\rho_\tau(X))\le\rho_s(X)$，对偶表示与罚项 $L^1$-下半连续性给出反向期望不等式。
key_step: 仅凭样本路径右连续性不能自动与非线性算子 $\rho_s$ 交换极限，需结合对偶表示中的罚项 $L^1$-下半连续性（式 B.3–B.4）补齐反向不等式。
proof_steps:
  - source: 原文
    detail: 陈述 càdlàg 修正及停时延拓 $\widehat\rho_{\sigma,\tau}$ 满足 [DPRG10] 假设 (a)–(h)。
  - source: 原文
    detail: 附录 B 分四步完成：罚项余循环不等式（B.4）、超鞅 càdlàg 修正、$\rho_s(-\bar\rho_\tau(X))=\rho_s(X)$ 的证明，以及全部假设 (a)–(h) 的逐项核验。
sources_of_steps:
  - arXiv:2611.35922v1
  - arXiv:2611.35922v1
relations:
  - target: flrgz2026-lemmab-1
    type: requires
    note: 在有限值停时网格上建立非线性可选抽样与超鞅性。
  - target: flrgz2026-prop4-4
    type: used_in
    note: 使确定时刻接受族得以调用 [DPRG10] 的停时罚项积分表示。
publish: true
status: published
---

## 使用边界与回读

整个附录 B（引理 B.1 与引理 4.5）仅依赖滤过的通常条件，不要求布朗结构；布朗滤过仅在随后命题 4.4 写出 Girsanov 核积分表示时才进入。
