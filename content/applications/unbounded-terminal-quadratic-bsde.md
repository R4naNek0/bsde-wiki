---
id: unbounded-terminal-quadratic-bsde
kind: application
title: 无界终端二次 BSDE：指数效用的负债与风险敏感控制
summary: BH2006/2008 的无界终端二次 BSDE 适用于指数效用下负债仅具指数矩、或风险敏感控制的场景；BH2008 凸性条件给出比较与唯一性，便于做稳健性/单调比较。
topics:
  - quadratic-bsde
  - unbounded-terminal
  - exponential-utility
  - risk-sensitive-control
related_papers:
  - briand-hu-2006
  - briand-hu-2008
  - hu-imkeller-muller-2005
related_results:
  - bh2006-thm2
  - bh2008-cor6
  - bh2008-prop3
  - bh2008-prop7
publish: true
---

## 金融对应（方法相似，部分为待探索联系）

指数效用 $\mathbb E[-\exp(-\alpha(\cdot))]$ 的随机控制/效用最大化常导出二次 BSDE 或指数变换后的线性 BSDE。HIM2005 处理有界负债 $F$ 的约束交易；当负债 $F$ 本身无界（如无界赔付、重尾风险），但具有指数矩时，就需要 BH2006/BH2008 的无界终端二次 BSDE。

**已核对**：HIM2005 的 Theorem 7 使用有界 $F$，并调用 Kobylanski 有界终端理论。**待探索**：把 HIM 的金融模型与 BH2008 的 (A.2) 唯一性结合，需先检查生成元凸性；HIM 的 $-\operatorname{dist}^2$ 在非凸约束下不满足 (A.2)(i)，因此不能直接替换。

## 条件—结论对照

| 场景 | 适用结果 | 需要什么 |
| --- | --- | --- |
| 终端无界但只有一阶指数矩，先证存在 | BH2006 Theorem 2 | (H1)+(H2)；若还要 $Z\in M^2$ 加 (H3) |
| 终端无界、要比较与唯一 | BH2008 Corollary 6 | 生成元关于 $z$ 凸、关于 $y$ Lipschitz、任意阶指数矩 |
| 终端无界、$y$ 方向非 Lipschitz 但单调 | BH2008 Proposition 3 | (A.1) + 单个指数矩；只给存在 |
| 模型参数/终端扰动下的稳定性 | BH2008 Proposition 7 | (A.2) + 一致任意阶指数矩 (13) + 逐点收敛 |

## 典型使用步骤

1. 判断终端 $\xi$（负债、控制问题的终端代价）是否有指数矩：一阶 $\mathbb E[e^{\lambda|\xi|}]<\infty$ 还是有任意阶？
2. 判断生成元对 $(y,z)$ 的结构：关于 $y$ 是 Lipschitz 还是仅单调 + 一般增长 $\phi(|y|)$？关于 $z$ 是否凸？
3. 选结果并核对全局条件（系数的指数矩条件、$\alpha(s)$ 的可积性、维数——本文结果均为一维 $Y$）。
4. 若需要最优策略或数值计算，再补 $Z$ 的可积性/稳定性；若只做定价或比较，先看 $Y$ 的界与比较结论。

## 与 HIM 的对照提醒

- 正负号约定：HIM 的 BSDE 写成 $Y_t=F-\int_t^T Z_s dW_s-\int_t^T f(s,Z_s)ds$；BH2006/2008 写成 $Y_t=\xi+\int_t^T f(s,Y_s,Z_s)ds-\int_t^T Z_s dB_s$。合并阅读时注意 $f$ 的符号。
- HIM 的 $f$ 含 $\operatorname{dist}^2(\cdot,C_t)$ 的负项，$C_t$ 非凸时不凸；BH2008 的比较/唯一性不能直接套，需改用 BMO+Girsanov。
