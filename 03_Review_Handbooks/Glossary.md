# FRM Part I · Glossary

按主题查找，或用编辑器搜索英文全称和缩写。每行先指明一个术语在本课程里回答什么问题，再标出最容易误用的另一个词。点「定位」回到含情境、条件或算例的讲义。

[入门](#basics) · [风险治理与组合](#risk) · [统计与预测](#stats) · [机构、交易与清算](#markets) · [衍生品与固定收益](#products) · [风险度量与模型](#models) · [利率敏感度与期权估值](#valuation)

<a id="basics"></a>

## 从一张现金流表开始

| English term | 含义 | 易混项与区分 | 定位 |
|---|---|---|---|
| Cash flow | 某个日期实际或约定收付的金额，需标方向和币种。 | Profit 是按既定会计或交易口径计量的收益。 | [讲义](../01_Finance_Foundations/01.md) |
| Asset | 能给持有人带来经济利益的资源或权利，例如企业拥有的贷款债权。 | Liability 是同笔交易对另一方形成的义务。 | [讲义](../01_Finance_Foundations/01.md) |
| Liability | 由过去事项产生的现有支付或交付义务。 | Equity 在满足负债后的剩余归所有者。 | [讲义](../01_Finance_Foundations/01.md) |
| Debt | 约定付息、还本等义务的融资工具。 | Equity 通常没有同样约定的到期还本顺序。 | [讲义](../01_Finance_Foundations/01.md) |
| Equity | 所有者对净资产的剩余权益。 | Market capitalization 按市场价格衡量股票价值，可能不同于账面权益。 | [讲义](../01_Finance_Foundations/01.md) |
| Primary / secondary market | 新发行时向融资者提供资金的市场；其后已有证券在投资人间换手的市场。 | 交易所在何处撮合，与是否新发行是两个维度。 | [讲义](../01_Finance_Foundations/02.md) |
| Present value (PV) | 按指定折现规则把未来款项换算到今天的等值金额。 | Future value 表示把今天资金累积到未来。 | [讲义](../01_Finance_Foundations/03.md) |
| Discount factor | 未来某一日期支付 1 单位金额的现值乘数。 | Discount rate 是利率，需连同期限定出乘数。 | [讲义](../02_Core_Readings/VRM-09.md#lo-01) |
| Compounding | 把利息计入下一期计息基础，使现金跨期累积。 | Simple interest 只按原本金及时间计息。 | [讲义](../01_Finance_Foundations/03.md) |
| Effective annual rate (EAR) | 在既定计息规则下一整年的实际增长比例。 | Nominal annual rate 需给年内计息次数后才能换算增长比例。 | [讲义](../01_Finance_Foundations/04.md) |
| Basis point (bp) | 百分之一的一个百分点，等于利率小数 0.0001。 | Percentage point 等于 100 bp。 | [讲义](../01_Finance_Foundations/04.md) |
| Simple return | 期末含分配财富相对期初财富的比例增量。 | Log return 可跨期相加，简单收益跨期需连乘增长因子。 | [讲义](../02_Core_Readings/QA-12.md#lo-01) |
| Log return | 同口径总财富增长倍数的自然对数。 | Volatility 是回报的离散程度。 | [讲义](../02_Core_Readings/QA-12.md#lo-01) |
| Coupon rate | 按债券面值计算约定票息的年化利率。 | Yield 由价格、期限与现金流共同决定。 | [讲义](../01_Finance_Foundations/05.md) |
| Face value / par | 计算票息和约定还本常用的面值基数。 | Market price 是当下交换价格。 | [讲义](../01_Finance_Foundations/05.md) |
| Long / short position | 多头持有资产或合约的买方方向，空头持与其相反的义务或价格敞口。 | Long option 可指多头 put，其对标的上涨的敏感度通常为负。 | [讲义](../01_Finance_Foundations/06.md) |
| Payoff | 合约依条款在指定日期的给付，方向依买卖方而定。 | Profit 还要计买入价、权利金及题设的其他成本。 | [讲义](../02_Core_Readings/FMP-12.md#lo-02) |
| Profit and loss (P&L) | 某期间头寸产生的货币盈亏，需区分市值变动与实际结算。 | Return 以投资基数标准化，通常是比例。 | [讲义](../01_Finance_Foundations/06.md) |
| Notional principal | 用于确定合约现金流规模的参考本金。 | Market value 是当前合约价值，二者量级可差很远。 | [讲义](../01_Finance_Foundations/07.md) |
| Volatility | 给定期间收益的标准差，写明频率和年化假设。 | Variance 是标准差平方，其单位也平方。 | [讲义](../02_Core_Readings/QA-12.md#lo-02) |

<a id="risk"></a>

## 企业风险与投资组合

| English term | 含义 | 易混项与区分 | 定位 |
|---|---|---|---|
| Risk appetite | 为达成战略目标，企业愿意承担的风险种类与程度。 | Risk capacity 是资本、流动性等约束下的承受能力。 | [讲义](../02_Core_Readings/FRM-02.md#lo-02) |
| Risk limit | 落实风险偏好的可执行边界，须有监控与超限升级。 | Risk profile 是当前风险状况。 | [讲义](../02_Core_Readings/FRM-02.md#lo-05) |
| Enterprise risk management (ERM) | 从企业目标出发，在各业务间统一识别、评估、应对风险。 | Silo management 各自处理局部敞口，跨部门联动易遗漏。 | [讲义](../02_Core_Readings/FRM-08.md#lo-01) |
| Risk culture | 在激励、问责和异议处理等实际行为中体现的风险态度。 | 书面政策可能与实际行为有差距。 | [讲义](../02_Core_Readings/FRM-08.md#lo-04) |
| Market risk | 价格、利率、波动率等市场因子变化造成价值变动的风险。 | Credit risk 涉及对手履约能力或信用恶化。 | [讲义](../02_Core_Readings/FRM-01.md#lo-05) |
| Funding liquidity risk | 需要付款时无法及时以可承受成本取得现金。 | Market liquidity risk 关注能否按合理价格卖出资产。 | [讲义](../02_Core_Readings/FRM-01.md#lo-05) |
| Market liquidity risk | 市场深度或交易意愿不足使变现付出价格让步。 | 交易迟缓可能进一步引发 funding liquidity risk。 | [讲义](../02_Core_Readings/FRM-01.md#lo-05) |
| Operational risk | 人员、流程、系统或外部事件引起损失的风险。 | Strategic risk 来自经营战略选择等因素。 | [讲义](../02_Core_Readings/VRM-07.md#lo-01) |
| Securitization | 以一组资产现金流支持发行证券，可用优先顺序划分权利。 | 单笔贷款转售未必涉及资产池或分层。 | [讲义](../02_Core_Readings/FRM-04.md#lo-04) |
| Special purpose vehicle (SPV) | 按特定目的持有资产或签约的实体。 | Sponsor 仍可能承担流动性支持或留存分层风险。 | [讲义](../02_Core_Readings/FRM-04.md#lo-04) |
| Credit default swap (CDS) | 买方付保费，卖方针对参考债务的约定信用事件提供保护。 | Total return swap 连同参考资产价格和收益一起传递。 | [讲义](../02_Core_Readings/FRM-04.md#lo-01) |
| Tranche | 依现金分配和损失顺序享有不同权利的分层。 | Credit rating 给出信用判断，不能代替损失顺序。 | [讲义](../02_Core_Readings/FRM-04.md#lo-04) |
| Efficient frontier | 给定风险水平可取得最高期望收益的一组可行组合。 | Minimum variance portfolio 是在可行组合中方差最低的点。 | [讲义](../02_Core_Readings/FRM-05.md#lo-01) |
| Beta | 收益对市场或指定因子的线性敏感度；市场 beta 等于与市场协方差除以市场方差。 | Correlation 仅度量标准化线性关联。 | [讲义](../02_Core_Readings/FRM-05.md#lo-06) |
| Capital asset pricing model (CAPM) | 均衡期望收益由无风险率与市场 beta 所获风险溢价决定。 | APT 允许多种获补偿的共同因子。 | [讲义](../02_Core_Readings/FRM-05.md#lo-02) |
| Capital market line (CML) | 用总波动率标示无风险资产与市场有效组合的收益关系。 | Security market line 横轴是 beta，适用于一般资产。 | [讲义](../02_Core_Readings/FRM-05.md#lo-04) |
| Sharpe ratio | 平均超额收益相对于差额收益波动；无风险率恒定时分母可用组合波动率。 | Treynor ratio 用市场 beta 作分母。 | [讲义](../02_Core_Readings/FRM-05.md#lo-07) |
| Jensen's alpha | 观察到的平均回报超过 CAPM 所需回报的部分。 | Active return 直接减指定委托基准。 | [讲义](../02_Core_Readings/FRM-05.md#lo-07) |
| Tracking error (TE) | 主动收益即组合与基准收益差的标准差。 | Information ratio 用平均主动收益除以 TE。 | [讲义](../02_Core_Readings/FRM-05.md#lo-07) |
| Sortino ratio | 平均收益超过目标的部分除以相对目标的下行偏差。 | Sharpe 也计入向上波动。 | [讲义](../02_Core_Readings/FRM-05.md#lo-07) |
| Factor loading | 资产收益对某个因子意外变动的敏感度。 | Factor premium 是每单位暴露要求或观察到的期望补偿。 | [讲义](../02_Core_Readings/FRM-06.md#lo-02) |
| SMB / HML | 小盘减大盘、高账面市值比减低账面市值比两种风格因子收益。 | 市场超额收益是三因子模型的另一维。 | [讲义](../02_Core_Readings/FRM-06.md#lo-05) |
| Data lineage | 记录一项风险数字从源系统到报告经历的转换。 | Completeness 关注是否覆盖所有重大暴露。 | [讲义](../02_Core_Readings/FRM-07.md#lo-04) |
| Reverse stress testing | 从给定失败条件反推能触发它的情景或因子组合。 | 常规压力测试从指定冲击出发求损失。 | [讲义](../02_Core_Readings/VRM-08.md#lo-05) |
| Conflict of interest | 利益关系可能妨碍独立判断或履行职责，需按 Code 处理与披露。 | Confidentiality 约束信息使用和分发。 | [讲义](../02_Core_Readings/FRM-11.md#lo-01) |

<a id="stats"></a>

## 统计、时间序列与预测

| English term | 含义 | 易混项与区分 | 定位 |
|---|---|---|---|
| Conditional probability | 在某信息已知后，把样本空间缩至满足条件的结果，再计算目标事件所占概率。 | 看清条件的分母；有预警时的违约概率与已违约时发预警的概率可以很不同。 | [讲义](../02_Core_Readings/QA-01.md#lo-05) |
| Bayes’ rule | 用证据在各状态下出现的可能性，把先验状态概率更新为后验概率。 | Likelihood 衡量已设状态下数据的相对支持度。 | [讲义](../02_Core_Readings/QA-01.md#lo-07) |
| Independence | 知道一个变量的取值不改变另一个的分布。 | Mutually exclusive 指事件不能同时发生。 | [讲义](../02_Core_Readings/QA-01.md#lo-02) |
| Probability mass function / density (PMF / PDF) | PMF 给每个离散点的概率；连续密度在区间上的积分给该区间概率。 | CDF 给不超过阈值的累计概率。 | [讲义](../02_Core_Readings/QA-02.md#lo-01) |
| Quantile | 在采用左分位定义时，累计概率达到指定水平的最小阈值。 | Expected shortfall 还需要看阈值附近与更远的尾部损失。 | [讲义](../02_Core_Readings/QA-02.md#lo-05) |
| Skewness / kurtosis | 标准化三阶、四阶中心矩，分别反映分布的不对称与极端偏离的影响。 | Excess kurtosis 在普通峰度上减 3。 | [讲义](../02_Core_Readings/QA-05.md#lo-08) |
| Mixture distribution | 先抽状态，再依该状态的分布抽结果；可产生厚尾。 | 给两个同时持有的投资配权重，需要它们的联合分布。 | [讲义](../02_Core_Readings/QA-03.md#lo-02) |
| Covariance / correlation | 协方差衡量共同偏离，含两变量单位的乘积；相关系数再除以两标准差。 | 非线性依赖可在 Pearson 相关为零时存在。 | [讲义](../02_Core_Readings/QA-04.md#lo-04) |
| Estimator / estimate | 从任何样本计算统计量的规则，以及将规则用于本次样本所得的具体数值。 | Parameter 指总体中待估的量。 | [讲义](../02_Core_Readings/QA-05.md#lo-03) |
| Standard error (SE) | 估计量在重复抽样中的标准差，衡量估计精度。 | Standard deviation 描述单次结果的分散程度。 | [讲义](../02_Core_Readings/QA-05.md#lo-07) |
| Confidence interval | 用规定的抽样程序构造、按目标频率覆盖未知参数的区间。 | Prediction interval 为未来一次实际观察计入额外随机性。 | [讲义](../02_Core_Readings/QA-06.md#lo-06) |
| Type I / Type II error | 真零假设被拒绝；指定备择为真时仍未能拒绝零假设。 | Power 为一减该备择下的第二类错误概率。 | [讲义](../02_Core_Readings/QA-06.md#lo-03) |
| p-value | 在零假设和检验方向成立时，得到至少同样极端统计量的概率。 | 后验概率还需先验和备择的似然。 | [讲义](../02_Core_Readings/QA-06.md#lo-05) |
| Ordinary least squares (OLS) | 通过最小化样本残差平方和估计线性模型系数。 | Causality 还要求额外的识别依据。 | [讲义](../02_Core_Readings/QA-07.md#lo-02) |
| R-squared / adjusted R-squared | 有截距的训练样本回归中，前者衡量解释的总变差比例，后者按残差自由度修正。 | 样本外预测误差要在未参与估计的数据上测量。 | [讲义](../02_Core_Readings/QA-08.md#lo-03) |
| Heteroskedasticity | 给定解释变量的误差方差随其取值变化。 | Autocorrelation 描述不同期误差之间的依赖。 | [讲义](../02_Core_Readings/QA-09.md#lo-01) |
| Multicollinearity | 某个解释变量与其他解释变量的线性组合高度关联，单个系数难以精确估计。 | 精确共线会使相应的回归系数无法唯一估计，样本内拟合仍可能很好。 | [讲义](../02_Core_Readings/QA-09.md#lo-03) |
| Covariance stationarity | 有限均值、方差恒定，自协方差只随时间间隔变化。 | White noise 还要求非零滞后的相关性为零。 | [讲义](../02_Core_Readings/QA-10.md#lo-01) |
| AR / MA / ARMA | 分别用旧水平、旧随机冲击或二者描述序列依赖。 | 移动平均过程中的过去项是冲击，区别于将过去观测直接取平均的平滑器。 | [讲义](../02_Core_Readings/QA-10.md#lo-08) |
| Unit root / random walk | 单位根使某类冲击对水平留下永久影响；无漂移随机游走是简单例子。 | 确定性趋势附近的波动可以在去趋势后均值回归。 | [讲义](../02_Core_Readings/QA-11.md#lo-03) |
| Historical / implied volatility | 一种从已实现回报估计，另一种把期权价格代入给定模型反解。 | 两者时间窗口、测度及对模型的依赖均需写明。 | [讲义](../02_Core_Readings/QA-12.md#lo-02) |
| Monte Carlo simulation | 从假定的模型抽取大量可能路径，再估计价格或风险统计量。 | 非参数 bootstrap 从已有观测有放回重抽。 | [讲义](../02_Core_Readings/QA-13.md#lo-01) |
| Bootstrap | 统计学中有放回地重抽样本以估计抽样分布；有时间依赖时可考虑块抽样。 | 固定收益里的 curve bootstrapping 是用市价逐点反推曲线。 | [讲义](../02_Core_Readings/QA-13.md#lo-04) |
| Principal components analysis (PCA) | 把协方差或相关矩阵分解为方差依次减小的正交方向。 | 第一主成分解释最多输入方差，预测目标可能在别的方向。 | [讲义](../02_Core_Readings/QA-14.md#lo-05) |
| Overfitting | 模型学到训练样本的偶然规律，换到未见数据时误差增大。 | Underfitting 常同时在训练与验证样本表现差。 | [讲义](../02_Core_Readings/QA-14.md#lo-04) |
| Regularization | 在拟合损失中加入对模型复杂度的惩罚，降低泛化方差。 | Ridge 惩罚平方系数，LASSO 的绝对值惩罚可产生零系数。 | [讲义](../02_Core_Readings/QA-15.md#lo-04) |
| Precision / recall | 查准率是被标记的记录中真实正类占比；召回率是全部实际正类中被找出的占比。 | Accuracy 的分母是全体，易受多数类别主导。 | [讲义](../02_Core_Readings/QA-15.md#lo-09) |

<a id="markets"></a>

## 机构、交易与清算

| English term | 含义 | 易混项与区分 | 定位 |
|---|---|---|---|
| Banking book / trading book | 银行按相应持有目的与监管划分管理的银行账簿及交易账簿。 | 会计分类与监管账簿边界的依据可能不同。 | [讲义](../02_Core_Readings/FMP-01.md#lo-07) |
| Adverse selection / moral hazard | 前者由签约前信息差改变进入合同的对象；后者由签约后激励改变行为。 | 两者都可加剧损失，需要区分筛选与持续监督。 | [讲义](../02_Core_Readings/FMP-02.md#lo-07) |
| Defined benefit / defined contribution plan | 前者承诺按公式给付退休金，后者规定供款，退休财富随投资结果变化。 | 谁承担投资与寿命风险取决于所承诺的义务。 | [讲义](../02_Core_Readings/FMP-02.md#lo-04) |
| Net asset value (NAV) | 基金净资产除以流通份额，表示每份净值。 | ETF 市场成交价可偏离 NAV。 | [讲义](../02_Core_Readings/FMP-03.md#lo-01) |
| High-water mark | 合同规定收取业绩费前需超越的历史净值基准。 | Hurdle rate 是规定的最低收益基准。 | [讲义](../02_Core_Readings/FMP-03.md#lo-04) |
| Survivorship bias | 样本只保留仍存在的主体，历史风险和收益估计可能偏离原投资机会集。 | Backfill bias 来自基金加入数据库时选择回填历史业绩。 | [讲义](../02_Core_Readings/FMP-03.md#lo-07) |
| Over-the-counter (OTC) | 交易在场外由对手方谈定，可按需要定制。 | 场外订约和中央清算可以出现在同一笔交易。 | [讲义](../02_Core_Readings/FMP-05.md#lo-01) |
| Central counterparty (CCP) | 根据清算规则介入交易，管理成员间原本相互承担的履约风险。 | 交易所承担交易组织功能，清算机构管理违约与结算风险。 | [讲义](../02_Core_Readings/FMP-06.md#lo-01) |
| Initial / variation margin (IM / VM) | IM 为违约至平仓期间潜在价值变动提供缓冲，VM 根据已发生的盯市变动划付。 | 两者的时点、风险窗口和可返还性依合约及清算规则而定。 | [讲义](../02_Core_Readings/FMP-06.md#lo-05) |
| Netting / collateral | 净额结算按法律协议抵销同一集合的义务；抵押品为剩余风险提供履约保障。 | 对冲了经济价格风险，不一定获准在违约时作法律抵销。 | [讲义](../02_Core_Readings/FMP-06.md#lo-06) |
| Open interest / trading volume | 未平仓合约数以每份未了合同计一次；成交量累计一段时间内的成交。 | 平仓交易也可能增加当日成交量。 | [讲义](../02_Core_Readings/FMP-07.md#lo-01) |
| Bid / ask | 从报价方看，bid 是买价，ask 是卖价；客户交易方向相反。 | Mid quote 是两边中间值，通常不能同时当成可成交买卖价。 | [讲义](../02_Core_Readings/FMP-09.md#lo-01) |

<a id="products"></a>

## 衍生品、债券与按揭

| English term | 含义 | 易混项与区分 | 定位 |
|---|---|---|---|
| Forward / futures | 远期在指定到期日按约定价格交割；期货按标准条款交易并逐日结算损益。 | 远期合约价值会变化，初始约定的交割价格仍有效。 | [讲义](../02_Core_Readings/FMP-10.md#lo-07) |
| Forward price / forward value | 前者是新远期在今天可约定的公平交割价；后者是已有远期今天的资产或负债价值。 | 把新旧交割价直接相减得到到期单位价差，换算现值仍需贴现。 | [讲义](../02_Core_Readings/FMP-10.md#lo-05) |
| Basis / basis risk | 按本库约定，基差等于现货减期货价格；基差的意外变化造成套保误差。 | 两个价格都很波动，基差也可能相对稳定。 | [讲义](../02_Core_Readings/FMP-08.md#lo-03) |
| Hedge ratio | 选定套保目标与工具后，抵消某一风险所需的相对头寸数量或规模。 | 实际合约张数还要换算合约乘数和被保敞口。 | [讲义](../02_Core_Readings/FMP-08.md#lo-04) |
| Cost of carry / convenience yield | 持货需要融资和储存等成本；持有可立即使用的实物也可能产生便利收益。 | 便利收益是占有库存的经济服务，可没有现金分红。 | [讲义](../02_Core_Readings/FMP-11.md#lo-01) |
| Contango / backwardation | 就即期与远期的比较而言，远期高于即期为正向市场，低于即期为反向市场。 | Normal backwardation 的比较基准是预期未来即期价。 | [讲义](../02_Core_Readings/FMP-11.md#lo-11) |
| Covered interest parity (CIP) | 按不同货币借贷并用远期锁定换汇后，无摩擦、可融资条件下以同一货币衡量的确定还款相容。 | Uncovered parity 保留了未来汇率不确定性。 | [讲义](../02_Core_Readings/FMP-09.md#lo-11) |
| Call / put option | Call 持有人获得按执行价买入的权利，put 持有人获得按执行价卖出的权利。 | 卖方在被行权时负有相应义务。 | [讲义](../02_Core_Readings/FMP-12.md#lo-01) |
| Intrinsic value / time value | 若当下可以立即行权的非负支付称内在价值；期权市价减该值称时间价值。 | 欧式权利不可提前行使，某些情形价格可低于立即行权金额。 | [讲义](../02_Core_Readings/FMP-13.md#lo-04) |
| Put–call parity | 同标的、执行价与到期的欧式 call 与 put，通过相同到期支付与现货、债券建立无套利等价。 | 美式合约的提前行权会改变现金流日期。 | [讲义](../02_Core_Readings/FMP-13.md#lo-03) |
| Strike price / premium | 执行价约定行权时按多少买卖标的，权利金是取得选择权的代价。 | Moneyness 只比价格与执行价，不能直接判断整笔交易净利润。 | [讲义](../02_Core_Readings/FMP-12.md#lo-01) |
| Interest rate swap (IRS) | 在约定名义本金上交换两组利息，例如收固定、付浮动。 | 同币种普通互换一般不交换名义本金，货币互换依合同可交换。 | [讲义](../02_Core_Readings/FMP-20.md#lo-01) |
| Forward rate agreement (FRA) | 现在锁定将来某一计息期间利率差额支付的合约。 | 若于计息期初结算，需把期末利差现金流折回。 | [讲义](../02_Core_Readings/FMP-16.md#lo-09) |
| Spot / forward / par rate | 分别对应到单一到期日的零息率、从两个期限推得的未来期间锁定率、使债券按面值定价的票息率。 | YTM 由特定债券全部约定现金流及价格求出。 | [讲义](../02_Core_Readings/VRM-10.md#lo-03) |
| Yield to maturity (YTM) | 使债券各期约定现金流现值之和等于全价的单一内部收益率。 | 持有期实际收益还取决于卖价、再投资和履约。 | [讲义](../02_Core_Readings/VRM-11.md#lo-04) |
| Clean price / dirty price | 净价不含应计利息；全价含应计利息，对应结算时金额口径。 | 在付息日附近，应先检查结算日与所用日计数规则。 | [讲义](../02_Core_Readings/FMP-19.md#lo-03) |
| Cheapest to deliver (CTD) | 对可交割债券按期货发票价和转换因子统一口径后，使空头交割成本最低的候选券。 | 票面价格最低的债券未必具有最低交割成本。 | [讲义](../02_Core_Readings/FMP-19.md#lo-05) |
| Mortgage-backed security (MBS) | 用抵押贷款池现金流支持的证券，实际本金归还时点受提前还款影响。 | 普通固定现金流债券通常不把借款人再融资选择权纳入现金流。 | [讲义](../02_Core_Readings/FMP-18.md#lo-03) |
| SMM / CPR | 单月提前还款率与条件年提前还款率；若每月同速率，全年生存比例按月连乘。 | 约定摊还本金与额外提前归还本金应先分开。 | [讲义](../02_Core_Readings/FMP-18.md#lo-04) |
| Option-adjusted spread (OAS) | 在指定利率路径与行权或提前还款模型下，使模型价匹配市价的一致利差。 | Z-spread 通常基于一组预定现金流静态估计。 | [讲义](../02_Core_Readings/FMP-18.md#lo-08) |

<a id="models"></a>

## 损失度量、资本与模型

| English term | 含义 | 易混项与区分 | 定位 |
|---|---|---|---|
| Value-at-risk (VaR) | 给定期间、置信度和损失定义下的损失分位数。 | 它给出阈值，超过阈值后仍可能亏得更多。 | [讲义](../02_Core_Readings/VRM-01.md#lo-03) |
| Expected shortfall (ES) | 取损失分布最坏的指定概率质量，计算这段的平均损失。 | 离散分布在 VaR 点可能有质量，需切取够用的部分。 | [讲义](../02_Core_Readings/VRM-01.md#lo-04) |
| Historical simulation / delta-normal VaR | 前者在今天头寸上重放历史联合变化；后者以局部线性暴露和正态因子近似损益。 | 局部 delta 会遗漏大幅移动时的曲率。 | [讲义](../02_Core_Readings/VRM-02.md#lo-03) |
| EWMA / GARCH | 前者用指数衰减权重更新方差；GARCH 可含常数与滞后条件方差并在参数满足条件时向长期方差回复。 | 历史等权样本方差给窗口内每个观察相同权重。 | [讲义](../02_Core_Readings/VRM-03.md#lo-04) |
| Probability of default (PD) | 规定期限和条件下发生违约的概率。 | Hazard rate 衡量已存活者未来极短期间违约的强度。 | [讲义](../02_Core_Readings/VRM-04.md#lo-02) |
| Exposure at default (EAD) | 违约发生时按合同与净额安排承担的敞口金额。 | 贷款当前本金和未来衍生品正敞口可能相差甚大。 | [讲义](../02_Core_Readings/VRM-06.md#lo-03) |
| Loss given default (LGD) | 违约时敞口损失掉的比例，常按一减回收率表达。 | Recovery rate 衡量同口径下可收回的比例。 | [讲义](../02_Core_Readings/VRM-06.md#lo-03) |
| Expected / unexpected loss (EL / UL) | EL 是损失的均值。UL 依题目可指损失标准差或尾部分位减 EL。 | 将标准差与资本缺口互换会隐含额外的分布和置信度假设。 | [讲义](../02_Core_Readings/VRM-06.md#lo-04) |
| Economic / regulatory capital | 经济资本由机构自身风险模型和目标估计；监管资本按适用监管定义与要求计算。 | EL 通常先由定价或准备安排覆盖，资本关注额外不利结果。 | [讲义](../02_Core_Readings/VRM-06.md#lo-01) |
| Rating migration | 借款人信用级别在指定期限内向另一等级变化，可在实际违约前影响估值。 | Default 只是迁移模型中一个可能终态。 | [讲义](../02_Core_Readings/VRM-04.md#lo-08) |
| Gaussian copula | 把各主体边际分布通过相关正态潜变量连接为联合分布。 | 潜在资产相关与违约指示变量相关有不同数值含义。 | [讲义](../02_Core_Readings/VRM-06.md#lo-06) |
| Wrong-way risk | 交易对手变得更可能违约时，机构对其正敞口也系统性增大。 | 纯价格风险可以存在于没有对手违约的交易中。 | [讲义](../02_Core_Readings/VRM-06.md#lo-10) |
| Risk and control self-assessment (RCSA) | 业务与控制负责人识别风险、审视控制、判断剩余风险并跟踪行动。 | Key risk indicator 是监测风险变化的指标。 | [讲义](../02_Core_Readings/VRM-07.md#lo-07) |
| Stress testing / scenario analysis | 在指定的严重变化或联合情境下重估现金、估值或资本缺口。 | VaR 依赖概率及分位口径；指定压力情景通常无需给出发生概率。 | [讲义](../02_Core_Readings/VRM-08.md#lo-01) |

<a id="valuation"></a>

## 利率敏感度与期权估值

| English term | 含义 | 易混项与区分 | 定位 |
|---|---|---|---|
| Macaulay / modified duration | Macaulay 是现值权重下的收款时间；modified 衡量对报价收益率变化的相对价格斜率。 | Effective duration 还可通过冲击后重新估计可变现金流求得。 | [讲义](../02_Core_Readings/FMP-16.md#lo-05) |
| DV01 / PV01 | 收益率曲线或指定因子移动一个基点引起的货币价值变化，先确认符号和名义规模。 | Duration 是相对价格敏感度，数值不可直接当作货币额。 | [讲义](../02_Core_Readings/VRM-12.md#lo-02) |
| Convexity | 价格随利率变化的二阶曲率，用于修正久期的一阶近似。 | 负凸性可出现在含提前行权选择权的债券。 | [讲义](../02_Core_Readings/VRM-12.md#lo-06) |
| Key rate 01 (KR01) | 按规定插值仅冲击一个关键期限即期率 1 bp 得到的金额敏感度。 | 平行 DV01 与整条曲线同向冲击有关。 | [讲义](../02_Core_Readings/VRM-13.md#lo-02) |
| Forward bucket 01 | 对指定到期区间的远期率整体冲击 1 bp 后得到的货币敏感度。 | 改变远期桶会进入所有跨过该时段的贴现因子。 | [讲义](../02_Core_Readings/VRM-13.md#lo-06) |
| Risk-neutral probability | 使可交易资产折现定价关系成立的情景权重。 | Real-world probability 用于实际损失频率等现实分布问题。 | [讲义](../02_Core_Readings/VRM-14.md#lo-01) |
| Black–Scholes–Merton (BSM) | 在连续扩散、给定利率和波动率等假设下，用复制关系估值欧式期权的模型。 | 隐含波动率把给定价格倒推成模型参数。 | [讲义](../02_Core_Readings/VRM-15.md#lo-04) |
| Warrant | 由发行主体授予认购等权利的凭证；公司发行新股履约时会稀释现有每股权益。 | 投资者之间的普通股票期权转手本身通常不增发股份。 | [讲义](../02_Core_Readings/VRM-15.md#lo-08) |
| Delta / gamma | Delta 是期权价格对标的价格的一阶导数；gamma 是该斜率对标的再变化的导数。 | Delta 中性头寸仍有曲率风险。 | [讲义](../02_Core_Readings/VRM-16.md#lo-05) |
| Vega | 期权价格对波动率的导数，报价时可按单位波动率或一个百分点表达。 | 标的价格变化对应 delta，波动率改变按 vega 换算。 | [讲义](../02_Core_Readings/VRM-16.md#lo-05) |
| Theta / rho | Theta 衡量日历时间推进的价值变化，rho 衡量利率变化的价值影响。 | 剩余期限和已流逝时间方向相反，theta 符号随定义改变。 | [讲义](../02_Core_Readings/VRM-16.md#lo-05) |
| Portfolio insurance | 用保护性 put 或动态复制其风险敞口为组合设置下方保护。 | 动态对冲面临跳空、离散交易和交易成本，实际下限可能失效。 | [讲义](../02_Core_Readings/VRM-16.md#lo-09) |

[概念辨析](Comparisons.md) · [公式手册](Formulas.md) · [返回课程首页](../README.md)
