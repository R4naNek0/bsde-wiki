---
id: bsde-ambiguous-discounting-control
kind: application
title: 利率模糊下的 BSDE 罚项随机控制与对偶动态规划
summary: 在随机或模糊无风险利率下，凸现金次可加 BSDE 诱导动态风险度量的最小罚项是控制折现率与 Girsanov 核 $(\beta,q)$ 驱动子概率密度到达目标 $Z$ 的最优控制值函数，下确界余循环条件即为该问题的对偶动态规划原理。
topics:
  - cash-subadditive
  - infimal-cocycle
  - dynamic-risk-measures
  - lipschitz-bsde
  - time-consistency
related_papers:
  - ferrari-laeven-rosazza-gianin-zullino-2026-cocycle
  - ferrari-laeven-rosazza-gianin-zullino-2026
related_results:
  - flrgz2026c-prop4-1
  - flrgz2026c-thm3-14
  - flrgz2026-thm3-12
  - flrgz2026-cor5-1
publish: true
---

## 模型与问题

在无风险利率存在模型模糊或借贷利差（如短率 $\beta\in[\underline r,\overline R]$）时，远期现金无法与即期现金等值交换，动态风险度量满足现金次可加性而非现金可加性。对给定的到期子概率密度目标 $Z\in\mathcal Z_{s,t}$，如何安排 $[s,t]$ 上的折现率路径 $\beta$ 与测度漂移 $q$，使总折现惩罚成本最小？

## 化为 BSDE

- 方程（Ferrari 等 2026 余循环稿第 4 节）：对 $X\in L^2(\mathcal F_t)$，$\rho_{s,t}(X):=Y_s$，其中
  $$Y_v=-X+\int_v^t g(w,Y_w,V_w)\,\mathrm{d}w-\int_v^t V_w\cdot\mathrm{d}W_w,\qquad v\in[0,t].$$
- 生成元：$g(v,y,z)$ 关于 $(y,z)$ 凸、关于 $y$ 非增、$\mu$-利普希茨且 $g(\cdot,0,0)=0$；其 Fenchel 共轭为 $G(v,\beta,q):=\sup_{(y,z)}(-\beta y+q\cdot z-g(v,y,z))$，仅在 $0\le\beta\le\mu$、$|q|\le\mu$ 上有限。
- 控制状态与成本：受控子概率密度 $\Lambda^{\beta,q}_{s,t}=\exp(-\int_s^t\beta_v\,\mathrm{d}v+\int_s^t q_v\cdot\mathrm{d}W_v-\frac12\int_s^t|q_v|^2\,\mathrm{d}v)$，总罚项 $c^{\beta,q}_{s,t}=\mathbb E[\int_s^t \Lambda^{\beta,q}_{s,v}G(v,\beta_v,q_v)\,\mathrm{d}v\mid\mathcal F_s]$。

## 对应定理与结论

- Ferrari 等（2026，余循环稿）命题 4.1 证明 $c_{s,t}(Z)=\operatorname*{ess\,min}\{c^{\beta,q}_{s,t}:(\beta,q)\in U,\ \Lambda^{\beta,q}_{s,t}=Z\}$，且最优控制轨线 $(\Lambda^*_{s,u},\Lambda^*_{u,t})$ 精确实现下确界余循环条件 `(IC)` 的极小分解。
- **利率走廊特例（例 4.4）**：$g(v,y,z)=\overline R y^--\underline r y^++\nu|z|$，罚项为可达密度集 $\mathcal D_{s,t}$ 的示性函数，`(IC)` 退化为乘积稳定性 $\mathcal D_{s,t}=\mathcal D_{s,u}\cdot\mathcal D_{u,t}$。
- **二次惩罚利率特例（例 4.5）**：$g(v,y,z)=\max_{0\le\beta\le R}\{-\beta y-\frac{\beta^2}{2\theta}\}$，对确定性目标 $z$ 给出闭式解 $c_{s,t}(z)=\frac{2(1-\sqrt z)^2}{\theta(t-s)}$ 及唯一最优中间折现 $\sqrt{\Lambda^*_u}=\frac{t-u}{t-s}+\frac{u-s}{t-s}\sqrt z$，显示最优策略严格推迟折现。

## 假设边界与符号陷阱

- 要求生成元关于 $y$ **非增**以保证现金次可加性，且关于 $(y,z)$ **联合凸**与 $\mu$-利普希茨以通过线性化 $(\Lambda,\Lambda\beta,\Lambda q)$ 得到弱紧控制集。
- BSDE 终端取头寸负值 $-X$，且注意 $V_w$ 为扩散敞口过程，与对偶子概率密度 $Z\in\mathcal Z_{s,t}$ 区分。
