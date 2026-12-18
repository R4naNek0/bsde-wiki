---
id: zhou-zhang-fan-2026
kind: paper
title: 一类非凸一维二次倒向随机微分方程无界解的唯一性
title_zh: 一类非凸一维二次倒向随机微分方程（BSDE）无界解的唯一性
short_title: 周迅–张雅琦–范胜君 2026
authors:
  - 周迅（Zhou Xun）
  - 张雅琦（Zhang Yaqi）
  - 范胜君（Fan Shengjun）
year: 2026
version: 《应用数学学报》修订稿（收稿 2025-05-20，修改稿 2026-01-06）。
venue: 应用数学学报 (Acta Mathematicae Applicatae Sinica)
topics:
  - quadratic-bsde
  - nonconvex-generator
  - unbounded-terminal
  - uniqueness
  - legendre-fenchel
  - girsanov
  - probability-theory
  - bsde-theory
results:
  - zzf2026-prop3
  - zzf2026-thm1-1
  - zzf2026-thm1-2
relations:
  - target_paper: wang-li-gu-fan-2024
    target_result: wlgf2024-thm3-1-ii
    role: proof
    cited_at: 摘要、第 1.1 节、注 1(ii) 与第 3.1 节；参考文献 [11]
    target_location: Wang–Li–Gu–Fan（2024，arXiv:2401.17560），命题 2.1(ii) 与定理 3.1(ii)
    evidence: original
    explanation: 本文存在性直接调用 [11] 命题 2.1(ii)，并在 [11] 定理 3.1(ii) 凸二次生成元 $g_1$ 基础上叠加独立于 $y$ 的有界一致连续非凸扰动 $g_2(t,z)$，同时在 $g_1$ 关于 $y$ 利普希茨时新增随机最优控制值函数表示。
    next_read: 对照 Wang–Li–Gu–Fan 定理 3.1(ii) 与本文定理 1，观察两次 Girsanov 变换如何处理非凸扰动 $g_2$。
  - target_paper: wang-zhang-fan-2024
    role: comparison
    cited_at: 摘要、第 1.1 节与注 1(iii)；参考文献 [12]
    target_location: Wang–Zhang–Fan（2024，arXiv:2409.13463）定理 3.1(i)
    evidence: citing_paper
    explanation: 前作在生成元独立于 $y$ 且 $|\xi|$ 具确定阶指数矩时处理 $g_1(t,z)+g_2(t,z)$；本文将其推广至 $g_1$ 依赖 $y$（单调一般增长），代价是要求 $\xi^+$ 有界且 $g_2$ 有界。
    next_read: 待补录 arXiv:2409.13463 原文以对照无界 $g_2$ 与有界 $g_2$ 的技术边界。
  - target_paper: delbaen-hu-richou-2011
    role: background
    cited_at: 第 1.1 节；参考文献 [8]
    target_location: Delbaen–Hu–Richou（2011）AIHPPS 47
    evidence: citing_paper
    explanation: 确定阶指数矩下基于 Legendre–Fenchel 共轭证明唯一性的源头方法。
    next_read: 了解次微分核一致可积性的经典证明。
  - target_paper: fan-hu-tang-2020
    role: comparison
    cited_at: 第 1.1 节；参考文献 [10]
    target_location: Fan–Hu–Tang（2020）C. R. Math. 358
    evidence: citing_paper
    explanation: 前作在任意阶指数矩与广义凸性下处理局部利普希茨非凸扰动；本文仅需 $\xi^-$ 确定阶指数矩、$\xi^+$ 有界，并允许非局部利普希茨的一致连续扰动（如 $-|z|\ln|z|$）。
    next_read: 对照例 1(ii) 中的 $-|z|\ln|z|$ 扰动项。
  - target_paper: briand-hu-2006
    target_result: bh2006-thm2
    role: background
    cited_at: 第 1.1 节；参考文献 [6]
    target_location: arXiv:math/0504002v1，定理 2
    evidence: original
    explanation: 确定阶指数矩无界二次 BSDE 存在性奠基工作。
    next_read: 作为背景了解即可。
  - target_paper: briand-hu-2008
    target_result: bh2008-cor6
    role: comparison
    cited_at: 第 1.1 节；参考文献 [7]
    target_location: arXiv:math/0703423v1，推论 6
    evidence: original
    explanation: 要求任意阶指数矩与 $z$ 凸性；本文放松至确定阶指数矩（负部）加非凸有界一致连续扰动。
    next_read: 比较 $\theta$ 差分法与本文双 Girsanov 变换法的适用范围。
  - target_paper: kobylanski-2000
    role: background
    cited_at: 第 1.1 节；参考文献 [5]
    target_location: Kobylanski（2000）有界二次 BSDE
    evidence: citing_paper
    explanation: 二次 BSDE 有界解理论起点。
    next_read: 作为背景了解。
  - target_paper: pardoux-peng-1990
    role: background
    cited_at: 第 1.1 节；参考文献 [1]
    target_location: Pardoux–Peng（1990）利普希茨 BSDE
    evidence: citing_paper
    explanation: 非线性 BSDE 开创性论文。
    next_read: 作为背景了解。
summary: 在终端 $\xi^+$ 有界、$\xi^-$ 具确定阶指数矩（$p>\gamma$）下，针对可分解为「$y$ 单调一般增长且 $z$ 凸二次的 $g_1$」加「独立于 $y$ 且关于 $z$ 有界一致连续的 $g_2$」的非凸二次 BSDE，通过「次微分 Girsanov 换测度锁差过程有界 + 线性包络二次 Girsanov 换测度消误差」证明无界解唯一性，并在 $g_1$ 关于 $y$ 利普希茨时给出随机最优控制值函数表示。
publish: true
---

## 快速导读

- **研究的问题**：Wang–Li–Gu–Fan（2024）证明了 $g_1(t,y,z)$ 关于 $y$ 单调一般增长、关于 $z$ 凸二次增长且 $\xi^+$ 有界、$\xi^-$ 具确定阶指数矩时无界解唯一；Wang–Zhang–Fan（2024）则在独立于 $y$ 时允许叠加非凸一致连续扰动 $g_2(t,z)$。两者能否融合——当 $g(t,y,z)=g_1(t,y,z)+g_2(t,z)$ 同时含 $y$ 的一般单调依赖与非凸扰动 $g_2(t,z)$ 时，唯一性是否依然成立？
- **主要结果（定理 1）**：在 $g_2$ 关于 $z$ **有界且一致连续**、$\xi^+\le M$ 且 $\mathbb E[\exp(pe^{\beta T}\xi^-)]<\infty$（$p>\gamma$，注意下文系数 $1/2$ 核查提醒）下：(1) BSDE (1) 存在唯一适应解满足 $\mathbb E[\exp(p\sup_t(e^{\beta t}Y_t)^-)]<\infty$ 且 $Y_\cdot\le K$；(2) 若 $g_1$ 进一步关于 $y$ 一致 $\beta$-利普希茨连续，则 $Y_\cdot=\operatorname*{ess\,inf}_{q\in\mathcal A}Y^q_\cdot$ 且最优控制 $q^*\in\mathcal A$ 可达。
- **关键假设**：**(A1)**（$g_1$ 关于 $y$ 单调、关于 $z$ 凸且二次增长）+ **(A2)**（$g_2$ 独立于 $y$、有界且一致连续、$g_2(\cdot,0)=0$）+ 终端式 (2)。
- **读完应能解释**：为何处理有界一致连续扰动 $g_2$ 必须执行**两次** Girsanov 测度变换——第一次（次微分测度 $\mathbb Q^*$）负责证明差过程有界，第二次（有界核测度 $\mathbb Q_n$）借助控制收敛才得以安全取极限。

## 记号与方程

在 $d$ 维布朗运动滤过下考虑标量二次 BSDE (1)（与 Wang–Li–Gu–Fan 2024 同号：**负漂移、正扩散**）：

$$
Y_t=\xi-\int_t^T g(s,Y_s,Z_s)\,\mathrm{d}s+\int_t^T Z_s\cdot\mathrm{d}B_s,\qquad t\in[0,T],\qquad g=g_1+g_2.
$$

其中 $g_1$ 满足 (A1)：$-\operatorname{sgn}(y_1-y_2)(g_1(y_1,z)-g_1(y_2,z))\le\beta|y_1-y_2|$、$g_1(t,y,\cdot)$ 凸、二次增长（**注意：正文 (A1)(iii) 印为 $\gamma|z|^2$，但全文证明式 (9)、(24) 及例 1 均按 $\frac{\gamma}{2}|z|^2$ 计算！**）；$g_2$ 满足 (A2)：$|g_2(t,z_1)-g_2(t,z_2)|\le\varphi(|z_1-z_2|)\le b$ 且 $g_2(t,0)=0$。

## 主结果与假设比较

| 工作 | $y$ 依赖 | $z$ 结构 | 终端条件 | 核心结论 |
| --- | --- | --- | --- | --- |
| Wang–Li–Gu–Fan（2024 定理 3.1(ii)） | 单调 + 一般增长 | 凸二次（无 $g_2$） | $\xi^++\int\underline\alpha\le M$，$\xi^-+\int\overline\alpha$ 确定阶指数矩 | 存在唯一（允许随机 $\underline\alpha_t,\overline\alpha_t$） |
| Wang–Zhang–Fan（2024 定理 3.1(i)） | 无 $y$ 依赖 | 凸二次 $g_1$ + 一致连续 $g_2$ | $\vert \xi\vert $ 确定阶指数矩 | 无界解唯一 |
| 本文定理 1（2026） | $g_1$ 单调 + 一般增长（第二部分 $y$-Lipschitz） | 凸二次 $g_1$ + **有界**一致连续 $g_2$ | $\xi^+\le M$，$\xi^-$ 确定阶指数矩（$p>\gamma$） | 存在唯一 + $y$-Lipschitz 情形随机最优控制表示 |

## 证明路线与关键推导

1. **存在性**：因 $|g_2|\le b$ 有界，$g=g_1+g_2$ 满足 Wang–Li–Gu–Fan（2024）的假设 (EX)，直接调用其命题 2.1(ii)。
2. **命题 3（次微分核 $\mathbb Q^*$ 一致可积性）**：对 $q^*_s\in\partial_z g_1(s,Y_s,Z_s)$，结合 $|g_2|\le b$ 与 $Y_\cdot\le K$，在局部测度 $\mathbb Q^*_n$ 下对 $e^{\beta s}Y_s$ 用 Itô 公式和 Fenchel 不等式，利用 $\frac12(\frac1\gamma-\frac1p)>0$ 与 de La Vallée Poussin 引理证 $\mathcal E(q^*)$ 一致可积且 $\mathbb E_{\mathbb Q^*}[\int_0^T|q^*_s|^2\,\mathrm{d}s]<\infty$。
3. **先停下来想一想（两步双 Girsanov 变换）**：在 $\mathbb Q^*$ 下，虽然 $g_1$ 的凸性已经消去了主部二次差项，但还留着非凸项 $|g_2(s,Z_s)-g_2(s,Z'_s)|$。如果直接用线性上界 $\varphi(x)\le nx+\varphi(b/n)$ 做第二次换测度 $\mathbb Q_n\sim\mathbb Q^*$，为什么不能跳开第一步直接取控制收敛极限？

<details>
<summary>展开推导，核对为何必须先用有界性锁住差过程再做第二次换测度</summary>

在第二次换测度 $\mathbb Q_n$（密度核 $|q^n_s|\le n$）下，我们不知道原无界解 $\sup_s|Y_s-Y'_s|$ 是否在 $\mathbb Q_n$ 下可积！若先在 $\mathbb Q^*$ 下仅利用粗估计 $|g_2(s,Z_s)-g_2(s,Z'_s)|\le 2b$，结合 $L^1(\mathbb Q^*)$ 控制可得在 $[t,\tau_t]$ 上 $e^{\beta r}\mathbf 1_A(Y_r-Y'_r)\ge -2bTe^{\beta T}\mathbf 1_A$（式 (19) 推导），从而把差过程 $\mathbf 1_A(Y-Y')$ 严格锁成**有界过程**！有界性在任意等价测度 $\mathbb Q_n$ 下都保持有界，于是第二步中在 $\mathbb Q_n$ 下做完停时局部化后可无障碍地使用控制收敛定理令 $m\to\infty$，再令 $n\to\infty$ 利用 $\varphi(b/n)\to 0$ 得出 $\mathbf 1_A(Y_t-Y'_t)\ge 0$。

</details>

4. **控制表示（定理 1 后半部分）**：当 $g_1$ 关于 $y$ 一致 $\beta$-利普希茨时，$f_1(s,y,q_s)-g_2(s,z)$ 满足假设 (H)，由命题 1（Fan 2019）知对偶 BSDE (5) 在 $\mathbb Q_q$ 下有唯一 $(D)$ 类解 $Y^q$。先用 Itô–Tanaka 证 $(Y-Y^q)^+$ 有界，再调用命题 2（Fan 2016）得 $Y\le Y^q$，最后借命题 3 证 $q^*\in\mathcal A$ 并达到等号。

## 自测与回读

<details>
<summary>为什么本文必须要求非凸扰动项有界，而不能像前作那样允许无界一致连续？</summary>

在命题 3 证 $\mathcal E(q^*)$ 一致可积和第一步证 $\mathbf 1_A(Y-Y')$ 有界时，都需要把 $-g_2(s,Z_s)$ 和 $|g_2(s,Z_s)-g_2(s,Z'_s)|$ 用常数 $b$ 与 $2b$ 控住，从而在存在一般增长项 $\psi(Y^+)$ 时不破坏确定阶指数矩 $p>\gamma$ 的系数闭环并直接导出差过程有界。回读第 3 节命题 3 与第 3.1 节第 1 步。

</details>

<details>
<summary>核查本文例 1(i) 与例 1(ii) 时，为什么指数矩阈值分别是大于 2 和大于 4？</summary>

例 1(i) 的二次项是 $|z|^2=\frac{2}{2}|z|^2$，例 1(ii) 的二次项是 $(1+\sin t)|z|^2\le 2|z|^2=\frac{4}{2}|z|^2$。这反过来印证了正文证明与例子实际使用的是 $\frac{\gamma}{2}|z|^2$，对应 $\gamma=2$ 与 $\gamma=4$，而非 (A1)(iii) 字面印刷的 $\gamma|z|^2$。

</details>

## 最短补读与待核对问题

- **最短补读**：先读 `wang-li-gu-fan-2024` 定理 3.1(ii)，再读本文第 2 节定理 1 与第 3.1 节两步双 Girsanov 证明。
- **待核对问题（重要）**：
  1. **期刊卷期与年份冲突**：解析稿文首页眉印「应用数学学报第 46 卷第 1 期 2023 年 1 月」，但第 23 行注明「2025 年 5 月 20 日收到，2026 年 1 月 6 日收到修改稿」且引用 2024 年 arXiv 预印本，中文摘要分类号（`MR 65M06 / O241.8`）亦与英文摘要（`MR 91B30; 93E20 / O211.6`）冲突——系期刊 LaTeX 模板未更新所致，正式卷期与 DOI 待核对发表版 PDF。
  2. **假设 (A1)(iii) 系数 $1/2$ 笔误**：正文式 (A1)(iii) 印为 $\gamma|z|^2$，但证明式 (9)、(24) 及例 1(i)–(ii) 全按 $\frac{\gamma}{2}|z|^2$ 使用；若按字面 $\gamma|z|^2$ 理解，阈值须改为 $p>2\gamma$。
  3. **命题 2 符号方向笔误**：第 1.2 节命题 2 照搬 Fan（2016 定理 2.1，对应 $+\int g\,\mathrm{d}s$）的比较条件 $1_{\{Y>Y'\}}(g-g')\le 0$，却挂在采用 $-\int g\,\mathrm{d}s$ 的 BSDE (1) 下；好在第 3.2 节实际是对含 $+\int$ 的对偶方程 (26) 与 (5) 调用命题 2，论证本身有效。
  4. **其余细节笔误**：引理 1 误印 $\lim_{x\to+\infty}xh(x)=+\infty$（应为 $h(x)/x\to+\infty$）；定理 1 隐含要求 $g_1$ 连续且 $\gamma>0$；例 1(i) 中 $\psi(u)=\sqrt[3]{u}+u^3-1$ 不满足 $\psi(0)=0$；第 3.1 节式 (19) 后两处不等号方向印反。
