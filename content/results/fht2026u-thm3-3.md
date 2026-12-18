---
id: fht2026u-thm3-3
kind: result
result_scope: bsde_theory
bsde_role: central
aliases:
  - 解的比较
  - BSDE comparison theorem
paper: fan-hu-tang-2026-unified
title: 至多线性增长 BSDE 的统一比较定理（Theorem 3.3）
location: Fan–Hu–Tang（2026，统一理论稿），第 3.1 节定理 3.3（thm:3.3）
source_url: https://arxiv.org/abs/2309.06233
topics:
  - comparison-theorem
  - logarithmic-growth
  - test-function-method
  - unbounded-terminal
goals:
  - comparison
  - uniqueness
dimension_y: scalar
noise: brownian
terminal:
  boundedness: unbounded_allowed
  integrability: l_exp_log_p
driver:
  y:
    - extended_monotone
  z:
    - uniform_continuity
    - logarithmic_quasi_linear
assumptions:
  - $\xi\le\xi'$ a.s.；$g$（或 $g'$）满足 (UN1) Osgood 广义单调性与 (UN2) 对数一致连续性（$\lambda\le 0$），且沿另一解满足单侧序 $\mathbf 1_{Y_t>Y'_t}(g-g')\le 0$。
  - 按 $\lambda<-1/2$、$\lambda=-1/2$、$\lambda\in(-1/2,0]$ 与 $\lambda=0$ 分别要求两解 $Y,Y'$ 落入对应的 $(D)$ 类解空间。
solution:
  existence: not_applicable
  uniqueness: 双向应用本定理即得相应解类中的唯一性（见定理 3.13）。
proof_links:
  - 命题 3.1
  - 定理 2.3 测试函数
  - Fan 2016 SPA 定理 2.1
verification: verified_original
statement: 在关于 $y$ 满足 Osgood 广义单调性 (UN1) 且关于 $z$ 满足对数一致连续性 (UN2)（$\lambda\le 0$）时，只要两解落入与 $\lambda$ 匹配的加权 $(D)$ 类，则比较定理 $Y_t\le Y'_t$ 成立（涵盖全新的 $\lambda=-1/2$ 与 $\lambda\in(-1/2,0)$ 情形）。
precise_statement: |-
  设 $(Y,Z)$、$(Y',Z')$ 分别为 BSDE$(\xi,g)$ 与 BSDE$(\xi',g')$ 的适应解，$\xi\le\xi'$ a.s.。设 $g$（或 $g'$）满足 (UN1)（Osgood 凹模 $\rho$）与 (UN2)（$|g(t,y,z_1)-g(t,y,z_2)|\le\kappa(|z_1-z_2|(\ln(e+|z_1-z_2|))^\lambda)$，$\lambda\le 0$），且 $\mathbf 1_{Y_t>Y'_t}(g(t,Y'_t,Z'_t)-g'(t,Y'_t,Z'_t))\le 0$（或对 $g'$ 在 $(Y_t,Z_t)$ 处成立）。则在下列任一情形下有 $Y_t\le Y'_t$（$\forall t\in[0,T]$）：
  (i) $\lambda<-1/2$ 且 $Y,Y'$ 属 $(D)$ 类；
  (ii) $\lambda=-1/2$ 且 $|Y_t|(\ln(e+|Y_t|))^p,|Y'_t|(\ln(e+|Y'_t|))^p$ 对某 $p>0$ 属 $(D)$ 类（**新**）；
  (iii) $\lambda\in(-1/2,0]$ 且 $|Y_t|\exp(\mu(\ln(e+|Y_t|))^{\lambda+1/2}),|Y'_t|\exp(\mu(\ln(e+|Y'_t|))^{\lambda+1/2})$ 对一切 $\mu>0$ 属 $(D)$ 类（**新**）；
  (iv) $\lambda=0$ 且 $|Y_t|^p,|Y'_t|^p$ 对某 $p>1$ 属 $(D)$ 类。
hypotheses:
  - $d$ 维布朗运动滤过，$T>0$，(UN1)–(UN2)（$\lambda\le 0$），两解满足对应加权 $(D)$ 类条件。
hypotheses_detail: 注 3.2 指出 (UN1)+(UN2) 自动蕴含 (EX3)（$\delta=0,\alpha=1,\lambda\le 0$）。例 3.5–3.7 表明 Osgood 条件 (UN1) 不可弱化为一般一致连续（如 $\sqrt{|y|}$ 不唯一），且 (UN1)–(UN2) 下严格比较一般不成立。
conclusion: 统一涵盖 $L^1$、$L(\ln L)^p$、$L\exp[\mu(\ln L)^{\lambda+1/2}]$ 与 $L^p$（$p>1$）四类至多线性增长比较定理。
proof_idea: 将命题 3.1 与定理 2.3(i)–(iii) 的测试函数用于差过程 $\hat Y=Y-Y'$，利用 $\hat\xi^+=0$ 导出 $\hat Y^+$ 有界，再调用 Fan（2016 SPA 定理 2.1）完成比较。
proof_sketch: 对 $\hat Y=Y-Y'$，由 (UN1)–(UN2) 得单侧差增长控制（常数自由项 $f_t\equiv 2A$）。代入与 $\lambda$ 匹配的测试函数 $\varphi$ 应用命题 3.1，因 $\hat\xi^+=0$ 立即得 $\varphi(t,\hat Y^+_t+2At)\le\varphi(T,2AT)$，故 $\hat Y^+$ 有界！由 Fan（2016 SPA 定理 2.1）即得 $Y\le Y'$。(iv) 由 $x\exp(\mu\sqrt{\ln(e+x)})\le Kx^p$ 归入 (iii)。
key_step: 利用 $\hat\xi^+=0$ 让单侧测试函数估计一步锁死差过程正部 $\hat Y^+$ 的一致上界，从而直接对接有界差比较定理。
proof_steps:
  - source: 第 3.1 节命题 3.1 与定理 3.3 证明
    detail: 对差过程应用命题 3.1 与定理 2.3 测试函数证 $\hat Y^+$ 有界，再调用 Fan（2016）定理 2.1 完证。
sources_of_steps:
  - Fan–Hu–Tang（2026）统一理论稿，第 3.1 节
relations:
  - target: fht2026u-thm2-3
    type: requires
    note: 复用定理 2.3(i)–(iii) 构造的同一组测试函数。
  - target: fht2026u-thm3-13
    type: used_in
    note: 导出 $\lambda\le 0$ 全部机制的唯一性。
publish: true
status: published
---

## 补充说明

**源稿笔误提醒**：`.tex` 第 960 行分支 (i) 证明中将 $\hat Y^+_t,\hat\xi^+$ 误印为 $Y^+_t,\xi^+$；第 970 行分支 (iii) 证明中沿用了定理 2.3(iii) 处的减号笔误并混用了 $\beta,\gamma$ 与 $A$。
