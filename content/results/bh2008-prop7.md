---
id: bh2008-prop7
kind: result
result_scope: bsde_theory
bsde_role: central
aliases:
  - 解的稳定性
  - BSDE stability
topics:
  - quadratic-bsde
  - unbounded-terminal
  - convex-generator
paper: briand-hu-2008
location: Briand–Hu 2008 命题 7
source_url: https://arxiv.org/pdf/math/0703423
goals:
  - stability
dimension_y: scalar
noise: brownian
terminal:
  boundedness: unbounded_allowed
  integrability: exponential_all_orders_uniform_in_n
driver:
  y:
    - lipschitz
  z:
    - quadratic_growth
    - convex
  envelope_integral: exponential_all_orders_uniform
assumptions:
  - 对 $f$ 与 $f_n$ 成立（A.2）
  - （13）一致指数矩条件
  - $ξ_n→ξ$ 几乎处处，$f_n→f$ 几乎处处
solution:
  existence: 对每个 $n$，由推论 6 得唯一解
  uniqueness: not_applicable
proof_links:
  - Theorem 5
  - Corollary 4
  - Corollary 6
verification: verified_original
publish: true
title: 解对生成元与终端的稳定性（Proposition 7）
statement: 在 (A.2) 与一致指数矩 (13) 下，若 ξ_n→ξ a.s. 且 f_n→f 逐点 m⊗P-a.e.，则对所有 p≥1，sup_t|Y^n_t−Y_t| 与 (∫|Z^n−Z|²ds)^{1/2} 的指数范数趋于 0。
hypotheses:
  - f 与每个 f_n 都满足 (A.2)，参数为 (α,β,γ) 与 (α_n,β,γ)
  - 对所有 λ>0：E[e^{λ(|ξ|+|α|_1)}] + sup_n E[e^{λ(|ξ_n|+|α_n|_1)}] < ∞
  - ξ_n→ξ a.s.
  - 对所有 (y,z)，f_n(t,y,z)→f(t,y,z) m⊗P-a.e.
conclusion: 对每个 p≥1，E[exp(sup_{0≤t≤T}|Y^n_t−Y_t|^p + (∫_0^T|Z^n_s−Z_s|²ds)^{p/2})]→0。
proof_idea: 用一致指数矩得到 (Y^n,Z^n) 在指数范数下一致有界，只需证 L¹/依概率收敛；对固定 θ 重复 Thm 5 的 θ-差与指数变换估计，把 δ_n f=f_n−f 的贡献用 D_n 加权并令 θ↑1；先得 Y^n→Y，再用 Itô 公式对 |Y^n−Y| 的指数变换得 Z^n→Z。
precise_statement: |
  设 (A.2) 对 $f$ 与 $f_n$ 成立（参数分别为 $(\alpha,\beta,\gamma)$ 与 $(\alpha_n,\beta,\gamma)$），且
  $$\mathbb E\big[e^{\lambda(|\xi|+|\alpha|_1)}\big]+\sup_{n\ge1}\mathbb E\big[e^{\lambda(|\xi_n|+|\alpha_n|_1)}\big]<+\infty,\qquad\forall\lambda>0.\tag{13}$$
  若 $\xi_n\to\xi$ $\mathbb P$-a.s. 且 $m\otimes\mathbb P$-a.e. 对每个 $(y,z)$，$f_n(t,y,z)\to f(t,y,z)$，则对每个 $p\ge1$，
  $$\mathbb E\Big[\exp\Big(\sup_{0\le t\le T}|Y^n_t-Y_t|^p+\Big(\int_0^T|Z^n_s-Z_s|^2\,ds\Big)^{p/2}\Big)\Big]\to0.$$
hypotheses_detail: |
  一致指数矩 (13) 保证所有 $f_n$ 的解具有与 $n$ 无关的任意阶指数界，从而可用一致可积从依概率收敛升级到指数范数收敛。$f_n$ 与 $f$ 的 (A.2) 参数中 $\beta,\gamma$ 相同，只有 $\alpha_n$ 可随 $n$ 变；$\alpha_n$ 的指数矩在 (13) 中一致控制。
proof_sketch: |
  由 Cor 4 和 (13)，$(Y^n,Z^n)$ 的各阶指数范数一致有界，所以只要证 $V_n:=\sup_t|Y^n_t-Y_t|+(\int|Z^n-Z|²)^{1/2}\to0$ 依概率即可。固定 $\theta\in(0,1)$，令 $U^n=Y^n-\theta Y$、$V^n=Z^n-\theta Z$、$a^n(t)=[f_n(t,Y^n,Z^n)-f_n(t,\theta Y,Z^n)]/U^n$（$U^n=0$ 取 $\beta$）、$A^n_t=\int_0^t a^n(s)ds$、$c=\gamma e^{\beta T}/(1-\theta)$、$P^n_t=e^{c e^{A^n_t}U^n_t}$。与 Thm 5 同样计算得 $dP^n_t=-G^n_tdt+Q^n_t\cdot dB_t$，其中
  $$G^n_t\le P^n_t\gamma e^{2\beta T}\Big(\frac{|\delta_n f(t)|}{1-\theta}+\alpha_n(t)+2\beta|Y_t|\Big),\qquad \delta_n f=f_n-f.$$
  令 $D^n_t=\exp(\gamma e^{2\beta T}\int_0^t(\alpha_n(s)+2\beta|Y_s|)ds)$，则
  $$D^n_tP^n_t\le\mathbb E\Big[D^n_TP^n_T+\frac{\gamma e^{2\beta T}}{1-\theta}\int_t^T P^n_sD^n_s|\delta_n f(s)|ds\,\Big|\,\mathcal F_t\Big].$$
  代入 $P_T^n=e^{c e^{A_T^n}(Y_T^n-\theta Y_T)}$，利用 $A^n$ 有界、$\xi_n\to\xi$ 与 $f_n\to f$ 以及指数矩的一致控制，先让 $n\to\infty$ 再令 $\theta\uparrow1$ 得 $\sup_t|Y^n_t-Y_t|\to0$ 依概率（进而 L^p 与指数范数）；对 $Z^n-Z$ 用 $|Y^n-Y|$ 的指数变换 Itô 估计（或对 BSDE 差应用 Itô 等距 + 局部化）得 $Z^n\to Z$ in $M^p$。
proof_steps:
  - source: ，Prop 7 陈述与一致界
    detail: 由 (13) 与 Cor 4 得 sup_n E[exp(sup|Y^n|^p+(∫|Z^n|²)^{p/2})]<∞；化为证依概率收敛。
  - source: ，θ-差估计
    detail: 重复 Thm 5 的 θ 构造：U^n=Y^n−θY，c=γe^{βT}/(1−θ)，G^n_t≤P^n_tγe^{2βT}(|δ_n f|/(1−θ)+α_n+2β|Y|)。
  - source: ，D^n 加权与 θ↑1
    detail: D^n_t=exp(γe^{2βT}∫(α_n+2β|Y|))；Itô 公式给 D^n_tP^n_t 的条件期望界；利用 δ_n f→0、ξ_n→ξ 与一致可积得 Y^n→Y。
  - source: ，Z 的收敛
    detail: 对 Y^n−Y 的指数变换做 Itô 估计，得到 sup_t|Y^n−Y| 与 ∫|Z^n−Z|² 的联合指数矩趋于 0。
key_step: 稳定性不是新的比较定理，而是把 Theorem 5 证明中的 δf 替换成 f_n−f：加权因子 (1−θ)^{−1} 在最后 θ↑1 时由一致指数矩 (13) 和 f_n→f 压制，因此先得 Y 收敛，再反推 Z 收敛。
sources_of_steps:
  - BH2008（Proposition 7 及其证明）
relations:
  - target: bh2008-thm5
    type: requires
    note: 证明沿用 Thm 5 的 θ-差、凸性与指数变换估计。
  - target: bh2008-cor4
    type: requires
    note: 用 Cor 4 的一致指数界把依概率收敛升级为指数范数收敛。
  - target: bh2008-cor6
    type: requires
    note: 由 Cor 6 保证 f 与 f_n 各自有唯一解 (Y,Z) 与 (Y^n,Z^n)。
status: published
---
