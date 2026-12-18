---
id: interest-rate-corridor
kind: application
title: 利率走廊下的压力测试与分段线性 BSDE
summary: 在短率走廊与有界 Girsanov 核情景下定义分层接受族，验证正则性与 Lipschitz 支配后由定理 3.12 恢复分段线性生成元。
topics:
  - dynamic-risk-measures
  - acceptance-sets
  - lipschitz-bsde
related_papers:
  - ferrari-laeven-rosazza-gianin-zullino-2026
related_results:
  - flrgz2026-thm3-12
  - flrgz2026-thm3-12-limit
  - flrgz2026-thm3-12-properties
publish: true
---

## 模型与问题

例 5.8（原文）取 $p\in(1,\infty)$、$r\le R$ 与 $\kappa>0$。由于随机利率下现金可加性失效，监管压力测试由情景集 $\mathcal S$ 定义：每个情景 $(\beta,q)$ 由取值于走廊 $[r,R]$ 的可预测短率 $\beta$ 与满足 $|q|\le\kappa$ 的可预测 Girsanov 核 $q$ 组成。对 $0\le s\le t\le T$ 定义折现测度变换因子：

$$
\Gamma^{\beta,q}_{s,t}:=\exp\left(-\int_s^t\beta_v\,dv+\int_s^t q_v\cdot dW_v-\frac12\int_s^t|q_v|^2\,dv\right).
$$

分层接受族定义为 $A^m_{s,t}:=\{X\in L^p(\mathcal F_t):m+E[\Gamma^{\beta,q}_{s,t}X\mid\mathcal F_s]\ge0,\ \forall(\beta,q)\in\mathcal S\}$（$m\in L^p(\mathcal F_s)$），其诱导风险为最坏折现期望损失 $\rho_{s,t}(X)=\operatorname*{ess\,sup}_{(\beta,q)\in\mathcal S}E[-\Gamma^{\beta,q}_{s,t}X\mid\mathcal F_s]$。

## 化为 BSDE

以 $Y_t=-X$ 为终端条件，对应标量 BSDE 为 $dY_v=-g(v,Y_v,Z_v)\,dv+Z_v\cdot dW_v$。原文式（5.10）给出的生成元为

$$
g(v,y,z)=\max_{\beta\in[r,R],\,|q|\le\kappa}(-\beta y+q\cdot z)=Ry^- - ry^+ + \kappa|z|.
$$

## 对应定理与验证步骤

- **正则性与支配**：归一化、局部性与水平右连续性可直接由定义验证；附录 C 通过在中间时刻拼接情景并利用向下有向族的单调收敛证明层分解 $(S^\bullet_{\mathrm{dec}})$。取 $\mu=\max\{|r|,|R|,\kappa\}$，每个线性情景的生成元 $g^{\beta,q}(v,y,z)=-\beta_v y+q_v\cdot z$ 均满足 $g^{\beta,q}\le g^{\bullet,\mu}$，由线性 BSDE 表示与比较定理（式 5.9）即证 $(S^\bullet_{\mathrm{Lip}})$。
- **生成元恢复**：由定理 3.12 得唯一 $\mu$-Lipschitz 生成元 $g$ 使 $Y_s=\rho_{s,t}(X)$；再以常值情景代入短时极限公式（3.5）确定等式（5.10）。

## 假设边界与符号陷阱

此处 $y^+=\max(y,0)$、$y^-=\max(-y,0)$。生成元清晰揭示了隐含的利率切换机制：当期资本要求 $Y_v>0$ 时按走廊下界 $r$ 计息（存款利率），$Y_v<0$ 时按走廊上界 $R$ 计息（融资利率），而 $\kappa|Z_v|$ 为模型不确定性附加费。由定理 3.12(iii)，生成元关于状态变量 $y$ 非增当且仅当 $r\ge0$，恰好刻画现金次可加性成立的充要条件。
