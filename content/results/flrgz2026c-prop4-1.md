---
id: flrgz2026c-prop4-1
kind: result
result_scope: stochastic_control
bsde_role: instantiated
aliases:
  - 对偶动态规划
  - stochastic control value function
paper: ferrari-laeven-rosazza-gianin-zullino-2026-cocycle
title: BSDE 诱导风险度量最小罚项的随机控制表示与对偶动态规划（Proposition 4.1）
location: Ferrari 等（2026，余循环稿），第 4 节命题 4.1 及附录 B，式 (4.1)–(4.2)、(B.1)–(B.2)（当前解析稿无待核原 PDF）
source_url: https://arxiv.org/pdf/2611.34192v2
topics:
  - dynamic-risk-measures
  - cash-subadditive
  - infimal-cocycle
  - lipschitz-bsde
  - dual-representation
goals:
  - control_representation
  - dual_representation
  - application
dimension_y: scalar
noise: brownian
terminal:
  boundedness: unbounded_allowed
  integrability: lp_finite
driver:
  y:
    - lipschitz
    - jointly_convex
  z:
    - lipschitz
    - convex
assumptions:
  - 布朗运动滤过下 $X\in L^2(\mathcal F_t)$，$\rho_{s,t}(X):=Y_s$ 由 BSDE $Y_v=-X+\int_v^t g(w,Y_w,V_w)\,\mathrm{d}w-\int_v^t V_w\cdot\mathrm{d}W_w$ 诱导。
  - $g(\omega,v,y,z)$ 关于 $(y,z)$ 联合凸、关于 $y$ 非增、$\mu$-利普希茨连续且 $g(\cdot,0,0)=0$。
solution:
  existence: 对任意 $X\in L^2(\mathcal F_t)$，经典利普希茨 BSDE 存在唯一 $L^2$ 解；对有限罚项目标密度 $Z$，最优控制 $(\beta^*,q^*)\in U$ 存在。
  uniqueness: BSDE 解在 $L^2$ 空间中唯一；最优控制 $(\beta^*,q^*)$ 未声称唯一。
proof_links:
  - Fenchel–Moreau 对偶
  - 定理 3.14
verification: verified_original
statement: 对凸、非增、$\mu$-利普希茨 BSDE 诱导的现金次可加动态风险度量，其最小罚项 $c_{s,t}(Z)$ 等于以折现率与 Girsanov 核 $(\beta,q)$ 驱动子概率密度到达 $Z$ 的最优随机控制值函数，且最优轨线实现 `(IC)` 的极小分解。
precise_statement: |-
  记 $G(v,\beta,q):=\sup_{(y,z)}(-\beta y+q\cdot z-g(v,y,z))$，容许控制集 $U$ 为满足 $0\le\beta\le\mu$、$|q|\le\mu$ 的可预测过程对 $(\beta,q)$，受控密度 $\Lambda^{\beta,q}_{s,t}:=\exp(-\int_s^t\beta_v\,\mathrm{d}v+\int_s^t q_v\cdot\mathrm{d}W_v-\frac12\int_s^t|q_v|^2\,\mathrm{d}v)$，预期成本 $c^{\beta,q}_{s,t}:=\mathbb E[\int_s^t \Lambda^{\beta,q}_{s,v}G(v,\beta_v,q_v)\,\mathrm{d}v\mid\mathcal F_s]$。对任意 $0\le s\le u\le t$ 与满足 $c_{s,t}(Z)<\infty$ a.s. 的 $Z\in\mathcal Z_{s,t}$：
  (a) $c_{s,t}(Z)=\operatorname*{ess\,min}\{c^{\beta,q}_{s,t}:(\beta,q)\in U,\ \Lambda^{\beta,q}_{s,t}=Z\}$ a.s.；
  (b) 若 $(\beta^*,q^*)$ 达到 (a) 中极小值且 $\Lambda^*:=\Lambda^{\beta^*,q^*}$，则 $(\Lambda^*_{s,u},\Lambda^*_{u,t})\in\Phi_u(Z)$ 达到下确界余循环 `(IC)` 中的本质下确界，且 $c_{s,u}(\Lambda^*_{s,u})=c^{\beta^*,q^*}_{s,u}$、$c_{u,t}(\Lambda^*_{u,t})=c^{\beta^*,q^*}_{u,t}$。
hypotheses:
  - $d$ 维布朗运动滤过，$0\le s\le u\le t$，$X\in L^2(\mathcal F_t)$。
  - $g$ 关于 $(y,z)$ 凸、关于 $y$ 非增、$\mu$-利普希茨且 $g(\cdot,0,0)=0$；目标 $Z\in\mathcal Z_{s,t}$ 满足 $c_{s,t}(Z)<\infty$ a.s.。
hypotheses_detail: 由关于 $y$ 非增及 $\mu$-利普希茨性，$G(v,\beta,q)<+\infty$ 必蕴含 $0\le\beta\le\mu$ 与 $|q|\le\mu$。
conclusion: 赋予 `(IC)` 明确的随机控制语义：下确界余循环性质正是最小罚项控制问题的对偶动态规划原理。
proof_idea: 引入线性化变量 $b=\Lambda\beta,\ \eta=\Lambda q$ 使动力学线性且控制集 $K$ 凸并 $L^2$-弱紧，用 Fenchel–Moreau 对偶证明值函数 $\phi(Z)=\mathbb E[c_{s,t}(Z)]$，再结合次余循环不等式夹逼导出 (b)。
proof_sketch: 令 $b=\Lambda\beta$、$\eta=\Lambda q$，则 $\Lambda_v=1-\int_s^v b_w\,\mathrm{d}w+\int_s^v\eta_w\cdot\mathrm{d}W_w$，而透视函数 $\hat G(v,\Lambda,b,\eta)=\Lambda G(v,b/\Lambda,\eta/\Lambda)$ 联合凸且下半连续；利用 Rockafellar 积分泛函下半连续定理与 $(L^1,L^\infty)$ 上的 Fenchel–Moreau 定理证 $\phi(Z)=\mathbb E[c_{s,t}(Z)]$ 及极小元可达，粘贴延拓至 $c_{s,t}(Z)<\infty$；(b) 由 (4.2)、(B.1) 与 (3.6) 夹逼立得。
key_step: 通过透视变换 $(b,\eta)=(\Lambda\beta,\Lambda q)$ 将非线性乘性控制线性化，确保控制值函数凸且 $L^1$-下半连续并实现可达性。
proof_steps:
  - source: 附录 B 命题 4.1(a) 证明
    detail: 作控制线性化 $b=\Lambda\beta,\eta=\Lambda q$，在 $L^2$-弱紧凸集 $K$（式 (B.2)）上证 $\phi$ 凸、弱下半连续且极小可达。
  - source: 附录 B 命题 4.1(a)–(b) 证明
    detail: 用 Fenchel–Moreau 定理识别 $\phi(Z)=\mathbb E[c_{s,t}(Z)]$，粘贴推广到 $c_{s,t}(Z)<\infty$，再夹逼导出 (b)。
sources_of_steps:
  - Ferrari 等（2026）预印本源稿，第 4 节与附录 B
relations:
  - target: flrgz2026c-thm3-14
    type: requires
    note: 使用 $L^2$ 空间上的 `(IC)` 与次余循环不等式 (3.6)。
  - target: delbaen-peng-rosazza-gianin-2010
    type: generalizes
    note: 当 $g$ 独立于 $y$ 时退化为 [DPR10] 定理 3.2(i)（注 4.3）。
  - target: bsde-ambiguous-discounting-control
    type: used_in
    note: 支撑利率走廊（例 4.4）与二次惩罚利率（例 4.5）应用分析。
publish: true
status: published
---

## 补充说明

若 $g$ 独立于 $y$（现金可加情形），则 $\beta\equiv 0$，由鞅表示定理目标概率密度 $Z$ 唯一确定 Girsanov 核 $q$，控制极小化消失并退化为 [DPR10] 的经典罚项公式（注 4.3）。
