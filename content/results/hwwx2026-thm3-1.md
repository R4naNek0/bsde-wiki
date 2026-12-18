---
id: hwwx2026-thm3-1
kind: result
result_scope: financial_economics
bsde_role: none
aliases:
  - 兰姆达风险价值
  - Lambda VaR
  - LambdaVaR
paper: han-wang-wang-xia-2026
title: $\Lambda\operatorname{VaR}$ 的极大极小表示与拟星形性（Theorem 3.1）
location: Han–Wang–Wang–Xia（2026），第 3.2 节定理 3.1（prop:lambdarep），式 (3.4)
source_url: https://doi.org/10.1287/moor.2022.0312
topics:
  - cash-subadditive
  - lambda-var
  - quasi-star-shaped
  - var-cvar
goals:
  - characterization
  - application
dimension_y: not_applicable
noise: not_applicable
terminal:
  boundedness: bounded
  integrability: l_infinity
driver:
  y:
    - not_applicable
  z:
    - not_applicable
assumptions:
  - $\Lambda:\mathbb R\to[0,1]$ 为不恒为零的递减函数。
  - $X\in\mathcal X=L^\infty(\Omega,\mathcal F,P)$（损失符号约定）。
solution:
  existence: not_applicable
  uniqueness: not_applicable
proof_links:
  - 引理 3.1
verification: verified_original
statement: 对任意不恒为零的递减函数 $\Lambda$，$\Lambda\operatorname{VaR}$ 可精确表示为 $\operatorname{VaR}_{\Lambda(x)}(X)$ 与 $x$ 的极小极大与极大极小，且自动满足拟星形性。
precise_statement: |-
  设 $\Lambda:\mathbb R\to[0,1]$ 为不恒为零的递减函数，定义 $\Lambda\operatorname{VaR}(X):=\inf\{x\in\mathbb R:P(X\le x)\ge\Lambda(x)\}$。则对任意 $X\in\mathcal X=L^\infty$，有式 (3.4)：
  $$\Lambda\operatorname{VaR}(X)=\inf_{x\in\mathbb R}\bigl\{\operatorname{VaR}_{\Lambda(x)}(X)\vee x\bigr\}=\sup_{x\in\mathbb R}\bigl\{\operatorname{VaR}_{\Lambda(x)}(X)\wedge x\bigr\},$$
  且 $\Lambda\operatorname{VaR}$ 是拟星形（quasi-star-shaped）、拟归一化、现金次可加的风险度量。
hypotheses:
  - 静态概率空间 $(\Omega,\mathcal F,P)$，$X\in L^\infty$（损失越大值越大）。
  - $\Lambda:\mathbb R\to[0,1]$ 递减且非恒零。
hypotheses_detail: 若 $\Lambda$ 改为递增，则反例 A.1 表明 $\Lambda\operatorname{VaR}$ 既可能非现金次可加，也可能非拟星形。
conclusion: 将非拟凸的 $\Lambda\operatorname{VaR}$ 写成 $\operatorname{VaR}$ 族的精确极大极小/极小极大，并使投资组合约束 $\Lambda\operatorname{VaR}(X)\le z$ 直接等价于 $\operatorname{VaR}_{\Lambda(z)}(X)\le z$。
proof_idea: 利用等价关系 $P(X\le x)\ge t\iff\operatorname{VaR}_t(X)\le x$ 建立四重夹逼，再由 $\operatorname{VaR}_\alpha(X)\vee x=\operatorname{VaR}_\alpha(X\vee x)$ 与引理 3.1 导出拟星形性。
proof_sketch: 对任意 $x,y\in\mathbb R$，由 $\Lambda$ 递减易验 $\operatorname{VaR}_{\Lambda(y)}(X)\wedge y\le\operatorname{VaR}_{\Lambda(x)}(X)\vee x$；分别验证 $\Lambda\operatorname{VaR}(X)\le\sup_y\{\operatorname{VaR}_{\Lambda(y)}(X)\wedge y\}$ 与 $\inf_x\{\operatorname{VaR}_{\Lambda(x)}(X)\vee x\}\le\Lambda\operatorname{VaR}(X)$ 完成等式；再把每个 $\operatorname{VaR}_{\Lambda(x)}(X)\vee x$ 写成拟归一化拟星形 CS 泛函并应用引理 3.1。
key_step: 发现单调递减性使 $\sup_y(\operatorname{VaR}_{\Lambda(y)}\wedge y)$ 与 $\inf_x(\operatorname{VaR}_{\Lambda(x)}\vee x)$ 无对偶间隙地重合于 $\Lambda\operatorname{VaR}$。
proof_steps:
  - source: 第 3.2 节定理 3.1 证明
    detail: 用 $P(X\le x)\ge\Lambda(x)\iff\operatorname{VaR}_{\Lambda(x)}(X)\le x$ 完成四项夹逼证式 (3.4)。
  - source: 第 3.2 节定理 3.1 证明
    detail: 用 $\operatorname{VaR}_\alpha(X)\vee x=\operatorname{VaR}_\alpha(X\vee x)$ 与引理 3.1 导出拟星形性。
sources_of_steps:
  - Han–Wang–Wang–Xia（2026）作者源稿，第 3.2 节
relations:
  - target: hwwx2026-thm5-1
    type: used_in
    note: 是归一化/拟归一化拟星形现金次可加风险度量的核心驱动例。
publish: true
status: published
---

## 补充说明

注 3.2 取 $\Lambda(x)=\mathbf 1_{\{x\le 1\}}$ 得 $\Lambda\operatorname{VaR}(x)=x\wedge 1$，证明 $\Lambda\operatorname{VaR}$ 一般不满足星形性，从而说明拟星形性是处理此类风险度量的恰当公理。
