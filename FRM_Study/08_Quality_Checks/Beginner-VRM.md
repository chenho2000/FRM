# 估值与风险模型 · 初学者复读记录

本表对照[前轮逐条复读](Reread-VRM.md)中保留的学习目标，检查能否从合同义务、持仓方向和支付时点，推到可解释的风险量。数值均按各小节自设条件计算。

## VRM-01

| 考点 | 处理 | 具体理由与核查 |
|---|---|---|
| [VRM-01 / 04](../02_Core_Readings/VRM-01.md#detail-04) | 补写 | <a id="vrm-01-04"></a> 用等权 100 天还原门槛处分摊的概率质量，并核查误纳全部门槛日的金额。 [读补写段](../02_Core_Readings/VRM-01.md#beginner-04) |
| [VRM-01 / 06](../02_Core_Readings/VRM-01.md#detail-06) | 补写 | <a id="vrm-01-06"></a> 用同样的贷款把单笔与合并后的 ES 也算一遍，对照 VaR 的分散化悖论。 [读补写段](../02_Core_Readings/VRM-01.md#beginner-06) |

## VRM-02

| 考点 | 处理 | 具体理由与核查 |
|---|---|---|
| [VRM-02 / 02](../02_Core_Readings/VRM-02.md#detail-02) | 补写 | <a id="vrm-02-02"></a> 补入真实历史股价变化怎样重放到目前股份数，以及追加样本如何改变极端日权重。 [读补写段](../02_Core_Readings/VRM-02.md#beginner-02) |
| [VRM-02 / 07](../02_Core_Readings/VRM-02.md#detail-07) | 补写 | <a id="vrm-02-07"></a> 用同一组标准化冲击验证一多一空何时互抵，何时同时亏钱，比较 VaR。 [读补写段](../02_Core_Readings/VRM-02.md#beginner-07) |

## VRM-03

| 考点 | 处理 | 具体理由与核查 |
|---|---|---|
| [VRM-03 / 01](../02_Core_Readings/VRM-03.md#detail-01) | 补写 | <a id="vrm-03-01"></a> 在单侧阈值与方向之外，比较相同日收益分布在打乱和聚集两种时间排序下的区别。 [读补写段](../02_Core_Readings/VRM-03.md#beginner-01) |
| [VRM-03 / 06](../02_Core_Readings/VRM-03.md#detail-06) | 补写 | <a id="vrm-03-06"></a> 逐项展开 GARCH 输入，算到 100 万元头寸的货币标准差，并与常态比较。 [读补写段](../02_Core_Readings/VRM-03.md#beginner-06) |
| [VRM-03 / 09](../02_Core_Readings/VRM-03.md#detail-09) | 补写 | <a id="vrm-03-09"></a> 从相同方差下的旧相关开始，用两种权重还原更新，再对比金额分散效果。 [读补写段](../02_Core_Readings/VRM-03.md#beginner-09) |

## VRM-04

| 考点 | 处理 | 具体理由与核查 |
|---|---|---|
| [VRM-04 / 02](../02_Core_Readings/VRM-04.md#detail-02) | 补写 | <a id="vrm-04-02"></a> 让 10,000 笔贷款逐年退出，具体展示条件分母如何从 10,000 变为 9,400。 [读补写段](../02_Core_Readings/VRM-04.md#beginner-02) |
| [VRM-04 / 05](../02_Core_Readings/VRM-04.md#detail-05) | 补写 | <a id="vrm-04-05"></a> 用同企业临时停工和客户永久流失作双案例，辨别信息进入 PIT 与 TTC 的方式。 [读补写段](../02_Core_Readings/VRM-04.md#beginner-05) |
| [VRM-04 / 09](../02_Core_Readings/VRM-04.md#detail-09) | 补写 | <a id="vrm-04-09"></a> 用已知与意外降级解释不同市场的损益方向及信息已经进价的情形。 [读补写段](../02_Core_Readings/VRM-04.md#beginner-09) |

## VRM-05

| 考点 | 处理 | 具体理由与核查 |
|---|---|---|
| [VRM-05 / 01](../02_Core_Readings/VRM-05.md#detail-01) | 补写 | <a id="vrm-05-01"></a> 用出口收入已到手但受汇兑限制、以及能换汇却不能追偿两种情景比较政治与法律风险。 [读补写段](../02_Core_Readings/VRM-05.md#beginner-01) |
| [VRM-05 / 05](../02_Core_Readings/VRM-05.md#detail-05) | 补写 | <a id="vrm-05-05"></a> 从账面储备扣已质押金额与同期付款，量出融资缺口，并用有能力但不愿支付对照。 [读补写段](../02_Core_Readings/VRM-05.md#beginner-05) |

## VRM-06

| 考点 | 处理 | 具体理由与核查 |
|---|---|---|
| [VRM-06 / 01](../02_Core_Readings/VRM-06.md#detail-01) | 补写 | <a id="vrm-06-01"></a> 补拨备与额外资本覆盖同一损失阈值的关系，并对比题设监管最低值。 [读补写段](../02_Core_Readings/VRM-06.md#beginner-01) |
| [VRM-06 / 04](../02_Core_Readings/VRM-06.md#detail-04) | 补写 | <a id="vrm-06-04"></a> 从两种状态的离均金额求损失方差，再按概率质量辨认 99% VaR 与资本。 [读补写段](../02_Core_Readings/VRM-06.md#beginner-04) |
| [VRM-06 / 06](../02_Core_Readings/VRM-06.md#detail-06) | 补写 | <a id="vrm-06-06"></a> 用两户触发阈值和 10,000 个模拟年份解释潜在变量、个别违约及成对坏账。 [读补写段](../02_Core_Readings/VRM-06.md#beginner-06) |
| [VRM-06 / 10](../02_Core_Readings/VRM-06.md#detail-10) | 补写 | <a id="vrm-06-10"></a> 给互换上行和下行各设违约概率，算到跨状态 EL、条件正敞口和遗漏的错向损失。 [读补写段](../02_Core_Readings/VRM-06.md#beginner-10) |

## VRM-07

| 考点 | 处理 | 具体理由与核查 |
|---|---|---|
| [VRM-07 / 01](../02_Core_Readings/VRM-07.md#detail-01) | 补写 | <a id="vrm-07-01"></a> 对照相同错付结果下故意改账户与无意重复导入，并示范直接损失和追回款分别记账。 [读补写段](../02_Core_Readings/VRM-07.md#beginner-01) |
| [VRM-07 / 03](../02_Core_Readings/VRM-07.md#detail-03) | 补写 | <a id="vrm-07-03"></a> 从 BI 的单位换算到每增加一笔业务所需的边际资本，解释 ILM 在哪个环节生效。 [读补写段](../02_Core_Readings/VRM-07.md#beginner-03) |
| [VRM-07 / 07](../02_Core_Readings/VRM-07.md#detail-07) | 补写 | <a id="vrm-07-07"></a> 用交易量翻倍的两个时期，区分计数报警、标准化 KRI 与培训的控制效果。 [读补写段](../02_Core_Readings/VRM-07.md#beginner-07) |
| [VRM-07 / 10](../02_Core_Readings/VRM-07.md#detail-10) | 补写 | <a id="vrm-07-10"></a> 以同一保险合同区分购买者的先天构成变化与单个投保人投保后改变行为。 [读补写段](../02_Core_Readings/VRM-07.md#beginner-10) |

## VRM-08

| 考点 | 处理 | 具体理由与核查 |
|---|---|---|
| [VRM-08 / 03](../02_Core_Readings/VRM-08.md#detail-03) | 补写 | <a id="vrm-08-03"></a> 用等权样本 rank 解释正常/压力两套 VaR 与 ES，并将单场景损失与最大顺序统计量区分。 [读补写段](../02_Core_Readings/VRM-08.md#beginner-03) |
| [VRM-08 / 05](../02_Core_Readings/VRM-08.md#detail-05) | 补写 | <a id="vrm-08-05"></a> 在同一反向压力题中逐项核对提款与联动追保，对比刚到阈值和越过阈值。 [读补写段](../02_Core_Readings/VRM-08.md#beginner-05) |
| [VRM-08 / 06](../02_Core_Readings/VRM-08.md#detail-06) | 补写 | <a id="vrm-08-06"></a> 并列两类审查问题，区分独立验证模型和内部审计评价治理及控制。 [读补写段](../02_Core_Readings/VRM-08.md#beginner-06) |

## VRM-09

| 考点 | 处理 | 具体理由与核查 |
|---|---|---|
| [VRM-09 / 02](../02_Core_Readings/VRM-09.md#detail-02) | 补写 | <a id="vrm-09-02"></a> 举相同期望还款、不同违约状态的两项资产说明“期望一样”不构成套利。 [读补写段](../02_Core_Readings/VRM-09.md#beginner-02) |
| [VRM-09 / 06](../02_Core_Readings/VRM-09.md#detail-06) | 补写 | <a id="vrm-09-06"></a> 用跨息日结算构造账本，算实际持有损益并对比仅观察净价差。 [读补写段](../02_Core_Readings/VRM-09.md#beginner-06) |

## VRM-10

| 考点 | 处理 | 具体理由与核查 |
|---|---|---|
| [VRM-10 / 01](../02_Core_Readings/VRM-10.md#detail-01) | 补写 | <a id="vrm-10-01"></a> 比较相同名义 6% 的月复利有效年率与实现相同经济回报所需的月利率。 [读补写段](../02_Core_Readings/VRM-10.md#beginner-01) |
| [VRM-10 / 07](../02_Core_Readings/VRM-10.md#detail-07) | 补写 | <a id="vrm-10-07"></a> 用两端同时上涨时的反向斜率交易，验证做多长债与做空短债各自损益。 [读补写段](../02_Core_Readings/VRM-10.md#beginner-07) |

## VRM-11

| 考点 | 处理 | 具体理由与核查 |
|---|---|---|
| [VRM-11 / 01](../02_Core_Readings/VRM-11.md#detail-01) | 补写 | <a id="vrm-11-01"></a> 从现金退出金额与期初自有投入两个分母解释融资后的股东回报。 [读补写段](../02_Core_Readings/VRM-11.md#beginner-01) |
| [VRM-11 / 03](../02_Core_Readings/VRM-11.md#detail-03) | 补写 | <a id="vrm-11-03"></a> 从两笔半年现金流推回价格，并用实际持有到期且票息再投的财富复核 YTM。 [读补写段](../02_Core_Readings/VRM-11.md#beginner-03) |
| [VRM-11 / 07](../02_Core_Readings/VRM-11.md#detail-07) | 补写 | <a id="vrm-11-07"></a> 将“曲线不变时改票息”和“现金流不变时改 YTM”做成两组可验价的比较。 [读补写段](../02_Core_Readings/VRM-11.md#beginner-07) |
| [VRM-11 / 08](../02_Core_Readings/VRM-11.md#detail-08) | 补写 | <a id="vrm-11-08"></a> 在一年零息终点构造逐步重估的小例，分开时间带来的收益、无风险曲线变动与信用利差。 [读补写段](../02_Core_Readings/VRM-11.md#beginner-08) |

## VRM-12

| 考点 | 处理 | 具体理由与核查 |
|---|---|---|
| [VRM-12 / 01](../02_Core_Readings/VRM-12.md#detail-01) | 补写 | <a id="vrm-12-01"></a> 用一对实际观测检验共用一个因子能否同时解释两个期限，并量化定价遗漏。 [读补写段](../02_Core_Readings/VRM-12.md#beginner-01) |
| [VRM-12 / 02](../02_Core_Readings/VRM-12.md#detail-02) | 补写 | <a id="vrm-12-02"></a> 用“每百面值”的结算单位和真正升、降 10 bp 的损益检验 DV01 的近似性质。 [读补写段](../02_Core_Readings/VRM-12.md#beginner-02) |
| [VRM-12 / 05](../02_Core_Readings/VRM-12.md#detail-05) | 补写 | <a id="vrm-12-05"></a> 给出高多头、近乎等额空头的对冲账簿，解释净久期异常时仍可读货币风险。 [读补写段](../02_Core_Readings/VRM-12.md#beginner-05) |
| [VRM-12 / 06](../02_Core_Readings/VRM-12.md#detail-06) | 补写 | <a id="vrm-12-06"></a> 补下行冲击的二阶结果，说明正凸性为何在涨跌两边都提高相对一阶估值。 [读补写段](../02_Core_Readings/VRM-12.md#beginner-06) |
| [VRM-12 / 08](../02_Core_Readings/VRM-12.md#detail-08) | 补写 | <a id="vrm-12-08"></a> 把两式消元逐行展开，再用只有一个工具的剩余凸性解释为何需要第二支债。 [读补写段](../02_Core_Readings/VRM-12.md#beginner-08) |

## VRM-13

| 考点 | 处理 | 具体理由与核查 |
|---|---|---|
| [VRM-13 / 04](../02_Core_Readings/VRM-13.md#detail-04) | 补写 | <a id="vrm-13-04"></a> 补联立的消元细节，演示剩余 KR01 在涨跌情景中如何换成货币损益。 [读补写段](../02_Core_Readings/VRM-13.md#beginner-04) |
| [VRM-13 / 07](../02_Core_Readings/VRM-13.md#detail-07) | 补写 | <a id="vrm-13-07"></a> 从一次 1 bp 升幅的百分比损益推回久期，比较两种曲线冲击及正负号。 [读补写段](../02_Core_Readings/VRM-13.md#beginner-07) |

## VRM-14

| 考点 | 处理 | 具体理由与核查 |
|---|---|---|
| [VRM-14 / 02](../02_Core_Readings/VRM-14.md#detail-02) | 补写 | <a id="vrm-14-02"></a> 用季步长与月步长在同一年上比较跳幅并检验按时间累计的方差。 [读补写段](../02_Core_Readings/VRM-14.md#beginner-02) |
| [VRM-14 / 04](../02_Core_Readings/VRM-14.md#detail-04) | 补写 | <a id="vrm-14-04"></a> 列出复制 put 的两状态付款并核对空半股、存款与初始现金成本。 [读补写段](../02_Core_Readings/VRM-14.md#beginner-04) |

## VRM-15

| 考点 | 处理 | 具体理由与核查 |
|---|---|---|
| [VRM-15 / 02](../02_Core_Readings/VRM-15.md#detail-02) | 补写 | <a id="vrm-15-02"></a> 把两次简单收益与两次对数收益并排，复算一跌一涨的累计财富和样本波动。 [读补写段](../02_Core_Readings/VRM-15.md#beginner-02) |
| [VRM-15 / 03](../02_Core_Readings/VRM-15.md#detail-03) | 补写 | <a id="vrm-15-03"></a> 用停牌隔夜跳动与小幅连续交易比较复制误差，再说明模型波动率和现实漂移的角色。 [读补写段](../02_Core_Readings/VRM-15.md#beginner-03) |

## VRM-16

| 考点 | 处理 | 具体理由与核查 |
|---|---|---|
| [VRM-16 / 01](../02_Core_Readings/VRM-16.md#detail-01) | 补写 | <a id="vrm-16-01"></a> 把现股与卖出 call 的终值写成统一函数，并用横盘及大跌区别收益封顶与下跌保护。 [读补写段](../02_Core_Readings/VRM-16.md#beginner-01) |
| [VRM-16 / 02](../02_Core_Readings/VRM-16.md#detail-02) | 补写 | <a id="vrm-16-02"></a> 将无触发路径与途中多次越界路径放在相同终价和相同初始期权费下比较。 [读补写段](../02_Core_Readings/VRM-16.md#beginner-02) |
| [VRM-16 / 04](../02_Core_Readings/VRM-16.md#detail-04) | 补写 | <a id="vrm-16-04"></a> 用 delta 中性前后同一元的小涨做损益对账，区分仓位目标与调整数量。 [读补写段](../02_Core_Readings/VRM-16.md#beginner-04) |
| [VRM-16 / 06](../02_Core_Readings/VRM-16.md#detail-06) | 补写 | <a id="vrm-16-06"></a> 先试颠倒顺序，再在同一本账上检验股票最后调、期权先调的理由及未对冲风险。 [读补写段](../02_Core_Readings/VRM-16.md#beginner-06) |

本轮记录 46 条，其中 46 条补写。新增算例已检查金额、概率、利率和日期；正文保留计算所需的原始输入。
