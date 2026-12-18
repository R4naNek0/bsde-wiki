---
id: flrgz2026-lemma2-6
kind: result
result_scope: bsde_theory
bsde_role: central
aliases:
  - 解的适定性
  - BSDE well-posedness
paper: ferrari-laeven-rosazza-gianin-zullino-2026
title: 凸二次 BSDE 有界解的唯一性与可达对偶表示（Lemma 2.6）
location: Ferrari 等（arXiv:2611.35922v1），引理 2.6
source_url: https://arxiv.org/pdf/2611.35922v1
topics:
  - dynamic-risk-measures
  - acceptance-sets
  - quadratic-bsde
  - convex-generator
goals:
  - existence
  - uniqueness
  - a_priori_bound
dimension_y: scalar
noise: brownian
terminal:
  boundedness: bounded
  integrability: l_infinity
driver:
  y:
    - none
  z:
    - quadratic_growth
    - convex
assumptions:
  - $X\in L^\infty(\mathcal F_t)$，$\gamma>0$。
  - 可预测货币型生成元 $g(u,z)$ 关于 $z$ 凸，且 $0\le g(u,z)\le\frac{\gamma}{2}|z|^2$。
solution:
  existence: 存在解 $(Y,Z)$ 满足 $Y$ 有界（$Y\in\mathcal S^\infty$），且 $|Y_s|\le\|X\|_{L^\infty}$。
  uniqueness: 在值过程 $Y$ 有界的解类（$Y\in\mathcal S^\infty$）中唯一。
proof_links: []
verification: verified_original
statement: 凸二次货币型生成元在有界终端下存在值过程 $Y$ 有界的唯一解，且对偶表示中的本质最大值可在等价测度中取到。
precise_statement: |-
  设 $g$ 为带常数 $\gamma>0$ 的凸二次生成元，$t\in[0,T]$，$X\in L^\infty(\mathcal F_t)$。BSDE（2.5）存在唯一解 $(Y,Z)$ 满足 $Y$ 有界；此外对任意 $s\in[0,t]$，$|Y_s|\le\|X\|_{L^\infty}$，并有式（2.6）：
  $$Y_s=\operatorname*{ess\,max}_{Q\in\mathcal Q_{s,t}}E_Q\left[-X-\int_s^t g^*(u,q_u)\,du\,\Big|\,\mathcal F_s\right].$$
  特别地，以 $g$ 为生成元的 BSDE 在 $L^\infty$ 中适定。
hypotheses:
  - 有限期限 $T>0$，满足通常条件的 $d$ 维布朗运动增广自然滤过 $\mathbb F=(\mathcal F_t)_{t\in[0,T]}$，$0\le s\le t\le T$。
  - $X\in L^\infty(\mathcal F_t)$，$\gamma>0$。
  - 可预测货币型生成元 $g(u,z)$ 关于 $z$ 凸，且 $0\le g(u,z)\le\frac{\gamma}{2}|z|^2$。
hypotheses_detail: $\mathcal Q_{s,t}$ 表示在 $\mathcal F_t$ 上与 $P$ 等价且在 $\mathcal F_s$ 上等于 $P$ 的概率测度族，$q$ 为对应的 Girsanov 核。$g^*(u,q)=\sup_{z\in\mathbb R^d}(q\cdot z-g(u,z))$ 为 $g$ 关于 $z$ 的凸共轭。式（2.5）取终端 $Y_t=-X$，$Y$ 连续适应，$Z$ 可预测，$\int_0^t(|Z_v|^2+|g(v,Z_v)|)\,dv<\infty$ $P$-a.s.，$\rho^g_{s,t}(X)=Y_s$。
conclusion: 对偶本质最大值由某个等价测度 $\widehat Q\in\mathcal Q_{s,t}$ 达到，其 Girsanov 核满足 $\widehat q_u\in\partial g(u,Z_u)$。
proof_idea: 通过效用与风险的符号反转，将动态凹效用的极小化对偶表示转化为风险度量的极大化表示。
proof_sketch: 令 $f=g^*$，则 $f(u,q)\ge|q|^2/(2\gamma)$ 且 $f(u,0)=0$。由 $f\ge0$ 得上界 $\|X\|_{L^\infty}$，取 $Q=P$ 得下界 $-\|X\|_{L^\infty}$。
key_step: 在事件 $A_k=\{E_Q[\int_s^t f(u,q_u)\,du\mid\mathcal F_s]\le k\}$ 上取 $Q$、补集上取 $P$，可将对偶集由有限罚项测度扩至全部等价测度 $\mathcal Q_{s,t}$。
proof_steps:
  - source: 原文
    detail: 取 $f=g^*$ 并作符号转换，调用 [FHT26] 定理 3.2(i) 得指数可积解类中的唯一解与最优测度可达性。
  - source: 原文
    detail: 按条件罚项截断测度以扩充至 $\mathcal Q_{s,t}$，再借 $Q=P$ 与 $f\ge0$ 得到 $|Y_s|\le\|X\|_{L^\infty}$。
sources_of_steps:
  - arXiv:2611.35922v1
  - arXiv:2611.35922v1
relations:
  - target: fan-hu-tang-2026
    type: requires
    note: 提供对偶可达性与指数可积解类中的唯一性。
  - target: fht2026-thm3-2-i
    type: requires
    note: 直接调用定理 3.2(i)（二次核对偶表示与次微分最优测度可达性）。
  - target: flrgz2026-thm4-10
    type: used_in
    note: 将最小罚项积分表示识别为凸二次 BSDE 的解。
  - target: bh2008-cor6
    type: compared_with
    note: 可对照无界终端任意阶指数矩解类中的唯一性结果。
publish: true
status: published
---

## 使用边界与回读

推论 5.2(ii) 依赖此处本质最大值**可达**且最优测度满足 $\widehat Q\sim P$，才得以验证凸二次情形的严格单调性；若仅有本质上确界表示而无可达性，需另行论证。
