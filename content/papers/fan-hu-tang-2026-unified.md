---
id: fan-hu-tang-2026-unified
kind: paper
title: "One-Dimensional Nonlinear Backward Stochastic Differential Equations: A Unified Theory and Applications"
title_zh: 一维非线性倒向随机微分方程（BSDE）：统一理论与应用
short_title: Fan–Hu–Tang 2026（统一理论）
authors:
  - Shengjun Fan
  - Ying Hu
  - Shanjian Tang
year: 2026
doi: 10.1111/mafi.70046
arxiv: 2309.06233v2
version: arXiv:2309.06233v2；期刊版 DOI：10.1111/mafi.70046。
venue: Mathematical Finance (2026, forthcoming)
source_url: https://arxiv.org/abs/2309.06233
topics:
  - test-function-method
  - quadratic-bsde
  - sub-quadratic-bsde
  - super-linear-bsde
  - logarithmic-growth
  - unbounded-terminal
  - comparison-theorem
  - feynman-kac
  - dynamic-risk-measures
  - analysis-pde
  - bsde-theory
results:
  - fht2026u-thm2-2
  - fht2026u-thm2-3
  - fht2026u-prop2-7
  - fht2026u-thm2-8
  - fht2026u-thm3-3
  - fht2026u-thm3-10
  - fht2026u-thm3-13
  - fht2026u-thm3-15
  - fht2026u-thm4-10
relations:
  - target_paper: briand-hu-2006
    target_result: bh2006-thm2
    role: proof
    cited_at: 第 1.1 节、定理 2.2 证明第 2 步与例 2.10；参考文献 [BriandHu2006PTRF]
    target_location: arXiv:math/0504002v1，定理 2 与局部化方法
    evidence: original
    explanation: 本文定理 2.2 直接沿用 Briand–Hu（2006）双截断与停时局部化框架，将测试函数先验估计转化为各类增长机制的无界解存在性。
    next_read: 对照 Briand–Hu 2006 局部化停时与本文双停时 $\tau_m,\sigma_{m,l}$。
  - target_paper: briand-hu-2008
    target_result: bh2008-thm5
    role: proof
    cited_at: 第 1.1 节、定理 3.10 证明与第 4.3 节；参考文献 [BriandHu2008PTRF]
    target_location: arXiv:math/0703423v1，定理 5（θ 差分比较）与推论 6
    evidence: original
    explanation: 本文将 Briand–Hu（2008）的 $\theta$ 差分法推广至广义凸凹条件 (UN3)，并与测试函数法结合统一处理对数超线性、次二次与二次比较定理。
    next_read: 比较 BH2008 式 (8)–(12) 与本文定理 3.10 的统一证明。
  - target_paper: kobylanski-2000
    role: proof
    cited_at: 定理 2.2 证明第 2 步、表 1、注 2.9、注 3.11 与问题 5.5
    target_location: Kobylanski（2000）有界二次 BSDE 极大解存在性与局部利普希茨唯一性
    evidence: citing_paper
    explanation: 定理 2.2 截断逼近层直接调用 Kobylanski（2000）获取有界极大解 $(Y^{n,p},Z^{n,p})$；问题 5.5 讨论其非凸无界推广。
    next_read: 回看问题 5.5 理解有界与无界非凸二次唯一性的核心分水岭。
  - target_paper: fan-hu-tang-2026
    role: application
    cited_at: 第 1.1 节；参考文献 [FanHuTangArXiv2024]
    target_location: Fan–Hu–Tang（2026，动态凹效用稿）第 2–3 节
    evidence: original
    explanation: 动态凹效用对偶表示稿以本文的统一适定性体系为理论底座，进一步证明四类增长下对偶等价测度的可达性。
    next_read: 对照本文第 4.2 节与动态凹效用稿定理 3.2。
  - target_paper: fan-wang-yong-2025
    role: comparison
    cited_at: 第 1.1 节；参考文献 [FanWangYong2025JDE]
    target_location: Fan–Wang–Yong（2025）多维超线性 BSVIE
    evidence: original
    explanation: 本文结语指出测试函数法、局部化与比较定理在多维一般失效，而 Fan–Wang–Yong（2025）在对角/混合结构下将其推广至多维 BSVIE。
    next_read: 阅读本文第 5 节末尾的多维评述，再接 Fan–Wang–Yong（2025）引理 2.7。
  - target_paper: delbaen-hu-richou-2011
    role: comparison
    cited_at: 第 1.1 节、表 1 与问题 5.4；参考文献 [DelbaenHuRichou2011AIHPPS]
    target_location: Delbaen–Hu–Richou（2011）定理 3.3
    evidence: citing_paper
    explanation: 在临界指数矩与确定阶指数矩唯一性上，本文测试函数法需任意阶 $\bigcap_{\mu>0}$，而 DHR（2011）用凸对偶法降到确定阶 $p>1$。
    next_read: 对照本文问题 5.4 与 Wang–Li–Gu–Fan（2024）。
  - target_paper: delbaen-hu-bao-2011
    role: comparison
    cited_at: 第 1.1 节与第 4.2 节；参考文献 [DelbaenHuBao2011PTRF]
    target_location: Delbaen–Hu–Bao（2011）超二次反例与有界对偶效用
    evidence: citing_paper
    explanation: 界定本文 $\alpha\in[1,2]$ 的上界边界（$\alpha>2$ 一般无解且不唯一），并为第 4.2 节动态效用提供有界起点。
    next_read: 对照第 4.2 节定理 4.6 如何把有界对偶效用推广到 $E^\alpha(\mathcal F_T)$。
  - target_paper: fan-hu-tang-2020
    role: method
    cited_at: 注 3.11 与问题 5.5；参考文献 [FanHuTang2020CRM]
    target_location: Fan–Hu–Tang（2020）定理 5 与注 7
    evidence: citing_paper
    explanation: 广义凸凹 $\theta$ 差分思想的直接来源，亦给出严格正/负二次增长下的非凸无界唯一性。
    next_read: 对比本文 (UN3) 与 [FanHuTang2020CRM] 的局部利普希茨扰动。
  - target_paper: pardoux-peng-1990
    role: background
    cited_at: 第 1.1 节与表 1；参考文献 [PardouxPeng1990SCL]
    target_location: Pardoux–Peng（1990）利普希茨 BSDE
    evidence: citing_paper
    explanation: 对应本文 $(\delta,\alpha,\lambda)=(0,1,0)$ 的 $L^2$ 经典起点。
    next_read: 作为表 1 第一行的经典锚点。
  - target_paper: hu-imkeller-muller-2005
    role: background
    cited_at: 第 1.1 节；参考文献 [HuImkeller2005AAP]
    target_location: Hu–Imkeller–Müller（2005）不完全市场效用最大化
    evidence: original
    explanation: 金融应用背景文献。
    next_read: 可对照金融应用中的非凸有界二次 BSDE。
  - target_paper: jiang-2008
    role: background
    cited_at: 第 1.1 节；参考文献 [Jiang2008AAP]
    target_location: Jiang（2008）非线性期望与生成元恢复
    evidence: original
    explanation: 条件 $g$-期望与非线性期望背景文献。
    next_read: 对照本文第 4.1 节 $L^1$ 条件 $g$-期望。
summary: 针对一维非线性 BSDE 提出基于「测试函数法 + 先验估计 + $\theta$ 差分法」的统一理论，将生成元关于 $y$ 的单侧线性/超线性增长与关于 $z$ 的对数次线性、线性、对数超线性、次二次和二次增长纳入同一框架，补齐 $\lambda=-1/2$ 与 $\lambda\in(-1/2,0)$ 空白，并给出条件 $g$-期望、动态效用/风险度量、非线性 Feynman–Kac 公式及五个公开问题。
publish: true
---

## 快速导读

- **研究的问题**：一维 BSDE 在过去三十余年积累了庞杂的孤立适定性定理（$L^1$、$L(\ln L)^p$、$L\exp[\mu(\ln L)^p]$、$L^p$、$\exp(\mu L^{2/\alpha^*})$、$\exp(\mu L)$、$L^\infty$），各自依赖不同的增长假设与零散技巧。能否用一套**单一的测试函数框架**把所有至多二次增长的一维 BSDE 存在性、比较定理与唯一性统一起来，并填补临界对数增长区间的空白？
- **主要结果**：
  1. **一般测试函数存在性（定理 2.2）**与关键对数型 Young 不等式（命题 2.7），统一导出对数拟线性增长（定理 2.3，含新结果 $\lambda=-1/2$ 与 $\lambda\in(-1/2,0)$）及次二次/二次增长（定理 2.8）的无界解存在性。
  2. **统一比较定理**：单侧先验估计（命题 3.1）分别驱动至多线性增长的 Osgood 单调 + 对数一致连续比较定理（定理 3.3）与超线性至二次增长的广义凸凹 $\theta$ 差分比较定理（定理 3.10），汇总成统一存在唯一性定理 3.13 与定理 3.15（表 2–3）。
  3. **三大应用与五大公开问题**：$L^1$ 及广义 Orlicz 空间条件 $g$-期望（第 4.1 节）、无界动态效用与凸/相干/星形风险度量（第 4.2 节）、半线性 PDE 非线性 Feynman–Kac 粘性解（定理 4.10），以及第 5 节五个标志性公开问题（含 $\lambda=-1/2$ 临界 $L^1$ 存在性、$|Z|\sin|Z|$ 唯一性、临界 $\exp(L)$ 非强凸唯一性、非凸无界二次唯一性）。
- **关键假设**：全局单侧增长控制式 (2)（参数 $\alpha\in[1,2]$、$\delta\in[0,1]$、$\lambda\in\mathbb R$）、局部二次控制 (EX2)；唯一性分别用 (UN1)–(UN2)（$\lambda\le 0$）或广义凸凹 (UN3)（$\lambda\ge 0$ 或 $\alpha\in(1,2]$）。
- **读完应能解释**：为何一个二元测试函数微分不等式（定义 2.1）就能同时管住 $L^1$ 到 $\exp(\mu L)$ 全部机制，以及为什么它在临界阈值上仍与最尖锐单一系数（如 $\mu=\gamma\sqrt{2T}$ 或 $\mu=2\gamma e^{\beta T}$）存在差距。

## 记号与方程

固定 $T>0$、$d\ge 1$ 与 $d$ 维布朗运动滤过，研究标量 BSDE$(\xi,g)$（式 (1)，**正漂移、负扩散符号约定**）：

$$
Y_t=\xi+\int_t^T g(s,Y_s,Z_s)\,\mathrm{d}s-\int_t^T Z_s\cdot\mathrm{d}B_s,\qquad t\in[0,T].
$$

全局单侧增长基准式 (2)（`eq:1.2`）：

$$
\operatorname{sgn}(y)\,g(\omega,t,y,z)\le f_t(\omega)+\beta|y|(\ln(e+|y|))^\delta+\gamma|z|^\alpha(\ln(e+|z|))^\lambda,
$$

其中 $\alpha\in[1,2]$、$\beta\ge 0$、$\gamma>0$、$\delta\in[0,1]$、$\lambda\in\mathbb R$。Orlicz/指数矩空间包含链为：

$$
L^\infty\subset\exp(\mu L^r)\subset L\exp[\bar\mu(\ln L)^q]\subset L^{1+\mu}\subset L\exp[\mu(\ln L)^p]\subset L(\ln L)^r\subset L^1\quad (0<p<1<q).
$$

## 主结果与增长机制总览（表 2–3 提炼）

| 增长机制（式 (2) 参数） | 终端与自由项数据空间 | 存在性（测试函数） | 唯一性与比较条件 | 解类（$(D)$ 类） |
| --- | --- | --- | --- | --- |
| 对数次线性 $\alpha=1,\delta=0,\lambda<-1/2$ | $L^1$ | 定理 2.3(i) | (UN1)+(UN2)，定理 3.3(i) / 3.13(i) | $Y_t$ |
| 临界对数次线性 $\alpha=1,\delta=0,\lambda=-1/2$（**新**） | $L(\ln L)^p$（$p>0$） | 定理 2.3(ii) | (UN1)+(UN2)，定理 3.3(ii) / 3.13(ii) | $\vert Y_t\vert (\ln(e+\vert Y_t\vert ))^p$ |
| 对数亚线性/超线性 $\alpha=1,\ p=\delta\vee(\lambda+\frac12)\vee(2\lambda)>0$（**$\lambda\in(-\frac12,0)$ 新**） | $\bigcap_{\mu>0}L\exp[\mu(\ln L)^p]$ | 定理 2.3(iii) | $\lambda\le 0$ 用 (UN1)+(UN2)；$\lambda\ge 0$ 用 (UN3)，定理 3.13(iii) | $\vert Y_t\vert \exp(\mu(\ln(e+\vert Y_t\vert ))^p)$（$\forall\mu>0$） |
| 线性 $\alpha=1,\delta=0,\lambda=0$ | $L^p$（$p>1$） | 定理 2.3(iv) | (UN1)+(UN2)，定理 3.3(iv) / 3.13(iv) | $\vert Y_t\vert ^p$ |
| 次二次 $\delta=0,\lambda=0,\alpha\in(1,2)$ | $\bigcap_{\mu>0}\exp(\mu L^{2/\alpha^*})$ | 定理 2.8 | (UN3)，定理 3.10(ii) / 3.15 | $\exp(\mu\vert Y_t\vert ^{2/\alpha^*})$（$\forall\mu>0$） |
| 二次 $\delta=0,\lambda=0,\alpha=2$ | $\bigcap_{\mu>0}\exp(\mu L)$（或 $L^\infty$） | 定理 2.8 | (UN3)，定理 3.10(ii) / 3.15 | $\exp(\mu\vert Y_t\vert )$（或 $Y\in\mathcal S^\infty$） |

## 证明路线与关键推导

1. **测试函数微分不等式（定义 2.1 + 定理 2.2）**：记 $\bar Y_t:=|Y_t|+\int_0^t f_s\,\mathrm{d}s$。对 $\varphi(s,\bar Y_s)$ 用 Itô–Tanaka 与 Itô 公式，若 $\varphi\in\mathbf S$ 满足
   $$-\varphi_x(s,x)h(s,x,\bar x)+\frac12\varphi_{xx}(s,x)|\bar x|^2+\varphi_s(s,x)\ge 0,$$
   则 $\varphi(t,\bar Y_t)$ 自动成为下鞅。再配 Briand–Hu（2006）双截断与双停时 $\tau_m,\sigma_{m,l}$ 局部化，即得一般存在性。
2. **先停下来想一想**：在存在性证明里，式 (3) 同时含有 $x$ 与 $\bar x$（对应 $|Y|$ 与 $|Z|$）。如何消去 $\bar x$，把 (3) 化为只含 $(s,x)$ 的纯微分不等式？

<details>
<summary>展开推导，核对如何用命题 2.7 与 Young 不等式消去梯度项</summary>

- **对数拟线性情形（$\alpha=1$）**：使用命题 2.7（附录 A 证明）的新不等式 $2xy(\ln(k+y))^\lambda\le px^2(\ln(k+x))^{2\lambda}+y^2$（$p>1$），令 $p=2$、$x=\frac{\gamma\varphi_x}{\varphi_{xx}}$、$y=\bar x$，使 $y^2=\bar x^2$ 恰好被 $\frac12\varphi_{xx}\bar x^2$ 抵消，立即得到纯 $(s,x)$ 不等式 (12)（`eq:2.9`）：
  $$-\beta\varphi_x(k+x)(\ln(k+x))^\delta-\frac{\gamma^2\varphi_x^2}{\varphi_{xx}}\!\left(\ln\!\left(k+\frac{\gamma\varphi_x}{\varphi_{xx}}\right)\right)^{2\lambda}+\varphi_s\ge 0.$$
- **次二次情形（$\alpha\in(1,2)$）**：直接对 $\varphi_x\gamma\bar x^\alpha$ 与 $\frac12\varphi_{xx}\bar x^2$ 应用指数对 $(\frac{2}{\alpha},\frac{2}{2-\alpha})$ 的经典 Young 不等式，得到纯 $(s,x)$ 不等式 `eq:2.10`，再代入 $\varphi(s,x)=\exp(c_1 e^{c_2 s}(x+k)^{2/\alpha^*})$ 验证。

</details>

3. **比较定理双分支**：
   - 至多线性（$\lambda\le 0$，定理 3.3）：将同一测试函数用于差过程 $\hat Y^+=(Y-Y')^+$（命题 3.1），由于 $\hat\xi^+=0$ 一步导出 $\hat Y^+$ **有界**，随后直接调用 Fan（2016 SPA 定理 2.1）的有界差比较结论！
   - 超线性至二次（$\lambda\ge 0$ 或 $\alpha\in(1,2]$，定理 3.10）：在 (UN3) 下对 $\delta_\theta U=\frac{Y-\theta Y'}{1-\theta}$ 应用命题 3.1，得到 $(Y_t-\theta Y'_t)^+\le(1-\theta)\mathbb E[\varphi(T,\xi^++\int_0^T\bar f_s\,\mathrm{d}s)\mid\mathcal F_t]$，令 $\theta\uparrow 1$ 即得 $Y_t\le Y'_t$。

## 金融应用、反例与五大公开问题

- **应用**：第 4.1 节在 $L^1$ 及各 Orlicz 空间定义条件 $g$-期望；第 4.2 节以例 4.8 展示 $g(z)=c(\mathbf 1_{\lambda\ge 0}-\mathbf 1_{\lambda<0})|z|(\ln(e+|z|))^\lambda$ 分别诱导凸（$\lambda>0$）、相干（$\lambda=0$）与星形（$\lambda<0$）风险度量；第 4.3 节定理 4.10 给出半线性 PDE 粘性解的非线性 Feynman–Kac 表示。
- **尖锐性与反例**：例 2.5 与新结果注 2.6 表明线性增长下即使除以任意重迭代对数 $\mathcal{I\!L}_n$，低于临界系数 $\mu=\gamma\sqrt{2T}$ 仍可无非负解；例 3.5–3.7 展示严格比较与 Osgood 条件失效的反例。
- **五大公开问题（第 5 节）**：(5.1) 临界 $\lambda=-1/2$ 在 $L^1$ 数据下的存在性；(5.2) 去掉 $\theta$ 差分条件后半线性 PDE 粘性解存在性；(5.3) $g(z)=|z|\sin|z|$ 在 $L^p$（$p>1$）下的唯一性；(5.4) 仅凸（非强凸）二次 BSDE 在临界 $\exp(L)$ 可积性下的唯一性；(5.5) 既非凸又非凹但局部利普希茨的二次 BSDE 在任意阶指数矩下的唯一性。

## 自测与回读

<details>
<summary>在定理 3.3 中，为什么证明差过程正部有界就足以推出两解有序？</summary>

因为 (UN1) 给出 Osgood 广义单调性、(UN2) 给出对数一致连续性（从而一致连续），而 Fan（2016 SPA 定理 2.1）已证明在 Osgood 单调加一致连续条件下，只要 $(Y-Y')^+$ 有界就可推出 $Y\le Y'$。测试函数法在 $\hat\xi^+=0$ 时直接给出 $\varphi(t,\hat Y^+_t+2At)\le\varphi(T,2AT)$，一步锁住上界！回读第 3.1 节。

</details>

<details>
<summary>本文测试函数法与 Briand–Hu（2006）或 Hu–Tang（2018）在最优指数矩阈值上有何差别？</summary>

本文为追求统一性，在定理 2.3(iii) 与定理 2.8 中均要求对**一切** $\mu>0$ 成立（即 $\bigcap_{\mu>0}$），因而无法直接给出线性情形的最尖锐单一阈值 $\mu=\gamma\sqrt{2T}$（例 2.5）或二次情形的 $\mu=2\gamma e^{\beta T}$（例 2.10）；但在唯一性方面这恰好与 $\theta$ 差分法所需的任意阶指数矩相契合。

</details>

## 最短补读与待核对问题

- **最短补读**：先看表 2 与表 3，再细读定理 2.2、命题 2.7（附录 A）与定理 3.3/3.10 的证明，最后看第 5 节五个公开问题定位研究前沿。
- **待核对问题**：
  1. 当前统一理论稿源文件系根据 `arXiv:2309.06233v2` 对照 *Mathematical Finance* PDF 重建的可编辑稿，无卷期号；DOI `10.1111/mafi.70046` 系据 `fan-hu-tang-2026` 参考文献 [34] 补录；源注释提及的 `README.md` 与 `audit-report.md` 未随件提供。
  2. 源 `.tex` 中发现多处印刷/重建小笔误，引用时务必注意：(a) 定理 2.3(iii)/3.3(iii)/3.10(i) 证明中 $c_2\ge(p+1)\beta-4^{\lambda^+}\gamma^2$ 符号误印为减号（应为加号）；(b) 假设 (UN3) 式 `eq:3.7`–`eq:3.8` 分子漏写下标 $z_1,z_2$；(c) 第 4.2 节命题 4.5 与定理 4.6 证明误引了 $\alpha=1$ 的定理 3.13/3.10(i)（实应为 $\alpha\in(1,2]$ 的定理 3.15/3.10(ii)）；(d) 第 4.3 节式 `eq:4.11` 扩散项符号误作加号，定义 4.9 粘性解不等式首两项误将测试函数 $\varphi$ 写为 $u$；(e) 表 1 对 Briand–Hu 写 $\mu=\gamma e^{\beta T}$ 而例 2.10 写 $\mu=2\gamma e^{\beta T}$（因 $\frac\gamma2|z|^2$ 与 $\gamma|z|^2$ 系数差 2 倍）。
