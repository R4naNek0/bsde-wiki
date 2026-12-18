---
id: exponential-transform
kind: technique
title: 指数变换与凸化：把二次增长变成线性漂移
summary: 用 P=e^{γY} 或 U=e^{γψ(t,|Y|)} 把二次 z 项 |Z|² 吸收进凸函数 H(P) 或线性 PDE，再以比较原理和 ODE 解得到显式先验界。
topics:
  - quadratic-bsde
  - exponential-transform
  - convexity
  - a-priori-bound
related_papers:
  - briand-hu-2006
  - briand-hu-2008
  - hu-imkeller-muller-2005
related_results:
  - bh2006-thm2
  - bh2006-thm7
  - bh2008-prop1
  - bh2008-cor4
  - bh2008-thm5
publish: true
---

## 要解决的问题

二次 BSDE 的生成元含 $\frac\gamma2|z|^2$。直接对 $Y$ 做 Itô 估计时，$Z$ 的二次项与未知的 $Z$ 混在一起，无法取期望控制；而对 $|Y|$ 用 Tanaka 又会遇到 $f$ 的符号问题。指数变换把「$z$ 的二次」变成「变换后过程的线性/凸漂移」，从而能使用比较定理与一维 ODE。

## 两条具体路线

### 1. 无界终端、线性 y 增长（BH2006 Theorem 2）

令 $P_t=e^{\gamma Y_t}$、$Q_t=\gamma P_t Z_t$。Itô 公式给出
$$
F(s,p,q)=\mathbf 1_{p>0}\Big(\gamma p f\Big(s,\frac{\ln p}{\gamma},\frac{q}{\gamma p}\Big)-\frac{|q|^2}{2p}\Big)\le\gamma\alpha p+\beta p\ln p=:H(p).
$$
二次项 $-\frac{|q|^2}{2p}$ 与 $f$ 的增长上界 $\frac\gamma2|z|^2$ 正好抵消，剩下凸函数 $H(p)$。若 $\xi$ 有界，比较定理给 $P_t\le\mathbb E(\varphi_t(\xi)\mid\mathcal F_t)$，其中 $\varphi$ 解 ODE
$$
\varphi_t=e^{\gamma z}+\int_t^T H(\varphi_s)\,ds.
$$
对 $-Y$ 做同样处理得到下界，于是有双边先验估计 (5)。无界终端通过截断 $\xi\wedge n$ 与局部化停时 $\tau_k$ 取极限。

### 2. 有界/一般增长、含 $\alpha(t)$（BH2008 Proposition 1）

对 $|Y|$ 用 Tanaka，取 $u(t,x)=e^{\gamma\psi(t,x)}$，其中 $\psi$ 满足线性 PDE $\psi_t-h\psi_x=0$，$h(t,x)=\alpha(t)+\beta x$。$\psi_x\ge1$、$\psi_{xx}\ge0$ 正好吸收符号项与二次项，得到
$$
|Y_t|\le\frac1\gamma\log\mathbb E\Big[\exp\Big(\gamma e^{\beta(T-t)}|\xi|+\gamma\int_t^T\alpha(r)e^{\beta(r-t)}dr\Big)\,\Big|\,\mathcal F_t\Big].
$$
这条路线不要求 $z\mapsto f$ 凸，但要求解本身满足一个 (D) 类可积性条件；在 (A.1) 与单个指数矩下可通过截断逼近（Proposition 3）得到解。

### 3. y 超线性增长（BH2006 Theorem 7）

把 $H(p)=\gamma p h(\ln p/\gamma)$ 在 $p<p_0$ 处用常数 $c$ 压平，得到凸函数 $H$ 且 $H(0)=0$；解 $\varphi_t=e^{\gamma\Theta^{-1}(T-t+\Theta(z))}$，其中 $\Theta(x)=\int_{-\infty}^x du/\theta(u)$。这保留了同一套比较论证，只是 ODE 的解由显式指数换成 $\Theta^{-1}$。

## 什么时候想到它

- 生成元关于 $z$ 二次增长，且想得到 $Y$ 的逐点/指数上界或比较定理。
- 终端无界但有指数矩：先用截断把终端变有界，再靠先验界让截断参数消失。
- 注意：凸性可以省（BH2008 Prop 1），但代价是要求解的可积性条件或 $y$ 单调性；不同路线不能混用条件。

## 关联条目

- 存在性：[[results/bh2006-thm2]]、[[results/bh2006-thm7]]、[[results/bh2008-prop3]]
- 先验界与可积性：[[results/bh2008-prop1]]、[[results/bh2008-cor4]]
- 比较/唯一性：[[results/bh2008-thm5]]、[[results/bh2008-cor6]]
- 非凸生成元的另类路线：[[results/him2005-thm7]]
