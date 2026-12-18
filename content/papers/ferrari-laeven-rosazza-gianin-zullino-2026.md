---
id: ferrari-laeven-rosazza-gianin-zullino-2026
kind: paper
title: Characterization of BSDE-induced dynamic risk measures via acceptance sets
title_zh: 通过接受集刻画倒向随机微分方程（BSDE）诱导的动态风险度量
short_title: Ferrari 等 2026
authors:
  - Matteo Ferrari
  - Roger J. A. Laeven
  - Emanuela Rosazza Gianin
  - Marco Zullino
year: 2026
arxiv: 2611.35922v1
version: arXiv:2611.35922v1，2026 年 11 月 26 日。
venue: arXiv [q-fin.MF]
source_url: https://arxiv.org/pdf/2611.35922v1
topics:
  - dynamic-risk-measures
  - acceptance-sets
  - time-consistency
  - lipschitz-bsde
  - quadratic-bsde
  - financial-economics
  - bsde-theory
results:
  - flrgz2026-lemma2-6
  - flrgz2026-lemma3-1
  - flrgz2026-lemma3-2
  - flrgz2026-lemma3-3
  - flrgz2026-prop3-4
  - flrgz2026-prop3-4-c
  - flrgz2026-lemma3-10
  - flrgz2026-lemma3-10-b
  - flrgz2026-lemma3-14
  - flrgz2026-lemma3-15
  - flrgz2026-thm3-12
  - flrgz2026-thm3-12-limit
  - flrgz2026-thm3-12-properties
  - flrgz2026-cor3-13
  - flrgz2026-lemma4-1
  - flrgz2026-lemma4-2
  - flrgz2026-lemma4-2-dual
  - flrgz2026-lemma4-3
  - flrgz2026-prop4-4
  - flrgz2026-lemma4-5
  - flrgz2026-thm4-7
  - flrgz2026-thm4-7-reverse
  - flrgz2026-thm4-7-dual
  - flrgz2026-cor4-8
  - flrgz2026-cor4-8-closure
  - flrgz2026-lemma4-9
  - flrgz2026-thm4-10
  - flrgz2026-cor5-1
  - flrgz2026-cor5-2
  - flrgz2026-cor5-2-q
  - flrgz2026-prop5-4
  - flrgz2026-prop5-4-cvar
  - flrgz2026-thm5-5
  - flrgz2026-lemmab-1
relations:
  - target_paper: peng-2005
    role: proof
    cited_at: 注 3.8、第 2 步和书目，文献 [Pen05]
    target_location: arXiv:math/0501415v1，式（3.1）–（3.2）与定理 3.1
    evidence: original
    explanation: 前作从 $L^2$ 空间上的动态一致非线性评价出发，在 (A1)–(A4)、零值归一化与受控条件 (A5) 下导出满足 $g(\cdot,0,0)=0$ 的 Lipschitz 生成元；本文则直接从接受族公理推导出这些前提。
    next_read: 先核对原文中的支配生成元，再回本文通过 $\mathcal E_{s,t}[\xi]=\rho_{s,t}(-\xi)$ 衔接。
  - target_paper: jiang-2008
    role: proof
    cited_at: 式（3.7）、附录 C 和书目，文献 [Jia08]
    target_location: arXiv:0801.3340v1，电子重印本 PDF 引理 2.1，证明
    evidence: original
    explanation: 在标准 Lipschitz 假设 (A1)–(A2) 下，以短时仿射布朗终值构造差商，对固定参数与几乎所有时刻在 $L^q$（$q\in[1,2)$）意义下恢复生成元。
    next_read: 对照本文式（3.5），注意 BSDE 终端取头寸的负值 $-X$。
  - target_paper: delbaen-peng-rosazza-gianin-2010
    role: proof
    cited_at: 及书目，文献 [DPRG10]
    target_location: arXiv:0802.1121v3，定理 5、命题 9
    evidence: original
    explanation: 停时动态凹效用的最小罚项可表为 Girsanov 核的积分泛函；截断核空间得到单调递增的 Lipschitz 生成元序列与递减的共轭被积函数。
    next_read: 读命题 9(ii)–(v)，再回本文式（4.9）核对两个上确界的交换。
  - target_paper: fan-hu-tang-2026
    target_result: fht2026-thm3-2-i
    role: proof
    cited_at: 引理 2.6 和书目，文献 [FHT26]
    target_location: arXiv:2404.14059v3，定理 3.2(i)
    evidence: original
    explanation: 前作在假设 (A0)–(A1) 下建立凸二次 BSDE 的动态凹效用对偶表示与最优测度可达性；本文取 $f=g^*$ 并作效用–风险符号转换。
    next_read: 核对原文中的最优核条件，再看本文如何将对偶集由有限罚项测度扩至全部等价测度 $\mathcal Q_{s,t}$。
  - target_paper: bensaid-dumitrescu-matoussi-sabbagh-2026
    role: proof
    cited_at: 推论 5.2 和书目，文献 [BDMS26]
    target_location: arXiv:2604.11382v2，定理 3.2 和注 3.2
    evidence: original
    explanation: 前作证明分布不变 BSDE 的生成元必具确定性形式 $k(y)|z|^2$；本文结合现金可加性将系数 $k$ 收紧为常数。
    next_read: 先看注 3.2 对严格单调性、局部性与条件保常性的要求，再回本文核对验证。
  - target_paper: ferrari-laeven-rosazza-gianin-zullino-2026-cocycle
    target_result: flrgz2026c-thm3-14
    role: proof
    cited_at: 推论 5.1 和书目，文献 [FLRGZ26b]
    target_location: arXiv:2611.34192v2，定理 3.14(b)
    evidence: original
    explanation: 对 $L^p$（$1\le p<\infty$）上的局部、凸、现金次可加且归一化的动态风险度量，时间一致性等价于最小罚项的下确界余循环（infimal cocycle）条件，且下确界可达。
    next_read: 先看前作定理 3.14(b)，再回本文核对罚项为何只需在有界头寸上测试。
  - target_paper: briand-hu-2008
    target_result: bh2008-cor6
    role: comparison
    cited_at: 引理 2.6 前、注 4.11、书目 [BH08]
    target_location: arXiv:math/0703423v1 (A.2)、推论 6
    evidence: original
    explanation: 前作给定凸二次生成元，在任意阶指数矩条件下证明无界终端 BSDE 的适定性；本文定理 4.10 则从 $L^\infty$ 上的货币型接受族反求二次凸生成元。
    next_read: 对比两文的输入方向与唯一性对象，再读本文注 4.11 关于一般分层二次逆向刻画的障碍。
summary: 给定各风险水平下的接受集，何时能由同一条 BSDE 诱导动态风险度量并唯一恢复生成元？本文以层分解刻画时间一致性，并分别通过集合型 Lipschitz 支配与全期熵接受集包含刻画 Lipschitz 与凸二次生成元。
publish: true
---

## 快速导读

在风险管理与监管压力测试中，往往只直接给定「哪些金融头寸可接受」，而未先给出风险度量的解析表达式。当无风险利率不确定时，现金可加性失效，仅凭零水平接受集无法决定不同风险水平下的资本要求。本文保留全部水平的分层接受族 $A^\bullet=(A^m_{s,t})$，直接从接受集公理出发，刻画何时存在唯一的 BSDE 生成元 $g$ 统一诱导所有区间 $[s,t]$ 上的动态风险度量与接受集。

推荐先读图 1 把握全貌，再读命题 3.4（层分解与时间一致性）和定理 3.12（Lipschitz BSDE 刻画）。读完应能解释：跨期层分解中为何出现负号 $-n$，以及缺少水平右连续性或闭性时为何仍能恢复风险度量却未必恢复原接受集。

## 记号与方程

固定有限期限 $T>0$ 及概率空间 $(\Omega,\mathcal F,P)$ 上满足通常条件的 $d$ 维布朗运动增广自然滤过 $\mathbb F=(\mathcal F_t)_{t\in[0,T]}$（$\mathcal F_0$ 平凡）。令 $X\in L^p(\mathcal F_t)$ 表示到期净头寸（正值表示收益），$m\in L^p(\mathcal F_s)$ 表示时刻 $s$ 的风险水平。对分层接受族 $A^\bullet$，式（2.1）定义诱导动态风险泛函：

$$
\rho^{A^\bullet}_{s,t}(X):=\operatorname*{ess\,inf}\{m\in L^p(\mathcal F_s):X\in A^m_{s,t}\}.
$$

在现金可加情形（货币型接受族 $A=(A_{s,t})$），各层由平移给出 $A^m_{s,t}=A_{s,t}-m$，上式退化为求使 $X+m\in A_{s,t}$ 成立的最小 $\mathcal F_s$-可测现金 $m$。目标是刻画何时存在统一的可预测生成元 $g$，使得对任意 $0\le s\le t\le T$ 与 $X\in L^p(\mathcal F_t)$ 均有 $\rho_{s,t}(X)=Y_s$，其中 $(Y,Z)$ 满足式（2.5）的标量 BSDE：

$$
Y_r=-X+\int_r^t g(v,Y_v,Z_v)\,dv-\int_r^t Z_v\cdot dW_v,\qquad r\in[0,t].
$$

此处值过程 $Y$ 连续适应，扩散敞口 $Z$ 可预测，满足 $\int_0^t(|Z_v|^2+|g(v,Y_v,Z_v)|)\,dv<\infty$ $P$-a.s.。规定 BSDE 在 $L^p$ 中适定是指存在唯一解满足 $\sup_{r\le t}|Y_r|\in L^p$（即 $Y\in\mathcal S^p$）；生成元在 $P\otimes dt$-a.e. 意义下识别。

## 前序工作与问题定位

- **从风险度量到生成元（Peng 2005）**：将问题拆为两段。Peng（2005）定理 3.1 从 $L^2$ 上已假定适定、单调、时间一致且受控的非线性评价出发导出 Lipschitz 生成元；本文直接从接受集公理出发，用集合加法支配导出适定性与受控条件、用层分解导出时间一致性，再衔接至 Peng 的表示定理。
- **短时极限识别生成元（Jiang 2008）**：Jiang（2008）引理 2.1 通过短时仿射布朗终值的差商极限恢复 $g$。本文据此证明生成元唯一性并刻画其结构性质，附录 C 用它显式算出两个应用模型的生成元（注意终端需取头寸负值 $-X$）。
- **停时凹效用的罚项表示（Delbaen–Peng–Rosazza Gianin 2010）**：前作对停时族给出最小罚项的 Girsanov 核积分表示；本文的接受族仅在确定时刻定义，故在引理 4.5 与附录 B 补证了 càdlàg 修正与停时延拓。
- **与给定生成元的二次 BSDE 适定性对照（Briand–Hu 2008）**：已收录的 Briand–Hu（2008）推论 6 解决「给定凸二次生成元时的无界终端适定性」，而本文定理 4.10 解决「从 $L^\infty$ 接受族反求凸二次生成元」的逆问题；注 4.11 进一步对比了含状态变量 $y$ 的分层二次情形。

## 主结果与假设比较

表 1 与定义 2.3 汇总了全部接受集公理。两类正则性均包含归一化与局部性：分层接受族还需水平右连续性 $(S^\bullet_{\mathrm{lrc}})$ 与层分解 $(S^\bullet_{\mathrm{dec}})$；货币型接受族还需闭性 $(S_{\mathrm{cl}})$（$p<\infty$ 时为 $L^p$ 范数闭，$p=\infty$ 时为 $\sigma(L^\infty,L^1)$-闭）与集合和分解 $(S_{\mathrm{dec}})$。

| 结果与定位 | 输入前提与额外公理 | 主要结论 | 唯一性与适用边界 |
| --- | --- | --- | --- |
| 定理 3.12 | 正则分层族，$1<p\le\infty$，分层 Lipschitz 支配 $(S^\bullet_{\mathrm{Lip}})$ | 当且仅当由 $\mu$-Lipschitz 生成元 $g(t,y,z)$ 诱导，同时恢复 $\rho$ 与各层 $A^m_{s,t}$ | 生成元在 $P\otimes dt$-a.e. 下唯一；解满足 $Y\in\mathcal S^p$ |
| 定理 4.7 | 正则货币型族，$1<p\le\infty$，货币型 Lipschitz 支配 $(S_{\mathrm{Lip}})$ | 诱导唯一与 $y$ 无关的 $\mu$-Lipschitz 生成元 $g(t,z)$ | 生成元唯一；反向正则性需 $p<\infty$ 或 $g$ 凸 |
| 定理 4.10 | $L^\infty$ 正则货币型族，$(S_{\mathrm{mon}})$、$(S_{\mathrm{cx}})$、$(S_{\mathrm{exp}})$ 与全期熵界 $(S_{\mathrm{quad}})$ | 当且仅当由凸二次生成元 $0\le g(t,z)\le\frac\gamma2\vert z\vert^2$ 诱导，可取 $g=f^*$ | 给定 $g$ 后引理 2.6 保证 $Y$ 有界解唯一；定理未单列 $g$ 的唯一性 |
| Briand–Hu 推论 6，前作 | 给定关于 $z$ 凸、关于 $y$ Lipschitz 的二次生成元，终端与包络积分具任意阶指数矩 | 允许无界终端的存在唯一性 | 解类 $Y\in\mathcal E$、$Z\in\bigcap_{p\ge1} M^p$ 中唯一 |

**缺少边界闭性条件时**：推论 3.13与推论 4.8表明，去掉水平右连续性或闭性后仍可唯一恢复诱导风险 $\rho=\rho^g$，但一般仅有 $A^\bullet\subseteq A^{\bullet,g}$ 或 $A\subseteq A^g$；其中货币型情形在 $p<\infty$ 时 $A^g$ 恰为 $A$ 的 $L^p$-闭包。

## 证明路线与关键推导

### 第一步：由层分解导出时间一致性

先假定各层恰为诱导风险的次水平集 $A^m_{s,t}=\{X:\rho_{s,t}(X)\le m\}$。层分解公理 $(S^\bullet_{\mathrm{dec}})$ 写为

$$
A^m_{s,t}=\bigcup_{n\in A^m_{s,u}} A^{-n}_{u,t}.
$$

先停下来想一想：若右端存在某个见证 $n\in A^m_{s,u}$ 使 $X\in A^{-n}_{u,t}$，如何将其替换为只依赖后段风险的规范选择，而这一步究竟用到了哪条单调性？

<details>
<summary>展开推导，核对头寸单调性的作用</summary>

由 $X\in A^{-n}_{u,t}$ 得 $\rho_{u,t}(X)\le -n$，即 $-\rho_{u,t}(X)\ge n$。利用头寸单调性 $(S^\bullet_{\mathrm{mon}})$（$A^m_{s,u}+L^p_+(\mathcal F_u)\subseteq A^m_{s,u}$），可得 $-\rho_{u,t}(X)\in A^m_{s,u}$。反之，取 $n=-\rho_{u,t}(X)$，由次水平集含边界直接有 $X\in A^{-n}_{u,t}$。于是 $X\in A^m_{s,t}\iff -\rho_{u,t}(X)\in A^m_{s,u}$，两边对 $m$ 取本质下确界即得递归性：

$$
\rho_{s,t}(X)=\rho_{s,u}(-\rho_{u,t}(X)).
$$

若未假定水平右连续性，则如推论 3.13那样取递减列 $m_k\downarrow\rho_{u,t}(X)$，并用 Lipschitz 支配控制截断误差 $e_k=\rho^{\bullet,\mu}_{s,u}(-(m_k-\rho_{u,t}(X)))$。整个推导不依赖条件保常性，例 3.5（贴现条件期望）即为例证。

</details>

### 第二步：由集合支配转到 $L^2$ 空间并衔接 Peng–Jiang 路线

令 $b=\rho^{\bullet,\mu}_{s,t}(X-X^\prime)$，其中基准生成元为 $g^{\bullet,\mu}(y,z)=\mu(|y|+|z|)$。对任意使 $X^\prime\in A^m_{s,t}$ 的水平 $m$，由集合支配 $(S^\bullet_{\mathrm{Lip}})$ 得

$$
X=X^\prime+(X-X^\prime)\in A^m_{s,t}+A^{b,\mu}_{s,t}\subseteq A^{m+b}_{s,t}.
$$

对 $m$ 取本质下确界即得受控条件 `(Dom)`（式 3.3），交换 $X,X^\prime$ 得双侧估计（式 3.4）。引理 3.14 据此在 $p<2$ 时将 $\rho$ 限制到 $L^2$、在 $p>2$ 时由稠密性唯一延拓为 $L^2$-连续评价 $\bar\rho$；随后调用 Peng（2005）定理 3.1 得到生成元 $g$，用 Jiang（2008）短时差商极限确定 $g$ 的唯一性与结构性质，最后回传至原 $L^p$ 空间。

### 第三步：二次增长情形改走最小罚项与凸共轭路线

命题 4.4 经停时延拓（引理 4.5）调用 Delbaen–Peng–Rosazza Gianin（2010），将 $L^\infty$ 最小罚项表示为 Girsanov 核的积分 $c^A_{s,t}(Q)=E_Q[\int_s^t f(v,q_v)\,dv\mid\mathcal F_s]$。引理 4.9 证明只需检验全期熵接受集包含 $A^\gamma_{0,T}\subseteq A_{0,T}$：接受集越大则支撑函数越大，对全部有界可预测核测试积分不等式（式 4.8）并结合可测选择定理，可在与 $q$ 无关的统一 $P\otimes dt$-零测集外得到逐点下界，再对 $q$ 取 Fenchel 凸共轭即反转不等号：

$$
f(v,q)\ge\frac{|q|^2}{2\gamma}
\quad\Longrightarrow\quad
0\le g(v,z)=f^*(v,z)\le\frac{\gamma}{2}|z|^2.
$$

由可数上确界（式 4.9）构造可预测版本 $g^A$，再借引理 2.6 的对偶表示识别 $\rho^A=\rho^{g^A}$。若允许状态变量 $y$（如随机折现），同一子概率密度对应多组折现率与 Girsanov 核 $(\beta,q)$，注 4.11 将分层二次逆向刻画留作开放问题。

## 金融模型与反例

| 模型 / 反例 | 接受规则 | 对应结果 | 金融与 BSDE 含义 |
| --- | --- | --- | --- |
| 利率走廊压力测试（例 5.8） | 在所有允许短率 $\beta\in[r,R]$ 与 Girsanov 核 $\vert q\vert\le\kappa$ 情景下覆盖折现损失 | 定理 3.12，式（5.10） | 恢复分段线性生成元 $Ry^--ry^++\kappa\vert z\vert$：正资本按低利率 $r$ 计息，负资本按高利率 $R$ 融资 |
| 批准基准切换规则（例 5.9） | 存在有限次切换基准策略使剩余误差属 $A^\mu_{s,t}$ | 推论 4.8，式（5.11） | 有限 Itô 基准下 $g(v,z)=\min_i\{a^i_v+\mu\vert z+b^i_v\vert\}$；单条 BSDE 给出下确界，但未必存在最优有限切换策略 |
| 动态 $\operatorname{VaR}_\alpha$ 与 $\operatorname{CVaR}_\alpha$ | 固定尾概率 $\alpha\in(0,1)$ 逐区间评估 | 命题 5.4、定理 5.5 | 二者均破坏集合和分解；在连续鞅滤过下，任何控制动态 $\operatorname{VaR}_\alpha$（或 $\operatorname{CVaR}_\alpha$）的归一化、现金可加、时间一致动态风险度量必退化为条件最坏损失 |

两个构造示例的 BSDE 终值均为 $-X$，完整推导见附录 C。此外，推论 5.1 建立了层分解与罚项下确界余循环条件的等价性；第 5.2 节由生成元直接读出金融恢复速率 $\dot\rho_t(X)=-E[g(t,Y_t,Z_t)]$（对几乎所有 $t$）；推论 5.2 刻画了分布不变接受族（仅剩条件期望与熵风险度量）。

## 自测与回读

<details>
<summary>只知道零水平接受集，何时足以恢复其他风险水平？</summary>

仅当风险度量满足现金可加性时，各层才由平移决定 $A^m_{s,t}=A_{s,t}-m$。若折现率非零，当期增加单位现金未必等额降低资本要求，必须保留整族分层接受集。回读式（2.3）与例 3.5。

</details>

<details>
<summary>为什么有界头寸空间不能直接代入短时布朗增量公式？</summary>

当 $z\ne0$ 时，仿射布朗增量 $z\cdot(W_{t+\varepsilon}-W_t)$ 一般不属于 $L^\infty(\mathcal F_{t+\varepsilon})$。需先由引理 3.14 连续延拓至 $L^2$ 得到 $\bar\rho$，再按式（3.5）取 $L^q$（$1\le q<2$）极限。

</details>

<details>
<summary>附加分布不变性后，Lipschitz 与凸二次货币型族各剩下哪些风险度量？</summary>

在推论 5.2 条件下，分布不变性将货币型生成元限制为确定性二次形式 $k|z|^2$。全局 Lipschitz 性迫使 $k=0$（仅剩条件期望 $A^E$）；凸二次情形还允许 $0<2k\le\gamma$ 的熵风险接受族 $A^{2k}$。回读。

</details>

## 最短补读与待核对问题

若只补读一篇前序文献，先读 Peng（2005）原文中的受控条件 `(A5)` 与定理 3.1，再回到本文第 2 步逐项对照验证；若关注二次 BSDE 路线，则从引理 4.9 逆向回查命题 4.4 与 [DPRG10] 的截断核构造。

本页依据 2026 年 11 月 26 日的 arXiv v1 预印本（未列期刊 DOI）。[DPRG10] 预印本与期刊版定理编号存在差异，期刊版条目对应待核；注 4.11 中含状态变量 $y$ 的一般分层二次 BSDE 逆向刻画本文尚未证明。
