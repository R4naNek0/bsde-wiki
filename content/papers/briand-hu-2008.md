---

id: briand-hu-2008
kind: paper
title: 'Quadratic BSDEs with convex generators and unbounded terminal conditions'
title_zh: '凸生成元与无界终端条件下的二次倒向随机微分方程（BSDE）'
short_title: 'Briand–Hu 2008'
authors: ['Philippe Briand', 'Ying Hu']
year: 2008
doi: '10.1007/s00440-007-0093-y'
arxiv: 'math/0703423'
version: 'arXiv:math/0703423v1 (2007-03-14); 期刊版 PTRF 141 (2008) 543–567。本页编号与页码均按 arXiv 稿，期刊版未逐处比对。'
venue: 'Probability Theory and Related Fields 141 (2008), 543–567'
source_url: 'https://arxiv.org/pdf/math/0703423'
topics: ['quadratic-bsde', 'convex-generator', 'unbounded-terminal', 'comparison-theorem', 'uniqueness']
results: ['bh2008-prop1', 'bh2008-prop3', 'bh2008-cor4', 'bh2008-thm5', 'bh2008-cor6', 'bh2008-prop7']
relations:
  - target_paper: briand-hu-2006
    target_result: bh2006-thm2
    role: background
    cited_at: '引言（PDF p. 2）；参考文献 [3]'
    target_location: 'BH2006 Theorem 2（arXiv:math/0504002v1, PDF p. 6）'
    evidence: original
    explanation: '2006 年论文在 (H1),(H2) 下证明二次增长 BSDE 至少有一个解，但没有唯一性结论，且对 y 只允许线性增长。本文用凸性换得比较与唯一性，并在 (A.1) 下允许 y 方向非 Lipschitz 增长（仍需单调性）。'
    next_read: '读 BH2006 的 (H1),(H2) 与 Theorem 2 的陈述即可接上本文；若只想抓核心，先看那里「存在但未证唯一」的空缺。'
  - target_paper: kobylanski-2000
    target_result: null
    role: proof
    cited_at: 'Proposition 3 / Corollary 4 的证明（PDF p. 5–7）'
    target_location: 'Kobylanski (2000) 的经典有界终端二次 BSDE 结果（本文经 Lemma 2 转述，具体定理号未在原文核对）'
    evidence: citing_paper
    explanation: '本文处理截断后的有界终端问题时，直接调用 Kobylanski 关于有界解存在与比较的结论；这是无界终端逼近的桥墩。'
    next_read: '只需先知道它的适用范围：有界终端、连续且关于 z 二次增长的生成元，能给出有界解；精确定理号待补录时回查。'
  - target_paper: hu-imkeller-muller-2005
    target_result: him2005-thm7
    role: background
    cited_at: '引言（PDF p. 1–2）；参考文献 [8]'
    target_location: 'HIM2005 Theorem 7 与式 (7)（arXiv:math/0508448v1, PDF p. 8）'
    evidence: original
    explanation: '引言将金融约束下的效用最大化列为二次 BSDE 的应用来源；HIM 的生成元含到闭集的距离平方，约束集不必凸，因此 HIM 情形并不满足本文 (A.2)(i) 的凸性，不能直接套用本文唯一性定理。'
    next_read: '若从金融进入，读 HIM 的式 (7)、(9) 与 Theorem 7；注意正负号约定不同，且其唯一性走 BMO+Girsanov 而非凸性比较。'
  - target_paper: pardoux-peng-1990
    target_result: null
    role: background
    cited_at: '引言（PDF p. 1）'
    target_location: 'Pardoux–Peng (1990) 的 L² 存在唯一性框架（书目据本文与 HIM 参考文献，未核对原文）'
    evidence: citing_paper
    explanation: 'Pardoux–Peng 的经典结果要求生成元关于 (y,z) Lipschitz、终端 L²；本文研究的二次 z 增长与无界终端都超出该范围，这正是问题所在。'
    next_read: '记住对照基线即可：Lipschitz 生成元 + L² 终端 ⇒ 唯一解；不必先通读全文。'
publish: true
---
## 快速导读

- **研究的问题**：当生成元关于 $z$ 至多二次增长、终端值 $\xi$ 可能无界时，二次 BSDE 什么时候有解、解是否唯一、能否比较？
- **主要结果**：
  - 在单调性假设 (A.1) 下，只要 $|\xi|+|\alpha|_1$ 具有**某阶**指数矩，就能得到解（Proposition 3 / Corollary 4）；若具有任意阶指数矩，则 $Y\in\mathcal E$、$Z\in M^p$（每个 $p\ge1$）。
  - 在凸性假设 (A.2) 下，得到比较定理（Theorem 5）；结合 Corollary 4 得到**存在唯一性**（Corollary 6）。
  - 在 (A.2) 下还有稳定性（Proposition 7）。
- **关键假设**：$z\mapsto f(t,y,z)$ 凸；$f$ 关于 $y$ 为 $\beta$-Lipschitz；$|f(t,y,z)|\le \alpha(t)+\beta|y|+\frac\gamma2|z|^2$；$|\alpha|_1$ 有任意阶指数矩；终端 $|\xi|$ 有任意阶指数矩。
- **读完应能解释的一件事**：为什么势必要比较 $Y-\theta Y'$（$0<\theta<1$），以及 $\theta\uparrow1$ 时系数 $1/(1-\theta)$ 的发散靠什么控制。

## 前序工作与引用角色

| 前作 | 在本文中的角色 | 这里实际用到什么 | 最短补读入口 |
| --- | --- | --- | --- |
| [Briand–Hu (2006)](../briand-hu-2006/) | 引言背景 / 直接前作 | (H1),(H2) 下二次 BSDE 有解但未证唯一；线性 $y$ 增长 + 终端 $e^{\gamma e^{\beta T}\vert \xi\vert }$ 可积 | 读 [BH2006 Theorem 2](../../results/bh2006-thm2/) 的陈述与 (H1),(H2)，再看指数变换 $P=e^{\gamma Y}$ |
| [Kobylanski (2000)](../../references/kobylanski-2000/) | 证明依赖 | 有界终端时二次 BSDE 的有界解存在与比较，用于截断问题 | 只需知道其适用范围；具体定理号待回查原文 |
| [HIM (2005)](../hu-imkeller-muller-2005/) | 引言背景 / 应用来源 | 约束效用最大化的 BSDE 生成元含 $\operatorname{dist}^2(z+\theta/\alpha,C_t)$；约束集闭但不必凸 | 读 [HIM Theorem 7](../../results/him2005-thm7/) 与式 (7)，注意其生成元不满足本文凸性 |
| [Pardoux–Peng (1990)](../../references/pardoux-peng-1990/) | 引言背景 / 对照基线 | Lipschitz 生成元 + $L^2$ 终端的经典存在唯一性；本文超出其范围 | 知道结论适用条件即可 |

## 主结果比较

| 结果 | 对生成元的假设 | 对终端/$\alpha$ 的假设 | 结论 | 解类 |
| --- | --- | --- | --- | --- |
| BH2006 Theorem 2 | (H1)：连续，$\vert f\vert \le\alpha+\beta\vert y\vert +\frac\gamma2\vert z\vert ^2$，对 $y$ 无单调要求 | (H2)：$E[e^{\gamma e^{\beta T}\vert \xi\vert }]<\infty$；(H3) 更强 | **至少一个解**，无唯一性 | 有双边先验估计；若 (H3) 则 $Z\in M^2$ |
| BH2008 Proposition 3 / Corollary 4 | (A.1)：对 $y$ 单调（$y(f(y)-f(0))\le\beta\vert y\vert ^2$），$\vert f\vert \le\alpha+\phi(\vert y\vert )+\frac\gamma2\vert z\vert ^2$，不要求 $y$ Lipschitz | $\vert \xi\vert +\vert \alpha\vert _1$ 有指数矩，阶 $\lambda>\gamma e^{\beta T}$ | 存在性 | $Y$ 满足先验估计；若任意阶指数矩则 $Y\in\mathcal E$、$Z\in M^p$ |
| BH2008 Theorem 5 | (A.2)：$z\mapsto f$ 凸，对 $y$ Lipschitz（$\beta$），增长 $\vert f\vert \le\alpha+\beta\vert y\vert +\frac\gamma2\vert z\vert ^2$ | 两个解 $Y,Y'\in\mathcal E$（各阶指数矩） | **比较**：$\xi\le\xi'$、$f\le f'\Rightarrow Y\le Y'$ | 解须在 $\mathcal E$ 中 |
| BH2008 Corollary 6 | (A.2) | $\vert \xi\vert $ 与 $\vert \alpha\vert _1$ 有**任意阶**指数矩 | 存在且**唯一** | $Y\in\mathcal E$，$Z\in M^p\ (\forall p\ge1)$ |

**怎样比较、放宽了什么**：相对 BH2006，BH2008 在 (A.1) 中保留了 $y$ 方向单调性，却允许 $\phi(|y|)$ 任意增长（例如超线性），代价是增加 $z$ 凸性才得到比较/唯一。不能简单把 (A.1) 与 (H1) 比大小：一个放宽 $y$ 增长，另一个不要求 $y$ 单调。

## 原文节录

> **Theorem 5 (Comparison theorem).** Let $(Y, Z)$ be a solution to (1) and $(Y', Z')$ be a solution to the BSDE associated to the terminal condition $\xi'$ and to the generator $f'$ such that both $Y$ and $Y'$ belongs to $\mathcal E$, namely, $\forall \lambda>0$, $\mathbb E[e^{\lambda Y^*}+e^{\lambda {Y'}^*}]<+\infty$. We assume that, $\mathbb P$-a.s., $\xi\le\xi'$, $\forall (t,y,z)\in[0,T]\times\mathbb R\times\mathbb R^d$, $f(t,y,z)\le f'(t,y,z)$. If $f$ verifies (A.2), then $\mathbb P$-a.s., for each $t\in[0,T]$, $Y_t\le Y'_t$. If moreover, $Y_0=Y'_0$, then $\mathbb P(\xi'-\xi=0,\ \int_0^T(f'-f)(t,Y'_t,Z'_t)\,dt=0)>0$.
>
> — Briand–Hu (2008), PDF p. 9

> **Corollary 6.** Let the assumption (A.2) hold and let us assume moreover that the random variables $|\xi|$ and $|\alpha|_1$ have exponential moments of all order. Then the BSDE (1) has a unique solution $(Y,Z)$ and the solution is such that $Y$ belongs to $\mathcal E$ and $Z$ belongs to $M^p$ for all $p\ge1$.
>
> — Briand–Hu (2008), PDF p. 11

## 教学讲义：把证明压缩成一条链

1. **先看困难在哪里。** 经典 Pardoux–Peng 需要生成元关于 $(y,z)$ Lipschitz；这里 $|f|\le\alpha+\beta|y|+\frac\gamma2|z|^2$ 关于 $z$ 是二次的，指数变换可以把二次项变成对数的非线性项，从而在特殊的指数可积性下把问题拉回有界/可截断问题。BH2006 正是沿这条路给出了存在性，但没有比较定理，因此无法唯一性。
2. **存在性（Prop 3 / Cor 4）用截断 + Kobylanski。** 先把 $\xi$ 截断为 $\xi\wedge n$，把生成元在停止时刻处截断，得到有界终端问题；对每个 $n$ 调用 Kobylanski 的有界解结果，再用单调性得到收敛。这里的关键控制是 $\alpha$ 的可积性和 $|\xi|$ 的指数矩（阶至少 $\gamma e^{\beta T}$）。
3. **比较定理（Thm 5）用缩放差 $U=Y-\theta Y'$ 和凸性。** 直接对 $Y-Y'$ 做 Itô 公式时，二次项 $|Z-Z'|^2$ 的系数没有小参数；改看 $U=Y-\theta Y'$ 后，由 $z\mapsto f(t,y,z)$ 的凸性，可以把 $Z$ 写成 $Z=\theta Z'+(1-\theta)\frac{Z-\theta Z'}{1-\theta}$，把 $f(t,Y',\cdot)$ 用 Jensen 上界，产生一个可被吸收的二次项，代价是出现因子 $\frac{1}{1-\theta}$。
4. **二次项用指数变换消掉。** 在 (10) 式得到 $F_t\le(1-\theta)(\alpha(t)+2\beta|Y'_t|)+\frac{\gamma}{2(1-\theta)}|V_t|^2+\theta\delta f(t)$ 后，令 $c$ 足够大（$c$ 取 $\gamma$ 倍的依赖），对 $P_t=e^{c e^{A_t}U_t}$ 做 Itô 公式；二次项被漂移中的 $-\frac{c e^{A_t}}2|V_t|^2$ 消去，于是 $P$ 是有下界的超鞅。取条件期望并令 $\theta\uparrow1$，$(1-\theta)\log$ 项消失，得到 $Y_t\le Y'_t$。若还 $Y_0=Y'_0$，由 (12) 的正性得到严格等式情形。
5. **为什么要 $\mathcal E$（任意阶指数矩）？** 上面的 $1/(1-\theta)$ 和 $e^{A_t}/(1-\theta)$ 会随 $\theta\uparrow1$ 发散；要对每个固定 $\theta$ 都能做局部化并在最后取 $\theta\uparrow1$ 的极限，需要 $Y,Y'$ 的任意阶指数矩来压制这些常数。Corollary 6 结合 Corollary 4 给出 $Y\in\mathcal E$，从而比较可迭代，得到唯一性。
6. **稳定性（Prop 7）是附加奖励。** 假设 $f_n\to f$、$\xi_n\to\xi$ 且所有指数矩在任意阶一致有界，则 $Y^n\to Y$ 在强指数范数下收敛，$Z^n\to Z$ 在 $M^p$ 中收敛；证明仍以 Thm 5 的超鞅估计为核心，先证 $Y^n\to Y$，再对 $Y^n-Y$ 的指数变换做 Itô 估计得到 $Z$ 的收敛。

**读法建议**：第一遍只抓 (A.1)、(A.2)、Cor 4、Thm 5、Cor 6 五个框；第二遍推 Thm 5 的 (10) 与指数变换；Prop 7 和 Cor 4 中 $Z\in M^p$ 的证明留到需要稳定化或数值收敛时再读。

### 关键推导：为什么是 $Y-\theta Y'$、凸性给出什么、$\theta\uparrow1$ 为什么合法

设 $(Y,Z)$、$(Y',Z')$ 分别解 $(\xi,f)$、$(\xi',f')$，满足 $\xi\le\xi'$、$f\le f'$，且 $f$ 满足 (A.2)。固定 $\theta\in(0,1)$，令
$$
U_t=Y_t-\theta Y'_t,\qquad V_t=Z_t-\theta Z'_t,\qquad A_t=\int_0^t a(s)\,ds .
$$
取可料过程 $a$ 使
$$
a(t)=\frac{f(t,Y_t,Z_t)-f(t,\theta Y'_t,Z_t)}{U_t}\quad(U_t\ne0),\qquad a(t)=\beta\quad(U_t=0).
$$
由 $f$ 关于 $y$ 的 $\beta$-Lipschitz 性，$|a(t)|\le\beta$，且
$$
f(t,Y_t,Z_t)-f(t,Y'_t,Z_t)\le a(t)U_t+(1-\theta)\beta|Y'_t| .\tag{9}
$$
Itô 公式给出
$$
e^{A_t}U_t=e^{A_T}U_T+\int_t^T e^{A_s}F_s\,ds-\int_t^T e^{A_s}V_s\cdot dB_s,\qquad F_t=(f(t,Y_t,Z_t)-\theta f'(t,Y'_t,Z'_t))-a(t)U_t .\tag{7}
$$
把 $f(t,Y_t,Z_t)-\theta f'(t,Y'_t,Z'_t)$ 拆成三项，并利用 $f(t,y,\cdot)$ 的凸性：
$$
f(t,Y'_t,Z_t)=f\Big(t,Y'_t,\theta Z'_t+(1-\theta)\frac{Z_t-\theta Z'_t}{1-\theta}\Big)
\le \theta f(t,Y'_t,Z'_t)+(1-\theta)f\Big(t,Y'_t,\frac{Z_t-\theta Z'_t}{1-\theta}\Big).
$$
代入增长假设 (A.2)(iii) 并合并 (9)，得到
$$
F_t\le(1-\theta)\big(\alpha(t)+2\beta|Y'_t|\big)+\frac{\gamma}{2(1-\theta)}|V_t|^2+\theta\,\delta f(t),\qquad \delta f(t)=f(t,Y'_t,Z'_t)-f'(t,Y'_t,Z'_t)\le0 .\tag{10}
$$
剩下的二次项 $\frac{\gamma}{2(1-\theta)}|V_t|^2$ 用指数变换吸收：取 $c\ge2\gamma/(1-\theta)$（原文用 $c$ 记号）并令
$$
P_t=e^{c e^{A_t}U_t},\qquad Q_t=c e^{A_t}P_tV_t .
$$
则
$$
P_t=P_T+c\int_t^T P_s e^{A_s}\Big(F_s-\frac{c e^{A_s}}2|V_s|^2\Big)\,ds-\int_t^T Q_s\cdot dB_s .
$$
若 $c$ 足够大且 $A_s$ 有界，则被积项的上界只剩可积项，$P$ 成为有下界的局部超鞅；局部化后取条件期望，得
$$
\exp\!\Big(\frac{\gamma e^{\beta T}+A_t}{1-\theta}(Y_t-\theta Y'_t)\Big)
\le \mathbb E\Big[\exp\Big(\frac{\gamma\theta}{1-\theta}\Big(\delta\xi+\int_t^T\delta f(s)\,ds\Big)+\gamma e^{2\beta T}\Big(|\xi|+\int_t^T(\alpha(s)+2\beta|Y'_s|)\,ds\Big)\Big)\,\Big|\,\mathcal F_t\Big],
$$
其中 $\delta\xi=\xi-\xi'\le0$、$\delta f\le0$。两边取 $(1-\theta)/\gamma$ 倍的对数并令 $\theta\uparrow1$：左边趋于 $Y_t-Y'_t$，右边的 $\frac{\gamma\theta}{1-\theta}(\delta\xi+\int\delta f)$ 由于 $\delta\xi,\delta f\le0$ 且 $(1-\theta)\log$ 放大，不会把正项留下；而 $Y,Y'\in\mathcal E$ 保证对 $\theta$ 一致可积、可取极限。因此 $Y_t\le Y'_t$。$Y_0=Y'_0$ 的情形在 (12) 中保留非零概率的等式项，给出 $\mathbb P(\delta\xi=0,\int_0^T\delta f=0)>0$。

**一句话记忆**：凸性把 $Z_t$ 拆成 $\theta Z'_t+(1-\theta)w$，$w$ 的二次项系数被 $1/(1-\theta)$ 放大；指数变换把二次项移进漂移并用 $c$ 吸收；任意阶指数矩负责 $\theta\to1$ 的极限。

## 条件改变后会发生什么

| 改变 | 后果 | 机制/证据 |
| --- | --- | --- |
| 去掉 $z\mapsto f(t,y,z)$ 的凸性 | Theorem 5 的证明失效；本文不宣称比较/唯一性 | (8) 的 Jensen 上界直接依赖凸性；HIM 型生成元含 $\operatorname{dist}^2(z+\theta/\alpha,C_t)$，当约束集非凸时甚至不是凸函数。注意 HIM 仍能在其特殊结构下用 BMO+Girsanov 得到唯一性，所以「不适用 Cor 6」不等于「无解或无唯一性」。 |
| 把 (A.2)(ii) 的 $y$ 方向 Lipschitz 改成仅单调 | 本文证明失效，可能失去比较 | (9) 的 $a(t)$ 有界性依赖 Lipschitz；A.1 只给单调性时，$a(t)$ 未必 $\le\beta$，指数变换前的漂移无法控制。 |
| 把 (A.2)(iv) 的任意阶指数矩降为仅某一阶 $\lambda>\gamma e^{\beta T}$ | 存在性仍可由 Cor 4 得到，但本文未证比较/唯一 | 证明中 $\theta\uparrow1$ 需要一致可积来交换极限；有限阶只够得到 $Y$ 的某一指数矩和 $Z\in M^2$。这是一个自然的开放问题：有限阶是否足够？本文没有回答。 |
| 终端 $\xi$ 从无界改为有界 | 可由 Kobylanski 直接得到有界解；指数矩条件自动满足 | 对应 Prop 3 证明中不发生截断；比较仍可用 Thm 5。 |
| 生成元不含二次项（$z$ Lipschitz） | 退化为经典 Pardoux–Peng 情形 | Lipschitz 增长下存在唯一且比较成立，无需凸性。 |
| 两解不在 $\mathcal E$，例如只有 $L^2$ 或 $L^\infty$ | Theorem 5 的假设不满足，结论不能直接套用 | 定理要求 $Y,Y'\in\mathcal E$；证明中的取极限步骤依赖各阶指数矩。 |

## 自测（先想再展开）

<details class="self-test" data-scroll>
<summary>1. 为什么比较定理要比较两个解的组合而不是直接相减？</summary>
<div class="self-test-body">

直接比较 $Y-Y'$ 时，生成元中的 $|Z|^2-|Z'|^2$ 只给出 $(Z-Z')(Z+Z')$ 型线性项，没有小系数可以吸收；而 $Y-\theta Y'$ 的凸性不等式会把二次项变成 $\frac{\gamma}{2(1-\theta)}|Z-\theta Z'|^2$，带一个可调的大参数 $1/(1-\theta)$。先用指数变换把这项吸收，再令 $\theta\uparrow1$ 恢复 $Y\le Y'$。

</div>
</details>
<details class="self-test" data-scroll>
<summary>2. 为什么存在性只需有限阶指数矩，而唯一性要求任意阶？</summary>
<div class="self-test-body">

存在性通过截断把终端和生成元变成有界，再用 Kobylanski 的有界解定理；截断误差由某一阶指数矩控制（阶需大于 $\gamma e^{\beta T}$）。唯一性由比较定理和 Prop 3/Cor 4 组成：要得到 $Y\in\mathcal E$ 才能套用 Thm 5，而 Cor 4 只在任意阶指数矩下给出 $Y\in\mathcal E$。证明 Thm 5 时还要令 $\theta\uparrow1$，需要各阶指数矩提供一致可积性。

</div>
</details>
<details class="self-test" data-scroll>
<summary>3. HIM 的生成元含闭集距离平方；它是否满足本页 (A.2)(i)？为什么不能直接用 Corollary 6？</summary>
<div class="self-test-body">

一般闭集 $C_t$ 不凸时，$z\mapsto\operatorname{dist}^2(z+\theta_t/\alpha,C_t)$ 不是凸函数（凸函数在凸集上的距离平方才是凸的），所以 HIM 的生成元不满足 (A.2)(i)，不能直接套用 Corollary 6。HIM 的唯一性另有证明路线：先用 Kobylanski 得存在，再用 BMO 鞅表示和 Girsanov 换测度处理生成元之差，不依赖凸性。

</div>
</details>
## 下一步与待核对

- **前置阅读**：若想看存在性但不要求单调性的版本，回到 [BH2006 Theorem 2](../../results/bh2006-thm2/)；若想看凸性缺失时如何另证唯一性，读 [HIM Theorem 7](../../results/him2005-thm7/)。
- **开放问题**：把 (A.2)(iv) 的任意阶指数矩减弱为有限阶，比较/唯一性是否仍成立？本文没有给出答案。
- **待核对**：期刊版 PTRF 141 (2008) 543–567 与 arXiv v1 的编号、页码是否一致；正文中部分交叉引用（Lemma 2、Proposition 3 的截断细节）以 PDF 原文 p. 5–7 为准。
- **应用延伸**：把 Cor 6 用于风险敏感效用或约束效用最大化时，需要检查生成元的凸性；HIM 的约束集非凸情形应使用 HIM 自己的定理。
