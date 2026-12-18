---
id: wang-li-gu-fan-2024
kind: paper
title: On the existence and uniqueness of unbounded solutions to quadratic BSDEs with convex generators
title_zh: 凸生成元二次倒向随机微分方程（BSDE）无界解的存在性与唯一性
short_title: Wang–Li–Gu–Fan 2024
authors:
  - Yan Wang
  - Xinying Li
  - Chuang Gu
  - Shengjun Fan
year: 2024
arxiv: "2401.17560"
version: arXiv:2401.17560 修订稿。
venue: arXiv preprint
source_url: https://arxiv.org/abs/2401.17560
topics:
  - quadratic-bsde
  - convex-generator
  - unbounded-terminal
  - uniqueness
  - comparison-theorem
  - legendre-fenchel
  - girsanov
  - bsde-theory
  - probability-theory
results:
  - wlgf2024-prop2-1
  - wlgf2024-prop3-4
  - wlgf2024-thm3-1-i
  - wlgf2024-thm3-1-ii
  - wlgf2024-thm3-1-iii
  - wlgf2024-thm4-1
  - wlgf2024-thm5-2
relations:
  - target_paper: delbaen-hu-richou-2011
    role: comparison
    cited_at: 摘要、第 1 节、第 3–4 节注 3.2(ii) 与注 4.2(ii)；参考文献 [4]
    target_location: Delbaen–Hu–Richou（2011）定理 2.1、推论 2.2、定理 3.3 与引理 3.4
    evidence: citing_paper
    explanation: 本文核心目标是强化 [4]：将生成元关于 $y$ 的一致利普希茨连续与线性增长假设放宽为单调加一般增长（甚至非局部利普希茨），同时在联合凸情形（定理 4.1）给出更显式的线性控制表达式。
    next_read: 对照注 3.2(ii)（借 [4] 引理 3.4 时间分割把 $\xi^+$ 任意阶降回充分大确定阶）与注 4.2(ii)。
  - target_paper: fan-hu-tang-2020
    role: comparison
    cited_at: 第 1 节式 (1.3)–(1.5)、第 2 节命题 2.1 与例 3.3；参考文献 [7]
    target_location: Fan–Hu–Tang（2020）广义凸性条件与命题 1
    evidence: citing_paper
    explanation: 本文在式 (1.4)–(1.5) 与例 3.3 严格证明，满足单调一般增长且关于 $z$ 凸的生成元未必满足 [7] 的广义凸性条件 (1.3)，且本文负部 $\xi^-$ 仅需确定阶指数矩而非任意阶。
    next_read: 细读引言式 (1.4)–(1.5) 的反例验算。
  - target_paper: briand-hu-2006
    target_result: bh2006-prop5
    role: proof
    cited_at: 第 1 节与第 5 节命题 5.1；参考文献 [2]
    target_location: arXiv:math/0504002v1，命题 5
    evidence: original
    explanation: 第 5 节比较定理 5.2 直接引用 Briand–Hu（2006）命题 5 作为逼近方程的比较桥梁。
    next_read: 核对 BH2006 命题 5 在本篇负漂移符号约定下的改写形式（命题 5.1）。
  - target_paper: briand-hu-2008
    target_result: bh2008-prop3
    role: proof
    cited_at: 第 1 节与第 2 节命题 2.1 证明；参考文献 [3]
    target_location: arXiv:math/0703423v1，命题 3 与推论 6
    evidence: original
    explanation: 命题 2.1 借鉴 BH2008 命题 3 的局部化与 Doob 极大不等式；定理 3.1 则在负部放宽任意阶指数矩并去掉 $y$-利普希茨条件。
    next_read: 对比 $\theta$ 差分法（BH2008）与本文 Legendre–Fenchel + 指数平移变换法。
  - target_paper: zhou-zhang-fan-2026
    target_result: zzf2026-thm1-1
    role: comparison
    cited_at: 被周迅–张雅琦–范胜君（2026）直接引用（参考文献 [11]）并推广
    target_location: 周迅–张雅琦–范胜君（2026）定理 1
    evidence: original
    explanation: 后续工作在本文命题 2.1(ii) 与定理 3.1(ii) 基础上进一步叠加有界一致连续的非凸扰动项 $g_2(t,z)$。
    next_read: 阅读本文定理 3.1(ii) 后直接衔接到周迅等（2026）的双 Girsanov 变换。
  - target_paper: kobylanski-2000
    role: background
    cited_at: 第 1 节；参考文献 [12]
    target_location: Kobylanski（2000）有界二次 BSDE
    evidence: citing_paper
    explanation: 有界二次 BSDE 经典背景。
    next_read: 作为背景了解。
  - target_paper: pardoux-peng-1990
    role: background
    cited_at: 第 1 节；参考文献 [14]
    target_location: Pardoux–Peng（1990）利普希茨 BSDE
    evidence: citing_paper
    explanation: 非线性 BSDE 理论起点。
    next_read: 作为背景了解。
summary: 针对生成元关于 $y$ 仅满足单调性与一般增长（甚至非局部利普希茨）、关于 $z$ 凸且二次增长的一维 BSDE，在 $\xi^-$ 具确定阶指数矩（$p>\gamma$）且 $\xi^+$ 具任意阶指数矩或有界条件下，结合 Legendre–Fenchel 变换、次微分 Girsanov 测度变换与指数平移变换建立无界解的存在性、唯一性、随机控制表示（含联合凸显式线性公式）与下卷积比较定理。
publish: true
---

## 快速导读

- **研究的问题**：在 Briand–Hu（2008）与 Delbaen–Hu–Richou（2011）的凸二次 BSDE 无界解唯一性定理中，生成元关于 $y$ 被强行限制为一致利普希茨连续（从而线性增长）；Fan–Hu–Tang（2020）的广义凸性条件虽允许 $y$ 超线性增长，却排除掉像 $\mathbf 1_{y<1}(y-1)^3+\mathbf 1_{y\ge 1}\sqrt{y-1}+\frac12|z|^2$ 这样既非局部利普希茨又不满足广义凸性的生成元，且要求任意阶指数矩。能否仅凭 **$y$ 单调加一般增长 + $z$ 凸二次**，并在 $\xi^-$ 仅具确定阶指数矩下建立无界解唯一性与比较定理？
- **主要结果**：
  1. **非对称指数矩存在性（命题 2.1）**：在单侧增长 (EX) 与 $\xi^-$ 具确定阶指数矩（$p>\gamma$）、$\xi^+$ 具确定阶指数矩或有界下，给出解的存在性与非对称上确界指数矩估计 (2.1)–(2.2)。
  2. **三类唯一性与对偶表示（定理 3.1(i)–(iii)）**：在 (EX)+(UN1)（$y$ 单调 + $z$ 凸）下，分别在 (i) 附加 (UN2) 与 $\xi^+$ 任意阶指数矩、(ii) $\xi^+$ 有界（**无需 (UN2)**）、(iii) 附加 (UN2') 与 $\xi^+$ 任意阶指数矩时证得唯一性；情形 (iii) 进一步给出对偶 BSDE 下确界表示 $Y=\operatorname*{ess\,inf}_{q\in\mathcal A}Y^q$ 及次微分可达性。
  3. **联合凸显式表示（定理 4.1）**：当 $g(t,\cdot,\cdot)$ 关于 $(y,z)$ 联合凸时（注 4.2(ii) 证其自动关于 $y$ 一致 $\beta$-利普希茨），给出解的显式折现随机控制公式 $Y_t=\operatorname*{ess\,inf}_{(r,q)\in\mathcal A}\mathbb E^{\mathbb Q}[e^{-\int_t^T r_s\,\mathrm{d}s}\xi+\int_t^T e^{-\int_t^s r_u\,\mathrm{d}u}f(s,r_s,q_s)\,\mathrm{d}s\mid\mathcal F_t]$。
  4. **无界解比较定理（定理 5.2）**：结合 $z$ 方向下卷积逼近、Briand–Hu（2006 命题 5）与唯一性，首次在 $y$ 单调一般增长凸二次设定下建立无界解比较定理。
- **读完应能解释**：为何指数平移 $e^{\beta s}\mathbf 1_A(Y_s-Y'_s)$ 配合在 $A=\{Y_t<Y'_t\}$ 上停时 $\tau=\inf\{s\ge t:Y_s\ge Y'_s\}$ 能不借助局部利普希茨性就彻底消去单调 $y$ 差项，以及为何下卷积 $g_n$ 配唯一性就能绕开直接比较证明而导出定理 5.2。

## 记号与方程

本文采用**负漂移、正扩散**符号约定（式 (1.1)）：

$$
Y_t=\xi-\int_t^T g(s,Y_s,Z_s)\,\mathrm{d}s+\int_t^T Z_s\cdot\mathrm{d}B_s,\qquad t\in[0,T].
$$

在此约定下，单调性写作 $-\operatorname{sgn}(y_1-y_2)(g(t,y_1,z)-g(t,y_2,z))\le\beta|y_1-y_2|$（允许 $g$ 关于 $y$ 单调递增且任意速度增长），凹生成元情形由 $(Y,Z)\mapsto(-Y,-Z)$、$\overline g(t,y,z)=-g(t,-y,-z)$ 完整对称转化（第 6 节）。记非对称指数矩过程：

$$
A_\beta(t):=e^{\beta t}\Bigl(Y^-_t+\int_0^t\overline\alpha_s\,\mathrm{d}s\Bigr),\qquad \overline A_\beta(t):=e^{\beta t}\Bigl(Y^+_t+\int_0^t\underline\alpha_s\,\mathrm{d}s\Bigr).
$$

## 主结果与假设比较

| 结果与位置 | $y$ 假设 | $z$ 假设 | 终端与过程可积性 | 主要结论与 [DHR11]/[FHT20] 关系 |
| --- | --- | --- | --- | --- |
| 命题 2.1（第 2 节） | (EX) 单侧线性 + 双侧 $\varphi(\Vert y\Vert )$ | 二次 $\frac\gamma2\Vert z\Vert ^2$ | $\xi^-+\int\overline\alpha$ 具 $p>\gamma$ 指数矩；$\xi^++\int\underline\alpha$ 具 $\bar p>\gamma$ 指数矩或有界 | 无界解存在性 + 式 (2.1)–(2.2) + $Z\in\mathcal M^2$ |
| 定理 3.1(i)（第 3 节） | (UN1) 单调 + (UN2) $y>0$ 上界线性 | 凸二次 | 负部 $p>\gamma$；正部 $\forall\bar p>\gamma$（注 3.2(ii) 可降为大确定阶） | 存在唯一（强于 [DHR11] 对 $y$ 的利普希茨要求） |
| 定理 3.1(ii)（第 3 节） | (UN1) 单调 + (EX)（**无需 (UN2)**） | 凸二次 | 负部 $p>\gamma$；正部 $\xi^++\int\underline\alpha\le M$ | 存在唯一（$Y_\cdot\le K$）；允许 $y>0$ 指数增长（例 3.3(ii)） |
| 定理 3.1(iii)（第 3 节） | (UN1) 单调 + (UN2') 差值控制 | 凸二次 | 负部 $p>\gamma$；正部 $\forall\bar p>\gamma$ | 存在唯一 + 对偶 BSDE 下确界表示 $Y=\operatorname{ess\,inf}Y^q=Y^{q^*}$ |
| 定理 4.1（第 4 节） | (UN3) $(y,z)$ 联合凸（自动 $\beta$-Lipschitz） | 联合凸二次 | 负部 $p>\gamma$；正部 $\forall\bar p>\gamma$ | 存在唯一 + 显式折现线性控制表示（假设严于 [DHR11]） |
| 定理 5.2（第 5 节） | (EX)+(UN1)+(UN2) | 凸二次 + 线性下界 (5.1) | 同定理 3.1(i)；比较对象 $Y'\in\mathcal S$ | 无界解比较定理 $Y'\le Y$（下卷积 + 唯一性法） |

## 证明路线与关键推导

1. **次微分核一致性引擎（命题 3.4）**：由 (EX)(2)+(UN2) 得 $f(t,y,q)\ge-\overline\alpha_t-\beta|y|+\frac{1}{2\gamma}|q|^2$。对 $q^*_s\in\partial_z g(s,Y_s,Z_s)$ 在局部停时测度 $\mathbb Q^*_n$ 下对 $e^{\beta s}Y_s$ 用 Itô 公式，借助相对熵 $\mathbb E[M_{\tau_n}\ln M_{\tau_n}]=\frac12\mathbb E^{\mathbb Q^*_n}[\int_0^{\tau_n}|q^*_s|^2\,\mathrm{d}s]$ 与 Fenchel 不等式得式 (3.7)：
   $$Y_0\ge -C_p-2\beta T C_{\bar p}+\frac12\Bigl(\frac1\gamma-\frac1p-\frac{2\beta T}{\bar p}\Bigr)\mathbb E^{\mathbb Q^*_n}\!\left[\int_0^{\tau_n}|q^*_s|^2\,\mathrm{d}s\right].$$
   选 $\bar p>\frac{2\beta Tp\gamma}{p-\gamma}$ 使系数严格为正，由 de La Vallée Poussin 与 Fatou 证 $\mathcal E(q^*)$ 一致可积且 $\mathbb E^{\mathbb Q^*}[\int_0^T|q^*_s|^2\,\mathrm{d}s]<\infty$。
2. **先停下来想一想**：在仅有单调性 (UN1)(1) 而非利普希茨连续时，如何对两个解 $(Y,Z),(Y',Z')$ 在 $\mathbb Q^*$ 下消去 $g(s,Y_s,Z_s)-g(s,Y'_s,Z'_s)$？

<details>
<summary>展开推导，核对事件 A 与首次相遇停时配合指数平移变换的作用</summary>

固定 $t\in[0,T]$，令 $A:=\{Y_t<Y'_t\}$，定义首次相遇停时 $\tau:=\inf\{s\ge t:Y_s\ge Y'_s\}\wedge T$。在集合 $A$ 与区间 $[t,\tau]$ 上恒有 $Y_s-Y'_s\le 0$！先由 $g(s,Y_s,\cdot)$ 凸性与 $q^*_s\in\partial_z g(s,Y_s,Z_s)$ 消去 $z$ 差项（得 $g(s,Y_s,Z_s)-g(s,Y_s,Z'_s)\le q^*_s\cdot(Z_s-Z'_s)$），再由单调性 (UN1)(1) 与 $Y_s\le Y'_s$ 得 $g(s,Y_s,Z'_s)-g(s,Y'_s,Z'_s)\le\beta(Y'_s-Y_s)=-\beta(Y_s-Y'_s)$。于是对 $e^{\beta s}\mathbf 1_A(Y_s-Y'_s)$ 施用 Itô 公式后，$\beta$ 漂移精确抵消，只剩 $\mathrm d[e^{\beta s}\mathbf 1_A(Y_s-Y'_s)]\le -e^{\beta s}\mathbf 1_A(Z_s-Z'_s)\cdot\mathrm dB^{q^*}_s$！结合 $L^1(\mathbb Q^*)$ 控制与控制收敛定理立即推出 $\mathbf 1_A(Y_t-Y'_t)\ge 0$，故 $\mathbb P(A)=0$。

</details>

3. **下卷积比较法（定理 5.2）**：构造 $z$ 方向下卷积 $g_n(t,y,z):=\inf_{v\in\mathbb R^d}\{g(t,y,v)+(n+\gamma)|z-v|\}\uparrow g$，每个 $g_n$ 关于 $z$ 为 $(n+\gamma)$-利普希茨且保持 (EX)+(UN1)(1)。调用 Briand–Hu（2006 命题 5）夹出 $Y'\le Y^n$ 与 $Y\le Y^n$，$Y^n\downarrow\widehat Y\ge Y$ 经局部化仍是 $(\xi,T,g)$ 的解，再借定理 3.1(i) 唯一性迫使 $\widehat Y=Y$，从而 $Y'\le Y$！

## 自测与回读

<details>
<summary>为什么在定理 3.1(i) 中必须假定 (UN2)，而在定理 3.1(ii) 中不需要 (UN2)？</summary>

命题 3.4 导出共轭下界 $f(t,y,q)\ge-\overline\alpha_t-\beta|y|+\frac{1}{2\gamma}|q|^2$ 时需要 (EX)(2)（控制 $y\le 0$）与 (UN2)（控制 $y>0$）合并给出全局上界；但在定理 3.1(ii) 中已知 $Y_\cdot\le K$，故当 $y\le K$ 时直接由 (EX)(3) 的 $|g|\le\overline\alpha_t+\varphi(K)+\frac\gamma2|z|^2$ 就能给出下界 $-\overline\alpha_t-\varphi(K)-\beta y^-+\frac{1}{2\gamma}|q|^2$，无需限制 $y>0$ 为线性增长（例 3.3(ii) 中 $e^y$ 即属此类）。

</details>

<details>
<summary>为什么说定理 4.1 的假设严格强于 Delbaen–Hu–Richou（2011），但仍然具有重要价值？</summary>

注 4.2(ii) 证明 (EX)(2)+(UN2)+(UN3)（$(y,z)$ 联合凸）自动推出 $g$ 关于 $y$ 一致 $\beta$-利普希茨连续，故定理 4.1 不比 [DHR11] 更一般；其价值在于将对偶 BSDE 降为显式线性折现方程，给出价值过程 $Y_t$ 的闭式期望控制表达式（而非隐式非线性对偶 BSDE (3.2)）。

</details>

## 最短补读与待核对问题

- **最短补读**：先读第 1 节反例 (1.4)–(1.5) 与第 3 节定理 3.1、命题 3.4，再读第 5 节定理 5.2 的下卷积比较技巧。
- **待核对问题**：
  1. 当前解析稿无 DOI 与明确发表刊物；`arXiv:2401.17560` 及变体标题 *"monotonic-convex generators"* 系据周迅等（2026）[11] 补录，正式发表状态待核。
  2. **定理 3.1(iii) 证明的 2 倍因子细节（第 390–392 行）**：原文指出 (EX)+(UN2') 蕴含带 $2\overline\alpha_t$ 的 (UN2)，却在后续直接写作 $f\ge-\overline\alpha_t-\beta|y|+\frac{1}{2\gamma}|q|^2$ 并直接调用命题 3.4（若 $\int_0^T\overline\alpha_t\,\mathrm{d}t$ 仅有 $pe^{\beta T}$ 阶而非 $2pe^{\beta T}$ 阶指数矩，需核对 $\overline\alpha_s\mathbf 1_{Y_s>0}$ 项是否需 $\underline\alpha\ge\overline\alpha$ 或将假设系数加倍）。
  3. 其余小笔误：注 2.2 引作 (i),(ii)（实为 (1),(2)）；第 384 行漏一减号（应为 $-\beta y^--\varphi(y^+)$）；第 412/421/428 行写未定义停时 $\tau$（应为 $\tau^t_m$ 或 $T$）；例 3.3(iii) 的 $\varphi(u)=1+u^3$ 对 $y<0$ 略小（应为 $u^3+3u^2+3u$）。
