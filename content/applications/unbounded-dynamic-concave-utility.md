---
id: unbounded-dynamic-concave-utility
kind: application
title: 无界禀赋下的动态凹效用与对偶测度可达性
summary: 将无界随机禀赋 $\xi$ 的动态凹效用（等价于动态凸风险度量）表示为四类增长机制（二次、次二次、对数超线性、线性）凸 BSDE 的唯一解，并由次微分核实现最优等价测度可达。
topics:
  - dynamic-concave-utility
  - dual-representation
  - dynamic-risk-measures
  - quadratic-bsde
  - sub-quadratic-bsde
  - super-linear-bsde
  - unbounded-terminal
related_papers:
  - fan-hu-tang-2026
  - fan-hu-tang-2026-unified
  - ferrari-laeven-rosazza-gianin-zullino-2026
related_results:
  - fht2026-thm3-2-i
  - fht2026-thm3-2-ii
  - fht2026-thm3-2-iii
  - fht2026-thm3-2-iv
  - flrgz2026-lemma2-6
publish: true
---

## 模型与问题

在金融数学与风险管理中，对无界到期禀赋 $\xi\in\mathcal A(\mathcal F_T)$（如几何布朗运动看涨期权支付 $(X_T-K)^+$ 或无界 SDE 终值），给定非负凸惩罚核函数 $f(\omega,t,q)$，考虑动态凹效用：
$$U_t(\xi):=\operatorname*{ess\,inf}_{q\in Q(\xi,f)}\mathbb E^{\mathbb Q_q}\!\left[\xi+\int_t^T f(s,q_s)\,\mathrm{d}s\,\Big|\,\mathcal F_t\right],$$
等价地 $\rho_t(X):=-U_t(-X)$ 为动态凸风险度量。核心问题是：选取何种容许测度集 $Q(\xi,f)$ 与禀赋空间 $\mathcal A(\mathcal F_T)$，使 $U_t(\xi)$ 恰好等于某条 BSDE 的唯一解且极小测度在 $Q(\xi,f)$ 内可达？

## 化为 BSDE

- 方程（Fan–Hu–Tang 2026 式 (3.3)）：
  $$Y_t=\xi-\int_t^T g(s,Z_s)\,\mathrm{d}s+\int_t^T Z_s\cdot\mathrm{d}B_s,\qquad t\in[0,T].$$
- 生成元：$g(\omega,t,z):=\sup_{q\in\mathbb R^d}(z\cdot q-f(\omega,t,q))$（$f$ 的 Fenchel–Legendre 共轭）。
- 终端条件：按 $f$ 的增长速度分层匹配四类线性空间 $\mathcal A(\mathcal F_T)$：
  1. $f\ge\frac{1}{2\gamma}|q|^2$（二次 $g$）$\leftrightarrow$ $\bigcap_{\mu>0}\exp(\mu L)$；
  2. $f\ge\gamma^{-\frac{1}{\alpha-1}}|q|^{\alpha^*}$（次二次 $g$，$\alpha\in(1,2)$）$\leftrightarrow$ $\bigcap_{\mu>0}\exp(\mu L^{2/\alpha^*})$；
  3. $f\ge c\exp(\frac{2\gamma^{-1}}{\lambda}|q|^{1/\lambda})-c$（对数超线性 $g$，$\lambda>0$）$\leftrightarrow$ $\bigcup_{\mu>0}L\exp[\mu(\ln L)^{1+2\lambda}]$；
  4. $f=+\infty$（$|q|>\gamma$，线性 $g$）$\leftrightarrow$ $\bigcap_{\bar\mu>0}L\exp[\bar\mu(\ln L)^{1/2}]$。

## 对应定理与结论

- Fan–Hu–Tang（2026）定理 3.2(i)–(iv) 证明在四类空间上 $U_t(\xi)=Y_t$，唯一解存在，且下确界在 $\tilde q_s\in\partial g(s,Z_s)$ 处可达。
- Ferrari 等（2026，接受集稿）引理 2.6 直接调用定理 3.2(i) 并作符号反转，在 $L^\infty$ 上获得凸二次 BSDE 风险度量的可达对偶表示（用于验证分布不变情形的严格单调性）。
- Fan–Hu–Tang（2026，统一理论稿）第 4.2 节进一步将对数次线性情形对应至星形风险度量。

## 假设边界与符号陷阱

- **容许测度集不能过宽或过窄**：Delbaen–Hu–Bao（2011）的 $Q_1$ 在无界 $\xi$ 下可能使期望无定义，Drapeau 等（2016）的 $Q_2$（有界密度）又难以保证极小元可达；必须按 $Q(\xi,f)$ 要求 $\mathbb E^{\mathbb Q_q}[|\xi|+\int_0^T f(s,q_s)\,\mathrm{d}s]<\infty$。
- **效用与风险符号转换**：若改用风险度量 $\rho_t(X)=-U_t(-X)$，终端变为 $-X$，极大化替换极小化，BSDE 漂移号同步反转。
