---
id: exponential-utility-constrained-trading
kind: application
title: 指数效用最大化与闭（非凸）交易约束
summary: HIM2005：不完全市场、策略取值于闭但不一定凸的集合时，用 R_t^p=−exp(−α(X_t^p−Y_t)) 的上鞅/鞅性质构造最优策略，值函数由唯一的二次 BSDE 解决定。
topics:
  - utility-maximization
  - exponential-utility
  - incomplete-markets
  - constrained-trading
related_papers:
  - hu-imkeller-muller-2005
  - briand-hu-2008
related_results:
  - him2005-thm7
  - him2005-lemma11
  - him2005-lemma12
publish: true
---

## 问题怎么变成 BSDE

- 市场：$dS_t/S_t=\sigma_t(dW_t+\theta_tdt)$，无风险利率 0，$\sigma$ 一致椭圆；$\theta$ 为有界市场价格风险。
- 策略：$p_t=\pi_t\sigma_t\in C_t:=\widetilde C\sigma_t$，其中 $\widetilde C$ 是**闭**集（不要求凸）。
- 目标：$V(x)=\sup_{p\in\mathcal A}\mathbb E[-\exp(-\alpha(x+\int_0^T p_t(dW_t+\theta_tdt)-F))]$。
- 负债 $F$ 有界；$\alpha>0$。

## 核心构造

取 BSDE
$$
Y_t=F-\int_t^T Z_s\,dW_s-\int_t^T f(s,Z_s)\,ds,
$$
其中
$$
f(s,z)=-\frac\alpha2\operatorname{dist}^2\Big(z+\frac1\alpha\theta_s,C_s\Big)+z\theta_s+\frac1{2\alpha}|\theta_s|^2.
$$
对任意 $p\in\mathcal A$ 令 $R^p_t=-\exp(-\alpha(X^p_t-Y_t))$。Itô 公式 + 配方给出
$$
\frac{dR^p_t}{R^p_t}=-\alpha(p_t-Z_t)\cdot dW_t+\frac{\alpha^2}{2}\Big(|p_t-u_t|^2-\operatorname{dist}^2(u_t,C_t)\Big)dt,
$$
（$u_t=Z_t+\theta_t/\alpha$），括号内因子是 $|p-u|^2-\operatorname{dist}^2(u,C)\ge0$。由于 $R^p<0$，漂移 $\le0$，故 $R^p$ 为超鞅；当 $p^*_t\in\Pi_{C_t}(u_t)$ 时括号为 0，$R^{p^*}$ 为鞅。于是
$$
\mathbb E[-\exp(-\alpha(X^p_T-F))]\le R^p_0=-\exp(-\alpha(x-Y_0))=\mathbb E[-\exp(-\alpha(X^{p^*}_T-F))].
$$

## 为什么闭而不凸也能做

- 闭性保证距离 $\operatorname{dist}(u,C_t)$ 在 $C_t$ 中可达，所以 $\Pi_{C_t}(u)$ 非空；
- 非凸时 $\Pi_{C_t}(u)$ 可能多值，最优策略可能不唯一，但值函数只依赖 $(Y_0)$，BSDE 解唯一；
- 可测选择（Lemma 11）把逐点投影拼成可预测策略 $p^*$；BMO（Lemma 12）支持唯一性与允许性。

## 与 BH2008 的分工

HIM 的生成元当 $C_t$ 非凸时不满足 BH2008 的 (A.2)(i)（关于 $z$ 的凸性）。两条路线对照：

| | HIM2005 | BH2008 |
| --- | --- | --- |
| 终端 | 有界 $F$ | 无界，需指数矩 |
| 生成元 | 特殊形式（距离平方） | 一般凸二次增长 |
| 唯一性工具 | BMO + Girsanov | 凸性 + 比较定理 |
| 约束/应用 | 闭集（可非凸） | 一般理论 |

## 什么时候想到它

- 不完全市场、策略约束不是凸锥（如禁止卖空 + 持仓上限、非凸可交易集合）；
- 指数效用 + 有界负债，且想把值函数/最优策略刻画成 BSDE；
- 注意：若负债无界或约束随机且不可测，需要重新检查 HIM 的有界性/可测性前提。
