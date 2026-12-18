---
id: fan-hu-tang-2026
kind: paper
title: Unbounded Dynamic Concave Utilities via BSDEs
title_zh: 基于倒向随机微分方程（BSDE）的无界动态凹效用对偶表示
short_title: Fan–Hu–Tang 2026
authors:
  - Shengjun Fan
  - Ying Hu
  - Shanjian Tang
year: 2026
arxiv: 2404.14059v3
version: 2026 年 9 月 19 日提交 SIFIN 的修订预印本；前序版本为 arXiv:2404.14059v3。
venue: Preprint submitted to SIAM Journal on Financial Mathematics (SIFIN)
source_url: https://arxiv.org/pdf/2404.14059v3
topics:
  - dynamic-concave-utility
  - dual-representation
  - dynamic-risk-measures
  - quadratic-bsde
  - sub-quadratic-bsde
  - super-linear-bsde
  - unbounded-terminal
  - legendre-fenchel
  - bsde-theory
  - probability-theory
  - financial-economics
results:
  - fht2026-prop2-3
  - fht2026-thm3-2-i
  - fht2026-thm3-2-ii
  - fht2026-thm3-2-iii
  - fht2026-thm3-2-iv
  - fht2026-prop4-3
relations:
  - target_paper: briand-hu-2008
    target_result: bh2008-cor6
    role: proof
    cited_at: 第 2 节命题 2.3(i) 与第 4.2 节定理 3.2(i) 证明；参考文献 [8]
    target_location: arXiv:math/0703423v1，推论 6 与定理 5
    evidence: original
    explanation: 本文命题 2.3(i) 直接调用 Briand–Hu（2008）推论 6 获取任意阶指数矩下凸二次 BSDE 的唯一解，并借其定理 5 比较定理验证动态凹效用公理。
    next_read: 核对 Briand–Hu 推论 6 与本文定理 3.2(i) 的 BSDE 符号差异（本文用 $-\int g\,\mathrm{d}s+\int Z\cdot\mathrm{d}B_s$）。
  - target_paper: fan-hu-tang-2026-unified
    role: background
    cited_at: 第 2 节与参考文献 [34]
    target_location: Fan–Hu–Tang（2026，统一理论稿）第 2–3 节与第 4.2 节
    evidence: original
    explanation: 同作者统一理论稿建立了线性、对数超线性、次二次与二次四类无界 BSDE 适定性框架；本文在此基础上系统给出四类无界动态凹效用的对偶表示与最优测度可达性。
    next_read: 结合统一理论稿的表 2–3，理解四类禀赋空间与生成元增长的精确对应。
  - target_paper: delbaen-hu-bao-2011
    role: comparison
    cited_at: 第 1 节引言式 (1.1)–(1.4) 与第 3 节注 3.4；参考文献 [20]
    target_location: Delbaen–Hu–Bao（2011）定理 2.1–2.2
    evidence: citing_paper
    explanation: 前作在有界禀赋 $L^\infty$ 上建立了超二次核 $f$ 与凸二次 BSDE 的对偶表示；本文通过定制容许集 $Q(\xi,f)$ 将其推广至四类无界禀赋空间并证极小测度可达。
    next_read: 对照引言中容许集 $Q_1$、$Q_2$ 与本文 $Q(\xi,f)$ 的差异。
  - target_paper: delbaen-peng-rosazza-gianin-2010
    role: background
    cited_at: 第 1 节引言与第 3 节注 3.4；参考文献 [23]
    target_location: Delbaen–Peng–Rosazza Gianin（2010）动态凹效用罚项表示
    evidence: citing_paper
    explanation: 前作说明 $L^\infty$ 上的动态凹效用可表为式 (1.1) 形式的核积分罚项；本文解决反向与无界化问题，并给出最优等价测度的次微分可达性。
    next_read: 对照 Ferrari 等（2026，接受集稿）引理 2.6 如何综合调用本文与 [DPRG10]。
  - target_paper: ferrari-laeven-rosazza-gianin-zullino-2026
    target_result: flrgz2026-lemma2-6
    role: application
    cited_at: 被 Ferrari 等（2026，接受集稿）引理 2.6 以 [FHT26] 直接引用
    target_location: arXiv:2611.35922v1，引理 2.6
    evidence: original
    explanation: Ferrari 等令 $f=g^*$ 并反转效用–风险符号，直接调用本文定理 3.2(i) 得到凸二次 BSDE 有界解的最优等价测度可达性，用于证明分布不变情形的严格单调性。
    next_read: 查看引理 2.6 如何通过条件罚项截断把对偶集从 $Q(\xi,f)$ 扩充至全部等价测度 $\mathcal Q_{s,t}$。
  - target_paper: briand-hu-2006
    target_result: bh2006-thm2
    role: background
    cited_at: 第 1 节引言；参考文献 [7]
    target_location: arXiv:math/0504002v1，定理 2
    evidence: original
    explanation: 前作开启无界终端二次 BSDE 存在性研究，是 Briand–Hu（2008）与本文二次机制的理论源头。
    next_read: 回忆无界存在性与唯一性对指数矩阶数的不同要求。
  - target_paper: kobylanski-2000
    role: background
    cited_at: 第 1 节引言；参考文献 [47]
    target_location: Kobylanski（2000）有界二次 BSDE 适定性
    evidence: citing_paper
    explanation: 为有界禀赋二次 BSDE 与动态效用表示奠定基础。
    next_read: 对照有界解与无界解在容许测度集选取上的差别。
  - target_paper: pardoux-peng-1990
    role: background
    cited_at: 第 1 节引言；参考文献 [51]
    target_location: Pardoux–Peng（1990）利普希茨 BSDE
    evidence: citing_paper
    explanation: 非线性 BSDE 理论起点。
    next_read: 作为基础背景了解即可。
summary: 针对无界随机禀赋的动态凹效用（等价于动态凸风险度量），在二次、次二次、对数超线性与线性四类生成元增长机制下，选取匹配禀赋与核心函数 $f$ 的容许测度集 $Q(\xi,f)$，证明 $U_t(\xi)$ 恰为共轭 BSDE 的唯一解，且下确界由次微分核 $\tilde q_s\in\partial g(s,Z_s)$ 对应的等价测度达到。
publish: true
---

## 快速导读

- **研究的问题**：在 Delbaen–Hu–Bao（2011）的 $L^\infty$ 对偶表示中，容许集 $Q_1$ 过大（对无界禀赋 $\xi$ 甚至使期望无意义）；在 Drapeau 等（2016）的无界极小超解框架中，容许集 $Q_2$（有界密度）又过小，无法保证极小元可达，且极小超解未必是原 BSDE 的适应解。对无界随机禀赋 $\xi$，应如何构造容许集与定义域，使动态凹效用 $U_t(\xi)$ 既是 BSDE 的唯一适应解，又能保证最优测度可达？
- **主要结果**：在随机核心函数 $f$ 满足 **(A0)**（下半连续、凸、存在零点过程 $\bar q_t$）及四类增长下界 **(A1)–(A4)** 之一时，构造容许集 $Q(\xi,f)$，定理 3.2(i)–(iv) 分别在四类精确匹配的 Orlicz/指数矩线性空间上证明：$U_t(\xi)=Y_t$ 为共轭生成元 $g=f^*$ 之 BSDE 的唯一解，下确界在 $\tilde q_s\in\partial g(s,Z_s)$ 处**可达**，且 $\{U_t\}$ 构成该空间上的动态凹效用。
- **关键假设**：**(A0)** 加四类增长条件 **(A1)** 二次、**(A2)** 次二次、**(A3)** 指数超线性、**(A4)** 有界支集；终端 $\xi$ 落入对应线性空间（见下表）。
- **读完应能解释**：为何四类空间都不依赖参数 $(\gamma,c)$，以及如何用命题 4.1 的广义 Young 不等式、命题 4.3 的随机指数矩估计和 de La Vallée Poussin 定理证明次微分过程 $\tilde q_s\in\partial g(s,Z_s)$ 诱导出一致可积鞅 $L^{\tilde q}$。

## 记号与方程

设 $(\Omega,\mathcal F,\mathbb P)$ 承载 $d$ 维布朗运动 $(B_t)_{t\in[0,T]}$ 及增广自然滤过 $(\mathcal F_t)$。给定循序可测非负核心函数 $f:\Omega\times[0,T]\times\mathbb R^d\to\mathbb R_+\cup\{+\infty\}$，其 Fenchel–Legendre 共轭（式 (3.4)）为：

$$
g(\omega,t,z):=\sup_{q\in\mathbb R^d}\bigl(z\cdot q-f(\omega,t,q)\bigr).
$$

定义与 $(\xi,f)$ 绑定的容许测度核集（式 (3.1)）：

$$
Q(\xi,f):=\left\{q\text{ 循序可测}:\int_0^T|q_s|^2\,\mathrm{d}s<\infty\text{ a.s.},\ \mathbb E^{\mathbb Q_q}\!\left[|\xi|+\int_0^T f(s,q_s)\,\mathrm{d}s\right]<\infty,\ L^q\text{ 一致可积鞅}\right\},
$$

动态凹效用（式 (3.2)）与对应标量 BSDE（式 (3.3)，**注意负漂移、正扩散符号约定**）分别为：

$$
U_t(\xi):=\operatorname*{ess\,inf}_{q\in Q(\xi,f)}\mathbb E^{\mathbb Q_q}\!\left[\xi+\int_t^T f(s,q_s)\,\mathrm{d}s\,\Big|\,\mathcal F_t\right],\qquad Y_t=\xi-\int_t^T g(s,Z_s)\,\mathrm{d}s+\int_t^T Z_s\cdot\mathrm{d}B_s.
$$

由 $\rho_t(X):=-U_t(-X)$，全部结论同步对应动态凸风险度量。

## 前序工作与问题定位

- **有界禀赋基准（Delbaen–Peng–Rosazza Gianin 2010、Delbaen–Hu–Bao 2011）**：仅覆盖 $\xi\in L^\infty$ 与超二次核 $f$；Faidi–Matoussi–Mnif（2011）虽考虑任意阶指数矩，但未证明最优测度可达性。
- **无界极小超解路线（Drapeau 等 2016 [27]）**：在 $A_0(\mathcal F_T)$ 上以 $Q_2$（有界密度）表示极小超解，但超解未必是适应解且无可达性。
- **四类无界 BSDE 适定性底座（命题 2.3）**：分别整合 Briand–Hu（2008 推论 6，二次）、Fan–Hu（2021，次二次）、Fan–Hu–Tang（2023 SPA，对数超线性）与 Hu–Tang（2018）/ Buckdahn–Hu–Tang（2018，线性），并与 `fan-hu-tang-2026-unified` 形成理论闭环。
- **向下游风险度量刻画输出**：Ferrari 等（2026，接受集稿）引理 2.6 直接调用本文定理 3.2(i) 的可达性。

## 主结果与假设比较

| 定理分项 | 核心函数 $f$ 下界假设 | 共轭 $g=f^*$ 增长 | 无界禀赋线性空间 $\mathcal A(\mathcal F_T)$ | 解空间与可达性 |
| --- | --- | --- | --- | --- |
| 定理 3.2(i) | (A1): $f\ge\frac{1}{2\gamma}\vert q\vert ^2$ | 二次 $\frac\gamma2\vert z\vert ^2$ | $\bigcap_{\mu>0}\exp(\mu L)$ | $Y^*\in\bigcap_{\mu>0}\exp(\mu L)$；$\tilde q\in\partial g(s,Z_s)$ 可达 |
| 定理 3.2(ii) | (A2): $f\ge\gamma^{-\frac{1}{\alpha-1}}\vert q\vert ^{\alpha^*}$ | 次二次 $\gamma\vert z\vert ^\alpha$，$\alpha\in(1,2)$ | $\bigcap_{\mu>0}\exp(\mu L^{2/\alpha^*})$ | $Y^*\in\bigcap_{\mu>0}\exp(\mu L^{2/\alpha^*})$；$\tilde q$ 可达 |
| 定理 3.2(iii) | (A3): $f\ge c\exp(\frac{2}{\gamma\lambda}\vert q\vert ^{1/\lambda})-c$ | 对数超线性 $\gamma\vert z\vert (\ln(e+\vert z\vert ))^\lambda$ | $\bigcup_{\mu>0}L\exp[\mu(\ln L)^{1+2\lambda}]$ | $Y^*\in L\exp[\tilde\mu(\ln L)^{1+2\lambda}]$（$\tilde\mu<\bar\mu$）；$\tilde q$ 可达 |
| 定理 3.2(iv) | (A4): $\Vert q\Vert >\gamma\Rightarrow f=+\infty$ | 线性 $\gamma\vert z\vert $（$\gamma$-Lipschitz） | $\bigcap_{\bar\mu>0}L\exp[\bar\mu(\ln L)^{1/2}]$ | $\vert Y_t\vert \exp(\bar\mu\sqrt{\ln(1+\vert Y_t\vert )})$ 属 $(D)$ 类；$\tilde q$ 可达 |

## 证明路线与关键推导

四类情形共享统一四步架构（第 4.2–4.5 节）：

1. **验证非空性与 BSDE 适定性**：零点过程 $\bar q\in Q(\xi,f)$；由 (A1)–(A4) 导出 $g=f^*$ 满足 (H0)+(H1)–(H4)，调用命题 2.3 得唯一解 $(Y,Z)$。
2. **证明下界 $Y_t\le U_t(\xi)$**：对任意 $q\in Q(\xi,f)$，借局部停时 $\tau^t_n$ 与 Girsanov 变换 $B^q_t=B_t-\int_0^t q_s\,\mathrm{d}s$，由 Fenchel–Moreau 不等式 $Z_s\cdot q_s-g(s,Z_s)\le f(s,q_s)$ 得 $Y_t\le\mathbb E^{\mathbb Q_q}[Y_{\tau^t_n}+\int_t^{\tau^t_n}f(s,q_s)\,\mathrm{d}s\mid\mathcal F_t]$。关键是用命题 4.3（随机指数矩估计）配命题 4.1（广义 Young 不等式）控制 $\mathbb E^{\mathbb Q_q}[Y^*]<\infty$，以便按控制收敛令 $n\to\infty$。
3. **先停下来想一想**：取次微分核 $\tilde q_s\in\partial g(s,Z_s)$ 使 $f(s,\tilde q_s)=Z_s\cdot\tilde q_s-g(s,Z_s)$ 取到等号后，为什么还不能直接说 $L^{\tilde q}$ 是测度变换鞅？核心困难与破局手段是什么？

<details>
<summary>展开推导，核对如何通过反方向 Young 与熵估计证次微分核一致可积</summary>

次微分核 $\tilde q_s$ 随 $Z_s$ 增长而未必有界，甚至事先未知 $\mathbb E^{\mathbb Q_{\tilde q}}[\int_0^T f(s,\tilde q_s)\,\mathrm{d}s]<\infty$，故不能直接套 Novikov 条件。作者在局部停时 $\sigma_n=\inf\{t:\int_0^t(|Z_s|^2+|\tilde q_s|^2)\,\mathrm{d}s\ge n\}\wedge T$ 上先得到精确等式 $Y_0=\mathbb E^{\mathbb Q^{\tilde q}_n}[Y_{\sigma_n}+\int_0^{\sigma_n}f(s,\tilde q_s)\,\mathrm{d}s]$，再用命题 4.1 与命题 4.3 把 $\mathbb E[L^{\tilde q}_{\sigma_n}\Psi(L^{\tilde q}_{\sigma_n})]$ 用 $\varepsilon\mathbb E^{\mathbb Q^{\tilde q}_n}[\int_0^{\sigma_n}f(s,\tilde q_s)\,\mathrm{d}s]$ 与 $\mathbb E[\Phi(Y^*)]$ 控制；选小系数使罚项被左端吸收，得出 $\sup_n\mathbb E[L^{\tilde q}_{\sigma_n}\Psi(L^{\tilde q}_{\sigma_n})]<\infty$，最后由 **de La Vallée Poussin 定理** 一次性证出 $L^{\tilde q}$ 一致可积且 $\tilde q\in Q(\xi,f)$！

</details>

4. **验证动态凹效用五条公理**：由 BSDE 解的唯一性与比较定理直接推出保常、单调、平移不变、凹性与时间一致性。

## 金融例子与核心函数对照

- **无界金融禀赋（例 2.1）**：一般利普希茨 SDE 终值落入 $L^2\subset\bigcap_{\mu>0}L\exp[\mu(\ln L)^{1/2}]$（机制 iv）；有界扩散 SDE 终值落入 $\bigcap_{\mu>0}\exp(\mu L)$（机制 i）；几何布朗运动欧式看涨期权支付 $(X_T-K)^+$ 落入 $\bigcup_{\mu>0}L\exp[\mu(\ln L)^{1+2\lambda}]$（$\lambda\in(0,1/2]$，机制 iii）。
- **七类具体核与共轭（例 3.3）**：涵盖单点测度、$g$-期望（$g(z)=\gamma|z|$，将 Chen–Peng 从 $L^2$ 扩至 $\bigcap_{\mu>0}L\exp[\mu(\ln L)^{1/2}]$）、动态熵效用（$f=\frac{1}{2\gamma}|q|^2$）、Huber 截断二次核、指数核 $e^{|q|}-1$、四次幂核 $\frac14|q|^4$（对应 $\frac34|z|^{4/3}$）及分段线性–二次核。

## 自测与回读

<details>
<summary>在定理 3.2(iii) 中为什么终端只需属于并集空间而非任意阶交集空间？</summary>

因为对数超线性 BSDE 的适定性只需指数 $p=(\lambda+\frac12)\vee(2\lambda)<1+2\lambda$，而对任意固定的 $\bar\mu>0$，空间 $L\exp[\bar\mu(\ln L)^{1+2\lambda}]$ 已严格包含在 $\bigcap_{\mu>0}L\exp[\mu(\ln L)^p]$ 内，足够同时驱动 BSDE 适定性（命题 2.3(iii)）和命题 4.3 式 (4.14) 的随机指数矩闭合。回读第 2 节与第 4.4 节。

</details>

<details>
<summary>为什么定理 3.2(i) 可以直接被 Ferrari 等（2026，接受集稿）引理 2.6 用于有界终端，但引理 2.6 仍需额外补做一步？</summary>

$L^\infty\subset\bigcap_{\mu>0}\exp(\mu L)$，因此定理 3.2(i) 立即可用并给出最优测度可达性；但定理 3.2(i) 的容许集 $Q(\xi,f)$ 仅含有限罚项测度，且只给 $Y^*\in\bigcap_{\mu>0}\exp(\mu L)$。Ferrari 等需再借 $Q=P$ 与 $g^*\ge 0$ 夹出 $|Y_s|\le\|X\|_{L^\infty}$，并用条件罚项截断事件 $A_k$ 把对偶集扩充到全体等价测度 $\mathcal Q_{s,t}$。

</details>

## 最短补读与待核对问题

- **最短补读**：先读第 3 节定理 3.2 与例 3.3，再读第 4.1 节命题 4.1/4.3 与第 4.2 节（二次情形完整证明），即可掌握全部四类机制的证明模板。
- **待核对问题**：
  1. 当前解析稿标注 *"Preprint submitted to SIFIN, September 19, 2026"* 且无 DOI 与 arXiv 号；与此前参考卡所核 `arXiv:2404.14059v3`（定理 3.2(i)）的版本差异待逐条对照。
  2. 源稿存在若干印刷小疏漏（阅读/引用时勿照搬）：例 2.1 几何布朗运动公式漏写 $-\frac12\sigma^2 t$ 中的 $t$；例 3.3(ii) 式 (3.8) 误作 $\mathbb Q_{\bar q}$；例 3.3(v) 对 $f(q)=e^{|q|}-1$ 印刷共轭为 $|z|(\ln|z|-1)-1$（实际应分段为 $|z|\le 1$ 时 $0$，$|z|>1$ 时 $|z|(\ln|z|-1)+1$）；式 (4.19) 左侧指数符号漏负号；第 4.4 节式 (4.60)–(4.63) 混用 $\bar\mu$ 与 $\tilde\mu$（将 $\mu$ 改取 $\tilde\mu^{-\frac{1}{1+2\lambda}}$ 即可修复）；式 (4.75) 根号内分母印为 $T-t$（应为 $T$）。
  3. 注 3.4 指出 $L^p$（$p>1$）空间对偶表示与无界现金次可加风险度量的 BSDE 对偶表示仍为开放问题。
