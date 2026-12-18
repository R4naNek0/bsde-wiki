---
id: wlgf2024-thm5-2
kind: result
result_scope: bsde_theory
bsde_role: central
aliases:
  - 解的比较
  - BSDE comparison theorem
paper: wang-li-gu-fan-2024
title: $y$ 单调一般增长凸二次 BSDE 无界解的比较定理（Theorem 5.2）
location: Wang–Li–Gu–Fan（2024，arXiv:2401.17560 修订稿），第 5 节命题 5.1、定理 5.2 与注 5.3，式 (5.1)–(5.2)（无待核原 PDF）
source_url: https://arxiv.org/abs/2401.17560
topics:
  - quadratic-bsde
  - comparison-theorem
  - convex-generator
  - unbounded-terminal
goals:
  - comparison
dimension_y: scalar
noise: brownian
terminal:
  boundedness: unbounded_allowed
  integrability: asymmetric_exp_moment
driver:
  y:
    - monotone
    - general_phi_growth
  z:
    - quadratic_growth
    - convex
assumptions:
  - $g$ 连续，满足 (EX)、(UN1)、(UN2) 及线性下界式 (5.1)：$g(\omega,t,y,z)\ge-\overline\alpha_t-\varphi(|y|)-\gamma|z|$。
  - $(Y,Z)$ 为 $(\xi,T,g)$ 满足 (2.1)（某 $p>\gamma$）与 (2.2)（$\forall\bar p>\gamma$）的解；$(Y',Z')$ 为 $(\xi',T,g')$ 满足 $Y'\in\mathcal S=\bigcup_{q>1}\mathcal S^q$ 的解。
  - $\xi'\le\xi$ a.s. 且 $-g'(t,Y'_t,Z'_t)\le -g(t,Y'_t,Z'_t)$（即 $g'\ge g$）$\mathrm d\mathbb P\times\mathrm dt$-a.e.。
solution:
  existence: not_applicable
  uniqueness: not_applicable
proof_links:
  - Briand–Hu 2006 命题 5（命题 5.1）
  - 下卷积逼近
  - 定理 3.1(i)
verification: verified_original
statement: 在 (EX)+(UN1)+(UN2) 与温和线性下界 (5.1) 下，利用 $z$ 方向下卷积逼近、Briand–Hu（2006 命题 5）及定理 3.1(i) 唯一性，建立 $y$ 单调一般增长凸二次 BSDE 无界解的比较定理 $Y'_t\le Y_t$。
precise_statement: |-
  设 $g$ 连续、满足 (EX)、(UN1)、(UN2) 及式 (5.1) $g(\omega,t,y,z)\ge-\overline\alpha_t-\varphi(|y|)-\gamma|z|$。令 $(Y,Z)$ 为 $(\xi,T,g)$ 满足 (2.1)（某 $p>\gamma$）与 (2.2)（$\forall\bar p>\gamma$）的解，$(Y',Z')$ 为 $(\xi',T,g')$ 满足 $Y'\in\mathcal S$ 的解。若 $\xi'\le\xi$ a.s. 且 $-g'(t,Y'_t,Z'_t)\le -g(t,Y'_t,Z'_t)$ $\mathrm d\mathbb P\times\mathrm dt$-a.e.，则对一切 $t\in[0,T]$ 有 $Y'_t\le Y_t$ a.s.。
  （注 5.3(ii)–(iii)：去掉 (UN2) 并改用 $Y,Y'\le K$ 时由定理 3.1(ii) 仍成立；将 (UN1) 换为联合凸 (UN3) 时由定理 4.1 仍成立。）
hypotheses:
  - $d$ 维布朗运动滤过，$T>0$，(EX)+(UN1)+(UN2)+式 (5.1)，$Y'\in\mathcal S$ 及序关系。
hypotheses_detail: 注意本文采用 $-\int g\,\mathrm{d}s$ 符号约定，故比较方向为 $-g'\le -g$（即 $g'\ge g$）配合 $\xi'\le\xi$ 推出 $Y'\le Y$。注 5.3(i) 指出式 (5.1) 对任意凸函数非常温和。
conclusion: 首次在 $y$ 仅单调一般增长且负部仅具确定阶指数矩的凸二次 BSDE 中给出无界解比较定理。
proof_idea: 构造单调递增逼近 $g$ 的 $z$-利普希茨下卷积列 $g_n\uparrow g$，借命题 5.1（BH2006 命题 5）得 $Y'\le Y^n$ 与 $Y\le Y^n$，证单调极限 $\widehat Y=\lim Y^n$ 仍解 $(\xi,T,g)$ 且落入唯一性解类，再以定理 3.1(i) 迫使 $\widehat Y=Y$。
proof_sketch: 定义 $g_n(t,y,z):=\inf_{v\in\mathbb R^d}\{g(t,y,v)+(n+\gamma)|z-v|\}$，由凸性与 (5.1) 知 $g_n\uparrow g$ 且 $(n+\gamma)$-利普希茨于 $z$、保持 (EX) 与 (UN1)(1)。取 $(\xi,T,g_n)$ 唯一解 $(Y^n,Z^n)$，由命题 5.1 得 $Y'\le Y^n$、$Y\le Y^n$ 且 $Y^n\downarrow\widehat Y\ge Y$。局部化证 $(\widehat Y,\widehat Z)$ 解 $(\xi,T,g)$ 并满足 (2.1)–(2.2)，由定理 3.1(i) 得 $\widehat Y=Y$，从而 $Y'\le Y$。
key_step: 用「下卷积逼近 + 利普希茨比较（BH2006 命题 5）+ 唯一性锁极限」三步迂回策略，绕开直接构造两套不同数据下的测度变换比较难题。
proof_steps:
  - source: 第 5 节定理 5.2 证明
    detail: 构造下卷积 $g_n\uparrow g$，调用命题 5.1 得 $Y'\vee Y\le Y^n\downarrow\widehat Y$，局部化并由定理 3.1(i) 识别 $\widehat Y=Y$。
sources_of_steps:
  - Wang–Li–Gu–Fan（2024）arXiv 修订稿，第 5 节
relations:
  - target: bh2006-prop5
    type: requires
    note: 作为命题 5.1 比较 $(\xi',g')$ 与下卷积逼近方程 $(\xi,g_n)$。
  - target: wlgf2024-thm3-1-i
    type: requires
    note: 用来识别下卷积单调极限 $\widehat Y$ 必等于原解 $Y$。
publish: true
status: published
---

## 补充说明

注 5.3(iii) 顺带在联合凸 (UN3) 情形使用联合下卷积 $g_n(t,y,z)=\inf_{(u,v)}\{g(t,u,v)+(n+\beta)|y-u|+(n+\gamma)|z-v|\}$ 导出同型比较定理（源稿第 808 行漏写引用 (UN3)，阅读时需补上）。
