---
id: generalized-entropic-bsvie
kind: application
title: 推广动态熵风险度量与多维倒向随机 Volterra 积分方程（BSVIE）
summary: 为将动态熵风险度量推广至仅具分数次指数矩 $\mathcal E^\alpha_\gamma$ 的重尾头寸并刻画多头寸耦合的时间不一致均衡风险，直接幂次变换会破坏平移不变性，须通过次二次 BSDE 与多维超线性 BSVIE 构造。
topics:
  - bsvie
  - dynamic-risk-measures
  - sub-quadratic-bsde
  - quadratic-bsde
  - exponential-moments
related_papers:
  - fan-wang-yong-2025
related_results:
  - fwy2025-thm3-3
  - fwy2025-thm4-2
  - fwy2025-lemma2-7
publish: true
---

## 模型与问题

经典动态熵风险度量 $\rho^1_t(\xi)=\frac1\gamma\log\mathbb E_t[e^{-\gamma\xi}]$ 仅定义在指数矩空间 $\mathcal E^1_\gamma$ 上，对应二次 BSDE 生成元 $\frac\gamma2|Z|^2$。若希望将定义域扩大至重尾空间 $\mathcal E^\alpha_\gamma=\{\xi\in L^1_{\mathcal F_T}:\sup_t\mathbb E_t[e^{\gamma|\xi|^\alpha}\mathbf 1_{\xi<0}]<\infty\}$（$\alpha\in(0,1)$），并进一步处理时间依赖头寸过程 $\psi(\cdot)$ 与多资产/多银行耦合风险，则需超越一维二次 BSDE。

## 化为 BSDE / BSVIE

- **直接奇幂公式失效**：令 $\xi^{\{\alpha\}}=(\xi^+)^\alpha-(\xi^-)^\alpha$，直接定义 $\rho^\alpha_t(\xi)=(\frac1\gamma\log\mathbb E_t[e^{-\gamma\xi^{\{\alpha\}}}])^{\{1/\alpha\}}$ 会破坏平移不变性。
- **次二次 BSDE 修正（Fan–Wang–Yong 2025 式 (1.9)）**：采用次二次增长生成元 $\frac\gamma\kappa|Z|^{\frac{2}{2-\alpha}}$（指数 $\frac{2}{2-\alpha}\in(1,2)$），在 $\mathcal E^\alpha_\gamma$ 上得到单调、平移不变且凸的推广动态熵风险度量。
- **多维均衡 BSVIE（式 (1.1)、(1.11)）**：当评估对象为多维 $\mathcal F_T$-可测头寸过程 $\psi(\cdot)$ 且各分量存在耦合时，化为多维超线性 BSVIE：
  $$Y(t)=\psi(t)+\int_t^T g(t,s,Y(s),Z(t,s))\,\mathrm{d}s-\int_t^T Z(t,s)\,\mathrm{d}W(s),\qquad t\in[0,T].$$

## 对应定理与结论

- 有界自由项且含非对角次二次耦合时，由 Fan–Wang–Yong（2025）定理 3.3 给出 $L^\infty\times\overline{\mathrm{BMO}}(\Delta^*[0,T])$ 中的唯一适应解。
- 无界自由项（具任意阶 $\lambda=\frac{2\delta}{1+\delta}$ 次指数矩）且生成元对角依赖 $z^i$、满足广义凸/凹性时，由定理 4.2 给出无界唯一适应解。
- 引言第 1 节亦以二次粗糙 Heston 模型（QRHM）说明前向/倒向 Volterra 方程在联合校准 SPX 与 VIX 期权及刻画 Zumbach 效应中的金融背景。

## 假设边界与符号陷阱

- 无界多维 BSVIE 目前仅解决对角 $z^i$ 情形（定理 4.2），允许非对角 $z^j$ 耦合的无界 BSVIE 仍为公开问题（注 4.3）。
- 原文式 (1.9) 印刷为 $+\int_t^T Z(s)\,\mathrm{d}W(s)$，与式 (1.1)/(1.7) 的 $-\int_t^T Z\,\mathrm{d}W(s)$ 差一负号（等价于 $Z\mapsto -Z$）。
