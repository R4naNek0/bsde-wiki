---
id: him2005-lemma12
kind: result
result_scope: probability_theory
bsde_role: auxiliary
aliases:
  - 投影鞅估计
  - BMO martingale projection
topics:
  - utility-maximization
  - incomplete-markets
  - constrained-trading
  - bmo-martingales
paper: hu-imkeller-muller-2005
location: Hu–Imkeller–Müller 2005 引理 12
source_url: https://arxiv.org/pdf/math/0508448
goals:
  - bmo
dimension_y: scalar
noise: brownian
terminal:
  boundedness: bounded
  integrability: bounded_F
driver:
  y:
    - none
  z:
    - quadratic_growth
  envelope_integral: not_applicable
assumptions:
  - $(Y,Z)\in\mathcal H^\infty\times\mathcal H^2$ 解 (7)
  - $p^*$ 来自引理 11
solution:
  existence: $\int Z\,dW$ 与 $\int p^*\,dW$ 均为有界均值振荡（BMO）鞅
  uniqueness: not_applicable
proof_links:
  - Itô formula on (Y-k)^2
  - Young inequality
  - projection bound
verification: verified_original
publish: true
title: Z 与最优投影的有界均值振荡（BMO）性质（Lemma 12）
statement: 若 (Y,Z)∈H^∞×H^2 解 (7)，p^* 由 Lemma 11 取为 Z+θ/α 在 C_t 上的投影，则 ∫Z dW 与 ∫p^* dW 都是 P-BMO 鞅。
hypotheses:
  - (Y,Z)∈H^∞(R)×H^2(R^m) 解 BSDE (7)
  - p^*_t∈Π_{C_t}(Z_t+θ_t/α) 由 Lemma 11 的可预测选择给出
  - min|C_t|≤k_1，θ 有界
conclusion: ∫_0^· Z_s dW_s 与 ∫_0^· p^*_s dW_s 是 P-BMO 鞅。
proof_idea: 对 (Y−k)²（k 为 |Y| 的上界）用 Itô 公式并利用 f(t,z)≤zθ+|θ|²/(2α) 与 θ、F、Y 有界，得 sup_τ E[∫_τ^T|Z|²|F_τ]≤c_1+c_2 E[∫_τ^T|Z|ds]；用 Young 不等式把一次项吸收一半，得 sup_τ E[∫_τ^T|Z|²|F_τ]≤C，即 BMO。再用投影的最近点性质 |p^*|≤|Z+θ/α|+|p^*−(Z+θ/α)|≤2|Z|+k_2 得 p^* 的 BMO。
precise_statement: |
  设 $(Y,Z)\in H^\infty(\mathbb R)\times H^2(\mathbb R^m)$ 是 BSDE (7) 的解，$p^*$ 为 Lemma 11 中取 $a=Z+\frac1\alpha\theta$ 得到的可预测选择。则
  $$\Big\{\int_0^t Z_s\,dW_s\Big\}_{t\in[0,T]},\qquad \Big\{\int_0^t p^*_s\,dW_s\Big\}_{t\in[0,T]}$$
  都是 $\mathbb P$-BMO 鞅（即 $\sup_{\tau}\mathbb E[\int_\tau^T|Z_s|^2ds\mid\mathcal F_\tau]<\infty$ 与对 $p^*$ 同理）。
hypotheses_detail: |
  关键阈值与系数来自 $Y$ 的界：$|Y_t|\le k$（$k$ 为 $H^\infty$ 范数）。$f(t,z)\le z\theta_t+\frac1{2\alpha}|\theta_t|^2$ 是因为 $-\frac\alpha2 dist^2\le0$。$Z\in H^2$ 只给全局 $L^2$，BMO 需要条件一致界，这由终端 $F$ 有界与 $Y$ 有界提供。$p^*$ 的界用到 $C_t$ 的最小模界 (4)：设 $c_t^*\in C_t$ 且 $|c_t^*|\le k_1$，则 $|p^*-a|=dist(a,C_t)\le|a-c_t^*|\le|a|+k_1$，所以 $|p^*|\le 2|a|+k_1\le 2|Z|+\frac2\alpha|\theta|+k_1$。
proof_sketch: |
  设 $k$ 为 $Y$ 的上界（$|Y|\le k$）。对 $(Y-k)^2$ 用 Itô 公式：由 $Y_t=F-\int_t^T Z dW-\int_t^T f(s,Z_s)ds$，对停时 $\tau\le T$，
  $$\mathbb E\Big[\int_\tau^T Z_s^2\,ds\,\Big|\,\mathcal F_\tau\Big]=\mathbb E[(F-k)^2\mid\mathcal F_\tau]-|Y_\tau-k|^2-2\mathbb E\Big[\int_\tau^T (Y_s-k)f(s,Z_s)\,ds\,\Big|\,\mathcal F_\tau\Big].$$
  由 $f(s,z)\le z\theta_s+\frac1{2\alpha}|\theta_s|^2$、$|Y_s-k|\le 2k$、$\theta$ 有界，得
  $$\mathbb E\Big[\int_\tau^T Z_s^2ds\,\Big|\,\mathcal F_\tau\Big]\le c_1+c_2\mathbb E\Big[\int_\tau^T|Z_s|ds\,\Big|\,\mathcal F_\tau\Big].$$
  对右端用 Cauchy–Schwarz 与 Young 不等式 $\mathbb E[\int_\tau^T|Z|ds|\mathcal F_\tau]\le\sqrt{T}\mathbb E[(\int_\tau^T Z^2ds)^{1/2}|\mathcal F_\tau]$，吸收二次项，得到 $\sup_\tau\mathbb E[\int_\tau^T Z^2ds|\mathcal F_\tau]\le C<\infty$，故 $\int Z dW$ 为 BMO。
  对 $p^*$：由投影定义，$|p^*_t-(Z_t+\theta_t/\alpha)|=dist(Z_t+\theta_t/\alpha,C_t)\le |Z_t+\theta_t/\alpha-c_t^*|$，其中 $c_t^*\in C_t$ 且 $|c_t^*|\le k_1$（由 $C_t$ 的最小模界 (4)），因此 $|p^*_t|\le 2|Z_t|+\frac2\alpha|\theta_t|+k_1\le 2|Z_t|+k_2$。于是
  $$\mathbb E\Big[\int_\tau^T|p^*_s|^2ds\,\Big|\,\mathcal F_\tau\Big]\le \mathbb E\Big[\int_\tau^T 8|Z_s|^2ds\,\Big|\,\mathcal F_\tau\Big]+2T k_2^2\le C'<\infty,$$
  故 $\int p^* dW$ 也是 BMO 鞅。
proof_steps:
  - source: ，Z 的 BMO
    detail: Itô 于 (Y−k)²；f≤zθ+(1/2α)|θ|²；得 E[∫Z²]≤c1+c2 E[∫|Z|]；Young 吸收得 sup E[∫|Z|²]<∞。
  - source: ，p* 的 BMO
    detail: "|p*|≤|Z+θ/α|+dist(Z+θ/α,C)≤2|Z|+2|θ|/α+k1≤2|Z|+k2；故 E[∫|p*|²]≤8E[∫|Z|²]+2Tk2²。"
key_step: $f$ 的二次项带负号，所以 $f(t,z)\le z\theta+|θ|²/(2α)$ 是线性控制；把 $Z$ 的 BMO 界从 Itô 等式中提取，靠的是 $F$ 与 $Y$ 有界。$p^*$ 不是任意可测，而是最近点投影，因此 $|p^*|\le |a|+dist(a,C)\le2|Z|+const$，BMO 性从 $Z$ 传递过去。
sources_of_steps:
  - HIM2005（Lemma 12 及其证明）
relations:
  - target: him2005-thm7
    type: proves
    note: Theorem 7 唯一性证明需要 ∫Z^i dW 与 ∫p^* dW 的 BMO 性，才能用 BMO 随机指数作 Girsanov 密度。
  - target: him2005-lemma11
    type: requires
    note: p^* 的可预测版本由 Lemma 11 提供。
  - target: kobylanski-2000
    type: requires
    note: Z∈H² 来自 [11, Thm 2.3] 对 BSDE (7) 的解。
status: published
---
