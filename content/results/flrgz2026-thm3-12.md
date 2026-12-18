---
id: flrgz2026-thm3-12
kind: result
result_scope: financial_economics
bsde_role: instantiated
aliases:
  - 接受集与风险表示
  - BSDE risk representation
paper: ferrari-laeven-rosazza-gianin-zullino-2026
title: 分层接受族的 Lipschitz BSDE 刻画（Theorem 3.12(i)–(ii)）
location: Ferrari 等（arXiv:2611.35922v1），定理 3.12(i)–(ii)
source_url: https://arxiv.org/pdf/2611.35922v1
topics:
  - dynamic-risk-measures
  - acceptance-sets
  - lipschitz-bsde
goals:
  - characterization
  - existence
  - uniqueness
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
  - $p\in(1,\infty]$，$\mu>0$，$A^\bullet$ 为 $L^p$ 中的分层接受族。
  - 正则性（定义 2.3）：归一化 $(S^\bullet_{\mathrm{nor}})$、局部性 $(S^\bullet_{\mathrm{loc}})$、层分解 $(S^\bullet_{\mathrm{dec}})$、水平右连续性 $(S^\bullet_{\mathrm{lrc}})$。
  - 带常数 $\mu$ 的分层 Lipschitz 支配 $(S^\bullet_{\mathrm{Lip}})$：$A^m_{s,t}+A^{n,\mu}_{s,t}\subseteq A^{m+n}_{s,t}$。
solution:
  existence: 对每个 $X\in L^p(\mathcal F_t)$，BSDE（2.5）有解 $(Y,Z)$ 满足 $\sup_{r\le t}|Y_r|\in L^p$（即 $Y\in\mathcal S^p$，见原文）。
  uniqueness: 在 $Y\in\mathcal S^p$ 解类中解唯一；诱导该族的 $\mu$-Lipschitz 生成元 $g$ 在 $P\otimes dt$-a.e. 意义下唯一。
proof_links:
  - 命题 3.4
  - 引理 3.10
  - 引理 3.14
verification: verified_original
statement: 分层接受族由 $\mu$-Lipschitz BSDE 诱导，当且仅当其正则且满足带常数 $\mu$ 的分层 Lipschitz 支配；此时生成元唯一。
precise_statement: 固定 $p\in(1,\infty]$ 与 $\mu>0$。(i) $L^p$ 中的分层接受族 $A^\bullet$ 由某个 $\mu$-Lipschitz 生成元 $g(t,y,z)$ 诱导（即 $A^m_{s,t}=A^{m,g}_{s,t}$），当且仅当 $A^\bullet$ 正则且满足带常数 $\mu$ 的 $(S^\bullet_{\mathrm{Lip}})$。(ii) 此时 $g$ 在 $P\otimes dt$-a.e. 下唯一，$\rho^{A^\bullet}=\rho^g$ 于 $L^p$，且 $A^\bullet$ 自动满足 $(S^\bullet_{\mathrm{lmon}})$、$(S^\bullet_{\mathrm{ub}})$、$(S^\bullet_{\mathrm{lb}})$ 与 $(S^\bullet_{\mathrm{mon}})$；若 $p<\infty$ 或 $g$ 凸，则 $A^\bullet$ 还满足闭性 $(S^\bullet_{\mathrm{cl}})$（$p<\infty$ 为 $L^p$ 范数闭，$p=\infty$ 为 $\sigma(L^\infty,L^1)$-闭）。
hypotheses:
  - 有限期限 $T>0$，满足通常条件的 $d$ 维布朗运动增广自然滤过 $\mathbb F=(\mathcal F_t)_{t\in[0,T]}$，$0\le s\le u\le t\le T$。
  - $p\in(1,\infty]$，$\mu>0$，$A^\bullet$ 为 $L^p$ 中的分层接受族。
  - 正则性：$(S^\bullet_{\mathrm{nor}})$、$(S^\bullet_{\mathrm{loc}})$、$(S^\bullet_{\mathrm{dec}})$、$(S^\bullet_{\mathrm{lrc}})$；以及分层 Lipschitz 支配 $(S^\bullet_{\mathrm{Lip}})$。
hypotheses_detail: $\mu$-Lipschitz 生成元指 $\mathcal P\otimes\mathcal B(\mathbb R)\otimes\mathcal B(\mathbb R^d)$-可测函数 $g$ 满足 $g(\cdot,0,0)=0$ 且 $|g(\cdot,y,z)-g(\cdot,y^\prime,z^\prime)|\le\mu(|y-y^\prime|+|z-z^\prime|)$。基准族 $A^{\bullet,\mu}$ 由 $g^{\bullet,\mu}(y,z)=\mu(|y|+|z|)$ 诱导。BSDE（2.5）以 $Y_t=-X$ 为终端条件，$\rho^g_{s,t}(X)=Y_s$。
conclusion: 无需预先假设风险度量适定、单调或时间一致，全部由五条接受集公理导出并唯一确定生成元。
proof_idea: 将风险度量反号为动态非线性评价 $\mathcal E_{s,t}[\xi]=\rho_{s,t}(-\xi)$，归约至 $L^2$ 后调用 Peng（2005）定理 3.1。
proof_sketch: 充分性先经注 3.9、引理 3.10 与命题 3.4 导出适定性、受控条件 `(Dom)` 与时间一致性，再由引理 3.14 转入 $L^2$ 空间取 $g$；必要性对两解作差得生成元 $f(r,y,z)=g(r,Y^2_r+y,Z^2_r+z)-g(r,Y^2_r,Z^2_r)\le g^{\bullet,\mu}(y,z)$，由比较定理 (F3) 与引理 3.10(b) 证 $(S^\bullet_{\mathrm{Lip}})$。
key_step: 核心在 $p=2$ 处衔接 Peng（2005）定理 3.1，再用 Jiang（2008）短时极限在可数稠密集上证唯一性，对 $p=\infty$ 且 $g$ 凸的 $\sigma(L^\infty,L^1)$-闭性用 Krein–Šmulian 定理。
proof_steps:
  - source: 原文（Step 1）
    detail: 从正则性与 $(S^\bullet_{\mathrm{Lip}})$ 导出 $(S^\bullet_{\mathrm{lmon}})$、$(S^\bullet_{\mathrm{mon}})$、适定性、受控条件 `(Dom)` 与时间一致性。
  - source: 原文（Step 2–3）
    detail: 以引理 3.14 归约到 $p=2$，调用 Peng 定理 3.1 得可预测版本 $g$，用式（3.7）证唯一性并回传至 $L^p$。
  - source: 原文（Step 4）
    detail: 必要性由差 BSDE 比较定理导出 $(S^\bullet_{\mathrm{Lip}})$，并用 (F2) 与 Krein–Šmulian 定理证闭性 $(S^\bullet_{\mathrm{cl}})$。
sources_of_steps:
  - arXiv:2611.35922v1
  - arXiv:2611.35922v1
relations:
  - target: flrgz2026-prop3-4-c
    type: requires
    note: 由层分解 $(S^\bullet_{\mathrm{dec}})$ 导出时间一致性。
  - target: flrgz2026-lemma3-10
    type: requires
    note: 由 $(S^\bullet_{\mathrm{Lip}})$ 导出受控条件 `(Dom)`。
  - target: flrgz2026-lemma3-14
    type: requires
    note: 完成 $L^p$ 与 $L^2$ 之间的空间转移与回传。
  - target: peng-2005
    type: requires
    note: 定理 3.1 在 $L^2$ 上构造 Lipschitz 生成元。
  - target: flrgz2026-thm3-12-limit
    type: used_in
    note: 显式短时公式识别生成元。
  - target: interest-rate-corridor
    type: used_in
    note: 利率走廊压力测试应用。
publish: true
status: published
---

## 使用边界与回读

注 3.11 说明为何排除 $p=1$：$L^1$-理论下的 Lipschitz BSDE（[BDH+03] 第 6 节 (H7)）要求生成元关于 $z$ 具次线性增长，但基准生成元 $g^{\bullet,\mu}(y,z)=\mu(|y|+|z|)$ 关于 $z$ 为线性增长，故 $(S^\bullet_{\mathrm{Lip}})$ 无法在 $L^1$ 中使用。
