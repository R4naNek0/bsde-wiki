---

id: briand-hu-2006
kind: paper
title: 'BSDE with quadratic growth and unbounded terminal value'
title_zh: '具有二次增长与无界终端值的倒向随机微分方程（BSDE）'
short_title: 'Briand–Hu 2006'
authors: ['Philippe Briand', 'Ying Hu']
year: 2006
doi: '10.1007/s00440-006-0497-0'
arxiv: 'math/0504002'
version: 'arXiv:math/0504002v1 (2005-04-01); 期刊版 PTRF 136 (2006) 604–618。本页编号与页码按 arXiv 稿，期刊版未逐处比对。'
venue: 'Probability Theory and Related Fields 136 (2006), 604–618'
source_url: 'https://arxiv.org/pdf/math/0504002'
topics: ['quadratic-bsde', 'unbounded-terminal', 'exponential-moments', 'comparison-theorem']
results: ['bh2006-thm2', 'bh2006-prop5', 'bh2006-thm7']
relations:
  - target_paper: hu-imkeller-muller-2005
    target_result: him2005-thm7
    role: comparison
    cited_at: '本页分析；两文都处理二次 BSDE，但生成元结构与假设不同'
    target_location: 'HIM2005 Theorem 7（arXiv:math/0508448v1, PDF p. 8–9）'
    evidence: analysis
    explanation: 'HIM 的生成元是闭集距离平方加线性项，本文是线性 y 增长 + 一般二次 z 增长；HIM 用 BMO+Girsanov 证唯一性，本文只证存在且不给唯一性。两者是互补的证明路线。'
    next_read: '对照读 HIM Theorem 7 的生成元 (7) 与本文 (H1)，看「一般二次生成元」和「特殊非凸生成元」各自能拿到什么。'
  - target_paper: kobylanski-2000
    target_result: null
    role: proof
    cited_at: 'Theorem 2 证明（PDF p. 6–7）与 Lemma 3'
    target_location: 'Kobylanski (2000) Theorem 2.3（本文以 [Kob00] 引用，未核对原书页码）'
    evidence: citing_paper
    explanation: '本文在终端截断后，对每个有界问题调用 Kobylanski 的有界终端二次 BSDE 结果，再通过单调极限和先验估计收回无界终端。'
    next_read: '只需知道 Kobylanski 给出有界终端的存在与比较；本文真正新增的是先验估计与截断回收。'
publish: true
---
## 快速导读

- **研究的问题**：生成元关于 $z$ 二次增长、关于 $y$ 线性增长，终端 $\xi$ 无界但只有指数矩时，BSDE 是否仍有解？
- **主要结果**：
  - 在 (H1)+(H2) 下，**至少存在一个解**，并给出由 $\varphi_t(\xi)$ 表达的双边先验估计（Theorem 2）；没有唯一性结论。
  - 若加强到 (H3)（某一阶 $\lambda>\gamma e^{\beta T}$ 的指数矩），则 $Z\in M^2$。
  - 在额外有界性/单调性条件下给出扩展比较定理（Proposition 5），并推广到 $y$ 方向超线性增长 (H1')+(H2')（Theorem 7）。
- **关键假设**：$|f(t,y,z)|\le\alpha+\beta|y|+\frac\gamma2|z|^2$；$\mathbb E[e^{\gamma e^{\beta T}|\xi|}]<\infty$。
- **读完应能解释的一件事**：为什么要先对 $\xi$ 截断、把问题局部化到停时 $\tau_k$，并在每个局部问题里用 $\varphi_t$ 的先验估计（独立于截断 $n$）取极限。

## 前序工作与引用角色

| 前作 | 在本文中的角色 | 这里实际用到什么 | 最短补读入口 |
| --- | --- | --- | --- |
| [Kobylanski (2000)](../../references/kobylanski-2000/) | 证明依赖 | 有界终端、二次增长 BSDE 的存在与比较；本文的 Lemma 3 还转述了单调极限版本 | 只需知道有界终端时的存在/比较，具体定理号见原文 [Kob00] |
| [HIM (2005)](../hu-imkeller-muller-2005/) | 对照/后续应用 | 同为二次 BSDE，但 HIM 的生成元来自约束效用最大化，闭集距离平方不必凸，且用 BMO+Girsanov 证唯一性 | 读 [HIM Theorem 7](../../results/him2005-thm7/)，对比生成元结构与假设 |
| [Briand–Hu (2008)](../briand-hu-2008/) | 后续加强 | 在单调性 (A.1) 下允许 $y$ 方向非线性增长，并在凸性 (A.2) 下补上比较与唯一性 | 读 [BH2008 Corollary 6](../../results/bh2008-cor6/) 与本页 Theorem 2 对比 |

## 主结果比较

| 结果 | 假设 | 结论 | 解类/备注 |
| --- | --- | --- | --- |
| BH2006 Theorem 2 | (H1) 连续 + 线性 $y$ 增长 + 二次 $z$ 增长；(H2) $\mathbb E[e^{\gamma e^{\beta T}\vert \xi\vert }]<\infty$ | **至少一个解**，满足 $-\frac1\gamma\ln\mathbb E(\varphi_t(-\xi)\mid\mathcal F_t)\le Y_t\le\frac1\gamma\ln\mathbb E(\varphi_t(\xi)\mid\mathcal F_t)$ | 解的存在性不要求 $y$ 单调或 $z$ 凸；若再有 (H3)，$Z\in M^2$ |
| BH2006 Proposition 5 | $f$ 关于 $y$ 单调（常数 $\mu$）、关于 $z$ Lipschitz（常数 $\lambda$）；$(Y-Y')^+\in\mathcal S$ | 若 $\xi\le\xi'$、$f\le f'$，则 $Y\le Y'$ | **扩展比较**：不需要 $(Y-Y')$ 有界，只要正部属于 $\mathcal S$ |
| BH2006 Theorem 7 | (H1') $\vert f\vert \le h(\vert y\vert )+\frac\gamma2\vert z\vert ^2$，$h$ 非减凸、$\int^\infty du/h(u)=\infty$、$\sup e^{-\gamma y}h(y)<\infty$；(H2') $\varphi_0(\vert \xi\vert )$ 可积 | 至少一个解，满足双边 $\varphi_t$ 估计 | 允许 $y$ 方向超线性增长，例如 $h(y)=\alpha(y+e)\ln(y+e)$ |


## 原文节录

> **(H1)** There exist $\alpha\ge0$, $\beta\ge0$ and $\gamma>0$ such that $\mathbb P$-a.s. $\forall t\in[0,T]$, $(y,z)\mapsto f(t,y,z)$ is continuous, $\forall(t,y,z)\in[0,T]\times\mathbb R\times\mathbb R^d$, $|f(t,y,z)|\le\alpha+\beta|y|+\frac\gamma2|z|^2$.
>
> **(H2)** $\mathbb E\big[e^{\gamma e^{\beta T}|\xi|}\big]<+\infty$.
>
> **(H3)** $\exists\lambda>\gamma e^{\beta T}$, $\mathbb E\big[e^{\lambda|\xi|}\big]<+\infty$.
>
> — Briand–Hu (2006), PDF p. 4

> **Theorem 2.** Let the assumptions (H1) and (H2) hold. Then the BSDE (1) has at least a solution $(Y,Z)$ such that:
>
> $$
> -\frac1\gamma\ln\mathbb E\big(\varphi_t(-\xi)\mid\mathcal F_t\big)\le Y_t\le\frac1\gamma\ln\mathbb E\big(\varphi_t(\xi)\mid\mathcal F_t\big).\tag{5}
> $$
>
> If moreover, (H3) holds, then $Z$ belongs to $M^2$.
>
> — Briand–Hu (2006), PDF p. 6

> **Proposition 5.** Let $(Y,Z)$ be a solution to BSDE$(\xi,f)$ and $(Y',Z')$ be a solution to BSDE$(\xi',f')$. We assume that $\xi\le\xi'$ and that $f$ satisfies, for some constants $\mu$ and $\lambda$, $\mathbb P$–a.s. $(y-y')\cdot(f(t,y,z)-f(t,y',z))\le\mu|y-y'|^2$; $|f(t,y,z)-f(t,y,z')|\le\lambda|z-z'|$; If $(Y-Y')^+$ belongs to $\mathcal S$, then $\mathbb P$–a.s. $Y_t\le Y'_t$.
>
> — Briand–Hu (2006), PDF p. 11

> **Theorem 7.** Let assumptions (H1') and (H2') hold. Then the BSDE (1) has at least a solution $(Y,Z)$ such that: $-\frac1\gamma\ln\mathbb E(\varphi_t(\xi)\mid\mathcal F_t)\le Y_t\le\frac1\gamma\ln\mathbb E(\varphi_t(\xi)\mid\mathcal F_t)$.
>
> — Briand–Hu (2006), PDF p. 14。**核对提示**：arXiv 原文下界印作 $\varphi_t(\xi)$，与全篇的对称性及 Theorem 2 不一致，按应读作 $\varphi_t(-\xi)$ 理解，待与期刊版核对。

## 教学讲义：存在性怎么被拆成可处理的几步

1. **问题形状**：生成元在 $z$ 方向二次增长，不能直接套 Pardoux–Peng；终端只需指数可积而不是有界。作者的办法不是一次性求解，而是「先粗后细」：
   - **第 1 层（有界终端）**：对 $\xi\wedge n$ 使用 Kobylanski 的有界解定理，得到 $(Y^n,Z^n)$。
   - **第 2 层（先验界独立于 $n$）**：通过指数变换 $P=e^{\gamma Y}$ 和合适的凸函数 $H$，证明 $Y^n$ 被 $\frac1\gamma\ln\mathbb E(\varphi_t(\xi)\mid\mathcal F_t)$ 上下夹住；这个界不依赖 $n$。再用停止时间 $\tau_k$ 把问题局部化到有界区间，使局部问题可解且一致有界。
   - **第 3 层（单调极限）**：$Y^n$ 关于 $n$ 单调；利用 Lemma 3（Kobylanski 的单调极限版本）得到局部极限，再令 $k\to\infty$ 拼回解 $(Y,Z)$。
2. **为什么用指数变换**：$|f|\le\alpha+\beta|y|+\frac\gamma2|z|^2$ 中的二次项在 $P=e^{\gamma Y}$, $Q=\gamma e^{\gamma Y}Z$ 下变成 $-\frac{|Q|^2}{2P}$，恰好能被增长上界中的 $+\frac\gamma2|z|^2$ 抵消，于是 $F(s,p,q)\le H(p)$ 与 $q$ 无关。这一步就是全文最关键的技术骨架。
3. **为什么要先验界**：有界终端时解的存在性来自 Kobylanski，但常数依赖 $\|\xi\wedge n\|_\infty$，对 $n$ 不收敛；先验界提供一个与 $n$ 无关的箱子 $[-k,k]$，局部化后才能紧。
4. **为什么没有唯一性**：证明只建立了存在与双边估计；没有凸性/单调性来得到比较定理，所以 Theorem 2 刻意只写「at least a solution」。唯一性要到 [BH2008 Corollary 6](../../results/bh2008-cor6/) 才补上。
5. **Proposition 5 的用途**：在证明 $Y^n\le U$ 这类上界时，需要比较两个解；$(Y-Y')^+\in\mathcal S$ 比有界性弱，正好适用于截断后的解。证明用 Tanaka 公式 + Girsanov 换测度（密度由 $\beta_s$ 决定，指数有任意阶矩，故换测度合法）。
6. **Theorem 7 的意义**：允许 $y$ 方向超线性增长 $h(|y|)$，只要 $h$ 非减凸、积分条件保证 ODE 不爆、且 $\sup_y e^{-\gamma y}h(y)<\infty$；代价是终端条件改为 $\varphi_0(|\xi|)$ 可积。BH2008 的 (A.1) 也允许 $y$ 方向非线性但不要求 $h$ 的具体凸性，改以单调性控制。

### 关键推导：从二次增长到 $\varphi_t$ 的显式公式

由 $P_t=e^{\gamma Y_t}$、$Q_t=\gamma e^{\gamma Y_t}Z_t$，Itô 公式给出
$$
P_t=e^{\gamma\xi}+\int_t^T F(s,P_s,Q_s)\,ds-\int_t^T Q_s\cdot dB_s,\qquad
F(s,p,q)=\mathbf 1_{p>0}\Big(\gamma p\,f\Big(s,\frac{\ln p}{\gamma},\frac{q}{\gamma p}\Big)-\frac{|q|^2}{2p}\Big).\tag{2}
$$
这里 $P=e^{\gamma Y}>0$。把 (H1) 代入：令 $y=\frac{\ln p}{\gamma}$，则
$$
\gamma p\,f\Big(s,\frac{\ln p}{\gamma},\frac{q}{\gamma p}\Big)
\le \gamma p\Big(\alpha+\beta\frac{\ln p}{\gamma}+\frac\gamma2\frac{|q|^2}{\gamma^2p^2}\Big)
=\gamma\alpha p+\beta p\ln p+\frac{|q|^2}{2p}.
$$
所以
$$
F(s,p,q)\le \gamma\alpha p+\beta p\ln p=:H(p).
$$
$H$ 在 $(0,\infty)$ 上凸（$p\ln p$ 的二阶导为 $1/p>0$）。解常微分方程
$$
\varphi_t(z)=e^{\gamma z}+\int_t^T H(\varphi_s(z))\,ds,\qquad 0\le t\le T,
$$
对 $z\ge0$ 可得显式解
$$
\varphi_t(z)=\exp\Big(\frac{\gamma\alpha(e^{\beta(T-t)}-1)}{\beta}+z\gamma e^{\beta(T-t)}\Big)\quad(\beta>0),
$$
$\beta=0$ 时为 $e^{\gamma\alpha(T-t)}e^{\gamma z}$。由 $\varphi_t$ 的凸性/单调性，令 $\Phi_t=\mathbb E(\varphi_t(\xi)\mid\mathcal F_t)$，可直接验证 $\Phi$ 满足对应的线性 BSDE；与 $P$ 比较时，差值中出现
$$
R_s=\mathbb E(H(\varphi_s(\xi))\mid\mathcal F_s)-H(\mathbb E(\varphi_s(\xi)\mid\mathcal F_s))+H(P_s)-F(s,P_s,Q_s)\ge0,
$$
第一项由 Jensen 不等式非负，第二项由 $F\le H$ 非负。对局部有界版本应用比较定理即得 $P_t\le\Phi_t$，从而 $Y_t\le\frac1\gamma\ln\mathbb E(\varphi_t(\xi)\mid\mathcal F_t)$；对 $-Y$ 重复得到下界。

**一句话记忆**：指数变换把二次 $z$ 项变成 $|Q|^2/(2P)$，与增长项抵消，剩下只依赖 $P$ 的凸 $H$；$\varphi$ 的 ODE 给出与 $n$ 无关的显式上界，再靠局部化和单调极限收回无界终端。

## 条件改变后会发生什么

| 改变 | 后果 | 机制/证据 |
| --- | --- | --- |
| 去掉 $y$ 方向线性增长，允许超线性 $h(\vert y\vert )$ | 存在性仍成立，但需改用 (H1') 与 (H2')（$\varphi_0(\vert \xi\vert )$ 可积） | Theorem 7；关键是构造新的凸函数 $H$ 与 ODE 解 $\varphi_t$，并要求 $\sup_y e^{-\gamma y}h(y)<\infty$。 |
| 终端只有 $L^p$ 而没有指数矩 | Theorem 2 的 $\varphi_t(\xi)$ 可能无穷，本方法失效；第 6 节只对更特殊的数据（需额外单调/Lipschitz 结构）另行处理 | Theorem 2 明确要求 (H2)；HS 或 $L^1$ 数据需新方法。 |
| 终端有界 | 有界终端情形可直接由 Kobylanski 得到有界解；(H2) 自动满足 | Theorem 2 证明中对 $\xi\wedge n$ 使用 Kobylanski；有界时无需先验界/截断回收。 |
| 加上 (H3) | 解仍存在，并额外得到 $Z\in M^2$ | Theorem 2 后半句；证明利用 $e^{\gamma\vert Y\vert }\in\mathcal S_p$、停时 $\tau_n$ 和 $u(x)=\frac1{\gamma^2}(e^{\gamma x}-1-\gamma x)$。 |
| 去掉 $f$ 关于 $z$ 的二次项（退化为 Lipschitz） | 回到经典 Pardoux–Peng 框架，存在唯一且比较成立 | 不需要指数变换与局部化。 |
| 想得到唯一性 | 本文不提供；需增加 $z$ 凸性等结构 | 见 BH2008 Corollary 6；本文与 HIM 对照：HIM 的特殊结构允许 BMO+Girsanov 路线。 |

## 自测（先想再展开）

<details class="self-test" data-scroll>
<summary>1. 为什么指数变换能把二次项消掉？</summary>
<div class="self-test-body">

$P=e^{\gamma Y}>0$, $Q=\gamma P Z$。增长假设中的 $\frac\gamma2|z|^2$ 在变量替换后恰为 $\frac{|Q|^2}{2\gamma P^2}$? 精确地：$\gamma p\cdot \frac\gamma2 |\frac{q}{\gamma p}|^2=\frac{|q|^2}{2p}$，正好与 $F$ 中的 $-\frac{|q|^2}{2p}$ 抵消。因此只剩 $\gamma\alpha p+\beta p\ln p=H(p)$，与 $q$ 无关。

</div>
</details>
<details class="self-test" data-scroll>
<summary>2. 为什么先验估计必须独立于截断阶数？</summary>
<div class="self-test-body">

有界问题 $(Y^n,Z^n)$ 的存在性由 Kobylanski 给出，但其界通常随 $\|\xi\wedge n\|_\infty\to\infty$ 发散。若不能给出与 $n$ 无关的箱 $[-k,k]$，就不能在 $n\to\infty$ 时做紧性/单调极限，也无法在局部停时 $\tau_k$ 后得到一致有界的解序列。$\varphi_t$ 的显式公式正是提供这个独立界。

</div>
</details>
<details class="self-test" data-scroll>
<summary>3. Theorem 2 为什么不声称唯一性？BH2008 补上唯一性时加了什么？</summary>
<div class="self-test-body">

Theorem 2 的证明只构造了一个解（截断解的单调整极限），没有比较定理来排除其他解；一般 (H1) 下生成元不凸，无法排除多解。BH2008 在 (A.2) 中增加 $z\mapsto f(t,y,z)$ 凸、$y$ 方向 Lipschitz、以及 (A.2)(i)-(iii) 的增长控制，并用 (A.2)(iv) 的任意阶指数矩得到 $Y\in\mathcal E$，从而比较定理成立并推出唯一性（Corollary 6）。

</div>
</details>
## 下一步与待核对

- **接着读**：[BH2008 Theorem 5](../../results/bh2008-thm5/) 与 [Corollary 6](../../results/bh2008-cor6/)：看凸性如何把「存在」升级为「比较 + 唯一」；[HIM Theorem 7](../../results/him2005-thm7/)：看非凸约束生成元如何另走 BMO+Girsanov。
- **待核对**：Theorem 7 的下界在 arXiv 文本中印作 $\varphi_t(\xi)$，疑为笔误（应为 $\varphi_t(-\xi)$）；期刊版 PTRF 136 (2006) 604–618 的编号与页码是否与 arXiv v1 相同，尚未逐处比对。
- **可做的扩展**：把 (H3) 的单个 $\lambda$ 与 Theorem 2 的 $Z\in M^2$ 结合，检查 $Z$ 在更高 $M^p$ 中的可积性；本文没有给出任意阶 $p$ 的结论，BH2008 Corollary 4 在单调性假设下给出了 $Z\in M^p$。
