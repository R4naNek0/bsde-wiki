---
id: him2005-lemma11
kind: result
result_scope: probability_theory
bsde_role: auxiliary
aliases:
  - 预测选择
  - predictable selection
topics:
  - utility-maximization
  - incomplete-markets
  - constrained-trading
  - nonconvex-constraints
paper: hu-imkeller-muller-2005
location: Hu–Imkeller–Müller 2005 引理 11
source_url: https://arxiv.org/pdf/math/0508448
goals:
  - measurable_selection
dimension_y: scalar
noise: brownian
terminal:
  boundedness: not_applicable
  integrability: not_applicable
driver:
  y:
    - not_applicable
  z:
    - not_applicable
  envelope_integral: not_applicable
assumptions:
  - $C$ 为闭集
  - $a$、$σ$ 可预测
solution:
  existence: 存在可预测选择 $a^*_t\in\Pi_{C_t}(a_t)$
  uniqueness: not_applicable
proof_links:
  - Hausdorff metric
  - dyadic grid
  - measurable selection Lemma 1.55
verification: verified_original
publish: true
title: 可测选择与投影的预测性（Lemma 11）
statement: 对闭集 C̃⊂R^d 与预测过程 a、σ，dist(a_t,C̃σ_t) 是预测过程，且存在预测过程 a^*_t∈Π_{C_t}(a_t) 对一切 (t,ω) 成立。
hypotheses:
  - a_t 是 R^{1×m} 值预测过程，σ_t 是 R^{d×m} 值预测过程
  - C̃⊂R^d 是闭集（可有界、可无界，不必凸）
  - C_t(ω)=C̃σ_t(ω)
conclusion: d_t=dist(a_t,C_t) 为预测过程；存在预测选择 a^*_t∈Π_{C_t}(a_t)。
proof_idea: 先对紧 C̃ 用 Hausdorff 度量证明 (a,σ,C̃)↦dist 与 C̃↦C̃σ 联合连续，从而由预测过程的复合得预测性；再以 C̃∩B_n 截断到闭球并取极限处理一般闭集。对选择映射，用二进网格逼近紧集并取最小距离点的最小指标，得到可测 ξ_n；用实测度选择引理 [8, Lemma 1.55] 取可测收敛子列得 ξ 为 Borel 可测选择；最后对一般闭集对 a^n_t=ξ(a_t,(C̃∩B_n)σ_t) 用同一引理取随机子列在 Ω×[0,T] 上 a.e. 收敛。
precise_statement: |
  设 $(a_t)_{t\in[0,T]}$、$(\sigma_t)_{t\in[0,T]}$ 分别为 $\mathbb R^{1\times m}$ 值、$\mathbb R^{d\times m}$ 值可预测过程，$\widetilde C\subset\mathbb R^d$ 为闭集，$C_t=\widetilde C\sigma_t$。则：
  (a) $d_t=\operatorname{dist}(a_t,\widetilde C\sigma_t)$ 是可预测过程；
  (b) 存在可预测过程 $a^*$，使 $a^*_t\in\Pi_{C_t}(a_t)$ 对所有 $t\in[0,T]$ 成立（$\mathbb P$-a.s.）。
hypotheses_detail: |
  $a_t$ 用于 $a_t=Z_t+\frac1\alpha\theta_t$，其中 $Z$ 是 BSDE (7) 的解（可选版本、可预测）；$\sigma_t$ 为波动率矩阵，$\widetilde C$ 为闭交易约束（可以无界、非凸）。$\Pi_C(a)=\arg\min_{b\in C}|a-b|$ 在闭集上非空但可能多值。结论 (b) 给出一个对 $(t,\omega)$ 可测的最优投影选择，这是把「对每 (t,ω) 可取最近点」提升为合法策略 $p^*$ 的关键。
proof_sketch: |
  对紧集情形，$\operatorname{dist}:\mathbb R^m\times\mathcal H^m\to\mathbb R$ 与 $(\widetilde C,\sigma)\mapsto\widetilde C\sigma$ 关于 Hausdorff 度量联合连续，而可预测过程与 Borel 可测映射复合仍可预测，故 $dist(a_t,\widetilde C\sigma_t)$ 可预测。对一般闭 $\widetilde C$，取 $\widetilde C_n=\widetilde C\cap B_n$，则 $dist(a_t,\widetilde C_n\sigma_t)\downarrow dist(a_t,\widetilde C\sigma_t)$，可测性极限保持，得 (a)。
  对选择：对紧 $\widetilde K$ 取二进网格 $G_n$，令 $\widetilde K_n=G_n\cap\{x:dist(x,\widetilde K)\le1/n\}$，在 $\widetilde K_n$ 中取离 $z$ 最近且指标最小的点 $\xi_n(z,\widetilde K)$；此映射 Borel 可测且 $\sup_n|\xi_n(z,\widetilde K)|<\infty$。应用实测度引理 [8, Lemma 1.55]（按证明可逐点使用）得到递增指标列 $\tau_n$ 与 Borel 映射 $\xi$ 使 $\xi_{\tau_n}(z,\widetilde K)\to\xi(z,\widetilde K)$；由 $|dist(z,\xi_{\tau_n})-dist(z,\widetilde K)|\le1/n$ 得 $\xi(z,\widetilde K)\in\Pi_{\widetilde K}(z)$。设 $a^*_t=\xi(a_t,C_t)$ 即得紧情形。
  闭集情形令 $a^n_t=\xi(a_t,(\widetilde C\cap B_n)\sigma_t)$，可预测；对序列 $(a^n)$ 在 $\Omega\times[0,T]$ 上用同一引理取随机子列与可预测极限 $a^*$，则 $dist(a^*_t,\widetilde C\sigma_t)=0$ a.e. 且由 Hausdorff 收敛得 $a^*_t\in\Pi_{C_t}(a_t)$。
proof_steps:
  - source: ，Lemma 11 陈述
    detail: 闭 C̃，C_t=C̃σ_t；断言 (a) dist(a_t,C_t) 可预测；(b) 预测选择 a^*_t∈Π_{C_t}(a_t)。
  - source: ，(a) 的证明
    detail: 紧集用 Hausdorff 度量连续性与可测复合；一般闭集以 C̃_n=C̃∩B_n 截断取极限。
  - source: ，(b) 的证明
    detail: 二进网格逼近 + 最小指标选择得可测 ξ_n；[8, Lemma 1.55] 取子列得 ξ∈Π；闭集用随机子列 a^{τ_n}→a*。
key_step: 非凸闭约束下「最优投影」没有连续选择，但可构造 Borel 可测选择：离散网格上最小指标规则是 Borel 可测的，实测度选择定理把逐点收敛子列也变成可测的；随机子列把逐时点的选择拼成整个 [0,T] 上的可预测策略。
sources_of_steps:
  - HIM2005（Lemma 11 及其证明）
relations:
  - target: him2005-thm7
    type: used_in
    note: 为 Theorem 7 中 p^*_t∈Π_{C_t}(Z_t+θ_t/α) 提供可预测选择 a^*，使最优策略合法。
  - target: him2005-lemma12
    type: feeds_into
    note: Lemma 12 证明 p^* 的 BMO 性，需先用 Lemma 11 取得 p^* 作为可预测过程。
status: published
---
