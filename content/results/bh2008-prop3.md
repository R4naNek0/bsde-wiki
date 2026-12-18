---
id: bh2008-prop3
kind: result
result_scope: bsde_theory
bsde_role: central
aliases:
  - 无界解存在性
  - unbounded BSDE existence
topics:
  - quadratic-bsde
  - unbounded-terminal
  - exponential-moments
paper: briand-hu-2008
location: Briand–Hu 2008 命题 3
source_url: https://arxiv.org/pdf/math/0703423
goals:
  - existence
  - a_priori_bound
dimension_y: scalar
noise: brownian
terminal:
  boundedness: unbounded_allowed
  integrability: single_exponential_moment
driver:
  y:
    - monotone
    - general_phi_growth
  z:
    - quadratic_growth
    - uniform_continuity
  envelope_integral: exponential_moment
assumptions:
  - （A.1）
  - （A.1）（iv）指数矩条件
solution:
  existence: 存在 $(Y,Z)$ 满足 (5)
  uniqueness: not_claimed
proof_links:
  - Proposition 1
  - localization
  - monotone limit
verification: verified_original
publish: true
title: 有限阶指数矩下的存在性（Proposition 3）
statement: 在 (A.1) 下，若 |ξ|+|α|_1 具有阶 γe^{βT} 的指数矩，则 BSDE(1) 有解，且解满足与 Proposition 1 相同的上界 (5)。
hypotheses:
  - (A.1)
  - E[exp(γe^{βT}(|ξ|+|α|_1))] < ∞
conclusion: 存在解 (Y,Z)，使 a.s. ∀t∈[0,T]，|Y_t| ≤ (1/γ) ln E[exp(γe^{β(T−t)}|ξ| + γ∫_t^T α(r)e^{β(r−t)}dr) | F_t]。
proof_idea: 先对终端和生成元做截断，得到有界问题并用 Kobylanski 有界解 + Lemma 2；由 Prop 1 得与截断 n 无关的界 X_t；令停时 τ_k={X≥k}，把问题局部化到 [0,τ_k]；在局部区间用单调极限回收，再令 k→∞ 拼出全局解。
precise_statement: |
  设 (A.1) 成立。若 $|\xi|+|\alpha|_1$ 具有阶 $\gamma e^{\beta T}$ 的指数矩，即
  $$\mathbb E\Big[\exp\big(\gamma e^{\beta T}(|\xi|+|\alpha|_1)\big)\Big]<+\infty,$$
  则 BSDE(1) 存在解 $(Y,Z)$，满足对所有 $t\in[0,T]$，
  $$|Y_t|\le\frac1\gamma\log\mathbb E\Big[\exp\Big(\gamma e^{\beta(T-t)}|\xi|+\gamma\int_t^T\alpha(r)e^{\beta(r-t)}\,dr\Big)\,\Big|\,\mathcal F_t\Big].\tag{5}$$
hypotheses_detail: |
  (A.1) 中的单调性 (ii) 与 $\phi$ 增长 (iii) 用于保证 Lemma 2 的有界解存在/稳定性；证明中假设 $\xi,f\ge0$（通过截断/正负部分分解可化归）。截断方式为 $\xi^n=\xi\wedge n$、$f^n(t,y,z)=\mathbf 1_{t\le\sigma_n}f(t,y,z)$，其中 $\sigma_n=\inf\{t:\int_0^t\alpha(s)ds\ge n\}\wedge T$。
proof_sketch: |
  对每个 $n$，$(\xi^n,f^n)$ 有界，由 Lemma 2 取最小有界解 $(Y^n,Z^n)\in\mathcal S^\infty\times M^2$。由 Prop 1 得 $|Y_t^n|\le\frac1\gamma\log\mathbb E[e^{\gamma e^{\beta T}(|\xi|+|\alpha|_1)}|\mathcal F_t]=:X_t$，与 $n$ 无关。令 $\tau_k=\inf\{t:X_t\ge k\}\wedge T$，则 $Y_k^n(t)=Y_{t\wedge\tau_k}^n$ 关于 $n$ 单调且有界 $k$；$(\xi^n,f^n)$ 单调，故对固定 $k$ 可用 Lemma 2 的单调极限收敛到 $(Y_k,Z_k)$。由 $\tau_k\le\tau_{k+1}$、局部化性质 $Y_{k+1}(t\wedge\tau_k)=Y_k(t)$、$Z_{k+1}1_{t\le\tau_k}=Z_k$，在 $[0,\tau_k]$ 上拼接得全局 $(Y,Z)$；由 $\tau_k\uparrow T$ a.s.（因 $X_t<\infty$ a.s. 由指数矩可积推出）拼回 $[0,T]$。
proof_steps:
  - source: ，Prop 3 证明
    detail: 终端与生成元截断为 ξ^n=ξ∧n、f^n=1_{t≤σ_n}f；取最小有界解 (Y^n,Z^n)。
  - source: ，先验界
    detail: Prop 1 给出 |Y_t^n|≤(1/γ)log E[exp(γe^{βT}(|ξ|+|α|_1))|F_t]=X_t，与 n 无关。
  - source: ，局部化与单调极限
    detail: τ_k=inf{t:X_t≥k}∧T；在 [0,τ_k] 上 Y^n 单调有界，Lemma 2 给极限 (Y_k,Z_k)；利用局部化性质拼接并令 k→∞。
key_step: Prop 1 给出的界 X_t 与截断参数 n 无关，使得先限制到随机区间 [0,τ_k] 后每个局部问题都有界且可单调取极限；这是「无界终端」能由有界终端结果回收的核心。
sources_of_steps:
  - BH2008（Proposition 3 证明）
  - BH2008（Lemma 2，有界解与单调极限）
relations:
  - target: bh2008-prop1
    type: requires
    note: Prop 3 用 Prop 1 得到 X_t 作为截断局部化的界。
  - target: bh2008-cor4
    type: used_in
    note: Cor 4 在更强（任意阶）指数矩下改进 Z 的可积性并给 Y∈E。
  - target: bh2006-thm2
    type: extends
    note: BH2006 Theorem 2 在 (H1)（线性 y 增长、无单调要求）下证明存在；Prop 3 在 (A.1)（y 单调、非线性 φ 增长）下给出平行存在结果。
status: published
---
