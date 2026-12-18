---
id: benchmark-switching
kind: application
title: 相对批准基准的资本要求与切换型 BSDE
summary: 由有限次切换基准构成的货币型接受族经推论 4.8 表示为单条 BSDE；有限 Itô 基准下生成元为逐点最小。
topics:
  - dynamic-risk-measures
  - acceptance-sets
  - lipschitz-bsde
related_papers:
  - ferrari-laeven-rosazza-gianin-zullino-2026
related_results:
  - flrgz2026-cor4-8
  - flrgz2026-cor4-8-closure
  - flrgz2026-thm4-7
publish: true
---

## 模型与问题

例 5.9（原文）取 $p\in(1,\infty]$ 与 $\mu>0$。设 $\mathcal G$ 为一组经批准的基准盈亏过程，含零过程 $0\in\mathcal G$，增量属于 $L^p(\mathcal F_t)$ 且平均不亏（$E[G_t-G_s\mid\mathcal F_s]\ge0$）。代理人在有限个网格时点依当时信息作有限分区切换基准，记所有切换盈亏构成集合 $\mathcal H_{s,t}$。规定头寸在容差族 $A^\mu_{s,t}$（对应基准生成元 $\mu|z|$）意义下追上某切换策略即可接受：

$$
A_{s,t}:=\mathcal H_{s,t}+A^\mu_{s,t}=\{X\in L^p(\mathcal F_t):\exists H\in\mathcal H_{s,t},\ \rho^\mu_{s,t}(X-H)\le0\}.
$$

## 化为 BSDE

诱导风险为 $\rho^A_{s,t}(X)=\operatorname*{ess\,inf}_{H\in\mathcal H_{s,t}}\rho^\mu_{s,t}(X-H)$，终值取 $Y_t=-X$，方程形式为与 $y$ 无关的 BSDE $dY_v=-g(v,Z_v)\,dv+Z_v\cdot dW_v$。当 $p\in(1,\infty)$ 且基准由零过程与 $n$ 个 Itô 过程 $dG^i_v=a^i_v\,dv+b^i_v\cdot dW_v$（系数有界可预测，$a^i\ge0$，$a^0=b^0=0$）组成时，式（5.11）给出

$$
g(v,z)=\min_{0\le i\le n}\{a^i_v+\mu|z+b^i_v|\}.
$$

## 对应定理与验证步骤

- **绕开闭性直接建方程**：由于有限次切换集未必闭，本例不直接套用定理 4.7，而验证归一化、局部性、集合和分解、期望界与货币型 Lipschitz 支配 $(S_{\mathrm{Lip}})$ 后调用**推论 4.8**，立即得到唯一 $\mu$-Lipschitz 货币型生成元 $g\ge0$ 使 $\rho^A=\rho^g$（且 $p<\infty$ 时 $A^g=\overline A^{\,L^p}$）。
- **附录 C 的双侧识别**：对任一固定切换策略 $H$（跟踪指标 $I_u$）作位移 $(Y,Z)\mapsto(Y-H,Z-b^I)$，将 $\rho^\mu_{s,t}(X-H)$ 化为以 $g_I(u,z)=a^{I_u}_u+\mu|z+b^{I_u}_u|\ge\hat g(u,z)$ 为生成元的 BSDE，经比较定理得 $g\ge\hat g$；再在短区间 $[t,t+\varepsilon]$ 恒选单一基准 $G^i$ 并结合式（4.6）得 $g\le g_i$，从而 $g=\hat g$。

## 假设边界与符号陷阱

跟踪误差项为 $|z+b^i_v|$（注意加号来自终端取 $-X$ 的符号约定）。若基准均为鞅（$a^i\equiv0$），则 $g(v,z)=\mu\operatorname{dist}(z,\{-b^0_v,\dots,-b^n_v\})$，一般**非凸**，混合两个可接受头寸可能需要额外资本；仅当批准基准集 $\mathcal G$ 凸时由定理 4.7(iii) 恢复凸性。BSDE 给出的是切换下确界，一般并不保证存在达到该值的有限次切换策略。
