export const kindLabels: Record<string, string> = {
  paper: '论文',
  result: '结果',
  reference: '参考文献',
  technique: '技术',
  application: '应用',
};

export const resultTypeLabels: Record<string, string> = {
  theorem: '定理',
  proposition: '命题',
  corollary: '推论',
  lemma: '引理',
  other: '其他',
};

export const verificationLabels: Record<string, string> = {
  verified_original: '已核对原文',
  verified_secondary: '已核对二次来源',
  cited_only: '仅引用未核对',
  unverified: '待核对',
};

export const statusLabels: Record<string, string> = {
  published: '已发布',
  verified: '已核对',
  draft: '草稿',
  reviewed: '已复核',
};

export const goalLabels: Record<string, string> = {
  characterization: '刻画与表示',
  dual_representation: '对偶表示',
  control_representation: '随机控制表示',
  existence: '存在性',
  uniqueness: '唯一性',
  comparison: '比较定理',
  a_priori_bound: '先验估计',
  integrability: '可积性',
  stability: '稳定性',
  measurable_selection: '可测选择',
  bmo: '有界均值振荡（BMO）性质',
  nonexistence: '无解反例',
  nonuniqueness: '非唯一性反例',
  application: '应用',
};

export const driverYLabels: Record<string, string> = {
  monotone: '单调（monotone）',
  extended_monotone: '广义单调（Osgood 条件）',
  lipschitz: '利普希茨连续（Lipschitz）',
  unilateral_linear: '单侧线性增长（unilateral linear）',
  unilateral_superlinear: '单侧超线性增长（unilateral superlinear）',
  superlinear: '超线性增长（superlinear）',
  convex_h_envelope: '凸包络（convex envelope）',
  general_phi_growth: '一般增长 φ(|y|)',
  jointly_convex: '关于 (y,z) 联合凸',
  not_applicable: '不适用',
  none: '无 y 依赖',
};

export const driverZLabels: Record<string, string> = {
  lipschitz: '利普希茨连续（Lipschitz）',
  linear_growth: '线性增长（linear growth）',
  logarithmic_quasi_linear: '对数拟线性增长（logarithmic quasi-linear）',
  sub_quadratic: '次二次增长（sub-quadratic）',
  quadratic_growth: '二次增长（quadratic growth）',
  super_quadratic: '超二次增长（super-quadratic）',
  diagonally_strictly_quadratic: '对角严格二次增长',
  diagonal_sub_quadratic: '对角次二次/二次增长',
  mixed_linear_quadratic: '混合线性与二次增长',
  convex: '凸（convex）',
  extended_convex: '广义凸/凹（θ 差分条件）',
  convex_plus_uc_bounded: '凸二次加有界一致连续扰动',
  uniform_continuity: '一致连续（uniform continuity）',
  nonconvex_distance_square: '非凸距离平方（nonconvex distance square）',
  not_applicable: '不适用',
};

export const boundednessLabels: Record<string, string> = {
  bounded: '有界',
  not_required: '不要求有界',
  unbounded_allowed: '允许无界',
  not_applicable: '不适用',
};

export const integrabilityLabels: Record<string, string> = {
  l1: '可积（L¹）',
  l_log_l: 'L(ln L)^p 可积',
  l_exp_log_p: 'L exp[μ(ln L)^p] 可积',
  lp_gt_one: 'p 阶可积（1 < p ≤ ∞）',
  lp_finite: 'p 阶可积（1 < p < ∞）',
  l_infinity: '本质有界',
  process_condition_S: '过程条件 (S)',
  single_exponential_moment: '单指数矩',
  phi_0_moment: 'φ₀ 可积',
  exp_subquadratic: '次二次指数矩 exp(μ L^{2/α*})',
  exponential_all_orders: '任意阶指数矩',
  asymmetric_exp_moment: '非对称指数矩（负部确定阶、正部任意阶）',
  bounded_upper_exp_lower: '上界有界且负部确定阶指数矩',
  class_D_exponential_condition: '(D) 类指数条件',
  exponential_all_orders_uniform_in_n: '一致任意阶指数矩',
  not_applicable: '不适用',
  bounded_F: 'F 有界',
};

export const dimensionLabels: Record<string, string> = {
  scalar: '标量（d=1）',
  multidimensional: '多维（d>1）',
  multi: '多维',
  infinite: '无穷维',
  not_applicable: '不适用',
};

export const noiseLabels: Record<string, string> = {
  brownian: '布朗运动驱动',
  general: '一般噪声',
  not_applicable: '不适用',
};

export const structureLabels: Record<string, string> = {
  convex_z: '生成元对 z 凸',
  nonconvex: '非凸结构（距离平方约束）',
  uniform_continuity_z: 'z 方向一致连续（uniformly continuous，非利普希茨（Lipschitz））',
  monotone_y: 'y 方向单调',
  lipschitz_y: 'y 方向利普希茨连续（Lipschitz）',
  superlinear_y: 'y 方向超线性增长',
};

export const topicLabels: Record<string, string> = {
  'dynamic-risk-measures': '动态风险度量',
  'cash-subadditive': '现金次可加性',
  'infimal-cocycle': '下确界余循环',
  'quasi-star-shaped': '拟星形性',
  'lambda-var': 'ΛVaR 风险度量',
  'acceptance-sets': '接受集',
  'time-consistency': '时间一致性',
  'lipschitz-bsde': '利普希茨型 BSDE',
  'var-cvar': '风险价值与条件风险价值',
  'law-invariance': '分布不变性',
  'quadratic-bsde': '二次 BSDE',
  'sub-quadratic-bsde': '次二次 BSDE',
  'super-linear-bsde': '超线性 BSDE',
  'logarithmic-growth': '对数型增长',
  'multidimensional-bsde': '多维 BSDE',
  bsvie: '倒向随机 Volterra 积分方程（BSVIE）',
  'unbounded-terminal': '无界终端值',
  'exponential-moments': '指数矩',
  'comparison-theorem': '比较定理',
  'convex-generator': '凸生成元',
  'nonconvex-generator': '非凸生成元',
  uniqueness: '唯一性',
  'dynamic-concave-utility': '动态凹效用',
  'dual-representation': '对偶表示',
  'legendre-fenchel': 'Legendre–Fenchel 共轭',
  'test-function-method': '测试函数法',
  'feynman-kac': '非线性 Feynman–Kac 公式',
  'utility-maximization': '效用最大化',
  'incomplete-markets': '不完全市场',
  'constrained-trading': '约束交易',
  'nonconvex-constraints': '非凸约束',
  'bmo-martingales': '有界均值振荡（BMO）鞅',
  'a-priori-bound': '先验估计',
  convexity: '凸性',
  'exponential-transform': '指数变换',
  'exponential-utility': '指数效用',
  girsanov: '吉尔萨诺夫（Girsanov）变换',
  localization: '局部化',
  'monotone-limit': '单调极限',
  'risk-sensitive-control': '风险敏感控制',
};

export const relationLabels: Record<string, string> = {
  builds_on: '建立于',
  compared_with: '对比',
  contrasts_with: '对照',
  extended_by: '被扩展',
  extends: '扩展',
  feeds_into: '用于',
  generalized_by: '被推广',
  generalizes: '推广',
  proves: '证明',
  requires: '依赖',
  used_in: '用于',
};

export const roleLabels: Record<string, string> = {
  background: '背景',
  comparison: '对比',
  proof: '证明',
  method: '方法来源',
  application: '应用调用',
};

export const proofLinkLabels: Record<string, string> = {
  'BMO Girsanov': '有界均值振荡（BMO）与吉尔萨诺夫（Girsanov）变换',
  'Corollary 4': '推论 4',
  'Corollary 6': '推论 6',
  Girsanov: 'Girsanov 变换',
  'Hausdorff metric': 'Hausdorff 度量',
  'Itô formula on (Y-k)^2': '对 (Y−k)² 用 Itô 公式',
  'Itô–Tanaka': 'Itô–Tanaka 公式',
  Kobylanski: 'Kobylanski 结果',
  'Kobylanski Theorem 2.3': 'Kobylanski 定理 2.3',
  'Lemma 11': '引理 11',
  'Lemma 12': '引理 12',
  'Lemma 6': '引理 6',
  'ODE v(u;t,x)': '常微分方程 v(u;t,x)',
  'Proposition 1': '命题 1',
  'Proposition 3': '命题 3',
  'Tanaka formula': 'Tanaka 公式',
  'Theorem 2 method': '定理 2 方法',
  'Theorem 5': '定理 5',
  'Young inequality': 'Young 不等式',
  'class (D)': '(D) 类',
  'class S': 'S 类过程',
  'convexification H(p)': '凸化 H(p)',
  convexity: '凸性',
  'dyadic grid': '二进网格',
  'exponential transform': '指数变换',
  'exponential transform H(p)': '指数变换 H(p)',
  localization: '局部化',
  'localization τ_k': '局部化 τ_k',
  'measurable selection Lemma 1.55': '可测选择引理 1.55',
  'monotone limit': '单调极限',
  'projection bound': '投影界',
  'theta-difference': 'θ 差分法',
};

export const solutionStatusLabels: Record<string, string> = {
  not_applicable: '不适用',
  not_claimed: '未声称',
  none: '无',
};

export function solutionText(value: string | null | undefined): string {
  const v = String(value ?? '').trim();
  if (!v) return '—';
  return solutionStatusLabels[v] || v;
}

export const evidenceLabels: Record<string, string> = {
  original: '原文',
  citing_paper: '引用论文转述',
  secondary: '二次来源',
  verified_original: '已核对原文',
  cited_only: '仅引用',
};

export function labelOf(map: Record<string, string>, value: string | null | undefined, fallback = '—'): string {
  if (!value) return fallback;
  return map[value] || value;
}

export function resultTypeOf(title: string): string {
  const t = String(title || '').toLowerCase();
  if (/lemma|引理/.test(t)) return 'lemma';
  if (/corollary|推论/.test(t)) return 'corollary';
  if (/proposition|命题/.test(t)) return 'proposition';
  if (/theorem|定理/.test(t)) return 'theorem';
  return 'other';
}

export function goalLabel(value: string): string {
  return goalLabels[value] || value;
}


export function topicLabel(value: string): string {
  return topicLabels[value] || value;
}

export function relationLabel(value: string): string {
  return relationLabels[value] || value;
}

export function roleLabel(value: string): string {
  return roleLabels[value] || value;
}

export function proofLinkLabel(value: string): string {
  return proofLinkLabels[value] || value;
}

export function toneForKind(kind: string): string {
  return (
    {
      paper: 'teal',
      result: 'amber',
      reference: 'blue',
      technique: 'purple',
      application: 'green',
    }[kind] || 'neutral'
  );
}
