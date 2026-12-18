---
id: fht2026u-thm2-3
kind: result
result_scope: bsde_theory
bsde_role: central
aliases:
  - 无界解存在性
  - unbounded BSDE existence
paper: fan-hu-tang-2026-unified
title: 对数拟线性增长 BSDE 的无界解存在性（Theorem 2.3）
location: Fan–Hu–Tang（2026，统一理论稿），第 2.2 节定理 2.3（thm:2.3），式 (9)
source_url: https://arxiv.org/abs/2309.06233
topics:
  - logarithmic-growth
  - super-linear-bsde
  - test-function-method
  - unbounded-terminal
goals:
  - existence
  - a_priori_bound
dimension_y: scalar
noise: brownian
terminal:
  boundedness: unbounded_allowed
  integrability: l_exp_log_p
driver:
  y:
    - unilateral_linear
    - unilateral_superlinear
  z:
    - logarithmic_quasi_linear
assumptions:
  - (EX1)–(EX3) 成立，且式 (9) 取 $\alpha=1$：$h(t,x,\bar x)=\beta x(\ln(e+x))^\delta+\gamma\bar x(\ln(e+\bar x))^\lambda$。
  - 四分支分别要求 $\xi+\int_0^T f_s\,\mathrm{d}s$ 落入 $L^1$、$L(\ln L)^p$、$\bigcap_{\mu>0}L\exp[\mu(\ln L)^p]$ 或 $L^p$（$p>1$）。
solution:
  existence: 四分支下均存在适应解 $(Y,Z)$，且对应加权过程（$|Y_t|$、$|Y_t|(\ln(e+|Y_t|))^p$、$|Y_t|\exp(\mu(\ln(e+|Y_t|))^p)$ 或 $|Y_t|^p$）属 $(D)$ 类。
  uniqueness: not_claimed
proof_links:
  - 定理 2.2
  - 命题 2.7
verification: verified_original
statement: 统一给出 $\alpha=1$（对数次线性、临界 $\lambda=-1/2$、线性与对数超线性）四类增长机制下一维 BSDE 的无界解存在性，并首次补齐 $\lambda=-1/2$ 与 $\lambda\in(-1/2,0)$ 两个空白区间。
precise_statement: |-
  设 (EX1)–(EX3) 对式 (9) 且 $\alpha=1$ 成立：
  (i) 若 $\delta=0$、$\lambda<-1/2$ 且 $|\xi|+\int_0^T f_s\,\mathrm{d}s\in L^1$，则存在解使 $Y$ 属 $(D)$ 类；
  (ii) 若 $\delta=0$、$\lambda=-1/2$ 且数据 $\in L(\ln L)^p$（$p>0$），则存在解使 $|Y_t|(\ln(e+|Y_t|))^p$ 属 $(D)$ 类（**新结果**）；
  (iii) 若 $p:=\delta\vee(\lambda+1/2)\vee(2\lambda)>0$ 且数据 $\in\bigcap_{\mu>0}L\exp[\mu(\ln L)^p]$，则存在解使 $|Y_t|\exp(\mu(\ln(e+|Y_t|))^p)$ 对一切 $\mu>0$ 属 $(D)$ 类（**$\lambda\in(-1/2,0)$ 为新结果**）；
  (iv) 若 $\delta=0$、$\lambda=0$ 且数据 $\in L^p$（$p>1$），则存在解使 $|Y_t|^p$ 属 $(D)$ 类。
hypotheses:
  - $d$ 维布朗运动滤过，$T>0$，(EX1)–(EX3)（$\alpha=1$），及各分支数据可积条件。
hypotheses_detail: 本定理不声称唯一性。分支 (i)–(iv) 分别使用四个显式测试函数代入定理 2.2。
conclusion: 完整覆盖 $\alpha=1$ 全参数平面 $(\delta,\lambda)\in[0,1]\times\mathbb R$ 的无界解存在性。
proof_idea: 用命题 2.7 的对数型 Young 不等式把测试函数条件化为纯 $(s,x)$ 微分不等式 (12)，再分别代入四类显式测试函数验证并调用定理 2.2。
proof_sketch: 四类测试函数依次取：(i) $(k+x)(1-(\ln(k+x))^{1+2\lambda})e^{cs}$；(ii) $(k+x)(\ln(k+x))^p e^{cs}$；(iii) $(k+x)\exp(c_1 e^{c_2 s}(\ln(k+x))^p)$；(iv) $(k+x)^p e^{cs}$。逐项计算 $\varphi_x,\varphi_{xx},\varphi_s$ 验证式 (12) 后直接应用定理 2.2。
key_step: 通过命题 2.7 将对数项 $(\ln(e+\bar x))^\lambda$ 精确转移为 $(\ln(k+\frac{\gamma\varphi_x}{\varphi_{xx}}))^{2\lambda}$，从而统一求解四个区间的微分不等式。
proof_steps:
  - source: 第 2.2 节定理 2.3 证明
    detail: 由命题 2.7 导出式 (12)，依次验证 (i)–(iv) 四个显式测试函数并调用定理 2.2。
sources_of_steps:
  - Fan–Hu–Tang（2026）统一理论稿，第 2.2 节
relations:
  - target: fht2026u-thm2-2
    type: requires
    note: 调用一般测试函数存在性引擎。
  - target: fht2026u-prop2-7
    type: requires
    note: 提供消去 $\bar x(\ln(e+\bar x))^\lambda$ 的对数型 Young 不等式。
  - target: fht2026u-thm3-13
    type: used_in
    note: 与比较定理 3.3 / 3.10(i) 组合得到统一存在唯一性定理 3.13。
publish: true
status: published
---

## 补充说明

**源稿笔误提醒**：在 `.tex` 第 661 行分支 (iii) 证明中，$c_2\ge(p+1)\beta-4^{\lambda^+}\gamma^2$ 印刷为减号，实际应为加号 $+$。例 2.5 与注 2.6 说明在 $\delta=\lambda=0$ 时，即使除以任意重迭代对数，低于临界系数 $\gamma\sqrt{2T}$ 仍可无非负解。
