---
id: test-function-a-priori
kind: technique
title: 测试函数法与统一先验估计
summary: 针对单侧增长生成元构造满足微分不等式的测试函数 $\varphi(s,x)$，结合 Itô–Tanaka 公式一步导出多种增长机制（对数、次二次、二次）下的统一先验估计与 (D) 类下鞅界。
topics:
  - test-function-method
  - a-priori-bound
  - unbounded-terminal
  - sub-quadratic-bsde
  - quadratic-bsde
  - bsvie
related_papers:
  - fan-hu-tang-2026-unified
  - fan-wang-yong-2025
related_results:
  - fht2026u-thm2-2
  - fht2026u-thm2-3
  - fht2026u-thm2-8
  - fwy2025-lemma2-7
publish: true
---

## 要解决的问题

面对一维或多维 BSDE 在线性、对数次线性、对数超线性、次二次与二次增长下的无界终端值问题，经典指数变换 $\exp(\gamma|Y|)$ 仅适配二次增长；需要一种统一框架，将生成元单侧增长界与终端可积空间（$L^1$、$L(\ln L)^p$、$L\exp[\mu(\ln L)^p]$、$\exp(\mu L^{2/\alpha^*})$）一一配对并导出先验界。

## 关键操作

1. 设生成元满足单侧增长 $\operatorname{sgn}(y)g(t,y,z)\le f_t+h(t,|y|,|z|)$，令 $\bar Y_t := |Y_t|+\int_0^t f_s\,\mathrm{d}s$。
2. 选取 $C^1$ 函数 $\varphi\in\mathbf S$（$\varphi_s\ge 0$、$\varphi_x>0$、$\varphi_{xx}>0$），使其满足测试函数微分不等式：
   $$-\varphi_x(s,x)h(s,x,\bar x)+\frac{1}{2}\varphi_{xx}(s,x)|\bar x|^2+\varphi_s(s,x)\ge 0.$$
3. 对 $|Y_t|$ 用 Itô–Tanaka 公式，再对 $\varphi(s,\bar Y_s)$ 用 Itô 公式，二阶项 $\frac12\varphi_{xx}|Z|^2$ 吸收生成元关于 $z$ 的增长，导出 $\varphi(t,\bar Y_t)$ 为 $(D)$ 类下鞅，从而得到条件期望界：
   $$\varphi\!\left(t,|Y_t|+\int_0^t f_s\,\mathrm{d}s\right)\le\mathbb E\!\left[\varphi\!\left(T,|\xi|+\int_0^T f_s\,\mathrm{d}s\right)\,\Big|\,\mathcal F_t\right].$$
4. 配合 Young 不等式（次二次情形）或对数型 Young 不等式（Fan–Hu–Tang 2026 命题 2.7），将 $\bar x$ 消去化为关于 $(s,x)$ 的纯微分不等式；在多维对角次二次/二次情形（Fan–Wang–Yong 2025 引理 2.7）取 $\varphi(r,\rho)=\exp(\mu(r)\rho^{\frac{2\delta}{1+\delta}})$ 即可统一处理 $\delta\in(0,1]$。

## 依赖条件与适用范围

- 存在性阶段只需单侧增长界 (EX3) 与局部二次控制 (EX2)，再配 Briand–Hu（2006）双截断与停时局部化即可。
- 比较与唯一性阶段可将同一测试函数用于差过程 $(Y-Y')^+$（至多线性增长）或 $\theta$ 差分过程 $(\frac{Y-\theta Y'}{1-\theta})^+$（广义凸凹超线性/二次增长）。

## 典型例子

- $\delta=0,\lambda<-1/2$：$\varphi(s,x)=(k+x)(1-(\ln(k+x))^{1+2\lambda})e^{cs}$，匹配 $L^1$ 数据。
- $\delta=0,\lambda=0,\alpha\in(1,2)$：$\varphi(s,x)=\exp(c_1 e^{c_2 s}(x+k)^{2/\alpha^*})$，匹配 $\exp(\mu L^{2/\alpha^*})$。
- $\delta=0,\lambda=0,\alpha=2$：$\varphi(s,x)=\exp(c_1 e^{c_2 s}x)$，退化为经典指数变换。

## 失效边界与常见误区

- 对固定常数 $c_1,c_2$ 的测试函数通常导出任意阶 $\bigcap_{\mu>0}$ 条件，未必自动给出线性或二次增长的最尖锐单一阈值（如 $\mu=\gamma\sqrt{2T}$ 或 $\mu=2\gamma e^{\beta T}$）。
- 在多维非对角强耦合二次情形，单分量二阶项 $\varphi_{xx}|Z^i|^2$ 无法直接吸收非对角项 $|Z^j|^2$，需要改用严格二次下界或 BMO 压缩方法。
