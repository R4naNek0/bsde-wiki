---
id: ferrari-laeven-rosazza-gianin-zullino-2026-cocycle
kind: paper
title: "Time-consistency of cash-subadditive risk measures: The infimal cocycle property"
title_zh: 现金次可加风险度量的时间一致性：下确界余循环性质
short_title: Ferrari 等 2026（余循环）
authors:
  - Matteo Ferrari
  - Roger J. A. Laeven
  - Emanuela Rosazza Gianin
  - Marco Zullino
year: 2026
arxiv: 2611.34192v2
version: 2026 年 11 月 30 日预印本；与姊妹篇所引 arXiv:2611.34192v2 对应。
venue: arXiv [q-fin.MF]
source_url: https://arxiv.org/pdf/2611.34192v2
topics:
  - dynamic-risk-measures
  - cash-subadditive
  - infimal-cocycle
  - time-consistency
  - dual-representation
  - lipschitz-bsde
  - analysis-pde
  - probability-theory
  - financial-economics
  - stochastic-control
results:
  - flrgz2026c-prop3-4
  - flrgz2026c-lemma3-5
  - flrgz2026c-lemma3-7
  - flrgz2026c-thm3-10
  - flrgz2026c-prop3-13
  - flrgz2026c-thm3-14
  - flrgz2026c-prop4-1
relations:
  - target_paper: ferrari-laeven-rosazza-gianin-zullino-2026
    target_result: flrgz2026-prop3-4-c
    role: background
    cited_at: 第 1 节引言；参考文献 [FLRZ26a]
    target_location: arXiv:2611.35922v1，命题 3.4（层分解）与推论 5.1
    evidence: original
    explanation: 姊妹篇从原始侧的分层接受集层分解刻画时间一致性，本文则从对偶侧的最小罚项给出完整刻画，并在推论 5.1 中与姊妹篇合流。
    next_read: 对照姊妹篇推论 5.1，比较分层接受集分解与下确界余循环条件 `(IC)` 的对偶对应。
  - target_paper: el-karoui-ravanelli-2009
    role: background
    cited_at: 第 1–4 节；参考文献 [ER09]
    target_location: El Karoui–Ravanelli（2009）定理 4.3(b)、命题 7.3、定理 7.5 与例 7.2
    evidence: citing_paper
    explanation: 前作提出利率模糊下的现金次可加性、贴现概率对偶表示与 BSDE 构造；本文在此基础上完成连续时间最小罚项的时间一致性刻画。
    next_read: 先补读 [ER09] 定理 4.3(b) 与第 7 节，再回看本文第 3.1 节与第 4 节。
  - target_paper: han-wang-wang-xia-2026
    role: background
    cited_at: 第 1 节引言；参考文献 [HWWX26]
    target_location: Han–Wang–Wang–Xia（2026）第 4–5 节
    evidence: original
    explanation: 前作研究静态无拟凸性现金次可加风险度量的下包络表示；本文则专注连续时间动态情形，必须保留凸性以保证递归复合与加性最小罚项。
    next_read: 注意两文头寸与损失符号相反，且归一化定义不同。
  - target_paper: delbaen-peng-rosazza-gianin-2010
    role: comparison
    cited_at: 第 1 节引言与第 4 节注 4.3；参考文献 [DPR10]
    target_location: Delbaen–Peng–Rosazza Gianin（2010）定理 3.2(i)
    evidence: citing_paper
    explanation: 现金可加（生成元与 $y$ 无关）情形下无折现因子选择，本文命题 4.1 的控制最小化退化为 [DPR10] 的直接积分罚项。
    next_read: 回看本文第 4 节注 4.3 与经典余循环条件的退化说明。
  - target_paper: pardoux-peng-1990
    role: proof
    cited_at: 第 4 节 BSDE 应用；参考文献 [PP90]
    target_location: Pardoux–Peng（1990）利普希茨 BSDE 适定性
    evidence: citing_paper
    explanation: 第 4 节以 $\mu$-利普希茨生成元诱导 $L^2$ 动态风险度量，其适定性建立在经典利普希茨 BSDE 理论之上。
    next_read: 核对第 4 节中关于 $y$ 非增的生成元如何导出 $0\le\beta\le\mu$ 折现率约束。
summary: 针对凸、现金次可加动态风险度量，提出最小罚项的「下确界余循环性质」(IC) 并在 $L^\infty$（下连续性下）与 $L^p$（$p<\infty$，无需连续性）上证明其与时间一致性完全等价且下确界可达；对 BSDE 诱导风险度量，将其解释为模糊利率最优调度控制问题的对偶动态规划原理。
publish: true
---

## 快速导读

- **研究的问题**：在无风险利率随机或存在模糊性时，现金可加性失效而应改用现金次可加性。此时对偶变量是条件子概率密度 $Z\in\mathcal Z_{s,t}$，跨期分解 $Z=Z_1Z_2$ 不再唯一（折现可以在 $[s,u]$ 与 $[u,t]$ 间任意分配）。最小罚项究竟应满足什么条件才与连续时间的时间一致性等价？
- **主要结果**：引入**下确界余循环性质**（infimal cocycle property, `(IC)`），证明在 $L^\infty$ 上（下连续性下，定理 3.10）和在 $L^p$（$1\le p<\infty$，无需任何连续性假设，定理 3.14）上，时间一致性当且仅当最小罚项满足 `(IC)`，且其中的本质下确界**可达**。第 4 节（命题 4.1）进一步证明，对凸现金次可加利普希茨 BSDE 诱导的风险度量，最小罚项是控制折现率与测度漂移的最优随机控制值函数，`(IC)` 正是其对偶动态规划原理。
- **关键假设**：局部性、凸性（非仅拟凸性）、现金次可加性、归一化 $\rho_{s,t}(0)=0$；$L^\infty$ 上需下连续性（自动蕴含上连续性），$L^p$（$p<\infty$）上无需连续性。
- **读完应能解释**：为何现金次可加情形下「限制分解」$(Z_u, Z\oslash Z_u)$ 一般不再最优（甚至给出 $+\infty$），以及为何 $L^\infty$ 证明必须联合动用 Dunford–Pettis 弱紧性、Fan 极小极大定理与 Eberlein–Šmulian 定理。

## 记号与方程

设 $(\Omega,\mathcal F,\mathbb F,\mathbb P)$ 为带滤过 $\mathbb F=(\mathcal F_t)_{t\ge 0}$ 的概率空间。本文采用**收益/头寸符号约定**（$X>0$ 为盈利）：$\rho_{s,t}:L^p(\mathcal F_t)\to L^p(\mathcal F_s)$ 满足单调减（$X\le Y\Rightarrow\rho_{s,t}(X)\ge\rho_{s,t}(Y)$）、现金次可加（$\rho_{s,t}(X-k)\le\rho_{s,t}(X)+k$，$\forall k\in L^p_+(\mathcal F_s)$）、归一化（$\rho_{s,t}(0)=0$）、凸性与局部性。

条件子概率密度集（定义 3.1）与最小罚项（式 (3.1)）定义为：

$$
\mathcal Z_{s,t}:=\bigl\{Z\in L^1(\mathcal F_t):Z\ge 0,\ \mathbb E[Z\mid\mathcal F_s]\le 1\bigr\},\qquad c_{s,t}(Z):=\operatorname*{ess\,sup}_{X\in L^\infty(\mathcal F_t)}\bigl\{\mathbb E[-ZX\mid\mathcal F_s]-\rho_{s,t}(X)\bigr\}.
$$

记因子分解集 $\Phi_u(Z):=\{(Z_1,Z_2)\in\mathcal Z_{s,u}\times\mathcal Z_{u,t}:Z=Z_1Z_2\}$。**下确界余循环性质 `(IC)`**（定义 3.8）要求对一切 $0\le s\le u\le t$ 与 $Z\in\mathcal Z_{s,t}$：

$$
c_{s,t}(Z)=\operatorname*{ess\,inf}_{(Z_1,Z_2)\in\Phi_u(Z)}\Bigl\{c_{s,u}(Z_1)+\mathbb E\bigl[Z_1 c_{u,t}(Z_2)\mid\mathcal F_s\bigr]\Bigr\}.
$$

第 4 节 BSDE 应用中，对 $X\in L^2(\mathcal F_t)$ 令 $\rho_{s,t}(X):=Y_s$，满足标量 BSDE：

$$
Y_v=-X+\int_v^t g(w,Y_w,V_w)\,\mathrm{d}w-\int_v^t V_w\cdot\mathrm{d}W_w,\qquad v\in[0,t],
$$

其中 $g$ 关于 $(y,z)$ 凸、关于 $y$ 非增、$\mu$-利普希茨且 $g(\cdot,0,0)=0$。

## 前序工作与问题定位

- **现金可加经典余循环（Bion-Nadal 2008/2009、Delbaen–Peng–Rosazza Gianin 2010 等）**：概率密度 $Q$ 的限制分解唯一，接受集 Minkowski 和 $\mathcal A_{s,t}=\mathcal A_{s,u}+\mathcal A_{u,t}$ 直接将最小罚项拆成 $c_{s,u}(Q)+\mathbb E_Q[c_{u,t}(Q)\mid\mathcal F_s]$。
- **现金次可加先行工作（El Karoui–Ravanelli 2009、Mastrogiacomo–Rosazza Gianin 2015/2019）**：前作仅给出沿特定贴现–测度对的充分条件或在离散时间更强时间一致性下的单步必要条件；本文首次在连续时间给出充要刻画并证下确界可达。
- **与姊妹篇接受集刻画（Ferrari 等 2026，[FLRZ26a]）的分工**：姊妹篇用分层接受集并集分解 $\mathcal A^m_{s,t}=\bigcup_{n\in\mathcal A^m_{s,u}}\mathcal A^{-n}_{u,t}$ 从原始侧刻画时间一致性，并直接调用本文定理 3.14(b) 完成推论 5.1 的三方等价。

## 主结果与假设比较

| 结果与位置 | 空间与额外连续性 | 主要结论 | 与经典现金可加情形的差异 |
| --- | --- | --- | --- |
| 命题 3.4（第 3.1 节） | $L^\infty$，上连续性 | 最小罚项局部性、对偶表示式 (3.2) 与期望恒等式 (3.3)–(3.4) | 对偶集为子概率密度 $\mathcal Z_{s,t}$ 而非概率测度 |
| 定理 3.10（第 3.3 节） | $L^\infty$，下连续性 | 时间一致性 $\iff$ `(IC)`，且本质下确界可达 | 必须对全部因子分解 $\Phi_u(Z)$ 取下确界；证明改走极小极大 |
| 定理 3.14（第 3.4 节） | $L^p$（$1\le p<\infty$），无连续性假设 | 时间一致性 $\iff$ `(IC)`，且本质下确界可达 | 由扩展 Namioka–Klee 与 Lebesgue 性质自动降回 $L^\infty$ |
| 命题 4.1（第 4 节） | $L^2$，凸非增 $\mu$-Lipschitz BSDE | $c_{s,t}(Z)$ 为折现–漂移控制问题最优值；最优轨线实现 `(IC)` | 相比 [DPR10] 多出折现率 $\beta$ 的跨期最优分配 |

## 证明路线与关键推导

核心难点在「时间一致性 $\Rightarrow$ `(IC)` 且下确界可达」（定理 3.10(c)）：

1. **粘贴归约与鞍点表示**：利用引理 3.7(c) 的 $\mathcal F_s$-粘贴性归约到 $C:=\mathbb E[c_{s,t}(Z)]<\infty$。由时间一致性与命题 3.4(c)，将 $C$ 写为
   $$C=\sup_{X\in L^\infty(\mathcal F_t)}\inf_{Z_1\in\mathcal Z_{s,u}}f(X,Z_1),\qquad f(X,Z_1):=\mathbb E[-ZX]-\mathbb E[Z_1\rho_{u,t}(X)]+\mathbb E[c_{s,u}(Z_1)].$$
2. **先停下来想一想**：固定 $Z_1\in\mathcal Z_{s,u}$，对所有 $X\in L^\infty(\mathcal F_t)$ 取 $\sup_X f(X,Z_1)$，何时有限？为何自然浮现条件 $Z_1\ge Z_u:=\mathbb E[Z\mid\mathcal F_u]$？

<details>
<summary>展开推导，核对为何必须满足中间密度下界</summary>

将 $\mathbb E[-ZX]$ 条件化到 $\mathcal F_u$。若在某个正概率集 $B\in\mathcal F_u$ 上有 $Z_1<Z_u$，可沿 $B$ 取大负常数测试头寸 $X=-k\mathbf 1_B$（结合现金次可加性控制的 $-\rho_{u,t}(X)$ 增长率），使 $\mathbb E[-Z_u X - Z_1\rho_{u,t}(X)]\to +\infty$，从而 $\sup_X f(X,Z_1)=+\infty$。反之当 $Z_1\ge Z_u$ 时，$(Z_1, Z\oslash Z_1)\in\Phi_u(Z)$，由式 (3.4) 恰好算出 $\sup_{X\in L^\infty}f(X,Z_1)=\mathbb E[\Gamma_{s,u,t}(Z_1,Z\oslash Z_1)]$（式 (3.10)）。

</details>

3. **下连续性 $\to$ 弱紧性 $\to$ Fan 极小极大 $\to$ Eberlein–Šmulian**：由引理 3.5，次水平集 $K^\kappa_{s,u}=\{Z_1:\mathbb E[c_{s,u}(Z_1)]\le\kappa\}$ 在 $\sigma(L^1,L^\infty)$ 下弱紧。先将 $X$ 限制在球 $B_r=\{\|X\|_{L^\infty}\le r\}$ 上，把 $Z_1$ 截断进紧集 $K^{2r+1}_{s,u}$，用 Fan 极小极大定理交换 $\sup_{B_r}$ 与 $\inf_{Z_1}$；近似极小元 $Z^1_r$ 一致落在固定紧集 $K^{C+1}_{s,u}$ 内，借 Eberlein–Šmulian 抽弱收敛子列 $Z^1_{r_j}\to Z^*_1$，由弱下半连续性得 $\mathbb E[\Gamma_{s,u,t}(Z^*_1,Z\oslash Z^*_1)]\le C=\mathbb E[c_{s,t}(Z)]$，再配子余循环不等式 (3.6) 即证等式与可达性。
4. **推广到 $L^p$（$p<\infty$）**：引理 3.12 借扩展 Namioka–Klee 与 Lebesgue 性质证明限制到 $L^\infty$ 的风险度量自动上下连续，再以截断 $X_k=(X\wedge k)\vee(-k)$ 传递时间一致性与对偶表示。

## 金融模型与反例

- **贴现条件期望（第 1 节、注 3.9）**：$\rho_{s,t}(X)=-e^{-r(t-s)}\mathbb E[X\mid\mathcal F_s]$（$r>0$）时间一致，但沿限制分解 $(e^{-r(t-s)},1)$ 给出 $\Gamma_{s,u,t}=+\infty$；唯有按 $(e^{-r(u-s)},e^{-r(t-u)})$ 分配折现才使罚项为 $0$。
- **模糊利率走廊（例 4.4）**：$g(v,y,z)=\overline R y^--\underline r y^++\nu|z|$，罚项退化为可达密度集 $\mathcal D_{s,t}$ 的示性函数，`(IC)` 化为乘积稳定性 $\mathcal D_{s,t}=\mathcal D_{s,u}\cdot\mathcal D_{u,t}$。
- **二次惩罚利率（例 4.5）**：$g(v,y,z)=\max_{0\le\beta\le R}\{-\beta y-\beta^2/(2\theta)\}$，闭式算出 $c_{s,t}(z)=\frac{2(1-\sqrt z)^2}{\theta(t-s)}$ 及唯一最优中间密度 $\sqrt{\Lambda^*_u}=\frac{t-u}{t-s}+\frac{u-s}{t-s}\sqrt z$，由均值不等式严格大于恒定折现分配 $z^{(u-s)/(t-s)}$，表明最优策略推迟折现。

## 自测与回读

<details>
<summary>为什么不能像现金可加情形那样直接用接受集分解推出罚项余循环等式？</summary>

现金可加情形下接受集满足 Minkowski 和 $\mathcal A_{s,t}=\mathcal A_{s,u}+\mathcal A_{u,t}$，且概率密度分解唯一，支撑函数直接相加。现金次可加情形下分层接受集分解为并集 $\mathcal A^m_{s,t}=\bigcup_{n\in\mathcal A^m_{s,u}}\mathcal A^{-n}_{u,t}$，且子概率密度分解不唯一，无法直接拆开上确界，必须引入所有分解的本质下确界并用极小极大定理证明。回读第 1 节与第 3.3 节。

</details>

<details>
<summary>在定理 3.14 中为什么不需要任何连续性假设，而在定理 3.10 中必须假定下连续性？</summary>

在 $L^p$（$1\le p<\infty$）上，有限值单调凸映射自动具有范数连续性与 Lebesgue 性质（引理 3.12，基于扩展 Namioka–Klee 定理），因此限制到 $L^\infty$ 后自动上下连续；但在 $L^\infty$ 上范数拓扑过强，单调凸映射不自动下连续，必须显式假设下连续性以借 Dunford–Pettis 定理保证 $K^\kappa_{s,u}$ 的 $\sigma(L^1,L^\infty)$-弱紧性。回读引理 3.5、引理 3.12 与第 3.4 节。

</details>

## 最短补读与待核对问题

- **最短补读**：先读本文第 3.2–3.3 节（引理 3.7、注 3.9 与定理 3.10），再接第 4 节命题 4.1 与例 4.5，即可贯通至姊妹篇 `ferrari-laeven-rosazza-gianin-zullino-2026` 推论 5.1。
- **待核对问题**：
  1. 当前预印本源稿未印 arXiv 号或期刊 DOI（仅知原参考卡已核对 `arXiv:2611.34192v2` 定理 3.14(b)），其余定理待对照原 PDF 补全。
  2. 注意参考文献键名碰撞：本文 `[MR15]` 为 Mastrogiacomo–Rosazza Gianin（2015, arXiv:1512.03641，动态现金次可加时间一致性），而 Han–Wang–Wang–Xia（2026）中的 `MR15` 是同作者另一篇 *Math. Oper. Res.* 2015 论文。
