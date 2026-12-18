---
id: flrgz2026-thm3-12-properties
kind: result
result_scope: financial_economics
bsde_role: instantiated
aliases:
  - 接受集与风险表示
  - BSDE risk representation
paper: ferrari-laeven-rosazza-gianin-zullino-2026
title: 分层接受集公理与 Lipschitz 生成元结构的一一对应（Theorem 3.12(iii)）
location: Ferrari 等（arXiv:2611.35922v1），定理 3.12(iii)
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
    - lipschitz
  z:
    - lipschitz
assumptions:
  - $p\in(1,\infty]$，$\mu>0$，$g$ 为 $\mu$-Lipschitz 生成元。
solution:
  existence: not_applicable
  uniqueness: not_applicable
proof_links:
  - 引理 3.15
verification: verified_original
statement: 对任意 $\mu$-Lipschitz 生成元 $g$，诱导分层接受族 $A^{\bullet,g}$ 的七项公理与 $g$ 的对应结构性质逐一等价；特别地，现金次可加性恰等价于 $g$ 关于状态变量 $y$ 非增。
precise_statement: |-
  以下七组等价各自独立成立（生成元性质在 $P\otimes dt$-a.e. 意义下理解）：
  - $(S^\bullet_{\mathrm{cx}})\iff g$ 关于 $(y,z)$ 联合凸；
  - $(S^\bullet_{\mathrm{star}})\iff g$ 星形（$g(\cdot,\lambda y,\lambda z)\le\lambda g(\cdot,y,z)$，$\forall\lambda\in(0,1]$）；
  - $(S^\bullet_{\mathrm{cc}})\iff g(\cdot,y,0)=0$ 对所有 $y\in\mathbb R$ 成立；
  - $(S^\bullet_{\mathrm{exp}})\iff g\ge0$；
  - $(S^\bullet_{\mathrm{csa}})\iff g$ 关于 $y$ 非增；
  - $(S^\bullet_{\mathrm{ca}})\iff g$ 为货币型生成元（与 $y$ 无关）；
  - $(S^\bullet_{\mathrm{cx}})+(S^\bullet_{\mathrm{cc}})\iff g$ 为凸货币型生成元。
hypotheses:
  - 有限期限 $T>0$，满足通常条件的 $d$ 维布朗运动增广自然滤过 $\mathbb F=(\mathcal F_t)_{t\in[0,T]}$。
  - $p\in(1,\infty]$，$\mu>0$，$g$ 为 $\mu$-Lipschitz 生成元。
hypotheses_detail: 研究给定生成元 $g$ 诱导的次水平分层族 $A^{\bullet,g}$；全部集合公理定义见表 1。BSDE（2.5）以 $Y_t=-X$ 为终端条件。
conclusion: 可在分层接受集公理与 BSDE 生成元结构之间双向直接转译。
proof_idea: 先由引理 3.15 归约到 $L^2$ 空间；「生成元 $\Rightarrow$ 集合」靠 BSDE 比较定理与缩放/平移不变性，「集合 $\Rightarrow$ 生成元」统一借 Jiang 短时极限（3.7）沿几乎处处收敛子列读出。
proof_sketch: 以现金次可加性为例：令 $\bar Y_r=Y_r+k$（$k\in L^2_+(\mathcal F_s)$），其对应生成元为 $g(\cdot,y-k,z)$；若 $g$ 关于 $y$ 非增则 $g(\cdot,y-k,z)\ge g(\cdot,y,z)$，比较定理即得 $\rho^g_{s,t}(X-k)\le\rho^g_{s,t}(X)+k$。反之对 $X=-y-z\cdot\Delta_\varepsilon W_t$ 代入式（3.7）得 $g(t,y+k,z)\le g(t,y,z)$。
key_step: 证明 $(S^\bullet_{\mathrm{cx}})+(S^\bullet_{\mathrm{cc}})\Rightarrow g$ 与 $y$ 无关时，将 $(y,z)$ 写成 $(0,2z)$ 与 $(2y,0)$ 的中点，由联合凸性与 $g(\cdot,2y,0)=0$ 得 $g(\cdot,y,z)\le\frac12 g(\cdot,0,2z)$；$\mathbb R$ 上有上界的凸函数必为常数。
proof_steps:
  - source: 原文
    detail: 借引理 3.2、3.3 与 3.15 归约至 $p=2$，证明凸性等价。
  - source: 原文
    detail: 依次利用解的缩放、平移、比较定理与短时极限（3.7）完成其余六项等价。
sources_of_steps:
  - arXiv:2611.35922v1
  - arXiv:2611.35922v1
relations:
  - target: flrgz2026-lemma3-15
    type: requires
    note: 将结构性质的检验从 $L^p$ 转移至 $L^2$ 空间。
  - target: flrgz2026-thm3-12-limit
    type: requires
    note: 借短时极限公式从风险性质反推生成元结构。
  - target: flrgz2026-thm4-7
    type: used_in
    note: 由现金可加性导出生成元与状态变量 $y$ 无关。
publish: true
status: published
---

## 使用边界与回读

条件保常性 $(S^\bullet_{\mathrm{cc}})$ 仅约束切片 $z=0$（即 $g(\cdot,y,0)=0$），一般不足以消除 $y$ 依赖；须与联合凸性 $(S^\bullet_{\mathrm{cx}})$ 结合，才能推出整个生成元与 $y$ 无关。
