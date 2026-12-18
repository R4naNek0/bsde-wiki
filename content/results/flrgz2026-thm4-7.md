---
id: flrgz2026-thm4-7
kind: result
result_scope: financial_economics
bsde_role: instantiated
aliases:
  - 接受集与风险表示
  - BSDE risk representation
paper: ferrari-laeven-rosazza-gianin-zullino-2026
title: 货币型接受族的 Lipschitz BSDE 表示（Theorem 4.7(i) 正向、(ii)）
location: Ferrari 等（arXiv:2611.35922v1），定理 4.7(i) 正向、(ii)
source_url: https://arxiv.org/pdf/2611.35922v1
topics:
  - dynamic-risk-measures
  - acceptance-sets
  - lipschitz-bsde
goals:
  - existence
  - uniqueness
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
  - $p\in(1,\infty]$，$\mu>0$，$A$ 为 $L^p$ 中的正则货币型接受族（满足 $(S_{\mathrm{nor}})$、$(S_{\mathrm{loc}})$、$(S_{\mathrm{dec}})$ 与闭性 $(S_{\mathrm{cl}})$）。
  - 满足带常数 $\mu$ 的货币型 Lipschitz 支配 $(S_{\mathrm{Lip}})$：$A_{s,t}+A^\mu_{s,t}\subseteq A_{s,t}$，其中 $A^\mu$ 由基准生成元 $g^\mu(z)=\mu|z|$ 诱导。
solution:
  existence: 对每个 $X\in L^p(\mathcal F_t)$，BSDE（2.5）有解 $(Y,Z)$ 满足 $\sup_{r\le t}|Y_r|\in L^p$（即 $Y\in\mathcal S^p$）。
  uniqueness: 在 $Y\in\mathcal S^p$ 解类中解唯一；诱导 $A$ 的 $\mu$-Lipschitz 货币型生成元 $g(t,z)$ 在 $P\otimes dt$-a.e. 下唯一。
proof_links:
  - 定理 3.12
verification: verified_original
statement: 正则货币型接受族在货币型 Lipschitz 支配下，由唯一且与状态变量 $y$ 无关的 $\mu$-Lipschitz 生成元诱导。
precise_statement: |-
  在所列条件下，存在在 $P\otimes dt$-a.e. 意义下唯一的 $\mu$-Lipschitz 货币型生成元 $g(v,z)$，使得 $A=A^g$ 且 $\rho^A=\rho^g$ 于 $L^p$；同时 $A$ 自动满足 $(S_{\mathrm{ub}})$、$(S_{\mathrm{lb}})$ 与 $(S_{\mathrm{mon}})$。进一步，若 $p\in(1,\infty)$，则对每个 $z\in\mathbb R^d$、$q\in[1,2)$ 与几乎所有 $t\in[0,T)$ 成立式（4.6）：
  $$g(t,z)=L^q\text{-}\lim_{\varepsilon\downarrow0}\frac{\rho^A_{t,t+\varepsilon}(-z\cdot\Delta_\varepsilon W_t)}{\varepsilon}.$$
hypotheses:
  - 有限期限 $T>0$，满足通常条件的 $d$ 维布朗运动增广自然滤过 $\mathbb F=(\mathcal F_t)_{t\in[0,T]}$，$0\le s\le u\le t\le T$。
  - $p\in(1,\infty]$，$\mu>0$，$A$ 为 $L^p$ 中的正则货币型接受族，且满足带常数 $\mu$ 的 $(S_{\mathrm{Lip}})$。
hypotheses_detail: 货币型 $\mu$-Lipschitz 生成元指与 $y$ 无关的可预测函数 $g(v,z)$，满足 $g(\cdot,0)=0$ 且 $|g(\cdot,z)-g(\cdot,z^\prime)|\le\mu|z-z^\prime|$。闭性 $(S_{\mathrm{cl}})$ 对 $p<\infty$ 取 $L^p$ 范数拓扑，对 $p=\infty$ 取 $\sigma(L^\infty,L^1)$ 拓扑。BSDE（2.5）以 $Y_t=-X$ 为终端条件，$\rho^g_{s,t}(X)=Y_s$。
conclusion: 在现金可加情形下，零水平接受族与纯 $z$-支配公理 $(S_{\mathrm{Lip}})$ 足以唯一确定与 $y$ 无关的 Lipschitz 生成元。
proof_idea: 通过平移嵌入 $A^m_{s,t}:=A_{s,t}-m$ 化归为分层接受族，调用定理 3.12 后借现金可加性消去 $y$ 变量。
proof_sketch: 由 $\rho^\mu\le\rho^{\bullet,\mu}$，注 4.6 证得 $(S_{\mathrm{Lip}})$ 推出分层支配 $(S^\bullet_{\mathrm{Lip}})$；由注 2.2 得 $A^\bullet$ 正则，调用定理 3.12(i)–(ii) 得 $\mu$-Lipschitz 生成元 $\hat g$，再由现金可加性与定理 3.12(iii) 知 $\hat g$ 与 $y$ 无关。
key_step: 现金可加性经定理 3.12(iii) 消去状态变量 $y$，短时恢复公式（4.6）即式（3.5）取 $y=0$ 的特例。
proof_steps:
  - source: 原文
    detail: 注 4.6 将货币型支配 $(S_{\mathrm{Lip}})$ 提升为嵌入族 $A^m_{s,t}=A_{s,t}-m$ 的分层支配 $(S^\bullet_{\mathrm{Lip}})$。
  - source: 原文
    detail: 调用定理 3.12 得表示与唯一性，并由 $(S^\bullet_{\mathrm{ca}})$ 确认生成元为货币型。
sources_of_steps:
  - arXiv:2611.35922v1
  - arXiv:2611.35922v1
relations:
  - target: flrgz2026-thm3-12
    type: requires
    note: 先在嵌入的分层接受族上取得 Lipschitz BSDE 表示。
  - target: flrgz2026-thm3-12-properties
    type: requires
    note: 由现金可加性识别生成元与 $y$ 无关。
  - target: flrgz2026-cor5-2
    type: used_in
    note: 用于分布不变 Lipschitz 货币型接受族的分类。
publish: true
status: published
---

## 使用边界与回读

式（4.6）仅在 $p<\infty$ 时可直接对 $\rho^A$ 使用；逆向正则性条件见 [flrgz2026-thm4-7-reverse](../flrgz2026-thm4-7-reverse/)，$p=\infty$ 下与最小罚项被积函数互为共轭的结论见 [flrgz2026-thm4-7-dual](../flrgz2026-thm4-7-dual/)。
