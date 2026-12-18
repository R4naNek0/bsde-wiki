---
id: hwwx2026-thm5-1
kind: result
result_scope: financial_economics
bsde_role: none
aliases:
  - 现金次可加风险
  - cash subadditive risk measures
paper: han-wang-wang-xia-2026
title: 归一化拟星形现金次可加风险度量的下包络表示（Theorem 5.1）
location: Han–Wang–Wang–Xia（2026），第 5.1 节定理 5.1（thm:PH），式 (5.2)
source_url: https://doi.org/10.1287/moor.2022.0312
topics:
  - cash-subadditive
  - quasi-star-shaped
  - dual-representation
goals:
  - characterization
dimension_y: not_applicable
noise: not_applicable
terminal:
  boundedness: bounded
  integrability: l_infinity
driver:
  y:
    - not_applicable
  z:
    - not_applicable
assumptions:
  - $\rho:\mathcal X\to\mathbb R$ 为 $L^\infty$ 上的泛函（损失约定）。
solution:
  existence: not_applicable
  uniqueness: not_applicable
proof_links:
  - 引理 3.1
  - 命题 5.1
verification: verified_original
statement: 泛函 $\rho:L^\infty\to\mathbb R$ 是归一化（或拟归一化）、拟星形、现金次可加风险度量，当且仅当它可表示为某族归一化（或拟归一化）、拟凸、现金次可加风险度量的极小值。
precise_statement: |-
  对 $\rho:\mathcal X\to\mathbb R$，下列两项等价：
  (i) $\rho$ 是归一化、拟星形、现金次可加的风险度量；
  (ii) 存在一族归一化、拟凸、现金次可加的风险度量 $\mathcal C$，使得对一切 $X\in\mathcal X$，
  $$\rho(X)=\min_{\psi\in\mathcal C}\psi(X).$$
  注：证明后正文说明，可将 (i) 与 (ii) 中的「归一化」同时替换为「拟归一化」，等价性仍成立。
hypotheses:
  - 静态概率空间 $(\Omega,\mathcal F,P)$，$\mathcal X=L^\infty$（无需无原子性）。
hypotheses_detail: 命题 5.1 的构造依赖 CS 蕴含的 $L^\infty$-连续性以保证 $m_Z(t)=\sup\{m:\rho(Z+m)=t\}$ 满足 $\rho(Z+m_Z(t))=t$。
conclusion: 在现金次可加框架下完整推广 Castagnoli 等（2022）关于星形货币型风险度量的表示定理。
proof_idea: 充分性由引理 3.1 保证拟星形性与拟归一化在下确界下封闭；必要性由命题 5.1 通过凸分层接受集 $\mathcal A^t_Z$ 构造支承度量 $\tilde\rho_Z$。
proof_sketch: 对固定 $Z\in\mathcal X$ 与水平 $t\in D_\rho$，令 $m_Z(t)=\sup\{m:\rho(Z+m)=t\}$，$\mathcal A^t_Z=\bigcup_{\lambda\in[0,1]}\{X:X\le\lambda(Z+m_Z(t))+(1-\lambda)t\}$，$\tilde\rho_Z(X)=\inf\{t:X\in\mathcal A^t_Z\}$。验证 $\mathcal A^t_Z$ 为凸集得 $\tilde\rho_Z$ 拟凸，由 $m_Z(t+c)\ge m_Z(t)+c$（$c\ge 0$）得 CS，且由命题 5.1 有 $\rho(X)=\min_Z\tilde\rho_Z(X)$。
key_step: 用单点 $Z+m_Z(t)$ 与常数 $t$ 形成的星形凸包 $\mathcal A^t_Z$ 代替 $\rho_Z$，同时保留归一化、拟凸性与现金次可加性。
proof_steps:
  - source: 第 5.1 节命题 5.1 与定理 5.1 证明
    detail: 以引理 3.1 证 (ii)$\Rightarrow$(i)；以命题 5.1 的 $\tilde\rho_Z$ 验证归一化、拟凸与 CS 证 (i)$\Rightarrow$(ii)。
sources_of_steps:
  - Han–Wang–Wang–Xia（2026）作者源稿，第 5.1 节
relations:
  - target: hwwx2026-thm4-1
    type: extends
    note: 在一般 CS 下包络基础上进一步保持归一化与拟星形结构。
  - target: hwwx2026-prop3-2
    type: requires
    note: 说明为何需用拟星形/拟归一化而非星形/归一化。
publish: true
status: published
---

## 补充说明

本定理可直接应用于递减 $\Lambda$ 的 $\Lambda\operatorname{VaR}$（拟归一化版本）以及确定性贴现模糊的 $\alpha$-MEU 确定性等价（命题 3.4）。
