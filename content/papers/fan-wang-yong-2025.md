---
id: fan-wang-yong-2025
kind: paper
title: Multi-dimensional super-linear backward stochastic Volterra integral equations
title_zh: 多维超线性倒向随机 Volterra 积分方程（BSVIE）
short_title: Fan–Wang–Yong 2025
authors:
  - Shengjun Fan
  - Tianxiao Wang
  - Jiongmin Yong
year: 2025
version: Elsevier 2025 年 4 月 13 日接收稿；J. Differ. Equ. 437 (2025), Paper No. 113350。
venue: Journal of Differential Equations 437 (2025), Paper No. 113350, 62 pp.
topics:
  - bsvie
  - multidimensional-bsde
  - quadratic-bsde
  - sub-quadratic-bsde
  - super-linear-bsde
  - bmo-martingales
  - unbounded-terminal
  - exponential-moments
  - bsde-theory
  - bsvie-theory
results:
  - fwy2025-lemma2-7
  - fwy2025-prop3-1
  - fwy2025-thm3-3
  - fwy2025-thm3-7
  - fwy2025-thm3-9
  - fwy2025-thm4-2
  - fwy2025-thm5-3-4
relations:
  - target_paper: fan-hu-tang-2026-unified
    role: comparison
    cited_at: 被 Fan–Hu–Tang（2026，统一理论稿）第 1.1 节引用（[FanWangYong2025JDE]）
    target_location: Fan–Hu–Tang（2026，统一理论稿）第 2–3 节与第 5 节多维评述
    evidence: original
    explanation: 统一理论稿处理标量 BSDE；本文把测试函数指数估计（引理 2.7）、BMO 压缩与 $\theta$ 差分法系统推进至多维超线性 BSVIE（并顺带给出混合线性–二次多维 BSDE 新定理 3.7）。
    next_read: 对照本文引理 2.7 与统一理论稿定理 2.8 的次二次测试函数标度 $\frac{2\delta}{1+\delta}$。
  - target_paper: delbaen-hu-bao-2011
    role: proof
    cited_at: 第 1 节与第 5 节命题 5.1–5.2；参考文献 [9]
    target_location: Delbaen–Hu–Bao（2011）定理 3.1 与定理 3.3
    evidence: citing_paper
    explanation: 第 5 节直接调用 [9] 的一维超二次 BSDE 无解与非唯一性结论，按切片参数化构造超二次 BSVIE 的负面定理 5.3 与 5.4。
    next_read: 对照第 5 节如何利用辅助过程 $\lambda(t,r)$ 把 BSVIE 切片化为 BSDE 族。
  - target_paper: fan-hu-tang-2020
    role: proof
    cited_at: 第 2 节命题 2.5 与第 3.1 节命题 3.1；参考文献 [15]
    target_location: Fan–Hu–Tang（2020）定理 5(i) 与命题 2
    evidence: citing_paper
    explanation: 提供 $\delta=1$ 广义凸性一维无界 BSDE 适定性（命题 2.5）以及严格二次下界下的指数积分估计（命题 3.1 第 2 步）。
    next_read: 查看本文第 3.1 节如何把严格二次下界转化为带权不变球。
  - target_paper: briand-hu-2006
    target_result: bh2006-thm2
    role: background
    cited_at: 第 1 节引言；参考文献 [7]
    target_location: arXiv:math/0504002v1，定理 2
    evidence: original
    explanation: 无界二次 BSDE 先驱工作。
    next_read: 对照一维无界存在性与本文第 4 节多维对角无界适定性。
  - target_paper: briand-hu-2008
    target_result: bh2008-thm5
    role: method
    cited_at: 第 1 节引言与第 4 节 $\theta$ 差分方法；参考文献 [8]
    target_location: arXiv:math/0703423v1，定理 5
    evidence: original
    explanation: 第 4 节定理 4.2 将 Briand–Hu（2008）的 $\theta$ 差分法嵌入 Picard 迭代序列 $\delta_\theta Y^{(m,p)}$，证明多维无界对角 BSVIE 的 Cauchy 收敛与唯一性。
    next_read: 细读第 4 节式 (4.38)–(4.54) 如何处理多维无界情形下无法比较时的负部控制。
  - target_paper: kobylanski-2000
    role: background
    cited_at: 第 1 节引言；参考文献 [30]
    target_location: Kobylanski（2000）有界一维二次 BSDE
    evidence: citing_paper
    explanation: 有界二次 BSDE 起点。
    next_read: 作为背景了解。
  - target_paper: pardoux-peng-1990
    role: background
    cited_at: 第 1 节引言；参考文献 [33]
    target_location: Pardoux–Peng（1990）利普希茨 BSDE
    evidence: citing_paper
    explanation: 非线性 BSDE 起点。
    next_read: 作为背景了解。
  - target_paper: delbaen-hu-richou-2011
    role: background
    cited_at: 第 1 节引言；参考文献 [10]
    target_location: Delbaen–Hu–Richou（2011）
    evidence: citing_paper
    explanation: 凸二次 BSDE 背景文献。
    next_read: 作为背景了解。
summary: 系统建立多维超线性倒向随机 Volterra 积分方程（BSVIE）的适定性理论：有界自由项下解决「对角严格二次 + 非对角次二次耦合」（定理 3.3）以及「混合线性与二次增长」（定理 3.7、3.9，对 BSDE 亦属全新）；无界自由项下解决「对角至多二次 + 广义凸凹」（定理 4.2）；超二次情形给出无解与非唯一性负面定理（定理 5.3、5.4）。
publish: true
---

## 快速导读

- **研究的问题**：在倒向随机 Volterra 积分方程（BSVIE）中，除一维有界二次（Wang–Sun–Yong 2021）和小数据多维有界（Hernández 2023）外，一般**多维超线性 BSVIE**（涵盖次二次、严格二次、混合线性–二次与超二次，含无界自由项）此前几乎空白。
- **主要结果**：
  1. **统一指数先验估计（引理 2.7）**：对 $\delta\in(0,1]$ 以测试函数 $\exp(\mu(r)\rho^{\frac{2\delta}{1+\delta}})$ 一次性统一导出多维次二次与二次 BSDE 的条件/上确界指数矩与 $L^p(\Omega;L^2)$ 估计。
  2. **有界自由项多维 BSVIE（第 3 节）**：在对角严格二次 + 非对角次二次耦合 (H3.1) 下建立 $L^\infty\times\overline{\mathrm{BMO}}(\Delta^*[0,T])$ 唯一解（定理 3.3）；提出**混合线性与二次增长**系统（部分分量对角二次、其余分量线性耦合），先证多维 BSDE 新适定性（定理 3.7），再证多维 BSVIE 适定性（定理 3.9）。
  3. **无界自由项多维 BSVIE（第 4 节，定理 4.2）**：在对角依赖 $z^i$、任意阶 $\lambda=\frac{2\delta}{1+\delta}$ 次指数矩自由项与广义凸/凹条件 (H4.1) 下，结合 Picard 迭代与 $\theta$ 差分法建立无界唯一适应解（即使退化为多维次二次 BSDE 亦为新结果）。
  4. **超二次负面结果（第 5 节，定理 5.3、5.4）**：证明一维超二次凸 BSVIE 存在有界自由项无解，且只要有解就必存在另一不同有界解。
- **读完应能解释**：为何在多维 BSVIE 中通过指数加权范数与解耦不动点可直接绕开随机 Fredholm 积分方程（注 3.5），以及为何无界情形目前尚无法允许非对角 $z^j$ 耦合（注 4.3）。

## 记号与方程

在承载一维标准布朗运动 $W(\cdot)$ 的滤过概率空间（第 1 节注：全部结论可直接推广至多维布朗运动）上，考虑 $n$ 维 BSVIE（式 (1.1)，**正漂移、负扩散符号约定**）：

$$
Y(t)=\psi(t)+\int_t^T g\bigl(t,s,Y(s),Z(t,s)\bigr)\,\mathrm{d}s-\int_t^T Z(t,s)\,\mathrm{d}W(s),\qquad t\in[0,T],
$$

其中上三角域 $\Delta^*[0,T]:=\{(t,s)\in[0,T]^2:0\le t<s\le T\}$，自由项 $\psi(\cdot)$ 为 $\mathcal B[0,T]\otimes\mathcal F_T$-可测（不必适应）。核心空间：

- 指数矩空间 $\mathcal E^{\mu,\theta}_{\mathcal F_t}:=\{\xi:\mathbb E[\exp(\mu|\xi|^\theta)]<\infty\}$（本文第 4 节取 $\theta=\lambda=\frac{2\delta}{1+\delta}\in(0,1]$）；
- 双参数 BMO 空间 $\overline{\mathrm{BMO}}(\Delta^*[0,T];\mathbb R^n)$：$\|\varphi\|_{\overline{\mathrm{BMO}}(\Delta^*[0,T])}^2:=\operatorname*{ess\,sup}_{t\in[0,T]}\|\varphi(t,\cdot)\|_{\overline{\mathrm{BMO}}[t,T]}^2<\infty$。

## 主结果与假设比较

| 结果与位置 | 维度与方程 | 自由项与生成元结构 | 解空间与核心技巧 |
| --- | --- | --- | --- |
| 引理 2.7（第 2 节） | 多维 BSDE | 单侧对角 $\beta\vert Z^i\vert ^{1+\delta}$（$\delta\in(0,1]$） | 指数测试函数 $\exp(\mu(r)\rho^{\frac{2\delta}{1+\delta}})$ 统一先验界 |
| 定理 3.3（第 3.1 节） | 多维 BSVIE | 有界 $\psi$；(H3.1) 对角严格二次 + 非对角 $\vert z^j\vert ^{1+\delta}$（$\delta<1$） | 命题 3.1 不变球 + 指数权 $\mathcal B_k$ 压缩 + 分量 Girsanov |
| 定理 3.7 / 3.9（第 3.2 节） | 多维 BSDE / BSVIE | 有界数据；(H3.2)/(H3.3) 前 $k$ 分量对角二次、后 $n-k$ 分量线性耦合 | 无需严格二次下界；对 BSDE 亦改进 [FHT 2023 JDE] |
| 定理 4.2（第 4 节） | 多维 BSVIE | 无界 $\psi\in\bigcap_{p\ge 1}\mathcal E^{p,\lambda}$；(H4.1) 对角 $g^i(t,s,y,z^i)$ + 广义凸凹 | Picard 迭代 + 双向 $\theta$ 差分 $\delta_\theta Y^{(m,p)},\delta_\theta\widetilde Y^{(m,p)}$ |
| 定理 5.3 / 5.4（第 5 节） | 一维 BSVIE | 有界 $\psi$；(H5.2) 超二次凸 $g(t,z)$ | 切片化 BSDE + Delbaen–Hu–Bao（2011）反例 |

## 证明路线与关键推导

1. **有界情形（第 3.1 节：命题 3.1 $\to$ 定理 3.3）**：冻结 $y(\cdot)$ 得解耦参数化 BSDE（式 (3.10)）。最关键一步是在命题 3.1 中利用严格二次下界 $\gamma|z^i|^2$ 与三因子 Hölder 不等式（选 $\varepsilon_0=\frac{2\gamma}{9}$ 使 $3\varepsilon_0=\frac{2\gamma}{3}<\gamma$），把右端的 $\|\eta(t,r)\|_\infty$ 吸回左端，导出线性 Gronwall 型估计 $\|\eta(t,r)\|_\infty\le K_0(1+\int_r^T\|y(s)\|_\infty\,\mathrm{d}s)$，从而构造出闭凸**不变球** $\mathcal B$！
2. **先停下来想一想**：在定理 3.3 的压缩映射证明中，如何在不变球 $\mathcal B$ 上同时压低 $y$ 差项和非对角次二次 $z^j$ 差项，从而在任意长度 $[0,T]$ 上一步得到压缩（而无需分小区间拼接）？

<details>
<summary>展开推导，核对指数加权 BMO 范数如何产生严格小于 1 的收缩因子</summary>

在 $\mathcal B$ 上引入带大参数 $k>0$ 的指数加权范数（式 (3.32)）：
$$\|(U,V)\|_{\mathcal B_k}^2:=\operatorname*{ess\,sup}_{t\in[0,T]}\Bigl(\|e^{\frac{kt}{2}}U(t)\|_\infty^2+\|e^{\frac{k\cdot}{2}}V(t,\cdot)\|_{\overline{\mathrm{BMO}}[t,T]}^2\Bigr).$$
对第 $i$ 分量作分量 Girsanov 变换 $\mathbb P^{t,i}$ 消去对角项 $g^i_z\Delta\zeta^i$（因 $Z\in\overline{\mathrm{BMO}}$ 界一致受控于 $\bar K_0$，Kazamaki 能量不等式提供与 $k$ 无关的常数）。余下的 $\Delta y$ 项乘权重 $e^{\frac{k(t-s)}{2}}$ 积分给出 $k^{-1}$ 因子；非对角次二次项 $(1+|z|^\delta+|\bar z|^\delta)|\Delta z^j|$ 经 Hölder 不等式后由 $\delta<1$ 严格产生 $k^{-(1-\delta)}$ 收缩因子！选足大的 $k$ 即在全区间 $[0,T]$ 上严格压缩，直接绕开随机 Fredholm 方程。

</details>

3. **无界情形（第 4 节：定理 4.2）**：因为无界解不在 BMO 空间内，不能用 BMO 压缩。作者对 Picard 迭代列 $(Y^{(m)},Z^{(m)})$ 先用 $e^{k_0 t}$ 加权配平方根迭代（式 (4.32)）证一致指数矩界，再对 $\delta_\theta Y^{(m,p)}=\frac{Y^{(m+p)}-\theta Y^{(m)}}{1-\theta}$ 与对称差 $\delta_\theta\widetilde Y^{(m,p)}=\frac{Y^{(m)}-\theta Y^{(m+p)}}{1-\theta}$ 同时应用广义凸性 (4.2) 和注 2.8（正部先验界），归纳证出与 $\theta$ 无关的一致界，最后令 $\theta\to 1$ 导出 Cauchy 收敛与唯一性。

## 金融背景与例子

- **二次粗糙 Heston 模型（QRHM，第 1 节式 (1.4)–(1.5)）**：以分数阶 FSVIE 联合校准 SPX 与 VIX 期权并捕捉 Zumbach 效应，说明非线性 Volterra 随机积分方程的金融重要性。
- **推广动态熵风险度量（第 1 节式 (1.6)–(1.11)）**：直接用奇幂 $\xi^{\{\alpha\}}$ 构造的 $\rho^\alpha_t(\xi)$ 破坏平移不变性，须改用次二次 BSDE（$\frac\gamma\kappa|Z|^{\frac{2}{2-\alpha}}$）及多维超线性 BSVIE 刻画多头寸耦合均衡风险度量。

## 自测与回读

<details>
<summary>在定理 3.3 中，为什么非对角耦合必须严格次二次而不能取到二次？</summary>

压缩映射中非对角差项的系数经指数权 $e^{\frac{k(t-s)}{2}}$ 与 Hölder 不等式后贡献因子 $k^{-(1-\delta)}$；若 $\delta=1$ 则收缩因子退化为常数 $O(1)$，无论 $k$ 取多大都无法使压缩系数小于 $1$。同样，在命题 3.1 第 1 步中也依赖 $\delta<1$ 通过 Young 不等式从 BMO 能量中分出任意小系数。回读第 3.1 节命题 3.1 与定理 3.3 证明。

</details>

<details>
<summary>为什么第 4 节无界 BSVIE 仅允许对角扩散依赖，而尚不能处理非对角耦合？</summary>

注 4.3 明确解释：无界解不再落入 $\overline{\mathrm{BMO}}$ 空间，无法套用第 3 节的 BMO 压缩；而改用 $\theta$ 差分迭代法时，若第 $i$ 分量含非对角 $z^j$，则右端会出现 $|\delta_\theta Z^{(m-1,p);j}|$，无法由仅针对值过程 $Y$ 的注 2.8 正部估计闭合。

</details>

## 最短补读与待核对问题

- **最短补读**：先读第 1 节动机与引理 2.7，再选读第 3.1 节（有界对角严格二次 BMO 压缩路线）或第 4 节（无界对角 $\theta$ 差分路线）。
- **待核对问题**：
  1. 当前 JDE 接收稿缺期刊名、卷期、DOI 与标题资助脚注（`✩` 被 OCR 剥离）；卷期 `J. Differ. Equ. 437 (2025), Paper No. 113350, 62 pp.` 系据 `fan-hu-tang-2026-unified` 参考文献确认，DOI 与条目对应待核发表版 PDF。
  2. OCR 转换稿存在若干印刷错漏（撰写公式时已修正）：多处缺失 `\to`、`(H3.1)'` 与 `(H4.1)'` 的撇号丢失为 `<sup> </sup>`、式 (1.9) 扩散号印为 $+$、多处 $L^\infty_{\mathbb F}$ 误作 $L^\infty_{\mathbb R}$、$\Delta^*[0,T]$ 误作 $\Delta[0,T]$、式 (4.21) 误作 $U(s)$、定理 5.4 证明积分下限误作 $0$。
