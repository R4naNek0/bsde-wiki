---
id: flrgz2026c-prop3-4
kind: result
result_scope: financial_economics
aliases:
  - 风险对偶罚项
  - risk measure penalty
paper: ferrari-laeven-rosazza-gianin-zullino-2026-cocycle
title: 现金次可加对偶表示与期望恒等式（Proposition 3.4）
location: Ferrari 等（2026，余循环稿），第 3.1 节命题 3.4，式 (3.1)–(3.4)（当前解析稿无待核原 PDF）
source_url: https://arxiv.org/pdf/2611.34192v2
topics:
  - dynamic-risk-measures
  - cash-subadditive
  - dual-representation
goals:
  - dual_representation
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
  - $\rho$ 为 $L^\infty$ 上局部、凸、现金次可加且归一化的动态风险度量。
  - $\rho_{s,t}$ 满足上连续性（continuity from above）。
solution:
  existence: not_applicable
  uniqueness: not_applicable
proof_links:
  - 引理 3.2
verification: verified_original
statement: 在 $L^\infty$ 上连续条件下，凸现金次可加动态风险度量可由条件子概率密度集 $\mathcal Z_{s,t}$ 与最小罚项 $c_{s,t}$ 对偶表示，且条件本质上确界可提升为无条件期望上确界。
precise_statement: |-
  设 $\rho$ 为 $L^\infty$ 上局部、凸、现金次可加、归一化且上连续的动态风险度量，对 $0\le s\le t$ 记 $\mathcal Z_{s,t}:=\{Z\in L^1(\mathcal F_t):Z\ge 0,\ \mathbb E[Z\mid\mathcal F_s]\le 1\}$ 与 $c_{s,t}(Z):=\operatorname*{ess\,sup}_{X\in L^\infty(\mathcal F_t)}\{\mathbb E[-ZX\mid\mathcal F_s]-\rho_{s,t}(X)\}$。则：
  (a) $c_{s,t}:\mathcal Z_{s,t}\to L^0(\mathcal F_s;[0,+\infty])$ 具可数局部性；
  (b) 对任意 $X\in L^\infty(\mathcal F_t)$ 有对偶表示
  $$\rho_{s,t}(X)=\operatorname*{ess\,sup}_{Z\in\mathcal Z_{s,t}}\bigl\{\mathbb E[-ZX\mid\mathcal F_s]-c_{s,t}(Z)\bigr\},$$
  且 $c_{s,t}$ 是满足该表示的最小罚项；
  (c) 存在向上有向的单调逼近列与一致可积下界，从而期望恒等式成立：
  $$\mathbb E[\rho_{s,t}(X)]=\sup_{Z\in\mathcal Z_{s,t}}\mathbb E[-ZX-c_{s,t}(Z)],\qquad \mathbb E[c_{s,t}(Z)]=\sup_{X\in L^\infty(\mathcal F_t)}\mathbb E[-ZX-\rho_{s,t}(X)].$$
hypotheses:
  - 一般滤过概率空间 $(\Omega,\mathcal F,\mathbb F,\mathbb P)$，$0\le s\le t$。
  - $\rho$ 在 $L^\infty$ 上局部、凸、现金次可加、归一化且上连续。
hypotheses_detail: 本命题以条件子概率密度 $Z\in\mathcal Z_{s,t}$ 统一改写 [MR15, Prop. 6] 中的贴现–测度对 $(D,Q)$（注 3.3：$D=\mathbb E[Z\mid\mathcal F_s]$，$\mathrm dQ/\mathrm d\mathbb P=(Z/D)\mathbf 1_{\{D>0\}}+\mathbf 1_{\{D=0\}}$）。
conclusion: 建立 $L^\infty$ 上子概率密度对偶表示以及将 $\operatorname{ess\,sup}$ 与期望交换的关键恒等式 (3.3)–(3.4)。
proof_idea: 借注 3.3 对接 [MR15, Prop. 6]，再以 $\mathcal F_s$-粘贴构造向上有向列并应用单调收敛定理。
proof_sketch: 由引理 3.2(b) 知 $\mathcal Z_{s,t}$ 对可数 $\mathcal F_s$-粘贴封闭，故 $\rho_{s,t}(X)$ 与 $c_{s,t}(Z)$ 的本质上确界族均向上有向且分别有下界 $-\|X\|_{L^\infty}-1$ 与 $0$，单调收敛定理给出式 (3.3)–(3.4)。
key_step: 证明期望恒等式 (3.3)–(3.4)，使后续定理 3.10 能将条件 $\operatorname{ess\,sup}$ 转化为实值极小极大问题。
proof_steps:
  - source: 第 3.1 节命题 3.4 证明
    detail: 验证 $c_{s,t}$ 的可数局部性并由 [MR15, Prop. 6] 得式 (3.2) 与最小性。
  - source: 第 3.1 节命题 3.4(c) 证明
    detail: 用 $\mathcal F_s$-粘贴构造单调递增逼近序列并取期望得式 (3.3)–(3.4)。
sources_of_steps:
  - Ferrari 等（2026）预印本源稿，第 3.1 节
relations:
  - target: el-karoui-ravanelli-2009
    type: builds_on
    note: 延续贴现概率测度对偶表示框架。
  - target: flrgz2026c-thm3-10
    type: used_in
    note: 式 (3.3)–(3.4) 是构造鞍点函数与极小极大证明的基础。
publish: true
status: published
---

## 补充说明

在现金次可加情形下，取 $X=0$ 由归一化立即得 $c_{s,t}(Z)\ge 0$；与现金可加情形不同，无需限制 $\mathbb E[Z\mid\mathcal F_s]=1$。
