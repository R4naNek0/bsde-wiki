---
id: legendre-fenchel-girsanov-uniqueness
kind: technique
title: Legendre–Fenchel 对偶与次微分 Girsanov 测度变换法
summary: 将凸二次生成元经 Legendre–Fenchel 共轭化为线性漂移控制问题，选取次微分过程 $q^*_s\in\partial_z g(s,Y_s,Z_s)$ 作 Girsanov 测度变换，并用 Fenchel 不等式与 de La Vallée Poussin 引理证一致可积性，在仅具确定阶指数矩时导出唯一性与对偶可达性。
topics:
  - legendre-fenchel
  - girsanov
  - quadratic-bsde
  - uniqueness
  - dual-representation
  - nonconvex-generator
related_papers:
  - wang-li-gu-fan-2024
  - zhou-zhang-fan-2026
  - fan-hu-tang-2026
related_results:
  - wlgf2024-prop3-4
  - wlgf2024-thm3-1-i
  - wlgf2024-thm4-1
  - zzf2026-prop3
  - zzf2026-thm1-1
  - fht2026-thm3-2-i
  - fht2026-prop4-3
publish: true
---

## 要解决的问题

Briand–Hu（2008）的 $\theta$ 差分法要求终端具任意阶指数矩，且难以处理非局部利普希茨的 $y$ 依赖或有界一致连续的非凸扰动。当终端（或负部 $\xi^-$）仅有确定阶指数矩（$p>\gamma$），或需要证明动态凹效用对偶表示中最优测度可达时，需要直接对凸共轭与次微分测度作精细熵估计。

## 关键操作

1. **凸共轭下界**：定义 $f(t,y,q):=\sup_z(q\cdot z-g(t,y,z))$，由 $g$ 的上界 $\frac{\gamma}{2}|z|^2$ 推出 $f$ 具二次下界 $\frac{1}{2\gamma}|q|^2$（减去线性/一般 $y$ 项）。
2. **选次微分核与局部化**：取循序可测选择 $q^*_s\in\partial_z g(s,Y_s,Z_s)$，则 $f(s,Y_s,q^*_s)=q^*_s\cdot Z_s-g(s,Y_s,Z_s)$。以停时 $\tau_n$ 截断 $\int_0^t(|q^*_s|^2+|Z_s|^2)\,\mathrm{d}s$，在局部测度 $\mathbb Q^*_n$ 下令 $M_{\tau_n}=\mathcal E_{\tau_n}(q^*)$。
3. **相对熵与 Fenchel 不等式闭合**：利用 $\mathbb E[M_{\tau_n}\ln M_{\tau_n}]=\frac12\mathbb E^{\mathbb Q^*_n}[\int_0^{\tau_n}|q^*_s|^2\,\mathrm{d}s]$ 与 Fenchel 不等式 $xy\le e^{px}+\frac{y}{p}(\ln y-\ln p-1)$，对 $e^{\beta s}Y_s$ 施用 Itô 公式；只要指数矩阶数 $p>\gamma$，左侧的 $\frac{1}{2\gamma}$ 严格压过右侧的 $\frac{1}{2p}$，给出 $\sup_n\mathbb E[M_{\tau_n}\ln M_{\tau_n}]<\infty$。
4. **de La Vallée Poussin 与测度变换**：导出 $\mathcal E(q^*)$ 为一致可积鞅且 $\mathbb E^{\mathbb Q^*}[\int_0^T|q^*_s|^2\,\mathrm{d}s]<\infty$。在 $\mathbb Q^*$ 下，对两解之差施用指数平移变换 $e^{\beta s}(Y_s-Y'_s)$ 消除 $y$ 的单调漂移与 $z$ 的凸差项。
5. **非凸扰动的二次换测度（周迅等 2026）**：若有界一致连续扰动 $g_2(t,z)$ 存在，先在 $\mathbb Q^*$ 下用 $|g_2|\le b$ 证差过程有界，再以 $\varphi(x)\le nx+\varphi(b/n)$ 做第二次有界核 Girsanov 变换，令 $n\to\infty$ 消去误差。

## 依赖条件与适用范围

- 严格要求指数矩阶数 $p>\gamma$（不能直接落到临界点 $p=\gamma$，否则 $\frac1\gamma-\frac1p=0$ 无法吸收二次项）。
- 要求 $g$（或其主部 $g_1$）关于 $z$ 凸，且需控制正部 $Y^+$ 的单侧项（取有界上界或足够大阶数 $\bar p$ 的指数矩）。
- 同样机制在 Fan–Hu–Tang（2026）中被推广到次二次、对数超线性与线性增长核（以自定义 Young 不等式和广义熵测试函数替代 $x\ln x$）。

## 典型例子

- Wang–Li–Gu–Fan（2024）定理 3.1：允许 $g(t,y,z)=\mathbf 1_{y<1}(y-1)^3+\mathbf 1_{y\ge 1}\sqrt{y-1}+\frac12|z|^2$ 这类非局部利普希茨生成元。
- 周迅–张雅琦–范胜君（2026）定理 1：允许再叠加 $g_2(z)=-\mathbf 1_{0<|z|\le e^{-1}}|z|\ln|z|+e^{-1}\mathbf 1_{|z|>e^{-1}}$ 这类非凸有界一致连续扰动。

## 失效边界与常见误区

- **系数 $1/2$ 陷阱**：若二次增长写为 $\gamma|z|^2$ 而非 $\frac{\gamma}{2}|z|^2$，则共轭下界为 $\frac{1}{4\gamma}|q|^2$，所需阈值变为 $p>2\gamma$。
- **BSDE 符号陷阱**：采用 $Y_t=\xi-\int g\,\mathrm{d}s+\int Z\cdot\mathrm{d}B_s$ 时，凸生成元对应下确界表示且确定阶指数矩加在 $\xi^-$ 上；若改用 $+\int g\,\mathrm{d}s-\int Z\cdot\mathrm{d}B_s$，凸/凹与 $\xi^\pm$ 角色需整体翻转。
