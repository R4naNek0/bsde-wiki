---
id: truncation-localization
kind: technique
title: 截断—局部化—单调极限：从有界终端回收无界终端
summary: 先把终端与生成元截断成有界问题，用 Kobylanski 有界理论取最小解；再用独立于截断的先验界与停时局部化，通过单调极限拼回无界问题的解。
topics:
  - quadratic-bsde
  - unbounded-terminal
  - localization
  - monotone-limit
related_papers:
  - briand-hu-2006
  - briand-hu-2008
related_results:
  - bh2006-thm2
  - bh2006-thm7
  - bh2008-prop3
  - bh2008-prop7
publish: true
---

## 为什么不能直接取极限

无界终端 $\xi$ 时，二次 BSDE 的标准有界终端理论（Kobylanski 2000，Theorem 2.3）不能直接用。把 $\xi$ 换成 $\xi\wedge n$ 后每个 $n$ 都有有界解 $(Y^n,Z^n)$，但需要回答两件事：

1. $Y^n$ 是否随 $n$ 单调、是否有与 $n$ 无关的上界；
2. 取 $n\to\infty$ 时 $Z^n$ 的收敛与解类能否保住。

## 三步配方

### 第一步：截断与有界解

- 终端：$\xi^n=\xi\wedge n$（BH2006）或用 $\xi$ 本身配合截断生成元与停时（BH2008 Prop 3）。
- 生成元：把 $\alpha$ 或 $h$ 截断，保留 $\frac\gamma2|z|^2$ 的二次增长；验证满足 Kobylanski [11, Thm 2.3] 的条件（连续、二次增长，终端有界）。
- 得最小有界解 $(Y^n,Z^n)$。

### 第二步：先验界提供一致控制

BH2006 Theorem 2 用指数变换得到
$$
-\frac1\gamma\ln\mathbb E(\varphi_t(-\xi)\mid\mathcal F_t)\le Y^n_t\le\frac1\gamma\ln\mathbb E(\varphi_t(\xi)\mid\mathcal F_t)=:X_t.
$$
$X_t$ 不依赖 $n$，且由 (H2) 可积。于是可令停时 $\tau_k=\inf\{t:X_t\ge k\}\wedge T$，在 $[0,\tau_k]$ 上 $Y^n$ 一致有界，单调性成立。

BH2008 Prop 3 的对应物是 (5) 中的指数条件期望上界：$X_t=\frac1\gamma\log\mathbb E[\exp(\gamma e^{\beta(T-t)}|\xi|+\gamma\int_t^T\alpha(r)e^{\beta(r-t)}dr)\mid\mathcal F_t]$，在单个指数矩条件下可积。

### 第三步：单调极限与拼接

- 对固定 $k$，用 [Kob00] 的单调极限版本令 $n\to\infty$ 得 $[0,\tau_k]$ 上的解；
- 再令 $k\to\infty$，用 $X<\infty$ a.s. 拼出 $[0,T]$ 上的解；
- 解类 $Y\in\mathcal E$、$Z\in M^p$ 需要额外指数矩（Corollary 4）或 $e^{\gamma|Y|}\in S^p$（BH2006 Theorem 2 的 (H3) 给出 $Z\in M^2$）。

## 常见陷阱

- 先验界必须**独立于截断参数 $n$**，否则第二步无法给出一致控制。
- 单调性方向要对：$\xi^n$ 递增时取最小解，才能用单调收敛；若用 $\xi^n=\xi\vee(-n)$ 要同时处理下界。
- 局部化停时 $\tau_k$ 之后的拼接需要 $\bigcup_k\{\tau_k=T\}$ 满测度，即 $X_t<\infty$ a.s.，这正由终端/驱动项的指数矩提供。
- BH2008 的截断是作用在 $\alpha$ 与停时 $\sigma_n=\{\int_0^t\alpha\ge n\}\wedge T$ 上，不是简单截断 $\xi$；因为 (A.1) 允许 $y$ 方向一般增长 $\phi$，单纯截断 $\xi$ 不足以控制 $\phi$。
