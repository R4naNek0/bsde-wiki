---
id: han-wang-wang-xia-2026
kind: paper
title: Cash-subadditive risk measures without quasi-convexity
title_zh: 无拟凸性的现金次可加风险度量
short_title: Han–Wang–Wang–Xia 2026
authors:
  - Xia Han
  - Qiuqi Wang
  - Ruodu Wang
  - Jianming Xia
year: 2026
doi: 10.1287/moor.2022.0312
version: 作者 LaTeX 源稿；已发表于 Math. Oper. Res. 51(2) (2026)。DOI：10.1287/moor.2022.0312。
venue: Mathematics of Operations Research 51(2) (2026) 1205–1226
source_url: https://doi.org/10.1287/moor.2022.0312
topics:
  - cash-subadditive
  - quasi-star-shaped
  - lambda-var
  - law-invariance
  - dual-representation
  - financial-economics
results:
  - hwwx2026-thm3-1
  - hwwx2026-prop3-2
  - hwwx2026-thm4-1
  - hwwx2026-prop4-1
  - hwwx2026-thm5-1
  - hwwx2026-thm5-2
relations:
  - target_paper: el-karoui-ravanelli-2009
    role: background
    cited_at: 第 1–2 节、例 2.2 与第 6 节；参考文献 [KR09]
    target_location: El Karoui–Ravanelli（2009），Math. Finance 19(4)
    evidence: citing_paper
    explanation: 前作引入利率模糊背景下的现金次可加风险度量并发展凸对偶表示；本文系统去掉凸性与拟凸性，建立下包络表示理论。
    next_read: 补读 [ER09] 后对照本文第 2–4 节关于非拟凸风险度量（如 $\Lambda\operatorname{VaR}$ 与 $\alpha$-MEU）的例子。
  - target_paper: ferrari-laeven-rosazza-gianin-zullino-2026-cocycle
    role: comparison
    cited_at: 由 Ferrari 等（2026，余循环稿）第 1 节以 [HWWX26] 引用
    target_location: Ferrari 等（2026，余循环稿）第 1–2 节
    evidence: original
    explanation: 本文专注静态 $L^\infty$ 空间上去掉拟凸性的现金次可加风险度量；Ferrari 等研究动态连续时间情形并指出动态递归复合需保留凸性。
    next_read: 注意两文符号完全相反：本文采用损失约定（$X>0$ 为损失，$\rho$ 单调增），Ferrari 等采用头寸约定（$X>0$ 为盈利，$\rho$ 单调减）。
summary: 针对不满足凸性甚至拟凸性的静态现金次可加风险度量，引入拟星形性与拟归一化公理，证明一般、拟星形以及二阶随机占优（SSD）一致的现金次可加风险度量分别精确表为相应拟凸现金次可加风险度量的逐点下包络，并给出 $\Lambda\operatorname{VaR}$ 的极大极小新表示。
publish: true
---

## 快速导读

- **研究的问题**：在存在利率不确定性或非凸资本规则时，许多实用风险度量（如 $\Lambda\operatorname{VaR}$、$\alpha$-MEU 贴现确定性等价、带可交易风险资产的风险度量、保险期望赔付）满足现金次可加性，但既不凸也不拟凸。如何在去掉拟凸性后建立结构表示理论？
- **主要结果**：
  1. 提出**拟星形性**（quasi-star-shapedness）与**拟归一化**（quasi-normalization），证明现金可加情形下成立的三组经典等价在现金次可加情形全部破裂（命题 3.2）。
  2. 给出递减 $\Lambda$ 下 $\Lambda\operatorname{VaR}$ 的极大极小/极小极大表示并证其拟星形（定理 3.1）。
  3. 建立三大下包络表示定理：一般现金次可加 $\iff$ 拟凸现金次可加风险度量的极小值（定理 4.1 及极小极大数值形式命题 4.1）；归一化拟星形现金次可加 $\iff$ 归一化拟凸现金次可加之极小值（定理 5.1）；二阶随机占优（SSD）一致现金次可加 $\iff$ 分布不变拟凸现金次可加之极小值（定理 5.2）。
- **关键假设**：静态概率空间 $(\Omega,\mathcal F,P)$（第 5.2 节与附录 A.2–A.4 需无原子性），域为 $\mathcal X=L^\infty(\Omega,\mathcal F,P)$。本文**不涉及动态风险度量与 BSDE**，属于静态风险度量公理化基础文献。
- **读完应能解释**：为何 $\Lambda\operatorname{VaR}$ 满足拟星形性却一般不满足星形性，以及下包络构造 $\rho_Z(X)=\rho(Z+\operatorname{ess\,sup}(X-Z))$ 如何保证每一支 $\rho_Z$ 都是拟凸且现金次可加的。

## 记号与方程

本文采用**损失符号约定**（$X\in\mathcal X=L^\infty$ 越大代表损失越重，与 Ferrari 等 2026 的头寸约定相反）：

- **单调性**：$X\le Y\implies\rho(X)\le\rho(Y)$。
- **现金次可加性（CS）**：$\rho(X+m)\le\rho(X)+m$（$\forall m\ge 0$），等价于 $L^\infty$ 上 $1$-利普希茨连续（注 2.1）。
- **归一化**：$\rho(t)=t$（$\forall t\in\mathbb R$，强于 $\rho(0)=0$）；**拟归一化**：仅要求对值域 $D_\rho:=\{\rho(X):X\in\mathcal X\}$ 中的 $t\in D_\rho$ 成立 $\rho(t)=t$。
- **拟星形性**：$\rho(\lambda X+(1-\lambda)t)\le\max\{\rho(X),\rho(t)\}$（$\forall X\in\mathcal X,\ t\in\mathbb R,\ \lambda\in[0,1]$）。
- **$\Lambda\operatorname{VaR}$**：对递减函数 $\Lambda:\mathbb R\to[0,1]$（非恒零），$\Lambda\operatorname{VaR}(X):=\inf\{x\in\mathbb R:P(X\le x)\ge\Lambda(x)\}$。

## 前序工作与问题定位

- **现金次可加拟凸理论（El Karoui–Ravanelli 2009、Cerreia-Vioglio 等 2011 [CMMM11]）**：前作假定凸性或拟凸性，给出对偶极小/极大表示 $\max_{Q\in\mathcal M_f}R(\mathbb E_Q[X],Q)$；本文借助定理 4.1 与 [CMMM11, Thm. 3.1] 对接，将其推广至无拟凸性的极小极大表示（命题 4.1）。
- **无凸性现金可加理论（Jia–Xia–Zhao 2020 [JXZ21]、Castagnoli 等 2022 [CCMTW21]、Mao–Wang 2020 [MW20]）**：前作分别刻画了一般货币型、星形货币型、SSD 一致货币型风险度量的下包络表示；本文是它们在现金次可加框架下的系统平行推广，并揭示在失去现金可加性后「星形」与「归一化」必须弱化为「拟星形」与「拟归一化」。

## 主结果与假设比较

| 结果与位置 | 输入类别 | 下包络构成族 $\mathcal C$ | 额外条件与货币型前作对照 |
| --- | --- | --- | --- |
| 定理 3.1（第 3.2 节） | 递减 $\Lambda$ 的 $\Lambda\operatorname{VaR}$ | $\inf_x\{\operatorname{VaR}_{\Lambda(x)}(X)\vee x\}=\sup_x\{\operatorname{VaR}_{\Lambda(x)}(X)\wedge x\}$ | 拟星形、拟归一化、CS，一般非星形、非拟凸 |
| 定理 4.1（第 4 节） | 一般 CS 风险度量 | 拟凸 CS 风险度量（$\rho_Z(X)=\rho(Z+\operatorname{ess\,sup}(X-Z))$） | 平行于 [JXZ21, Thm. 3.1]；附录命题 A.1 可直接还原 [JXZ21] |
| 定理 5.1（第 5.1 节） | 归一化（或拟归一化）拟星形 CS | 归一化（或拟归一化）拟凸 CS（经凸接受集 $\mathcal A^t_Z$ 诱导） | 平行于 [CCMTW21]；拟星形在下确界下封闭（引理 3.1） |
| 定理 5.2（第 5.2 节） | SSD 一致 CS（无原子空间） | 分布不变拟凸 CS（$\psi_Z(X)=\rho(Z+\sup_t(\operatorname{ES}_t(X)-\operatorname{ES}_t(Z)))$） | 平行于 [MW20, Thm. 3.3]；引理 5.2 去掉了 [CMMM11, Thm. 5.1] 的上连续性 |

## 证明路线与关键推导

核心构造思想是「按样本 $Z\in\mathcal X$ 构造紧贴 $\rho$ 上方的拟凸支承泛函，并在 $Z=X$ 处精确取到等号」：

1. **一般 CS 情形（引理 4.1 与定理 4.1）**：对每个 $Z\in\mathcal X$ 定义 $\rho_Z(X):=\rho(Z+\operatorname{ess\,sup}(X-Z))$。显然 $Z+\operatorname{ess\,sup}(X-Z)\ge X$ 故由单调性 $\rho_Z(X)\ge\rho(X)$，取 $Z=X$ 得等号。
2. **先停下来想一想**：为什么 $\rho_Z$ 自动同时满足拟凸性与现金次可加性，而完全不需要 $\rho$ 本身拟凸？

<details>
<summary>展开推导，核对上确界偏移构造的拟凸性与现金次可加性</summary>

对任意 $X,Y\in\mathcal X$ 与 $\lambda\in[0,1]$，由于 $\operatorname{ess\,sup}$ 满足次线性（从而凸），有
$$\operatorname{ess\,sup}\bigl(\lambda X+(1-\lambda)Y-Z\bigr)\le \max\bigl\{\operatorname{ess\,sup}(X-Z),\ \operatorname{ess\,sup}(Y-Z)\bigr\}.$$
再由标量函数 $m\mapsto\rho(Z+m)$ 单调不减，立即得 $\rho_Z(\lambda X+(1-\lambda)Y)\le\max\{\rho_Z(X),\rho_Z(Y)\}$（拟凸！）。而对 $c\ge 0$，$\operatorname{ess\,sup}(X+c-Z)=\operatorname{ess\,sup}(X-Z)+c$，直接由 $\rho$ 的现金次可加性即得 $\rho_Z(X+c)\le\rho_Z(X)+c$。

</details>

3. **拟星形情形（命题 5.1 与定理 5.1）**：不能直接沿用 $\rho_Z$（因其未必归一化）。作者改从分层接受集切入：取 $m_Z(t):=\sup\{m\in\mathbb R:\rho(Z+m)=t\}$，将单点 $Z+m_Z(t)$ 与常数 $t$ 连线段并向下闭合得凸集 $\mathcal A^t_Z:=\bigcup_{\lambda\in[0,1]}\{X:X\le\lambda(Z+m_Z(t))+(1-\lambda)t\}$，其诱导泛函 $\tilde\rho_Z(X):=\inf\{t:X\in\mathcal A^t_Z\}$ 自动满足归一化、拟凸性与 CS，且恰在 $Z=X$ 处夹逼出 $\rho(X)=\min_Z\tilde\rho_Z(X)$。
4. **SSD 一致情形（引理 5.2 与定理 5.2）**：将 $\operatorname{ess\,sup}(X-Z)$ 替换为 SSD 占优所需的最小平移 $\sup_{t\in[0,1]}(\operatorname{ES}_t(X)-\operatorname{ES}_t(Z))$，利用二阶随机占优的凸性与无原子空间上的 $L^\infty$-平均逼近（去掉了上连续性）完成构造。

## 金融例子与反例

- **$\Lambda\operatorname{VaR}$（例 2.1、定理 3.1、例 4.1、反例 A.1）**：由定理 3.1，投资组合约束 $\Lambda\operatorname{VaR}(X)\le z$ 恒等价于传统 $\operatorname{VaR}_{\Lambda(z)}(X)\le z$；例 4.1 给出显式相干风险度量下包络；反例 A.1 指出当 $\Lambda$ 递增时，$\Lambda\operatorname{VaR}$ 甚至可能丧失现金次可加性与拟星形性。
- **保险赔付与看跌期权（例 2.2）**：$1$-利普希茨递增函数 $f$ 诱导 $\mathbb E[f(X)]$ 与 $\mathbb E[X-f(X)]$；命题 3.3 证明 $\mathbb E[f(X)]$ 拟星形当且仅当 $f$ 凸。
- **带贴现模糊的 $\alpha$-MEU 确定性等价（例 2.3、命题 3.4、命题 A.4）**：一般既非现金可加也非拟凸，但对确定性贴现区间 $I\subseteq[0,1]$ 满足星形与拟星形性。
- **可交易风险资产风险度量（例 2.4、命题 3.5）**：$\rho_{\mathcal A,S}(X)=\inf\{m:X-\frac{m}{S_0}S_T\in\mathcal A\}$。

## 自测与回读

<details>
<summary>在现金次可加风险度量下，为什么「星形性」不再在逐点下确界下保持，而「拟星形性」可以？</summary>

星形性要求 $\rho(\lambda X)\le\lambda\rho(X)+(1-\lambda)\rho(0)$，取下确界时不同分支的 $\psi(0)$ 不同或非线性缩放导致不等式破裂；反例见注 3.2（$\Lambda(x)=\mathbf 1_{\{x\le 1\}}$ 给出 $\Lambda\operatorname{VaR}(x)=x\wedge 1$，为拟归一化星形 CS 度量之极小但自身非星形）。相反，拟星形性使用 $\max\{\rho(X),\rho(t)\}$ 与值域局部归一化，由引理 3.1 在下确界下严格封闭。回读第 3.2–3.3 节。

</details>

<details>
<summary>把本文定理用于 BSDE 动态风险度量（如 Ferrari 等 2026）时，必须先检查哪两项符号/公理差异？</summary>

第一，符号方向相反：本文 $X$ 为损失（$\rho$ 单调增，$\rho(X+m)\le\rho(X)+m$），而 Ferrari 等 $X$ 为收益头寸（$\rho$ 单调减，$\rho(X-k)\le\rho(X)+k$）。第二，本文归一化指 $\rho(t)=t$（对一切常数 $t\in\mathbb R$），而 Ferrari 等仅要求 $\rho_{s,t}(0)=0$（带正折现时 $\rho_{s,t}(-t)=e^{-r(t-s)}t\ne t$）。

</details>

## 最短补读与待核对问题

- **最短补读**：先读第 3.1–3.3 节（拟星形性、定理 3.1 与命题 3.2），再读第 4 节引理 4.1–定理 4.1 与第 5.1 节命题 5.1–定理 5.1。
- **待核对问题**：
  1. 当前源文件为作者 `.tex` 稿（`\date{\today}`）；*Math. Oper. Res.* 51(2) (2026) 1205–1226 及 DOI `10.1287/moor.2022.0312` 系据 Ferrari 等（2026，余循环稿）[HWWX26] 补录，正式期刊版的定理编号待对照发表版 PDF 核对。
  2. 原 `.tex` 命题 3.5（`prop:ex24`）充分性证明第 997 行写作 $-\rho_{\mathcal A,S}(t)S_T/S_0+t\in\mathcal A\cap\mathbb R$，当 $S_T$ 为随机变量时该量未必落在 $\mathbb R$ 中，待对照已发表 MOR 版本核查该处是否已修正。
  3. 原 `.tex` 定理 5.2 证明第 1627 行引用 `Lemma 5.2 (i)`，但引理 5.2 并无分项编号；参考文献 `KR09` 书目信息有误（实际起始页为 561）。
