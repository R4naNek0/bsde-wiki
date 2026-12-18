---
id: flrgz2026-thm4-7-reverse
kind: result
result_scope: financial_economics
bsde_role: instantiated
aliases:
  - 接受集与风险表示
  - BSDE risk representation
paper: ferrari-laeven-rosazza-gianin-zullino-2026
title: 货币型 Lipschitz BSDE 诱导族的正则性与结构对应（Theorem 4.7(i) 逆向、(iii)）
location: Ferrari 等（arXiv:2611.35922v1），定理 4.7(i) 逆向、(iii)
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
  boundedness: unbounded_allowed
  integrability: lp_gt_one
driver:
  y:
    - none
  z:
    - lipschitz
assumptions:
  - $p\in(1,\infty]$，$\mu>0$，给定 $\mu$-Lipschitz 货币型生成元 $g(v,z)$。
  - 逆向正则性（含闭性 $(S_{\mathrm{cl}})$）另需 $p<\infty$ 或 $g$ 关于 $z$ 凸。
solution:
  existence: not_applicable
  uniqueness: not_applicable
proof_links:
  - 定理 3.12
verification: verified_original
statement: 当 $p<\infty$ 或生成元 $g$ 凸时，$\mu$-Lipschitz 货币型生成元诱导的接受族 $A^g$ 正则并满足货币型 Lipschitz 支配；其凸性、星形性与期望界亦分别等价于 $g$ 的对应性质。
precise_statement: 若 $g(v,z)$ 为 $\mu$-Lipschitz 货币型生成元且 $p<\infty$ 或 $g$ 凸，则 $A^g$ 正则（满足 $(S_{\mathrm{nor}})$、$(S_{\mathrm{loc}})$、$(S_{\mathrm{dec}})$、$(S_{\mathrm{cl}})$）且满足带常数 $\mu$ 的 $(S_{\mathrm{Lip}})$：$A^g_{s,t}+A^\mu_{s,t}\subseteq A^g_{s,t}$。此外，对任意 $\mu$-Lipschitz 货币型生成元 $g$，定理 4.7(iii) 给出三组等价（无需额外闭性前提）：$(S_{\mathrm{cx}})\iff g$ 凸、$(S_{\mathrm{star}})\iff g$ 星形、$(S_{\mathrm{exp}})\iff g\ge0$。
hypotheses:
  - 有限期限 $T>0$，满足通常条件的 $d$ 维布朗运动增广自然滤过 $\mathbb F=(\mathcal F_t)_{t\in[0,T]}$，$0\le s\le u\le t\le T$。
  - $p\in(1,\infty]$，$\mu>0$，$g(v,z)$ 为 $\mu$-Lipschitz 货币型生成元（证闭性时需 $p<\infty$ 或 $g$ 凸）。
hypotheses_detail: 货币型 $\mu$-Lipschitz 生成元指与 $y$ 无关的可预测函数 $g(v,z)$，满足 $g(\cdot,0)=0$ 且 $|g(\cdot,z)-g(\cdot,z^\prime)|\le\mu|z-z^\prime|$。注意在 $p=\infty$ 且 $g$ 非凸时，货币型正则性所含的 $\sigma(L^\infty,L^1)$-闭性未必成立（故定理 4.7(i) 逆向比定理 3.12(i) 多此条件）。
conclusion: 将货币型集合支配 $(S_{\mathrm{Lip}})$ 的验证与弱星闭性的验证清晰分离，并给出货币型结构对应。
proof_idea: 差 BSDE 比较定理直接证 $(S_{\mathrm{Lip}})$；闭性在 $p<\infty$ 用 (F2) 连续性，在 $p=\infty$ 且 $g$ 凸时借 Krein–Šmulian 定理。
proof_sketch: 对两终端 $X^1,X^2$ 的解作差，差方程生成元 $h(r,z)=g(r,Z^2_r+z)-g(r,Z^2_r)\le\mu|z|=g^\mu(z)$，由比较定理 (F3) 得 $\rho^g_{s,t}(X^1)-\rho^g_{s,t}(X^2)\le\rho^\mu_{s,t}(X^1-X^2)$，即证 $A^g_{s,t}+A^\mu_{s,t}\subseteq A^g_{s,t}$。
key_step: 证明 $(S_{\mathrm{exp}})\Rightarrow g\ge0$ 时，因 $(S_{\mathrm{exp}})$ 仅在到期日 $T$ 处假定，须借时间一致性与条件保常性 (F4) 得 $\rho^g_{s,T}(X)=\rho^g_{s,t}(X)$（对 $X\in A^g_{s,t}$），从而推出 $A^g\subseteq A^E$。
proof_steps:
  - source: 原文
    detail: 由定理 3.12(i)–(ii) 与注 2.2 导出 $(S_{\mathrm{nor}})$、$(S_{\mathrm{dec}})$、$(S_{\mathrm{loc}})$ 与 $(S_{\mathrm{cl}})$，用差 BSDE 证 $(S_{\mathrm{Lip}})$，并完成 (iii) 的三组等价。
sources_of_steps:
  - arXiv:2611.35922v1
relations:
  - target: flrgz2026-thm3-12
    type: requires
    note: 提供闭性 $(S^\bullet_{\mathrm{cl}})$ 与结构刻画 (iii)。
  - target: flrgz2026-thm4-7
    type: compared_with
    note: 正向由正则货币型接受族建立 Lipschitz BSDE 表示。
publish: true
status: published
---

## 使用边界与回读

在 $p=\infty$ 情形下，非凸 $\mu$-Lipschitz 货币型生成元的接受集满足水平右连续性 $(S^\bullet_{\mathrm{lrc}})$（对应定理 3.12 的分层正则性），但未必 $\sigma(L^\infty,L^1)$-闭，因而定理 4.7(i) 的逆向要求「$p<\infty$ 或 $g$ 凸」。
