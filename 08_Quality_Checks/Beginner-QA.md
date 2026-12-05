# 定量分析 · 金融入门读者再核查

按[上一轮定量逐条记录](Reread-QA.md)中“已复核，保留”的清单复读。当前已核对 45 项，补写 39 项，保留 6 项；采用 R 独立复算 35 组数值。表中的条件差别、口径和舍入对应链接内的自编场景。

| 原目标 | 本轮处理 | 具体理由与检查 |
|---|---|---|
| [QA-01 / 02](../02_Core_Readings/QA-01.md#detail-02) | 补写 | <a id="qa-01-02"></a> 将互斥与独立放进同一个损失预算；复算“至少发生一件”的 5% 与 4.94%。 [读补写段](../02_Core_Readings/QA-01.md#beginner-02) |
| [QA-01 / 05](../02_Core_Readings/QA-01.md#detail-05) | 补写 | <a id="qa-01-05"></a> 从联合人数推回一般条件概率式，并把更新率折成给定逾期状态的条件均损。 [读补写段](../02_Core_Readings/QA-01.md#beginner-05) |
| [QA-02 / 02](../02_Core_Readings/QA-02.md#detail-02) | 补写 | <a id="qa-02-02"></a> 同一损失与自留额下分别列客户自留和保险方赔付，并核查两方期望金额相加还原总额。 [读补写段](../02_Core_Readings/QA-02.md#beginner-02) |
| [QA-02 / 04](../02_Core_Readings/QA-02.md#detail-04) | 补写 | <a id="qa-02-04"></a> 用同一收益区间仅更换计量单位，复算两种密度面积都为 25%。 [读补写段](../02_Core_Readings/QA-02.md#beginner-04) |
| [QA-02 / 05](../02_Core_Readings/QA-02.md#detail-05) | 补写 | <a id="qa-02-05"></a> 对离散 VaR 解释分位金额与越线概率，再说明为何中间 50% 对尾款不敏感。 [读补写段](../02_Core_Readings/QA-02.md#beginner-05) |
| [QA-02 / 06](../02_Core_Readings/QA-02.md#detail-06) | 补写 | <a id="qa-02-06"></a> 把线性变换的七项结果落到贷款账簿的金额单位，并拆解中位数和四分位距在反向头寸下的变化。 [读补写段](../02_Core_Readings/QA-02.md#beginner-06) |
| [QA-04 / 02](../02_Core_Readings/QA-04.md#detail-02) | 补写 | <a id="qa-04-02"></a> 还原为 100 户配对记录，再依资产管理者收到的新增信息选择正确分母。 [读补写段](../02_Core_Readings/QA-04.md#beginner-02) |
| [QA-04 / 03](../02_Core_Readings/QA-04.md#detail-03) | 保留 | <a id="qa-04-03"></a> 原有同一联合分布下的两个给付规则足以区分保险合同；复算赔款 .32、1.12 万元。 |
| [QA-04 / 05](../02_Core_Readings/QA-04.md#detail-05) | 补写 | <a id="qa-04-05"></a> 用显性账簿解释 .3932 与 40% 所代表的不同问题，并检查独立时两者如何变化。 [读补写段](../02_Core_Readings/QA-04.md#beginner-05) |
| [QA-04 / 06](../02_Core_Readings/QA-04.md#detail-06) | 补写 | <a id="qa-04-06"></a> 补由中心化得到尺度与符号法则，并以保护买卖双方核对净损失方向。 [读补写段](../02_Core_Readings/QA-04.md#beginner-06) |
| [QA-04 / 08](../02_Core_Readings/QA-04.md#detail-08) | 补写 | <a id="qa-04-08"></a> 把条件期望改写为“条件支付×概率”，并明确题给 20 万是违约净损金额而非自动损失的贷款本金。 [读补写段](../02_Core_Readings/QA-04.md#beginner-08) |
| [QA-04 / 09](../02_Core_Readings/QA-04.md#detail-09) | 保留 | <a id="qa-04-09"></a> 原有两个方向的反例已充分，保留对重复窗口、平方相关和独立假设的讨论。 |
| [QA-05 / 02](../02_Core_Readings/QA-05.md#detail-02) | 保留 | <a id="qa-05-02"></a> 稀有违约的完整两点分布、抽四笔全零与矩差异的算例已充分，复核其概率。 |
| [QA-05 / 03](../02_Core_Readings/QA-05.md#detail-03) | 补写 | <a id="qa-05-03"></a> 固定估计规则，只换实际抽中的四日交易，区分估计值的变化与模型改版。 [读补写段](../02_Core_Readings/QA-05.md#beginner-03) |
| [QA-05 / 06](../02_Core_Readings/QA-05.md#detail-06) | 补写 | <a id="qa-05-06"></a> 用同一日损益机制分别增加有效天数和重复同一笔，区分一致性与数据行数增长。 [读补写段](../02_Core_Readings/QA-05.md#beginner-06) |
| [QA-05 / 08](../02_Core_Readings/QA-05.md#detail-08) | 补写 | <a id="qa-05-08"></a> 固定同一四日数据，只换损益符号，复查样本偏度翻转而普通峰度不变，并解释极端方向。 [读补写段](../02_Core_Readings/QA-05.md#beginner-08) |
| [QA-05 / 09](../02_Core_Readings/QA-05.md#detail-09) | 补写 | <a id="qa-05-09"></a> 由资金门槛解释经验与插值分位数，并分清当前样本覆盖率和未来承诺。 [读补写段](../02_Core_Readings/QA-05.md#beginner-09) |
| [QA-05 / 11](../02_Core_Readings/QA-05.md#detail-11) | 补写 | <a id="qa-05-11"></a> 将协方差和相关用于等权组合的波动计算，明确哪个数可直接进金额／收益率方差式。 [读补写段](../02_Core_Readings/QA-05.md#beginner-11) |
| [QA-06 / 01](../02_Core_Readings/QA-06.md#detail-01) | 补写 | <a id="qa-06-01"></a> 将同一份损失预测在两个符号约定下写出方向相反的假设，避免把风险低估和高估混淆。 [读补写段](../02_Core_Readings/QA-06.md#beginner-01) |
| [QA-06 / 02](../02_Core_Readings/QA-06.md#detail-02) | 保留 | <a id="qa-06-02"></a> 相同统计量、同一显著性水平下左右尾和双尾 p 值已有完整反例，核查三种尾部。 |
| [QA-06 / 08](../02_Core_Readings/QA-06.md#detail-08) | 补写 | <a id="qa-06-08"></a> 从独立试验“全不误报”推出至少一次误报，保持同批信号数量不变以比较完全相关极端例。 [读补写段](../02_Core_Readings/QA-06.md#beginner-08) |
| [QA-07 / 01](../02_Core_Readings/QA-07.md#detail-01) | 补写 | <a id="qa-07-01"></a> 将参数线性与业务变量线性对应到到期期权支付，通过只改变一个未知条件核对拟合方法。 [读补写段](../02_Core_Readings/QA-07.md#beginner-01) |
| [QA-07 / 05](../02_Core_Readings/QA-07.md#detail-05) | 补写 | <a id="qa-07-05"></a> 从系数估计的“距离／估计误差”推到 t 区间，再对跟踪基金解释经济量级。 [读补写段](../02_Core_Readings/QA-07.md#beginner-05) |
| [QA-07 / 07](../02_Core_Readings/QA-07.md#detail-07) | 补写 | <a id="qa-07-07"></a> 把临界幅度转成 beta 单位，定位导致“只差一点”的业务区间。 [读补写段](../02_Core_Readings/QA-07.md#beginner-07) |
| [QA-08 / 01](../02_Core_Readings/QA-08.md#detail-01) | 补写 | <a id="qa-08-01"></a> 以相同拟合值、不同因子头寸的组合说明列完全重合为何无法归因。 [读补写段](../02_Core_Readings/QA-08.md#beginner-01) |
| [QA-08 / 02](../02_Core_Readings/QA-08.md#detail-02) | 补写 | <a id="qa-08-02"></a> 固定一项因子和两项同时变化给出不同结果，核查 .8 个百分点的方向和净贡献。 [读补写段](../02_Core_Readings/QA-08.md#beginner-02) |
| [QA-08 / 04](../02_Core_Readings/QA-08.md#detail-04) | 补写 | <a id="qa-08-04"></a> 把抽象联合限制翻译成逐个因子均中性的委托，按两个自由度解释分子与分母。 [读补写段](../02_Core_Readings/QA-08.md#beginner-04) |
| [QA-09 / 03](../02_Core_Readings/QA-09.md#detail-03) | 补写 | <a id="qa-09-03"></a> 把 VIF 的数字解释为控制其它因子后剩下的独立信息，推回 beta 的单位和噪声尺度。 [读补写段](../02_Core_Readings/QA-09.md#beginner-03) |
| [QA-09 / 08](../02_Core_Readings/QA-09.md#detail-08) | 补写 | <a id="qa-09-08"></a> 以两个报价估同一成本的最小例，演示何时“最佳线性无偏”成立、只改变噪声后何时失效。 [读补写段](../02_Core_Readings/QA-09.md#beginner-08) |
| [QA-10 / 01](../02_Core_Readings/QA-10.md#detail-01) | 补写 | <a id="qa-10-01"></a> 构造均值和方差不变却违背“同一滞后协方差不变”的定价误差反例。 [读补写段](../02_Core_Readings/QA-10.md#beginner-01) |
| [QA-10 / 03](../02_Core_Readings/QA-10.md#detail-03) | 补写 | <a id="qa-10-03"></a> 在相同零自相关下，把绝对误差仍能预示波动的事实对应到风险监控。 [读补写段](../02_Core_Readings/QA-10.md#beginner-03) |
| [QA-10 / 07](../02_Core_Readings/QA-10.md#detail-07) | 补写 | <a id="qa-10-07"></a> 由当前利差减去长期水平，推出逐期偏离与半衰期，说明回到区间不等于到期必然盈利。 [读补写段](../02_Core_Readings/QA-10.md#beginner-07) |
| [QA-10 / 09](../02_Core_Readings/QA-10.md#detail-09) | 补写 | <a id="qa-10-09"></a> 从增加两个参数得来的拟合改善与惩罚对比模型选择，说明业务预测仍须验证。 [读补写段](../02_Core_Readings/QA-10.md#beginner-09) |
| [QA-10 / 14](../02_Core_Readings/QA-10.md#detail-14) | 补写 | <a id="qa-10-14"></a> 固定利差偏高 2 bp，只改变原因，对照每年固定的季均值与一次冲击的跨年衰减。 [读补写段](../02_Core_Readings/QA-10.md#beginner-14) |
| [QA-11 / 02](../02_Core_Readings/QA-11.md#detail-02) | 补写 | <a id="qa-11-02"></a> 演示仅变更基准季度而各期金额不变，避免把虚拟变量系数当作该季总额。 [读补写段](../02_Core_Readings/QA-11.md#beginner-02) |
| [QA-11 / 07](../02_Core_Readings/QA-11.md#detail-07) | 补写 | <a id="qa-11-07"></a> 用新观察误差的两个来源推导区间差异，说明准备金上端与置信水平的关系。 [读补写段](../02_Core_Readings/QA-11.md#beginner-07) |
| [QA-12 / 02](../02_Core_Readings/QA-12.md#detail-02) | 补写 | <a id="qa-12-02"></a> 把年化报价还原到相同三个月窗口，同时说明历史波动与隐含波动背后的两种输入。 [读补写段](../02_Core_Readings/QA-12.md#beginner-02) |
| [QA-12 / 03](../02_Core_Readings/QA-12.md#detail-03) | 补写 | <a id="qa-12-03"></a> 将相同均值方差的组合对照延伸到两个置信度下的 VaR，区分“通常较安全”与稀有尾亏。 [读补写段](../02_Core_Readings/QA-12.md#beginner-03) |
| [QA-12 / 06](../02_Core_Readings/QA-12.md#detail-06) | 补写 | <a id="qa-12-06"></a> 从一张只对大幅波动支付的简化合同说明为什么 Pearson 相关低也需保留非线性暴露。 [读补写段](../02_Core_Readings/QA-12.md#beginner-06) |
| [QA-13 / 06](../02_Core_Readings/QA-13.md#detail-06) | 补写 | <a id="qa-13-06"></a> 把尾部预期次数扩展为观察窗口无尾部资料的概率，并比较增加历史与单纯增大重抽次数。 [读补写段](../02_Core_Readings/QA-13.md#beginner-06) |
| [QA-14 / 01](../02_Core_Readings/QA-14.md#detail-01) | 补写 | <a id="qa-14-01"></a> 用定价政策分配高风险客户的例子区分观察关联和改变借款条件的因果效应。 [读补写段](../02_Core_Readings/QA-14.md#beginner-01) |
| [QA-14 / 03](../02_Core_Readings/QA-14.md#detail-03) | 补写 | <a id="qa-14-03"></a> 加入标签成熟时间线，区分资料已记录与预测时可用，核查同一笔贷款应进入何种评价。 [读补写段](../02_Core_Readings/QA-14.md#beginner-03) |
| [QA-14 / 04](../02_Core_Readings/QA-14.md#detail-04) | 保留 | <a id="qa-14-04"></a> 原节已在相同损失尺度下比较训练与时间外误差，区分低容量、记忆噪声和政策变更。 |
| [QA-14 / 08](../02_Core_Readings/QA-14.md#detail-08) | 保留 | <a id="qa-14-08"></a> 同一个催收例已分别比较是否有标签、是否选择动作以及动作是否改变后续现金流，可直接区分三类学习。 |
| [QA-15 / 03](../02_Core_Readings/QA-15.md#detail-03) | 补写 | <a id="qa-15-03"></a> 从行业对数赔率还原 PD，示范只改变基准行业时预测概率不变，并解释相对赔率的业务含义。 [读补写段](../02_Core_Readings/QA-15.md#beginner-03) |
