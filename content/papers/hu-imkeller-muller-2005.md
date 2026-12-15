---

id: hu-imkeller-muller-2005
kind: paper
title: 'Utility maximization in incomplete markets'
title_zh: '不完全市场中的效用最大化'
short_title: 'Hu–Imkeller–Müller 2005'
authors: ['Ying Hu', 'Peter Imkeller', 'Matthias Müller']
year: 2005
doi: '10.1214/105051605000000188'
arxiv: 'math/0508448'
version: 'arXiv:math/0508448v1 (2005-08-24); 期刊版 The Annals of Applied Probability 15(3) (2005) 1691–1712。页码按 arXiv 稿，期刊版未逐处比对。'
venue: 'The Annals of Applied Probability 15(3) (2005), 1691–1712'
source_url: 'https://arxiv.org/pdf/math/0508448'
topics: ['utility-maximization', 'incomplete-markets', 'constrained-trading', 'quadratic-bsde', 'nonconvex-constraints', 'bmo-martingales']
results: ['him2005-thm7', 'him2005-lemma11', 'him2005-lemma12']
relations:
  - target_paper: kobylanski-2000
    target_result: null
    role: proof
    cited_at: 'Theorem 7 证明（PDF p. 9，引用 [11] Theorem 2.3）'
    target_location: 'Kobylanski (2000) Theorem 2.3（HIM PDF p. 9 引用为 [11]；原文页码未核对）'
    evidence: citing_paper
    explanation: 'HIM 先验证生成元 f(t,z) 满足二次增长界 (9)，再调用 Kobylanski 的 Theorem 2.3 得到 BSDE 的存在解 (Y,Z)∈H∞×H²；随后用 BMO+Girsanov 自行证明唯一性。'
    next_read: '知道 Kobylanski 给出有界解存在即可；HIM 的真正贡献在金融建模、可测选择与唯一性路线。'
  - target_paper: briand-hu-2008
    target_result: bh2008-cor6
    role: comparison
    cited_at: 'BH2008 引言（PDF p. 1–2）将 HIM 的生成元列为非凸约束例子'
    target_location: 'BH2008 (A.2) 与 Corollary 6（arXiv:math/0703423v1, PDF p. 8, 11）'
    evidence: original
    explanation: 'BH2008 假设 z↦f(t,y,z) 凸并以此证明比较/唯一；HIM 的生成元含闭集距离平方，约束集不必凸，故不满足 BH2008 (A.2)(i)。但 HIM 在其特殊结构下用 BMO+Girsanov 仍得到唯一解，说明凸性只是充分条件而非唯一路线。'
    next_read: '读完 HIM Theorem 7 后看 BH2008 Corollary 6 与 (A.2)(i)，对照两条唯一性路线各自依赖什么结构。'
publish: true
---
## 快速导读

- **研究的问题**：不完全市场里，投资者交易策略被一个**闭但不一定凸**的集合约束时，指数效用最大化的值函数如何表示？最优策略存在吗？是否唯一？
- **主要结果**：
  - 把值函数写成 $V(x)=-\exp(-\alpha(x-Y_0))$，其中 $(Y,Z)\in H^\infty(\mathbb R)\times H^2(\mathbb R^m)$ 解一个二次增长 BSDE（Theorem 7）。
  - 生成元为 $f(t,z)=-\frac\alpha2\operatorname{dist}^2(z+\frac1\alpha\theta_t,C_t)+z\theta_t+\frac1{2\alpha}|\theta_t|^2$。
  - 最优策略由投影给出：$p_t^*\in\Pi_{C_t}(Z_t+\frac1\alpha\theta_t)$；若约束集不凸，最优策略可不唯一，但值函数仍由唯一的 $(Y,Z)$ 给出。
  - 技术支撑：Lemma 11（闭集投影的可测选择）与 Lemma 12（$Z$ 与 $p^*$ 的随机积分是 BMO 鞅）。
- **关键假设**：$\sigma$ 满秩且一致椭圆；$\theta=\sigma^{\mathrm{tr}}(\sigma\sigma^{\mathrm{tr}})^{-1}b$ 一致有界；$\tilde C\subset\mathbb R^d$ 闭；$\alpha>0$；终端负债 $F$ 有界。
- **读完应能解释的一件事**：为什么「闭」保证距离可达、而「不凸」只影响投影唯一性，不妨碍用 BMO+Girsanov 证明 BSDE 的唯一性。

## 模型与记号

- $W$ 是 $\mathbb R^m$ 值布朗运动；$d$ 只股票，价格 $dS_t=\operatorname{diag}(S_t)(b_t\,dt+\sigma_t\,dW_t)$，其中 $b$ 为 $\mathbb R^d$ 值、$\sigma$ 为 $d\times m$ 满秩且一致椭圆。
- 市场风险溢价 $\theta_t=\sigma_t^{\mathrm{tr}}(\sigma_t\sigma_t^{\mathrm{tr}})^{-1}b_t$，一致有界；$\int_0^T|\theta_t|^2dt<\infty$。
- 交易策略 $p=(p_t)$ 是 $\mathbb R^d$ 值可料过程，满足 $\int_0^T|p_t|^2dt<\infty$ 等可允许条件；约束为 $p_t(\omega)\in C_t(\omega):=\tilde C\sigma_t(\omega)$，其中 $\tilde C\subset\mathbb R^d$ 闭（不必凸）。
- 财富方程（按原文记号）：$dX_t^p=p_t\cdot(dW_t+\theta_t\,dt)$（自融资，初值 $x$）；终端目标为最大化 $\mathbb E[-\exp(-\alpha(X_T^p-F))]$，$F$ 有界 $\mathcal F_T$-可测。
- 投影算子：$\Pi_C(a)$ 表示闭集 $C$ 中离 $a$ 最近的点集；$C$ 闭保证非空，凸时才唯一。

## 主结果比较

| 结果 | 假设/对象 | 结论 | 备注 |
| --- | --- | --- | --- |
| Theorem 7 | $\sigma$ 一致椭圆、$\theta$ 有界、$\tilde C$ 闭、$F$ 有界 | $V(x)=-\exp(-\alpha(x-Y_0))$，$(Y,Z)$ 是 BSDE (7) 的唯一解，且存在最优策略 $p^*$ 满足 $p_t^*\in\Pi_{C_t}(Z_t+\frac1\alpha\theta_t)$ | 约束集不必凸；不凸时 $p^*$ 可能不唯一 |
| Remark 10 | 额外假设 $C$ 是凸锥 | 与 Sekine (2002)、El Karoui–Rouge (2000) 的值函数和策略一致 | 说明本文结果在凸锥情形与已有文献兼容 |
| Lemma 11 | $a_t$ 可料、$\sigma_t$ 可料、$\tilde C$ 闭 | (a) $\operatorname{dist}(a_t,\tilde C\sigma_t)$ 可料；(b) 存在可料过程 $a_t^*\in\Pi_{C_t}(a_t)$ | 直接构造性证明，补上可测选择的技术缺口 |
| Lemma 12 | $(Y,Z)\in H^\infty\times H^2$ 解 (7)，$p^*$ 如引理 11 | $\int_0^\cdot Z_s\,dW_s$ 与 $\int_0^\cdot p_s^*\,dW_s$ 是 $\mathbb P$-BMO 鞅 | 唯一性证明中用 BMO 做 Girsanov 换测度 |

## 原文节录

> **Theorem 7.** The value function of the optimization problem (5) is given by $V(x)=-\exp(-\alpha(x-Y_0))$, where $Y_0$ is defined by the unique solution $(Y,Z)\in H^\infty(\mathbb R)\times H^2(\mathbb R^m)$ of the BSDE
>
> $$
> Y_t=F-\int_t^T Z_s\,dW_s-\int_t^T f(s,Z_s)\,ds,\qquad t\in[0,T],\tag{7}
> $$
>
> with $f(\cdot,z)=-\frac\alpha2\operatorname{dist}^2\big(z+\frac1\alpha\theta,C\big)+z\theta+\frac1{2\alpha}|\theta|^2$. There exists an optimal trading strategy $p^*\in\mathcal A$, with
>
> $$
> p_t^*\in\Pi_{C_t(\omega)}\Big(Z_t+\frac1\alpha\theta_t\Big),\qquad t\in[0,T],\ \mathbb P\text{-a.s.}\tag{8}
> $$
>
> — Hu–Imkeller–Müller (2005), PDF p. 8–9

> **Lemma 11 (Measurable selection).** Let $(a_t)_{t\in[0,T]}$, $(\sigma_t)_{t\in[0,T]}$ be $\mathbb R^{1\times m}$-valued (resp. $\mathbb R^{d\times m}$-valued) predictable stochastic processes, $\tilde C\subset\mathbb R^d$ a closed set and $C_t=\tilde C\sigma_t$, $t\in[0,T]$. (a) The process $d=(\operatorname{dist}(a_t,\tilde C\sigma_t))_{t\in[0,T]}$ is predictable. (b) There exists a predictable process $a^*$ with $a_t^*\in\Pi_{C_t}(a_t)$ for all $t\in[0,T]$.
>
> — Hu–Imkeller–Müller (2005), PDF p. 12–13

> **Lemma 12.** Let $(Y,Z)\in H^\infty(\mathbb R)\times H^2(\mathbb R^m)$ be a solution of the BSDE (7), and let $p^*$ be given by Lemma 11 for $a=Z+\frac1\alpha\theta$. Then the processes $\int_0^\cdot Z_s\,dW_s$, $\int_0^\cdot p_s^*\,dW_s$ are $\mathbb P$-BMO martingales.
>
> — Hu–Imkeller–Müller (2005), PDF p. 13–14

## 教学讲义：从效用最大化到距离平方生成元

1. **问题重写**：最大化 $\mathbb E[-\exp(-\alpha(X_T^p-F))]$，等价于最小化 $\mathbb E[\exp(-\alpha(X_T^p-F))]$；值函数写成 $V(x)=-\exp(-\alpha(x-Y_0))$：如果能找到 $Y_0$ 使 $\exp(-\alpha(X_t^p-Y_t))$ 对所有策略 $p$ 都是上鞅、且对某个 $p^*$ 是鞅，那么终端比较立即给出 $p^*$ 最优且 $V(x)=R_0^{p^*}$。
2. **为什么生成元长这样**：令 $R_t^p=-\exp(-\alpha(X_t^p-Y_t))$，把它拆成指数鞅 $M_t^p$ 与一个衰减因子 $\tilde A_t^p$。直接计算得 $\tilde A_t^p=-\exp(\int_0^t v(s,p_s,Z_s)\,ds)$，其中
$$
v(t,p,z)=-\alpha p\theta_t+\alpha f(t,z)+\frac{\alpha^2}{2}|p-z|^2.
$$
要让 $\tilde A^p$ 对所有 $p$ 非增，就要 $v(t,p,Z_t)\ge0$ 对所有 $p$ 成立；要让 $p^*$ 对应常数，就要 $v(t,p_t^*,Z_t)=0$。配方：
$$
\frac1\alpha v(t,p,z)=\frac\alpha2\Big|p-\Big(z+\frac1\alpha\theta_t\Big)\Big|^2-z\theta_t-\frac1{2\alpha}|\theta_t|^2+f(t,z).
$$
于是取
$$
f(t,z)=-\frac\alpha2\operatorname{dist}^2\Big(z+\frac1\alpha\theta_t,C_t\Big)+z\theta_t+\frac1{2\alpha}|\theta_t|^2,
$$
得到
$$
\frac1\alpha v(t,p,z)=\frac\alpha2\Big[\Big|p-\Big(z+\frac1\alpha\theta_t\Big)\Big|^2-\operatorname{dist}^2\Big(z+\frac1\alpha\theta_t,C_t\Big)\Big]\ge0\qquad(p\in C_t),
$$
等号恰好在 $p\in\Pi_{C_t}(z+\frac1\alpha\theta_t)$ 时成立。这就是 $f$ 与最优策略公式的来源。
3. **存在性**：由 $\theta$ 有界和 $\operatorname{dist}^2(z+\theta/\alpha,C_t)\le2|z|^2+2(\frac1\alpha|\theta_t|+k_1)^2$，生成元满足 $|f(t,z)|\le c_0+c_1|z|^2$，调用 Kobylanski [11] Theorem 2.3 得 $(Y,Z)\in H^\infty\times H^2$。
4. **唯一性（不依赖凸性的关键）**：设两解 $(Y^1,Z^1)$、$(Y^2,Z^2)$。距离函数 Lipschitz 给出
$$
|f(t,z_1)-f(t,z_2)|\le c_3(1+|z_1|+|z_2|)|z_1-z_2|.
$$
令 $\beta_t=\frac{f(t,Z_t^1)-f(t,Z_t^2)}{Z_t^1-Z_t^2}$（分母为 0 时取 0），则 $|\beta_t|\le c(1+|Z_t^1|+|Z_t^2|)$。由 Lemma 12，$\int Z^i dW$ 是 BMO 鞅；BMO 空间对这类随机乘子封闭，故 $\int\beta\,dW$ 也是 BMO 鞅。于是 Girsanov 密度 $\mathcal E(-\int_0^T\beta\,dW)$ 一致可积、换测度 $Q$ 合法；在 $Q$ 下 $Y^1-Y^2$ 是终端为 0 的鞅，故 $Y^1=Y^2$，进而 $Z^1=Z^2$。
5. **技术引理为什么不可省**：Lemma 11 保证投影 $p^*$ 可选、可料，从而 $p^*$ 是合法交易策略；Lemma 12 给出 $Z$ 与 $p^*$ 的 BMO 性，用来证明 $p^*$ 可允许、$R^{p^*}$ 一致可积以及上面的 Girsanov 换测度。没有它们，唯一性证明中「换测度后鞅性」不成立。
6. **约束集假设的分工**：「闭」用于保证投影非空（距离可达）和 Lemma 11 可测选择；「不凸」只意味着投影可能不唯一，最优策略不唯一，但值函数仍由唯一的 BSDE 解决定。Remark 10 说明若 $C$ 恰是凸锥，则与 Sekine、El Karoui–Rouge 的已有结果一致。

**一句话记忆**：把「指数效用上鞅」写成平方距离条件，得到生成元 $f$ 与投影策略；存在性借 Kobylanski，唯一性靠 $Z,p^*$ 的 BMO 性 + Girsanov，不需要约束集凸。

## 条件改变后会发生什么

| 改变 | 后果 | 机制/证据 |
| --- | --- | --- |
| 把 $\tilde C$ 从闭集改为任意集合 | 投影可能不存在，$\operatorname{dist}$ 仍可定义但最优策略无法取到；Lemma 11(b) 的核心「存在 $a_t^*\in\Pi_{C_t}$」需要闭性 | 原文 p. 8 明确提到闭性正是为了距离最小值由集合中某个元素实现；Lemma 11 的紧逼近论证依赖闭集（截有界球后紧）。 |
| 把 $\tilde C$ 从非凸改为凸 | 投影唯一，最优策略唯一；值函数与 BSDE 不变 | 原文在定理前说明凸集时最小化点唯一；Remark 10 说明凸锥情形与 Sekine / El Karoui–Rouge 一致。 |
| 去掉 $\theta$ 一致有界 | 式 (9) 的二次增长界失效；$f$ 的 BMO/存在估计可能失败 | 证明 (9) 用到 $\operatorname{dist}^2(z+\theta/\alpha,C_t)\le2\vert z\vert ^2+2(\frac1\alpha\vert \theta_t\vert +k_1)^2$；$\theta$ 有界控制第二项。 |
| $\sigma$ 不满秩或一致椭圆性失败 | 市场风险溢价 $\theta$ 可能不可定义或爆炸；部分对冲/不完全市场结构改变 | 原文假设 $\sigma$ 满秩且一致椭圆；这保证 $\theta=\sigma^{\mathrm{tr}}(\sigma\sigma^{\mathrm{tr}})^{-1}b$ 存在且可积。 |
| 终端 $F$ 无界（仅指数可积） | $H^\infty$ 空间不适用；需改用无界终端二次 BSDE（如 BH2008）或额外先验估计 | HIM 的 BSDE 解在 $H^\infty\times H^2$；Lemma 12 的 BMO 证明用 $Y$ 有界。 |
| 效用函数从指数效用改为幂效用 | 可做类似分析，但生成元改变：幂效用情形为 Theorem 14 的 $f(t,z)$，同样含距离平方项 | 原文第 3 节 Theorems 14；策略 $\rho^*$ 的投影点为 $\frac1{1-\gamma}(Z+\theta)$。 |

## 自测（先想再展开）

<details class="self-test" data-scroll>
<summary>1. 为什么约束集只需闭、不必凸？凸性会影响什么？</summary>
<div class="self-test-body">

闭性保证任意点 $a$ 到 $C$ 的距离达到（投影集 $\Pi_C(a)\ne\varnothing$），并且 Lemma 11 可在紧截断后用可测选择得到可料的最优投影过程 $p^*$。凸性保证投影点唯一，于是最优交易策略唯一；即使不凸，值函数仍由唯一的 $(Y,Z)$ 给出，只是 $p^*$ 可能不唯一。

</div>
</details>
<details class="self-test" data-scroll>
<summary>2. 唯一性证明中 BMO 性与 Girsanov 各起什么作用？</summary>
<div class="self-test-body">

$|f(t,z_1)-f(t,z_2)|\le c(1+|z_1|+|z_2|)|z_1-z_2|$ 把生成元差写成 $\beta_t(Z_t^1-Z_t^2)$。Lemma 12 保证 $\int Z^i dW$ 是 BMO 鞅，乘子 $\beta$ 有界于 $c(1+|Z^1|+|Z^2|)$，所以 $\int\beta\,dW$ 也是 BMO 鞅，其随机指数一致可积。Girsanov 换测度后 $Y^1-Y^2$ 的漂移被消掉，成为终端为 0 的鞅，只能恒等于 0。整套证明没有使用 $C_t$ 的凸性。

</div>
</details>
<details class="self-test" data-scroll>
<summary>3. 为什么生成元里的距离平方恰好配出最优策略的投影？</summary>
<div class="self-test-body">

把 $\frac1\alpha v(t,p,z)$ 配方为 $\frac\alpha2|p-(z+\theta/\alpha)|^2-z\theta-\frac1{2\alpha}|\theta|^2+f(t,z)$。取 $f$ 含 $-\frac\alpha2\operatorname{dist}^2(z+\theta/\alpha,C)$ 后，$v\ge0$ 等价于 $|p-a|^2\ge\operatorname{dist}^2(a,C)$（对 $p\in C$），这恒成立；等号恰在 $p$ 是 $a$ 到 $C$ 的最近点时成立。因此 $v\ge0$ 给出上鞅性，$v=0$ 给出鞅性，投影策略自动最优。

</div>
</details>
## 下一步与待核对

- **接着读**：[BH2008 Corollary 6](../../results/bh2008-cor6/) 与 BH2008 的 (A.2)（PDF p. 8）：对照「凸性 + 比较定理」与「BMO + Girsanov」两条唯一性路线。
- **待核对**：arXiv 稿的 PDF 页码与期刊版 AAP 15(3) 1691–1712 的页码存在固定偏移（arXiv 第 13 页对应期刊版约第 1703 页）；本页全部按 arXiv PDF 1-based 页码标注。Lemma 11 起点在 PDF p. 13、Lemma 12 在 PDF p. 14，已按原文重核。
- **应用延伸**：若把约束从闭集改为随机闭集且要求策略可料，需要检查 $C_t=\tilde C\sigma_t$ 的可测性与 Lemma 11 的前提；若负债 $F$ 无界，需把 $H^\infty$ 换成指数可积类，并结合无界终端二次 BSDE 的结果。
