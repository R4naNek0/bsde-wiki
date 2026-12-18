---
id: short-time-driver-recovery
kind: technique
title: 短时仿射布朗终值识别 BSDE 生成元
summary: 以短区间上的仿射布朗增量头寸作测试，借 Jiang 短时差商极限在 $L^q$ 意义下恢复生成元并确立唯一性。
topics:
  - lipschitz-bsde
  - dynamic-risk-measures
  - acceptance-sets
related_papers:
  - ferrari-laeven-rosazza-gianin-zullino-2026
related_results:
  - flrgz2026-thm3-12-limit
  - flrgz2026-lemma3-14
  - flrgz2026-thm4-7
  - flrgz2026-cor4-8
publish: true
---

## 要解决的问题

已知动态风险度量 $\rho_{s,t}$ 由 Lipschitz BSDE 诱导时，如何从 $\rho$（或接受集）直接显式读出生成元 $g(t,y,z)$，并证明其在 $P\otimes dt$-a.e. 意义下唯一？对应式（3.5）与式（3.7）。

## 关键操作

1. **构造短时仿射测试头寸**：固定 $(y,z)\in\mathbb R\times\mathbb R^d$ 与短区间 $[t,t+\varepsilon]$，取头寸 $X=-y-z\cdot\Delta_\varepsilon W_t$（$\Delta_\varepsilon W_t:=W_{t+\varepsilon}-W_t$），使 BSDE 终值 $-X=y+z\cdot\Delta_\varepsilon W_t$。
2. **形成短时差商**：从接受族读出风险水平 $\rho_{t,t+\varepsilon}(-y-z\cdot\Delta_\varepsilon W_t)$，减去 $y$ 后除以步长 $\varepsilon$。
3. **取 $L^q$ 极限并按稠密性统一版本**：由 Jiang（2008）引理 2.1，对任意 $q\in[1,2)$ 与几乎所有 $t\in[0,T)$，该差商在 $L^q$ 中收敛到 $g(t,y,z)$。在 $(y,z)$ 的可数稠密集上取交并结合 Lipschitz 连续性，即在统一 $P\otimes dt$-零测集外唯一确定生成元，也可逐项读出凸性、星形性、单调性等结构性质。

## 依赖条件与适用范围

需先有 Lipschitz BSDE 表示（$1<p<\infty$）。当原空间为 $L^\infty$ 时，因 $z\cdot\Delta_\varepsilon W_t\notin L^\infty$（$z\ne0$），须先经引理 3.14 延拓至 $L^2$ 评价 $\bar\rho$ 再应用该公式。货币型情形（与 $y$ 无关）令 $y=0$ 即化为式（4.6）。

## 典型例子

附录 C 对利率走廊示例（例 5.8）取常值情景 $(\beta,q)$，得短时下界 $\rho_{t,t+\varepsilon}(-y-z\cdot\Delta_\varepsilon W_t)\ge e^{-\beta\varepsilon}(y+\varepsilon q\cdot z)$；减 $y$ 除 $\varepsilon$ 令 $\varepsilon\downarrow0$ 得 $g(t,y,z)\ge-\beta y+q\cdot z$，再对情景取上确界即确定分段线性生成元。

## 失效边界

式（3.5）给出的是固定 $(y,z)$ 下的 $L^q$ 范数极限，并不保证样本路径逐点可微；对非 Lipschitz 的凸二次生成元，需改用原文中的最小罚项与凸共轭路线。
