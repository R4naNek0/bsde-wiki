---
id: entropic-penalty-duality
kind: technique
title: 从全期熵接受集包含到生成元的二次上界
summary: 先将集合包含转为最小罚项不等式，再用可测选择在统一零测集外逐点化，最后经 Fenchel 凸共轭得到二次增长上界。
topics:
  - dynamic-risk-measures
  - acceptance-sets
  - quadratic-bsde
  - convex-generator
related_papers:
  - ferrari-laeven-rosazza-gianin-zullino-2026
related_results:
  - flrgz2026-prop4-4
  - flrgz2026-lemma4-9
  - flrgz2026-thm4-10
  - flrgz2026-lemma2-6
publish: true
---

## 要解决的问题

在 $L^\infty$ 上仅检验一次全期熵接受集包含 $A^\gamma_{0,T}\subseteq A_{0,T}$，如何推导出对几乎所有 $(\omega,v)$ 与全部 $z\in\mathbb R^d$ 成立的生成元二次增长界 $0\le g(v,z)\le\frac\gamma2|z|^2$？在正则性、单调性、凸性与期望界下，命题 4.4 先将最小罚项化为 Girsanov 核的积分表示，以下三步对应原文。

## 关键操作

1. **集合包含转为罚项下界**：由 $A^\gamma_{0,T}\subseteq A_{0,T}$，接受集越大其支撑函数越大，故对每个具有有界 Girsanov 核的等价测度 $Q\in\mathcal Q_{0,T}$ 均有 $c^A_{0,T}(Q)\ge c^\gamma_{0,T}(Q)=\frac{1}{2\gamma}E_Q[\int_0^T|q_v|^2\,dv]$（式 4.8）。
2. **可测选择实现统一零测集外的逐点化**：若违反集 $\Gamma=\{(\omega,v,q):f(\omega,v,q)<|q|^2/(2\gamma)\}$ 在 $\Omega\times[0,T]$ 上的投影具正 $P\otimes dt$-测度，则由可测选择定理取可预测核 $\tilde q$，截断到有界子集 $B_n=\{|\tilde q|\le n\}\cap\{f(v,\tilde q)<|\tilde q|^2/(2\gamma)\}$ 上并在集外置零（$q^n=\tilde q 1_{B_n}$）。因 $f(\cdot,0)=0$，集外对积分无贡献；由 Novikov 条件得等价测度 $Q^n\in\mathcal Q_{0,T}$，正测度的 $B_n$ 将导致式（4.8）出现严格负积分，矛盾。
3. **凸共轭反转不等号**：在统一可预测零测集 $N\in\mathcal P$ 外，对变量 $q$ 取 Fenchel 凸共轭并配方即得二次上界：

$$
0\le f^*(v,z)\le\sup_{q\in\mathbb R^d}\left\{q\cdot z-\frac{|q|^2}{2\gamma}\right\}=\frac{\gamma}{2}|z|^2.
$$

## 依赖条件与典型例子

上式右端在 $q=\gamma z$ 处取到；当 $f(v,q)=|q|^2/(2\gamma)$ 时，诱导的恰为动态熵风险度量 $e^\gamma_{s,t}(X)=\gamma^{-1}\log E[e^{-\gamma X}\mid\mathcal F_s]$。一般情形利用 [DPRG10] 的截断逼近 $f=\inf_n g_n^*$，通过可数上确界（式 4.9）$f^*=\sup_n g_n$ 构造 $\mathcal P\otimes\mathcal B(\mathbb R^d)$-可测的生成元版本。

## 失效边界

单靠某一个固定测度 $Q$ 的积分不等式无法逐点化。若缺少命题 4.4 的罚项积分表示，或无法遍历全体有界可预测 Girsanov 核以应用 Novikov 条件与可测选择，第二步便失去依据。
