---
id: flrgz2026-thm4-10
kind: result
result_scope: financial_economics
bsde_role: instantiated
aliases:
  - 接受集与风险表示
  - BSDE risk representation
paper: ferrari-laeven-rosazza-gianin-zullino-2026
title: 全期熵接受集包含刻画 L∞ 凸二次 BSDE（Theorem 4.10）
location: Ferrari 等（arXiv:2611.35922v1），定理 4.10
source_url: https://arxiv.org/pdf/2611.35922v1
topics:
  - dynamic-risk-measures
  - acceptance-sets
  - quadratic-bsde
  - convex-generator
goals:
  - characterization
  - existence
dimension_y: scalar
noise: brownian
terminal:
  boundedness: bounded
  integrability: l_infinity
driver:
  y:
    - none
  z:
    - quadratic_growth
    - convex
assumptions:
  - $p=\infty$，$\gamma>0$，$A$ 为 $L^\infty$ 中的正则货币型接受族（满足 $(S_{\mathrm{nor}})$、$(S_{\mathrm{loc}})$、$(S_{\mathrm{dec}})$、$(S_{\mathrm{cl}})$）。
  - 同时满足单调性 $(S_{\mathrm{mon}})$、凸性 $(S_{\mathrm{cx}})$、期望界 $(S_{\mathrm{exp}})$ 以及全期熵界 $(S_{\mathrm{quad}})$：$A^\gamma_{0,T}=\{X\in L^\infty:E[e^{-\gamma X}]\le1\}\subseteq A_{0,T}$。
solution:
  existence: 存在凸二次生成元 $g$ 诱导 $A$，且对每个 $X\in L^\infty(\mathcal F_t)$，BSDE（2.5）有值过程 $Y$ 有界的解（$Y\in\mathcal S^\infty$）。
  uniqueness: 给定生成元 $g$ 后，引理 2.6 保证 $Y\in\mathcal S^\infty$ 解类唯一；本定理陈述未单列生成元 $g$ 的唯一性。
proof_links:
  - 引理 2.6
  - 命题 4.4
  - 引理 4.9
verification: verified_original
statement: 在 $L^\infty$ 上，货币型接受族由带常数 $\gamma$ 的凸二次生成元诱导，当且仅当其正则并满足单调性、凸性、期望界与全期熵接受集包含 $(S_{\mathrm{quad}})$。
precise_statement: |-
  固定 $\gamma>0$。$L^\infty$ 中的货币型接受族 $A$ 由某个可预测凸货币型生成元 $g(v,z)$（满足 $0\le g(v,z)\le\frac{\gamma}{2}|z|^2$）诱导，即
  $$A_{s,t}=\{X\in L^\infty(\mathcal F_t):\rho^g_{s,t}(X)\le0\},$$
  当且仅当 $A$ 正则且满足 $(S_{\mathrm{mon}})$、$(S_{\mathrm{cx}})$、$(S_{\mathrm{exp}})$ 与带常数 $\gamma$ 的 $(S_{\mathrm{quad}})$。此时 $A$ 自动满足 $(S_{\mathrm{ub}})$ 与 $(S_{\mathrm{lb}})$，$\rho^A=\rho^g$ 于 $L^\infty$，且可选取生成元 $g$ 使 $g=f^*$、$f=g^*$ 在 $P\otimes dt$-a.e. 下成立，其中 $f$ 为命题 4.4 的最小罚项被积函数。
hypotheses:
  - 有限期限 $T>0$，满足通常条件的 $d$ 维布朗运动增广自然滤过 $\mathbb F=(\mathcal F_t)_{t\in[0,T]}$，$0\le s\le u\le t\le T$。
  - $p=\infty$，$\gamma>0$，$A$ 为 $L^\infty$ 中正则且满足 $(S_{\mathrm{mon}})$、$(S_{\mathrm{cx}})$、$(S_{\mathrm{exp}})$ 与 $(S_{\mathrm{quad}})$ 的货币型接受族。
hypotheses_detail: 货币型接受族 $A_{s,t}\subseteq L^\infty(\mathcal F_t)$ 诱导 $\rho^A_{s,t}(X)=\operatorname*{ess\,inf}\{m\in L^\infty(\mathcal F_s):m+X\in A_{s,t}\}$。与 [HMPY08]、[Zhe24] 不同，本定理不要求独立增量假设，因此允许随机生成元。BSDE（2.5）取终端 $Y_t=-X$，值过程 $Y$ 有界。
conclusion: 以单次全期熵包含条件刻画随机凸二次 BSDE，并通过最小罚项的凸共轭显式构造生成元。
proof_idea: 先由命题 4.4 与引理 4.9 得到罚项被积函数的逐点二次下界，再以 [DPRG10] 逼近生成元的可数上确界构造 $g^A=f^*$，最后借引理 2.6 的对偶式识别 $\rho^A=\rho^{g^A}$。
proof_sketch: 在统一零测集 $N_0\in\mathcal P$ 外，$f=\inf_n g_n^*$（其中 $g_n$ 为凸 $n$-Lipschitz 且递增），交换上确界得式（4.9）：$f^*(z)=\sup_n g_n(z)$。令 $g^A:=1_{N_0^c}\sup_n g_n$，则 $g^A$ 为 $\mathcal P\otimes\mathcal B(\mathbb R^d)$-可测、凸，且 $0\le g^A\le\frac\gamma2|z|^2$，$(g^A)^*=f$。
key_step: 由 $f(\cdot,0)=0$ 得 $f^*\ge0$，由引理 4.9 的 $f(\cdot,q)\ge|q|^2/(2\gamma)$ 经凸共轭得 $f^*(z)\le\frac\gamma2|z|^2$；反向必要性由式（2.6）将 $A^g_{s,t}$ 表为 $\sigma(L^\infty,L^1)$-闭半空间的交，直接导出 $(S_{\mathrm{mon}})$、$(S_{\mathrm{cx}})$ 与 $(S_{\mathrm{cl}})$。
proof_steps:
  - source: 原文
    detail: 由命题 4.4 与引理 4.9 获得统一零测集外 $f(\omega,u,q)\ge|q|^2/(2\gamma)$。
  - source: 原文
    detail: 依式（4.9）用可数上确界构造可预测生成元 $g^A=f^*$，由 Fenchel–Moreau 定理与引理 2.6 验证 $\rho^A=\rho^{g^A}$ 及 $A=A^{g^A}$。
  - source: 原文
    detail: 必要性由引理 2.6 与引理 4.3 证正则性、单调性、凸性、期望界与 $(S_{\mathrm{quad}})$。
sources_of_steps:
  - arXiv:2611.35922v1
  - arXiv:2611.35922v1
  - arXiv:2611.35922v1
relations:
  - target: flrgz2026-prop4-4
    type: requires
    note: 提供最小罚项的积分表示与被积函数 $f$。
  - target: flrgz2026-lemma4-9
    type: requires
    note: 将全期熵接受集包含转化为 $f$ 的逐点二次下界。
  - target: flrgz2026-lemma2-6
    type: requires
    note: 提供凸二次 BSDE 的有界解唯一性与对偶表示（2.6）。
  - target: bh2008-cor6
    type: compared_with
    note: 注 4.11 仅在「生成元⇒公理」方向援引 BH2008 推论 6 讨论含 $y$ 变量的凸二次 BSDE。
  - target: flrgz2026-cor5-2-q
    type: used_in
    note: 结合分布不变性分类凸二次货币型接受族。
publish: true
status: published
---

## 使用边界与回读

注 4.11 指出，含状态变量 $y$（如 $|g(u,y,z)|\le L|y|+\frac\gamma2|z|^2$）的分层凸二次逆向刻画仍是开放问题：在现金可加情形下等价测度 $Q$ 唯一确定其 Girsanov 核 $q$，而在现金次可加情形下同一子概率密度 $Z=e^{-\int\beta\,du}\mathcal E(\int q\cdot dW)$ 可由多组折现率与核 $(\beta,q)$ 共同生成，无法直接沿用这里的核识别论证。
