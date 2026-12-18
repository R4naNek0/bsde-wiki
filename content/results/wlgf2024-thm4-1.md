---
id: wlgf2024-thm4-1
kind: result
result_scope: bsde_theory
bsde_role: central
aliases:
  - 解的控制表示
  - BSDE control representation
paper: wang-li-gu-fan-2024
title: $(y,z)$ 联合凸二次 BSDE 的唯一性与显式线性控制表示（Theorem 4.1）
location: Wang–Li–Gu–Fan（2024，arXiv:2401.17560 修订稿），第 4 节定理 4.1、注 4.2 与引理 4.3，式 (4.1)–(4.9)（无待核原 PDF）
source_url: https://arxiv.org/abs/2401.17560
topics:
  - quadratic-bsde
  - convex-generator
  - legendre-fenchel
  - dual-representation
  - unbounded-terminal
goals:
  - existence
  - uniqueness
  - control_representation
  - dual_representation
dimension_y: scalar
noise: brownian
terminal:
  boundedness: unbounded_allowed
  integrability: asymmetric_exp_moment
driver:
  y:
    - jointly_convex
    - lipschitz
  z:
    - quadratic_growth
    - convex
assumptions:
  - $g$ 关于 $(y,z)$ 连续，满足 (EX)、(UN2) 及 (UN3)（$g(t,\cdot,\cdot)$ 关于 $(y,z)$ 联合凸；注 4.2(ii) 证其自动蕴含关于 $y$ 一致 $\beta$-利普希茨连续）。
  - 负部具确定阶指数矩（$p>\gamma$），正部具任意阶指数矩（$\forall\bar p>\gamma$）。
solution:
  existence: 存在适应解 $(Y,Z)$ 满足式 (2.1) 与 (2.2)（$\forall\bar p>\gamma$）。
  uniqueness: 在上述解类中唯一，且 $Y_t$ 具显式折现期望下确界表达式（最优控制 $(r^*,q^*)\in\partial_{(y,z)}g(s,Y_s,Z_s)$ 可达）。
proof_links:
  - 引理 4.3
  - 联合 Legendre–Fenchel 共轭
verification: verified_original
statement: 当生成元满足 (EX)+(UN2) 且关于 $(y,z)$ 联合凸 (UN3) 时，二次 BSDE (1.1) 的唯一无界解值过程 $Y_t$ 可显式表示为折现线性控制期望的本质下确界，且最优控制在联合次微分 $(r^*,q^*)$ 处可达。
precise_statement: |-
  设 $g$ 连续、满足 (EX)、(UN2) 与 (UN3)（$(y,z)$ 联合凸），且负部具 $p>\gamma$ 阶指数矩、正部具任意阶指数矩。记联合共轭 $f(\omega,t,r,q):=\sup_{(y,z)}(ry+qz-g(\omega,t,y,z))$，容许控制集 $\mathcal A$ 为满足 $-\beta\le r_\cdot\le\beta$、$\mathcal E(q)$ 一致可积、$\mathbb E^{\mathbb Q}[\int_0^T|q_s|^2\,\mathrm{d}s]<\infty$ 及 $\mathbb E^{\mathbb Q}[|\xi|+\int_0^T|f(s,r_s,q_s)|\,\mathrm{d}s]<\infty$ 的过程对 $(r,q)$。则 BSDE (1.1) 存在唯一满足 (2.1)–(2.2) 的解 $(Y,Z)$，且有显式表示：
  $$Y_t=\operatorname*{ess\,inf}_{(r,q)\in\mathcal A}\mathbb E^{\mathbb Q}\!\left[e^{-\int_t^T r_s\,\mathrm{d}s}\xi+\int_t^T e^{-\int_t^s r_u\,\mathrm{d}u}f(s,r_s,q_s)\,\mathrm{d}s\,\Big|\,\mathcal F_t\right],$$
  且下确界由联合次微分 $(r^*_s,q^*_s)\in\partial_{(y,z)}g(s,Y_s,Z_s)$ 达到。
hypotheses:
  - $d$ 维布朗运动滤过，$T>0$，(EX)+(UN2)+(UN3) 与非对称指数矩条件。
hypotheses_detail: 注 4.2(ii) 证明 (EX)(2)+(UN2)+(UN3) 自动推出 $|g(t,y_1,z)-g(t,y_2,z)|\le\beta|y_1-y_2|$（式 (4.2)），因此本定理假设严格强于 Delbaen–Hu–Richou（2011），换取的是闭式折现线性控制公式而非隐式对偶 BSDE。
conclusion: 给出联合凸无界二次 BSDE 的闭式随机最优控制价值函数表示（亦对应利率模糊/随机折现风险度量的显式对偶结构）。
proof_idea: 将对偶方程线性化为带折现率 $r_s\in[-\beta,\beta]$ 的线性 BSDE (4.3) 直接求闭式解 (4.4)；以 Itô 公式证 $Y_t\le Y^{r,q}_t$，再借引理 4.3 证联合次微分 $(r^*,q^*)$ 诱导一致可积鞅并落入 $\mathcal A$。
proof_sketch: 对任意 $(r,q)\in\mathcal A$，对 $e^{-\int_0^t r_s\,\mathrm{d}s}Y_t$ 用 Itô 与控制收敛得 $Y_t\le Y^{r,q}_t$；对 $(r^*,q^*)\in\partial_{(y,z)}g(s,Y_s,Z_s)$，由 (4.2) 知 $r^*_s\in[-\beta,\beta]$ 且 $f\ge-\overline\alpha_t+\frac{1}{2\gamma}|q|^2$，引理 4.3 对 $e^{\beta s}Y_s$ 利用 $0\le\beta+r^*_s\le 2\beta$ 与 Fenchel 证 $(M^*_{\tau_n})$ 一致可积，再验 $f(s,r^*_s,q^*_s)\in L^1(\mathbb Q^*)$ 完证。
key_step: 利用联合凸性把 $y$ 也纳入 Legendre–Fenchel 共轭，化非线性对偶 BSDE 为带折现因子 $e^{-\int_t^s r_u\,\mathrm{d}u}$ 的显式线性期望，且引理 4.3 利用 $\beta+r^*\in[0,2\beta]$ 闭合熵估计。
proof_steps:
  - source: 第 4 节注 4.2、引理 4.3 与定理 4.1 证明
    detail: 证 $y$-Lipschitz (4.2)、证 $Y\le Y^{r,q}$、以引理 4.3 证 $(r^*,q^*)\in\mathcal A$ 并取等号。
sources_of_steps:
  - Wang–Li–Gu–Fan（2024）arXiv 修订稿，第 4 节
relations:
  - target: wlgf2024-thm3-1-iii
    type: compared_with
    note: 用更强的联合凸性 (UN3) 把隐式对偶 BSDE (3.2) 显式求解为线性折现期望。
  - target: flrgz2026c-prop4-1
    type: compared_with
    note: 可对照有界/利普希茨联合凸现金次可加 BSDE 的最小罚项控制表示。
publish: true
status: published
---

## 补充说明

在随机折现风险度量视角下，本定理中的控制变量 $r_s\in[-\beta,\beta]$ 与 $q_s$ 分别扮演随机折现率与测度漂移核角色，与 Ferrari 等（2026，余循环稿）命题 4.1 形成鲜明对照（前者为无界二次，后者为 $L^2$ 利普希茨非增）。
