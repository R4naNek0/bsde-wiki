---
id: hwwx2026-prop3-2
kind: result
result_scope: financial_economics
bsde_role: none
aliases:
  - 现金次可加风险
  - cash subadditive risk measures
paper: han-wang-wang-xia-2026
title: 现金可加与现金次可加情形下公理等价性的分离（Proposition 3.2）
location: Han–Wang–Wang–Xia（2026），第 3.3 节命题 3.2
source_url: https://doi.org/10.1287/moor.2022.0312
topics:
  - cash-subadditive
  - quasi-star-shaped
goals:
  - characterization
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
  - $\rho:\mathcal X\to\mathbb R$ 为 $L^\infty$ 上的静态风险度量。
solution:
  existence: not_applicable
  uniqueness: not_applicable
proof_links:
  - 定理 3.1
verification: verified_original
statement: 在现金可加风险度量中，「归一化/拟归一化」「星形/拟星形」「凸/拟凸」三对概念两两等价；但在现金次可加风险度量中，这三对等价性全部失效。
precise_statement: |-
  对 $L^\infty$ 上的风险度量 $\rho$：
  (1) 若 $\rho$ 现金可加（CA），则：(i) 归一化 $\iff$ 拟归一化；(ii) 星形 $\iff$ 拟星形；(iii) 凸 $\iff$ 拟凸。
  (2) 若 $\rho$ 仅现金次可加（CS），则上述三对等价性均不成立。
hypotheses:
  - 静态概率空间上的 $L^\infty$ 风险度量（损失约定）。
hypotheses_detail: 本命题中归一化指 $\rho(t)=t$（$\forall t\in\mathbb R$），拟归一化指 $\rho(t)=t$（$\forall t\in D_\rho$）。
conclusion: 界定从货币型风险度量过渡到现金次可加风险度量时必须分化的三对核心结构概念。
proof_idea: 现金可加情形引用 [CCMTW21, Prop. 2] 与 [CMMM11, Prop. 2.1]；现金次可加情形分别构造显式反例（如 $\Lambda\operatorname{VaR}$ 与非凸拟凸函数）。
proof_sketch: 对 CS：常数截断 $x\wedge 1$ 拟归一化且拟星形但不归一化也不星形；单调非凸标量函数作用于期望给出拟凸但不凸的 CS 例子。
key_step: 明确现金次可加性放宽了常数平移等式，使局部于值域 $D_\rho$ 的性质与全局线性缩放性质彻底分离。
proof_steps:
  - source: 第 3.3 节命题 3.2
    detail: 汇总 CA 情形的三组等价与 CS 情形的分离反例。
sources_of_steps:
  - Han–Wang–Wang–Xia（2026）作者源稿，第 3.3 节
relations:
  - target: hwwx2026-thm3-1
    type: requires
    note: $\Lambda\operatorname{VaR}$ 提供拟星形但非星形的典型反例。
  - target: hwwx2026-thm5-1
    type: used_in
    note: 解释定理 5.1 为何采用拟星形与拟凸而非星形与凸。
publish: true
status: published
---

## 补充说明

在把货币型风险度量的表示定理迁移至现金次可加框架时，本命题提醒不可直接将「拟星形」或「拟凸」误读为「星形」或「凸」。
