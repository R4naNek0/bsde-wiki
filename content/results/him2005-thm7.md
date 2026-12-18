---
id: him2005-thm7
kind: result
result_scope: financial_economics
bsde_role: instantiated
aliases:
  - 最优投资策略
  - 指数效用最大化
  - optimal portfolio
  - exponential utility maximization
topics:
  - utility-maximization
  - incomplete-markets
  - constrained-trading
  - quadratic-bsde
  - nonconvex-constraints
  - exponential-utility
paper: hu-imkeller-muller-2005
location: Hu–Imkeller–Müller 2005 定理 7
source_url: https://arxiv.org/pdf/math/0508448
goals:
  - existence
  - uniqueness
  - application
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
    - nonconvex_distance_square
  envelope_integral: not_applicable
assumptions:
  - 约束集 $C_t$ 闭（不必凸）
  - $σ$ 一致椭圆
  - $θ$ 有界
  - $F\in L^\infty$
solution:
  existence: $Y\in\mathcal H^\infty$，$Z\in\mathcal H^2$
  uniqueness: $Y\in\mathcal H^\infty$，$Z\in\mathcal H^2$
proof_links:
  - Kobylanski Theorem 2.3
  - Lemma 11
  - Lemma 12
  - BMO Girsanov
verification: verified_original
publish: true
title: 指数效用最大化与二次倒向随机微分方程（BSDE）解（Theorem 7）
statement: 在闭（不必凸）交易约束下，最优价值函数为 V(x)=−exp(−α(x−Y_0))，其中 (Y,Z)∈H^∞×H^2 唯一解二次 BSDE (7)；最优策略 p^*_t∈Π_{C_t}(Z_t+θ_t/α)。
hypotheses:
  - 无风险利率 0，d≤m 股票，波动率 σ 满秩且一致椭圆（K I_d ≥ σσ^T ≥ ε I_d），b、σ 有界
  - θ_t=σ_t^T(σ_tσ_t^T)^{-1}b_t 有界
  - 约束集 C̃⊂R^{1×d} 闭（不必凸）；C_t(ω)=C̃σ_t(ω)，min{|a|:a∈C_t}≤k_1
  - 负债 F 为 F_T 可测且有界；α>0
conclusion: V(x)=−exp(−α(x−Y_0))，存在最优策略 p^*_t∈Π_{C_t}(Z_t+θ_t/α) a.e.；BSDE 解唯一。
proof_idea: 构造 R^p_t=−exp(−α(X^p_t−Y_t))，配方得到 f(t,z)=−α/2 dist²(z+θ/α,C_t)+zθ+|θ|²/(2α)，使 R^p 上鞅且对投影 p^* 为鞅；存在性用 Kobylanski Thm 2.3（线性二次增长）；唯一性把差写成线性 BSDE，系数 β_t 由 Z 的线性增长控制，∫Z dB 是 BMO，用 BMO 的 Girsanov 换测度得 Y¹−Y² 在 Q 下为终端 0 鞅。
precise_statement: |
  在闭（不必凸）约束 $p_t(\omega)\in C_t(\omega):=\widetilde C\sigma_t(\omega)$ 下，最优价值函数为
  $$V(x)=-\exp\big(-\alpha(x-Y_0)\big),$$
  其中 $Y_0$ 由唯一解 $(Y,Z)\in H^\infty(\mathbb R)\times H^2(\mathbb R^m)$ 的 BSDE
  $$Y_t=F-\int_t^T Z_s\,dW_s-\int_t^T f(s,Z_s)\,ds,\qquad t\in[0,T],\tag{7}$$
  给出，生成元为
  $$f(\cdot,z)=-\frac\alpha2\operatorname{dist}^2\Big(z+\frac1\alpha\theta_s,C_s\Big)+z\theta_s+\frac1{2\alpha}|\theta_s|^2.$$
  存在最优交易策略 $p^*\in\mathcal A$ 满足
  $$p^*_t\in\Pi_{C_t(\omega)}\Big(Z_t+\frac1\alpha\theta_t\Big),\qquad t\in[0,T],\ \mathbb P\text{-a.s.}\tag{8}$$
hypotheses_detail: |
  $C_t(\omega)=\widetilde C\sigma_t(\omega)$ 是闭集（线性映射把闭集映为闭集），但可以非凸；$\Pi_C(a)=\{b\in C:|a-b|=\operatorname{dist}_C(a)\}$ 是闭集上的投影集，可能多值，这是约束非凸时最优策略可能不唯一的来源。(4) 式 $\min\{|a|:a\in C_t\}\le k_1$ 由 $\sigma$ 有界得到，用于证明 $|f(t,z)|\le c_0+c_1|z|^2$。$F$ 有界是 [11] 定理要求的，故解 $Y\in H^\infty$。$\theta$ 有界来自 $b,\sigma$ 有界与一致椭圆。
proof_sketch: |
  对任意 $p\in\mathcal A$，令 $R^p_t=-\exp(-\alpha(X^p_t-Y_t))$。由 $dX^p_t=p_t\cdot(dW_t+\theta_tdt)$ 与 BSDE (7) 的 $dY_t=Z_t\cdot dW_t+f(t,Z_t)dt$，对 $R^p$ 用 Itô 公式得
  $$\frac{dR^p_t}{R^p_t}=-\alpha(p_t-Z_t)\cdot dW_t+\alpha\Big[-p_t\cdot\theta_t+f(t,Z_t)+\frac\alpha2|p_t-Z_t|^2\Big]dt.$$
  令 $u=z+\theta/\alpha$，代入 $f(t,z)=-\frac\alpha2\operatorname{dist}^2(u,C_t)+z\theta+\frac1{2\alpha}|\theta|^2$，配方得
  $$-p\cdot\theta+f(t,z)+\frac\alpha2|p-z|^2=\frac\alpha2\big(|p-u|^2-\operatorname{dist}^2(u,C_t)\big)=\frac1\alpha v(t,p,z),$$
  其中 $v(t,p,z)=\frac{\alpha^2}{2}(|p-u|^2-\operatorname{dist}^2(u,C_t))\ge0$：因为 $p\in C_t$ 时 $\operatorname{dist}(u,C_t)\le|p-u|$，故 $v\ge0$；且 $v(t,p,z)=0$ 当且仅当 $p\in\Pi_{C_t}(u)$。于是 $R^p$ 的漂移为 $R^p_t v(t,p_t,Z_t)\le0$（局部上鞅），而 $p^*_t\in\Pi_{C_t}(u_t)$ 时漂移为 0（局部鞅）。由 $Y$ 有界、$Z\in H^2$、$p^*$ 的可积性（Lemma 11–12）知 $R^{p^*}$ 为真鞅，故
  $$\mathbb E[-\exp(-\alpha(X^p_T-F))]\le R^p_0=-\exp(-\alpha(x-Y_0))=\mathbb E[-\exp(-\alpha(X^{p^*}_T-F))],$$
  所以 $V(x)=-\exp(-\alpha(x-Y_0))$ 且 $p^*$ 最优。
  存在性：$f$ 连续（关于 $z$ 甚至 $C^1$，因为 $\operatorname{dist}^2(\cdot,C)$ 可微）且 $|f(t,z)|\le c_0+c_1|z|^2$（由 (4) 与 $\theta$ 有界），直接由 Kobylanski [11, Thm 2.3] 得 $(Y,Z)\in H^\infty\times H^2$ 至少一解。
  唯一性：设 $(Y^i,Z^i)$ 为两解，则 $Y^1_t-Y^2_t=-\int_t^T(Z^1-Z^2)\cdot dW-\int_t^T(f(s,Z^1_s)-f(s,Z^2_s))ds$。距离函数 1-Lipschitz，故 $|f(s,z_1)-f(s,z_2)|\le c_1|z_1-z_2|+c_2(|z_1|+|z_2|)|z_1-z_2|\le\beta_s|z_1-z_2|$，其中 $\beta_s:=c_3(1+|Z^1_s|+|Z^2_s|)$ 可预测。由 Lemma 12，$\int Z^i\cdot dW$ 是 BMO 鞅，从而 $\int\beta_s\cdot dW$ 是 BMO 鞅；其随机指数 $\mathcal E(\int\beta\cdot dW)$ 是严格正一致可积鞅。令 $d\mathbb Q=\mathcal E(\int\beta\cdot dW)_T\,d\mathbb P$，则 $Y^1-Y^2$ 在 $\mathbb Q$ 下是终端为 0 的有界鞅，故 $Y^1\equiv Y^2$，再由 Itô 等距得 $Z^1=Z^2$。
proof_steps:
  - source: ，市场模型与约束
    detail: θ=σ^T(σσ^T)^{-1}b 有界；C_t=C̃σ_t 闭，min|C_t|≤k1；策略 p_t=π_tσ_t；V(x)=sup_p E[−exp(−α(x+∫p(dW+θdt)−F))]。
  - source: ，构造 R^p 与配方
    detail: R^p_t=−exp(−α(X^p_t−Y_t))；选择 f 使漂移项 = −(1/2)|p−(Z+θ/α)|² 型的非负项；投影到 C_t：p*∈Π_{C_t}(Z+θ/α)。
  - source: ，Theorem 7 与存在性
    detail: f(t,z)=−α/2 dist²(z+θ/α,C)+zθ+|θ|²/(2α)；二次增长 |f|≤c0+c1|z|² 由 (4) 得；用 [11, Thm 2.3] 得 (Y,Z)∈H∞×H²。
  - source: ，唯一性（BMO+Girsanov）
    detail: "|f(s,z1)−f(s,z2)|≤c3(1+|z1|+|z2|)|z1−z2|；β_s 为差商；∫Z^i dB 是 BMO ⇒ ∫β dB BMO；Q 密度 E(∫β dB)；Q 下 Y¹−Y² 终端 0 有界鞅 ⇒ 相等。"
key_step: 约束非凸时，距离函数不可微、投影多值，但 $f$ 只含 $\operatorname{dist}^2(\cdot,C)$，它是 $C^1$（即使 C 非凸）；最优策略只需取任一最近点 $p^*\in\Pi_{C}(Z+\theta/\alpha)$，无需凸投影的唯一性。唯一性则完全靠 $|f(s,z_1)-f(s,z_2)|\le c(1+|z_1|+|z_2|)|z_1-z_2|$ 与 BMO 鞅的 Girsanov 定理，不依赖凸性。
sources_of_steps:
  - HIM2005（式 (7)–(9)、Theorem 7 及其证明）
  - HIM2005（模型、C_t、BMO 定义与性质）
relations:
  - target: kobylanski-2000
    type: requires
    note: Theorem 7 存在性直接调用 [11] Theorem 2.3（有界终端二次 BSDE 解的存在性）。
  - target: pardoux-peng-1990
    type: builds_on
    note: 二次 BSDE 框架来自 Pardoux–Peng [14] 及随笔引用的 BSDE 理论。
  - target: bh2008-cor6
    type: compared_with
    note: BH2008 的 (A.2)(i) 要求 z↦f(t,y,z) 凸；(f(t,·)) 含有 −dist²(·,C)，当 C 非凸时 2·dist² 未必凸，故 (A.2) 不适用。HIM 的生成元虽然 dist² 项凹（在 z 上为 −凸），但借助有界 F 与 BMO 唯一性绕过凸性要求。
status: published
---
