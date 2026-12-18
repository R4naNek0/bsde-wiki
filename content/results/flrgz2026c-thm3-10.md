---
id: flrgz2026c-thm3-10
kind: result
result_scope: financial_economics
aliases:
  - 时间一致风险
  - risk measure time consistency
paper: ferrari-laeven-rosazza-gianin-zullino-2026-cocycle
title: $L^\infty$ 空间时间一致性与下确界余循环性质等价（Theorem 3.10）
location: Ferrari 等（2026，余循环稿），第 3.3 节定理 3.10，式 (3.6)–(3.10)（当前解析稿无待核原 PDF）
source_url: https://arxiv.org/pdf/2611.34192v2
topics:
  - dynamic-risk-measures
  - cash-subadditive
  - infimal-cocycle
  - time-consistency
  - dual-representation
goals:
  - characterization
  - dual_representation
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
  - (b) 需上连续性；(c) 需下连续性（蕴含上连续性）。
solution:
  existence: not_applicable
  uniqueness: not_applicable
proof_links:
  - 命题 3.4
  - 引理 3.5
  - 引理 3.7
  - Fan 极小极大定理
  - Eberlein–Šmulian 定理
verification: verified_original
statement: 对 $L^\infty$ 上局部、凸、现金次可加且归一化的动态风险度量：时间一致性蕴含次余循环不等式；在上连续性下 `(IC)` 蕴含时间一致性；在下连续性下时间一致性与 `(IC)` 等价且本质下确界可达。
precise_statement: |-
  设 $\rho$ 为 $L^\infty$ 上局部、凸、现金次可加且归一化的动态风险度量。
  (a) 若 $\rho$ 时间一致，则对一切 $0\le s\le u\le t$ 及 $Z_1\in\mathcal Z_{s,u},Z_2\in\mathcal Z_{u,t}$，满足次余循环不等式（式 (3.6)）：
  $$c_{s,t}(Z_1Z_2)\le c_{s,u}(Z_1)+\mathbb E[Z_1c_{u,t}(Z_2)\mid\mathcal F_s].$$
  (b) 若 $\rho$ 上连续且最小罚项满足下确界余循环性质 `(IC)`，则 $\rho$ 时间一致。
  (c) 若 $\rho$ 下连续，则 $\rho$ 时间一致当且仅当最小罚项满足 `(IC)`，且此时对每个 $Z\in\mathcal Z_{s,t}$，`(IC)` 中的本质下确界均可由某个 $(Z^*_1,Z^*_2)\in\Phi_u(Z)$ 达到。
hypotheses:
  - 一般滤过概率空间 $(\Omega,\mathcal F,\mathbb F,\mathbb P)$，$0\le s\le u\le t$。
  - $\rho$ 在 $L^\infty$ 上局部、凸、现金次可加、归一化；(b) 附加下/上连续性中的上连续性，(c) 附加下连续性。
hypotheses_detail: 下连续性指 $X_n\uparrow X\Rightarrow\rho_{s,t}(X_n)\downarrow\rho_{s,t}(X)$ a.s.，在 $L^\infty$ 上自动蕴含上连续性。
conclusion: 在 $L^\infty$ 上完整刻画连续时间凸现金次可加动态风险度量的时间一致性，并给出最优密度分解的存在性。
proof_idea: 将时间一致性改写为期望上的 $\sup_X\inf_{Z_1}f(X,Z_1)$，借下连续性导出的弱紧次水平集对球截断应用 Fan 极小极大定理，再以 Eberlein–Šmulian 抽弱极限实现可达性。
proof_sketch: 归约至 $C=\mathbb E[c_{s,t}(Z)]<\infty$；在球 $B_r=\{\|X\|_{L^\infty}\le r\}$ 上把 $Z_1$ 限入弱紧集 $K^{2r+1}_{s,u}$，Fan 定理得 $\inf_{Z_1}\sup_{B_r}f=\sup_{B_r}\inf_{Z_1}f\le C$；极小元 $Z^1_r$ 均在 $K^{C+1}_{s,u}$ 内，Eberlein–Šmulian 得弱极限 $Z^*_1$ 满足 $\sup_{L^\infty}f(\cdot,Z^*_1)\le C$，结合式 (3.10) 与 (3.6) 完成证明。
key_step: 用 Fan 极小极大定理交换球 $B_r$ 上的 $\sup_X$ 与紧集 $K^{2r+1}_{s,u}$ 上的 $\inf_{Z_1}$，并借固定紧集 $K^{C+1}_{s,u}$ 上的弱极限同时导出等式与可达性。
proof_steps:
  - source: 第 3.3 节定理 3.10(a)–(b) 证明
    detail: 由递归定义直接证 (a)；由命题 3.4(c) 与单调收敛导出复合式 (3.7) 证 (b)。
  - source: 第 3.3 节定理 3.10(c) 第 1–3 步
    detail: 粘贴归约到 $C=\mathbb E[c_{s,t}(Z)]<\infty$，写出鞍点式 (3.9) 与 $\sup_X f(X,Z_1)$ 表达式 (3.10)。
  - source: 第 3.3 节定理 3.10(c) 第 4–6 步
    detail: 球截断 + Fan 极小极大 + Eberlein–Šmulian 取弱极限 $Z^*_1$，结合式 (3.6) 得 a.s. 等式与可达性。
sources_of_steps:
  - Ferrari 等（2026）预印本源稿，第 3.3 节
relations:
  - target: flrgz2026c-prop3-4
    type: requires
    note: 提供式 (3.2)–(3.4) 对偶与期望恒等式。
  - target: flrgz2026c-lemma3-5
    type: requires
    note: 提供次水平集 $K^\kappa_{s,u}$ 的 $\sigma(L^1,L^\infty)$-弱紧性。
  - target: flrgz2026c-lemma3-7
    type: requires
    note: 提供 $Z_1\ge Z_u$ 刻画与 $\mathcal F_s$-粘贴归约。
  - target: flrgz2026c-thm3-14
    type: used_in
    note: 通过限制到 $L^\infty$ 推出 $L^p$ 空间上的完整等价。
publish: true
status: published
---

## 补充说明

注 3.11 指出，贴现条件期望虽满足标准时间一致性与 `(IC)`，却不满足 [MR19, Thm. 2] 的更强平移时间一致性，因而本文框架真正覆盖了标准时间一致性。
