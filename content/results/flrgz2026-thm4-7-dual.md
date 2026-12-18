---
id: flrgz2026-thm4-7-dual
kind: result
result_scope: financial_economics
bsde_role: instantiated
aliases:
  - 接受集与风险表示
  - BSDE risk representation
paper: ferrari-laeven-rosazza-gianin-zullino-2026
title: L∞ 上凸 Lipschitz 生成元与罚项被积函数的共轭恒等（Theorem 4.7(ii) 有界情形）
location: Ferrari 等（arXiv:2611.35922v1），定理 4.7(ii)（p = ∞）
source_url: https://arxiv.org/pdf/2611.35922v1
topics:
  - dynamic-risk-measures
  - acceptance-sets
  - lipschitz-bsde
goals:
  - characterization
dimension_y: scalar
noise: brownian
terminal:
  boundedness: bounded
  integrability: l_infinity
driver:
  y:
    - none
  z:
    - lipschitz
    - convex
assumptions:
  - $p=\infty$，$\mu>0$，$A$ 为 $L^\infty$ 中的正则货币型接受族，满足带常数 $\mu$ 的 $(S_{\mathrm{Lip}})$。
  - 额外满足凸性 $(S_{\mathrm{cx}})$ 与期望界 $(S_{\mathrm{exp}})$（单调性 $(S_{\mathrm{mon}})$ 已由 $(S_{\mathrm{Lip}})$ 自动推出，见注 4.6）。
solution:
  existence: not_applicable
  uniqueness: not_applicable
proof_links:
  - 命题 4.4
verification: verified_original
statement: 在 $L^\infty$ 上附加凸性与期望界后，Lipschitz 货币型生成元与命题 4.4 的最小罚项被积函数互为 Fenchel 凸共轭，无需使用无界测试头寸。
precise_statement: 设 $g$ 为定理 4.7(i) 所得的唯一 $\mu$-Lipschitz 货币型生成元，$f$ 为命题 4.4 给出的最小罚项被积函数。若 $p=\infty$ 且 $A$ 另满足 $(S_{\mathrm{cx}})$ 与 $(S_{\mathrm{exp}})$，则 $g=f^*$ 且 $f=g^*$ 在 $P\otimes dt$-a.e. 意义下成立（凸共轭均对最后一个变量取）。
hypotheses:
  - 有限期限 $T>0$，满足通常条件的 $d$ 维布朗运动增广自然滤过 $\mathbb F=(\mathcal F_t)_{t\in[0,T]}$。
  - $p=\infty$，$\mu>0$，$A$ 为 $L^\infty$ 中正则且满足 $(S_{\mathrm{Lip}})$、$(S_{\mathrm{cx}})$ 与 $(S_{\mathrm{exp}})$ 的货币型接受族。
hypotheses_detail: 货币型接受族 $A_{s,t}\subseteq L^\infty(\mathcal F_t)$ 诱导 $\rho^A_{s,t}(X)=\operatorname*{ess\,inf}\{m\in L^\infty(\mathcal F_s):m+X\in A_{s,t}\}$。由注 4.6 知 $(S_{\mathrm{Lip}})\Rightarrow(S_{\mathrm{mon}})$，故命题 4.4 的全部前提自动满足。$\mathcal Q_{s,t}$ 为等价概率测度族，$q$ 为对应的 Girsanov 核。
conclusion: 弥补 $p=\infty$ 时无法直接代入短时布朗增量公式（4.6）的空缺，直接借最小罚项被积函数共轭恢复生成元。
proof_idea: 利用 $\mu$-Lipschitz 凸生成元的共轭 $g^*(\cdot,q)$ 在 $|q|>\mu$ 处取 $+\infty$，将 [DPRG10] 的核截断对偶与原风险夹逼相等。
proof_sketch: 对 $n\ge\mu$，将对偶表示限制到有界核 $|q|\le n$ 所得风险 $\rho^{g_n}$ 既不超过 $\rho^A$ 又不低于 $\rho^g=\rho^A$（仅 $|q|\le\mu$ 有贡献），故 $\rho^{g_n}=\rho^g$；由生成元唯一性（常数取 $n$）得 $g_n=g$，进而 $f=\inf_n g_n^*=g^*$，再由 Fenchel–Moreau 定理得 $g=f^*$。
key_step: 当截断半径 $n\ge\mu$ 时，[DPRG10] 命题 3.6 中的逼近生成元 $g_n$ 稳定等于 $g$，从而 $f=\inf_n g_n^*$ 恒等于 $g^*$。
proof_steps:
  - source: 原文
    detail: 由 $(S_{\mathrm{cx}})$ 知 $g$ 凸、$|q|>\mu$ 时 $g^*(\cdot,q)=+\infty$；结合命题 4.4 罚项最小性与生成元唯一性证明 $g_n=g$（$n\ge\mu$）及 $f=g^*$、$g=f^*$。
sources_of_steps:
  - arXiv:2611.35922v1
relations:
  - target: flrgz2026-thm4-7
    type: requires
    note: 提供生成元存在性与唯一性以识别截断生成元 $g_n$。
  - target: flrgz2026-prop4-4
    type: requires
    note: 提供最小罚项的积分表示与被积函数 $f$。
publish: true
status: published
---

## 使用边界与回读

仅凭 $L^\infty$ 上的 Lipschitz 支配不足以调用最小罚项积分表示，必须同时具备凸性 $(S_{\mathrm{cx}})$ 与期望界 $(S_{\mathrm{exp}})$；若缺少这两条，恢复 $g$ 仍需回到引理 3.14 的 $L^2$ 连续延拓与式（3.5）。
