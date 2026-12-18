---
id: bmo-girsanov
kind: technique
title: BMO 鞅与 Girsanov：非凸二次生成元的唯一性路线
summary: 把两个解之差写成线性 BSDE，差商系数由解的线性增长控制；证明相关随机积分是 BMO 鞅，从而其随机指数可用于 Girsanov 换测度，消去漂移得唯一性。
topics:
  - bmo-martingales
  - girsanov
  - uniqueness
  - quadratic-bsde
  - nonconvex-constraints
related_papers:
  - hu-imkeller-muller-2005
related_results:
  - him2005-thm7
  - him2005-lemma11
  - him2005-lemma12
publish: true
---

## 背景

HIM2005 的生成元
$$
f(t,z)=-\frac\alpha2\operatorname{dist}^2\Big(z+\frac1\alpha\theta_t,C_t\Big)+z\theta_t+\frac1{2\alpha}|\theta_t|^2
$$
中的 $z\mapsto-\operatorname{dist}^2(z+\theta/\alpha,C_t)$ 在约束集 $C_t$ 非凸时不必是凸函数，因此不能套用 BH2008 的凸性比较/唯一性定理。HIM 改用 BMO 鞅 + Girsanov。

## 证明结构

1. **线性化差**：设 $(Y^1,Z^1)$、$(Y^2,Z^2)$ 为两解，则
   $$
   Y^1_t-Y^2_t=-\int_t^T(Z^1-Z^2)\,dW-\int_t^T\big(f(s,Z^1_s)-f(s,Z^2_s)\big)ds.
   $$
2. **差商与线性增长**：由距离函数 1-Lipschitz，
   $$
   |f(s,z_1)-f(s,z_2)|\le c_3(1+|z_1|+|z_2|)|z_1-z_2|=:\beta_s|z_1-z_2|.
   $$
   于是差方程成为带随机系数 $\beta_s$ 的线性 BSDE；关键是 $\beta_s$ 只由 $Z^1,Z^2$ 线性控制，而 $Z^i\in H^2$。
3. **BMO 性**：Lemma 12 先用 $(Y-k)^2$ 的 Itô 公式与 $f(t,z)\le z\theta+|θ|^2/(2α)$ 证明 $\int Z^i dW$ 是 BMO 鞅；再对任意停时 $\tau$，
   $$
   \mathbb E\Big[\int_\tau^T|p^*_s|^2ds\mid\mathcal F_\tau\Big]\le 8\mathbb E\Big[\int_\tau^T|Z_s|^2ds\mid\mathcal F_\tau\Big]+2Tk_2^2,
   $$
   得 $p^*$ 的 BMO 性。
4. **Girsanov**：因 $|Z^i|$ 的 BMO 控制，$\int\beta\,dW$ 也是 BMO 鞅，其随机指数 $\mathcal E(\int\beta\,dW)$ 是严格正一致可积鞅。令 $d\mathbb Q=\mathcal E(\int\beta\,dW)_T\,d\mathbb P$，则 $Y^1-Y^2$ 在 $\mathbb Q$ 下是有界终端 0 的局部鞅（因 $Y$ 有界，为鞅），故 $Y^1=Y^2$，再由 Itô 等距 $Z^1=Z^2$。

## 为什么不用凸性

凸性让差方程中的 $f(z_1)-f(z_2)$ 具有单调性，可直接用比较定理；非凸时没有单调性，只能把 $z$ 方向的差「线性化」为随机系数 $\beta_s$，再用 BMO 保证 Girsanov 密度足够好。这条路线的代价是需要 $F$ 有界（从而 $Y$ 有界、$Z\in H^2$、BMO 可控）。

## 与其它条目的连接

- 应用：[[results/him2005-thm7]]
- 技术前提：[[results/him2005-lemma11]]（可测投影）、[[results/him2005-lemma12]]（BMO）
- 对照路线：[[results/bh2008-cor6]]（凸性 + 比较 + 唯一性）
