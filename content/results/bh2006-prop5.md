---
id: bh2006-prop5
kind: result
result_scope: bsde_theory
bsde_role: central
aliases:
  - 解的比较
  - BSDE comparison theorem
topics:
  - quadratic-bsde
  - unbounded-terminal
  - comparison-theorem
paper: briand-hu-2006
location: Briand–Hu 2006 命题 5
source_url: https://arxiv.org/pdf/math/0504002
goals:
  - comparison
dimension_y: scalar
noise: brownian
terminal:
  boundedness: not_required
  integrability: process_condition_S
driver:
  y:
    - monotone
  z:
    - lipschitz
  envelope_integral: not_applicable
assumptions:
  - $f$ 关于 $y$ 单调
  - $f$ 关于 $z$ 满足利普希茨（Lipschitz）条件
  - $ξ≤ξ′$ 且 $f≤f′$
  - $(Y-Y′)^+\in\mathcal S$
solution:
  existence: 给定两个解
  uniqueness: not_applicable
proof_links:
  - Tanaka formula
  - Girsanov
  - class S
verification: verified_original
publish: true
title: 扩展比较定理（Proposition 5）
statement: 若 f 关于 y 单调、关于 z Lipschitz，ξ≤ξ′、f≤f′，且 (Y−Y′)^+ 属于 S，则 Y≤Y′ a.s.。
hypotheses:
  - (Y,Z) 解 (ξ,f)，(Y′,Z′) 解 (ξ′,f′)
  - ξ≤ξ′ 且 f≤f′
  - 存在常数 μ、λ，使 (y−y′)(f(t,y,z)−f(t,y′,z))≤μ|y−y′|²，|f(t,y,z)−f(t,y,z′)|≤λ|z−z′|
  - (Y−Y′)^+ ∈ S（即属于某个 S^p, p>1）
conclusion: a.s. 对所有 t∈[0,T]，Y_t≤Y′_t。
proof_idea: 对 U=Y−Y′ 的正部用 Tanaka 公式；用 y 单调性把 f(Y,Z)−f′(Y′,Z′) 中的 U 项压到 μ(U^+), 用 z-Lipschitz 把差写为 β_s·V_s（|β_s|≤λ）；再用 Girsanov 换测度消去漂移，得到 E^Q[e^{μt}U_t^+]≤0。
precise_statement: |
  设 $(Y,Z)$ 解 BSDE$(\xi,f)$，$(Y',Z')$ 解 BSDE$(\xi',f')$。假设 $\xi\le\xi'$，且 $f$ 对某常数 $\mu,\lambda$ 满足 $\mathbb P$-a.s.
  $$(y-y')\big(f(t,y,z)-f(t,y',z)\big)\le\mu|y-y'|^2,\qquad |f(t,y,z)-f(t,y,z')|\le\lambda|z-z'|.$$
  若 $(Y-Y^{\prime})^+\in\mathcal S$，则 $\mathbb P$-a.s. $Y_t\le Y'_t$。
hypotheses_detail: |
  这里只要求 $f$ 满足单调性与 z-Lipschitz；$f'$ 无须满足，只需相应 BSDE 有解。$(Y-Y^{\prime})^+\in\mathcal S$ 弱于有界性，但强于 $L^2$，它保证 Tanaka 局部化后可取极限。注意本命题不要求 $f$ 关于 z 凸，也不要求 $Y$ 有指数矩；代价是 f 关于 z 只能 Lipschitz（不能二次增长）。
proof_sketch: |
  令 $U=Y-Y'$、$V=Z-Z'$，取停时 $\tau_n=\inf\{t:\int_0^t(|Z_s|^2+|Z'_s|^2)ds\ge n\}\wedge T$。对 $U^+$ 用 Tanaka 公式：
  $$e^{\mu(t\wedge\tau_n)}U^+_{t\wedge\tau_n}\le e^{\mu\tau_n}U^+_{\tau_n}-\int_{t\wedge\tau_n}^{\tau_n}e^{\mu s}\mathbf 1_{U_s>0}V_s\cdot dB_s+\int_{t\wedge\tau_n}^{\tau_n}e^{\mu s}\big[\mathbf 1_{U_s>0}(f(s,Y_s,Z_s)-f'(s,Y'_s,Z'_s))-\mu U_s^+\big]ds.$$
  由 $y$ 单调性与 $f\le f'$，被积项 $\le\mathbf 1_{U_s>0}(f(s,Y'_s,Z_s)-f(s,Y'_s,Z'_s))$。令 $\beta_s=(f(s,Y'_s,Z_s)-f(s,Y'_s,Z'_s))V_s/|V_s|^2$，则 $|\beta_s|\le\lambda$，于是
  $$e^{\mu(t\wedge\tau_n)}U^+_{t\wedge\tau_n}\le e^{\mu\tau_n}U^+_{\tau_n}+\int_{t\wedge\tau_n}^{\tau_n}e^{\mu s}\mathbf 1_{U_s>0}\beta_s\cdot V_s\,ds-\int_{t\wedge\tau_n}^{\tau_n}e^{\mu s}\mathbf 1_{U_s>0}V_s\cdot dB_s.$$
  取 Girsanov 测度 $d\mathbb P^*=D_Td\mathbb P$，$D_T=\exp(\int_0^T\beta_s\cdot dB_s-\frac12\int_0^T|\beta_s|^2ds)$；因 $\beta$ 有界，$D_T$ 有任意阶矩，$\mathbb P^*\sim\mathbb P$。在 $\mathbb P^*$ 下随机积分项为鞅，取条件期望得 $\mathbb E^*[e^{\mu(t\wedge\tau_n)}U^+_{t\wedge\tau_n}]\le\mathbb E^*[e^{\mu\tau_n}U^+_{\tau_n}]$。因 $U^+\in\mathcal S$，令 $n\to\infty$ 得 $\mathbb E^*[e^{\mu t}U_t^+]=0$，故 $U_t^+\le0$ $\mathbb P^*$-a.s.，由测度等价得 $Y_t\le Y'_t$ $\mathbb P$-a.s.。
proof_steps:
  - source: ，Prop 5 陈述与 Tanaka 公式
    detail: U=Y−Y′、V=Z−Z′；停时 τ_n 截断 ∫(|Z|²+|Z′|²)；对 U^+ 用 Tanaka 得式 (8)。
  - source: ，单调性与 Lipschitz
    detail: 1_{U>0}(f(Y,Z)−f′(Y′,Z′))−μU^+≤1_{U>0}(f(Y′,Z)−f(Y′,Z′))；设 β_s=(f(Y′,Z)−f(Y′,Z′))V/|V|²，|β|≤λ。
  - source: ，Girsanov
    detail: 因 β 有界，D_T=E(∫β·dB) 有任意阶矩且测度等价；在 Q 下取期望，令 n→∞ 得 E^Q[e^{μt}U_t^+]=0，故 U≤0。
key_step: 单调性把 y 方向的差吸收到 μU^+ 中，z-Lipschitz 把差写为有界过程 β_s 与 V_s 的乘积，再用有界 β 的 Girsanov 换测度把漂移消掉；$(Y-Y^{\prime})^+\in\mathcal S$ 负责令 n→∞。
sources_of_steps:
  - BH2006（Proposition 5 及其证明）
relations:
  - target: bh2006-thm2
    type: used_in
    note: Theorem 2 证明中处理截断解与候选上界的比较。
  - target: bh2008-thm5
    type: compared_with
    note: BH2008 Thm 5 允许生成元二次 z 增长，但要求凸性与 Y,Y′∈E；本命题允许非凸但要求 z-Lipschitz 与 (Y−Y′)^+∈S。
status: published
---
