---
id: flrgz2026c-lemma3-7
kind: result
result_scope: probability_theory
aliases:
  - 子概率密度粘贴
  - subprobability density pasting
paper: ferrari-laeven-rosazza-gianin-zullino-2026-cocycle
title: 子概率密度分解的特征与粘贴性（Lemma 3.7）
location: Ferrari 等（2026，余循环稿），第 3.2 节引理 3.7（当前解析稿无待核原 PDF）
source_url: https://arxiv.org/pdf/2611.34192v2
topics:
  - dynamic-risk-measures
  - cash-subadditive
  - infimal-cocycle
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
  - $0\le s\le u\le t$，$Z\in\mathcal Z_{s,t}$，$Z_u:=\mathbb E[Z\mid\mathcal F_u]$。
solution:
  existence: not_applicable
  uniqueness: not_applicable
proof_links:
  - 引理 3.2
verification: verified_original
statement: 条件子概率密度 $Z$ 能分解为 $Z_1Z_2$（$Z_1\in\mathcal Z_{s,u},Z_2\in\mathcal Z_{u,t}$），当且仅当 $Z_1\ge Z_u$，且此时可用规范第二因子 $Z\oslash Z_1$ 代替而不改变两段罚项和。
precise_statement: |-
  设 $0\le s\le u\le t$，$Z\in\mathcal Z_{s,t}$，记 $Z_u:=\mathbb E[Z\mid\mathcal F_u]$ 及 $Z\oslash Z_1:=(Z/Z_1)\mathbf 1_{\{Z_1>0\}}+\mathbf 1_{\{Z_1=0\}}$。则：
  (a) 若 $(Z_1,Z_2)\in\Phi_u(Z)$，则必有 $Z_1\ge Z_u$；
  (b) 反之，若 $Z_1\in\mathcal Z_{s,u}$ 且 $Z_1\ge Z_u$，则 $(Z_1,Z\oslash Z_1)\in\Phi_u(Z)$，且对任意 $(Z_1,Z_2)\in\Phi_u(Z)$ 均有 $\Gamma_{s,u,t}(Z_1,Z_2)=\Gamma_{s,u,t}(Z_1,Z\oslash Z_1)$（特别地 $\Phi_u(Z)\ne\emptyset$，包含限制分解 $(Z_u,Z\oslash Z_u)$）；
  (c) $\Phi_u$ 与 $\Gamma_{s,u,t}$ 均尊重可数 $\mathcal F_s$-粘贴。
hypotheses:
  - 一般滤过概率空间，$0\le s\le u\le t$，$Z\in\mathcal Z_{s,t}$。
hypotheses_detail: 定义 $\Gamma_{s,u,t}(Z_1,Z_2):=c_{s,u}(Z_1)+\mathbb E[Z_1 c_{u,t}(Z_2)\mid\mathcal F_s]$，约定 $0\cdot(+\infty)=0$。
conclusion: 将二维分解集 $\Phi_u(Z)$ 精确约化为单变量集合 $\{Z_1\in\mathcal Z_{s,u}:Z_1\ge Z_u\}$，并允许对 $c_{s,t}(Z)<\infty$ 作可数 $\mathcal F_s$-粘贴归约。
proof_idea: 对 $Z=Z_1Z_2$ 取条件期望 $\mathbb E[\cdot\mid\mathcal F_u]$ 利用 $\mathbb E[Z_2\mid\mathcal F_u]\le 1$；在 $\{Z_1=0\}$ 上因 $0\cdot(+\infty)=0$ 故 $Z_2$ 取值不影响 $Z_1 c_{u,t}(Z_2)$。
proof_sketch: 由 $Z_u=Z_1\mathbb E[Z_2\mid\mathcal F_u]\le Z_1$ 得 (a)；反之当 $Z_1\ge Z_u$ 时 $\mathbb E[Z\oslash Z_1\mid\mathcal F_u]=(Z_u/Z_1)\mathbf 1_{\{Z_1>0\}}+\mathbf 1_{\{Z_1=0\}}\le 1$ 且在 $\{Z_1>0\}$ 上 $Z_2=Z\oslash Z_1$，由局部性得 (b)–(c)。
key_step: 发现 $\Gamma_{s,u,t}$ 仅依赖 $Z_1$（且可行域恰为 $Z_1\ge Z_u$），使极小极大证明只需在单变量 $Z_1\in\mathcal Z_{s,u}$ 上优化。
proof_steps:
  - source: 第 3.2 节引理 3.7 证明
    detail: 以条件期望验证 $Z_1\ge Z_u$ 的充要性与 $Z\oslash Z_1$ 的合法性。
  - source: 第 3.2 节引理 3.7(c) 证明
    detail: 利用 $c_{s,u},c_{u,t}$ 的可数局部性验证粘贴稳定性。
sources_of_steps:
  - Ferrari 等（2026）预印本源稿，第 3.2 节
relations:
  - target: flrgz2026c-thm3-10
    type: used_in
    note: 将两因子优化约化为单变量 $Z_1\ge Z_u$ 并归约到 $\mathbb E[c_{s,t}(Z)]<\infty$。
publish: true
status: published
---

## 补充说明

注 3.9 指出：若 $\rho_{u,t}$ 现金可加，则 $c_{u,t}(Z_2)=+\infty$ 恒在 $\{\mathbb E[Z_2\mid\mathcal F_u]<1\}\supseteq\{Z_1>Z_u\}$ 上成立，此时迫使 $Z_1=Z_u$，下确界余循环退化为经典余循环等式。
