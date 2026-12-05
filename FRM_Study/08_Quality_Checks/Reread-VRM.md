# Valuation and Risk Models · 逐条复读记录

每行对应一条 2027 Part I 官方目标。检查基础与精读是否共同回答英文动词，再将必要的推算或辨析放回该条精读。原有结果的计算明细见[上一轮复算](Deep-VRM.md)。新例按题设运算，金额、概率、年化和折现口径均见链接正文。


## VRM-01

| 目标 | 处理 | 核查与补写内容 |
|---|---|---|
| [VRM-01 / 01](../02_Core_Readings/VRM-01.md#detail-01) | 已补写 | <a id="vrm-01-01"></a> 用目标回报先解权重，再从协方差理解两只基金对组合波动的贡献。 |
| [VRM-01 / 02](../02_Core_Readings/VRM-01.md#detail-02) | 已补写 | <a id="vrm-01-02"></a> 用标准正态两侧合计和单侧亏损概率作对照。 |
| [VRM-01 / 03](../02_Core_Readings/VRM-01.md#detail-03) | 已补写 | <a id="vrm-01-03"></a> 同一分布保持 99% 分位不变，同时改变破产级损失。 |
| [VRM-01 / 04](../02_Core_Readings/VRM-01.md#detail-04) | 已核，保留 | <a id="vrm-01-04"></a> 核查广义逆 VaR、门槛处分摊概率及改变巨额损失后的 ES，算例覆盖完整。 |
| [VRM-01 / 05](../02_Core_Readings/VRM-01.md#detail-05) | 已补写 | <a id="vrm-01-05"></a> 用增加未来确定现金收入与单纯放大风险头寸对比平移和齐次。 |
| [VRM-01 / 06](../02_Core_Readings/VRM-01.md#detail-06) | 已核，保留 | <a id="vrm-01-06"></a> 已从独立违约的联合分布验证 VaR 违背次可加性，基础节另给互斥违约。 |

## VRM-02

| 目标 | 处理 | 核查与补写内容 |
|---|---|---|
| [VRM-02 / 01](../02_Core_Readings/VRM-02.md#detail-01) | 已补写 | <a id="vrm-02-01"></a> 用一份平值期权到期时的上、下两种变化演示非线性。 |
| [VRM-02 / 02](../02_Core_Readings/VRM-02.md#detail-02) | 已核，保留 | <a id="vrm-02-02"></a> 用 40 个场景的排名说明 38 为 VaR、40 与 39 两项均值为 ES。 |
| [VRM-02 / 03](../02_Core_Readings/VRM-02.md#detail-03) | 已补写 | <a id="vrm-02-03"></a> 补写从一阶价格变化到损失分位的选式和上涨时的金额符号。 |
| [VRM-02 / 04](../02_Core_Readings/VRM-02.md#detail-04) | 已补写 | <a id="vrm-02-04"></a> 补出原始数量、价格波动及合约头寸到带符号的 3 万、−2 万。 |
| [VRM-02 / 05](../02_Core_Readings/VRM-02.md#detail-05) | 已补写 | <a id="vrm-02-05"></a> 用负 gamma 对等幅上下冲击的二阶损益解释零 delta 的误导。 |
| [VRM-02 / 06](../02_Core_Readings/VRM-02.md#detail-06) | 已补写 | <a id="vrm-02-06"></a> 补足模拟样本 VaR 的位置和 ES 的样本构成，并对照两种分析误差。 |
| [VRM-02 / 07](../02_Core_Readings/VRM-02.md#detail-07) | 已核，保留 | <a id="vrm-02-07"></a> 核对异向头寸在相关系数下降时方差由 7 升至 19，并辨析尾部相依。 |
| [VRM-02 / 08](../02_Core_Readings/VRM-02.md#detail-08) | 已补写 | <a id="vrm-02-08"></a> 为同一组三种情景指定两套概率，演示最坏值固定但分位换档。 |

## VRM-03

| 目标 | 处理 | 核查与补写内容 |
|---|---|---|
| [VRM-03 / 01](../02_Core_Readings/VRM-03.md#detail-01) | 已核，保留 | <a id="vrm-03-01"></a> 已有三点损益与同均值同方差正态的越界概率对比，覆盖分布区别。 |
| [VRM-03 / 02](../02_Core_Readings/VRM-03.md#detail-02) | 已补写 | <a id="vrm-03-02"></a> 补足混合正态峰度的标准化分母及单位。 |
| [VRM-03 / 03](../02_Core_Readings/VRM-03.md#detail-03) | 已补写 | <a id="vrm-03-03"></a> 从同一两状态模型对比当日预测与长期混合波动。 |
| [VRM-03 / 04](../02_Core_Readings/VRM-03.md#detail-04) | 已补写 | <a id="vrm-03-04"></a> 用固定窗口与 EWMA 对同一异常日退出窗口的影响作对照。 |
| [VRM-03 / 05](../02_Core_Readings/VRM-03.md#detail-05) | 已补写 | <a id="vrm-03-05"></a> 用递归展开解释 EWMA 权重之和及旧冲击的保留量。 |
| [VRM-03 / 06](../02_Core_Readings/VRM-03.md#detail-06) | 已核，保留 | <a id="vrm-03-06"></a> 核对截距在无条件期望恒等式的角色、日方差与开方后的波动。 |
| [VRM-03 / 07](../02_Core_Readings/VRM-03.md#detail-07) | 已补写 | <a id="vrm-03-07"></a> 补出逐日方差如何换算累计波动及货币损失。 |
| [VRM-03 / 08](../02_Core_Readings/VRM-03.md#detail-08) | 已补写 | <a id="vrm-03-08"></a> 补同一张期权的月度隐含风险尺度与一个月实际涨幅的区别。 |
| [VRM-03 / 09](../02_Core_Readings/VRM-03.md#detail-09) | 已核，保留 | <a id="vrm-03-09"></a> 已核对协方差、两项方差按同权重更新后再标准化及 +0.275 的方向。 |

## VRM-04

| 目标 | 处理 | 核查与补写内容 |
|---|---|---|
| [VRM-04 / 01](../02_Core_Readings/VRM-04.md#detail-01) | 已补写 | <a id="vrm-04-01"></a> 给同一发行人的不同债项和同一债项跨周期的评级比较。 |
| [VRM-04 / 02](../02_Core_Readings/VRM-04.md#detail-02) | 已核，保留 | <a id="vrm-04-02"></a> 由生存者为分母解释第二年的边际与两年累计 PD，已有完整对照。 |
| [VRM-04 / 03](../02_Core_Readings/VRM-04.md#detail-03) | 已补写 | <a id="vrm-04-03"></a> 补 hazard 到生存函数的乘积逻辑，区分第二年条件与无条件结果。 |
| [VRM-04 / 04](../02_Core_Readings/VRM-04.md#detail-04) | 已补写 | <a id="vrm-04-04"></a> 将延迟回收的对比例算到新的 EL，并标明计量日。 |
| [VRM-04 / 05](../02_Core_Readings/VRM-04.md#detail-05) | 已核，保留 | <a id="vrm-04-05"></a> 已将暂时衰退和结构性竞争力变化分别放入 PIT/TTC 的判别。 |
| [VRM-04 / 06](../02_Core_Readings/VRM-04.md#detail-06) | 已补写 | <a id="vrm-04-06"></a> 比较无评级商户与有流动 CDS 报价企业的可选输入及风险溢价。 |
| [VRM-04 / 07](../02_Core_Readings/VRM-04.md#detail-07) | 已补写 | <a id="vrm-04-07"></a> 用供应商款项异常但公开财报未更新解释内外评级出现分歧。 |
| [VRM-04 / 08](../02_Core_Readings/VRM-04.md#detail-08) | 已补写 | <a id="vrm-04-08"></a> 补充存活与实际收回全部本息的区别，校正题目表述。 |
| [VRM-04 / 09](../02_Core_Readings/VRM-04.md#detail-09) | 已核，保留 | <a id="vrm-04-09"></a> 已有公告出人意料和市场预期已兑现两个情形，并分辨股票、债券与 CDS 的反应。 |
| [VRM-04 / 10](../02_Core_Readings/VRM-04.md#detail-10) | 已补写 | <a id="vrm-04-10"></a> 用同一平均违约概率、不同共同冲击概率解释评级产品的模型弱点。 |

## VRM-05

| 目标 | 处理 | 核查与补写内容 |
|---|---|---|
| [VRM-05 / 01](../02_Core_Readings/VRM-05.md#detail-01) | 已核，保留 | <a id="vrm-05-01"></a> 已有贸易生产率上升与外债支持地产增长的成对比较，并追踪司法与政治因素。 |
| [VRM-05 / 02](../02_Core_Readings/VRM-05.md#detail-02) | 已补写 | <a id="vrm-05-02"></a> 补出排名翻转时的权重临界点。 |
| [VRM-05 / 03](../02_Core_Readings/VRM-05.md#detail-03) | 已补写 | <a id="vrm-05-03"></a> 补入同一汇率变化下外币投资者的美元损失，界定本币债的按约偿还。 |
| [VRM-05 / 04](../02_Core_Readings/VRM-05.md#detail-04) | 已补写 | <a id="vrm-05-04"></a> 把延期偿还与本金减记换到同一估值日比较。 |
| [VRM-05 / 05](../02_Core_Readings/VRM-05.md#detail-05) | 已核，保留 | <a id="vrm-05-05"></a> 区分净可动用储备、短期债到期额与主权意愿，原例已足。 |
| [VRM-05 / 06](../02_Core_Readings/VRM-05.md#detail-06) | 已补写 | <a id="vrm-05-06"></a> 在同一主权事件中分开现金债持有人与 CDS 保护买方的现金流。 |

## VRM-06

| 目标 | 处理 | 核查与补写内容 |
|---|---|---|
| [VRM-06 / 01](../02_Core_Readings/VRM-06.md#detail-01) | 已核，保留 | <a id="vrm-06-01"></a> 比较了内部坏尾损失扣 EL 与法定最低要求，定义和金额已有完整案例。 |
| [VRM-06 / 02](../02_Core_Readings/VRM-06.md#detail-02) | 已补写 | <a id="vrm-06-02"></a> 补算独立贷款与轻微正相关贷款的组合违约率波动。 |
| [VRM-06 / 03](../02_Core_Readings/VRM-06.md#detail-03) | 已补写 | <a id="vrm-06-03"></a> 按违约与未违约两个状态推导信用损失均值。 |
| [VRM-06 / 04](../02_Core_Readings/VRM-06.md#detail-04) | 已核，保留 | <a id="vrm-06-04"></a> 已从同一分布求出标准差 14 万及分位资本 98 万，两个 UL 口径明确。 |
| [VRM-06 / 05](../02_Core_Readings/VRM-06.md#detail-05) | 已补写 | <a id="vrm-06-05"></a> 用指示变量写出二项均值与方差的由来和量纲。 |
| [VRM-06 / 06](../02_Core_Readings/VRM-06.md#detail-06) | 已核，保留 | <a id="vrm-06-06"></a> 核对概率积分变换、相同 PD 在独立与完全同向下的联合损失对照。 |
| [VRM-06 / 07](../02_Core_Readings/VRM-06.md#detail-07) | 已补写 | <a id="vrm-06-07"></a> 由违约阈值解出个体冲击临界值，再拆坏年条件损失、平均损失、资本。 |
| [VRM-06 / 08](../02_Core_Readings/VRM-06.md#detail-08) | 已补写 | <a id="vrm-06-08"></a> 按同一组终态重估额算出两种置信水平的实际经济资本。 |
| [VRM-06 / 09](../02_Core_Readings/VRM-06.md#detail-09) | 已补写 | <a id="vrm-06-09"></a> 补对头寸缩放求偏导，区分边际贡献与分量贡献。 |
| [VRM-06 / 10](../02_Core_Readings/VRM-06.md#detail-10) | 已核，保留 | <a id="vrm-06-10"></a> 新旧讲义均给贷款固定暴露、互换正暴露与错向风险例，保持。 |
| [VRM-06 / 11](../02_Core_Readings/VRM-06.md#detail-11) | 已补写 | <a id="vrm-06-11"></a> 用两个回收和提款同步变化的等概率违约情形说明输入依赖。 |

## VRM-07

| 目标 | 处理 | 核查与补写内容 |
|---|---|---|
| [VRM-07 / 01](../02_Core_Readings/VRM-07.md#detail-01) | 已核，保留 | <a id="vrm-07-01"></a> 七类根因与跨部门后果均有事件示例，原文已说明去重。 |
| [VRM-07 / 02](../02_Core_Readings/VRM-07.md#detail-02) | 已补写 | <a id="vrm-07-02"></a> 用题设两条业务线系数计算旧 TSA，并与同收入 BIA 比较。 |
| [VRM-07 / 03](../02_Core_Readings/VRM-07.md#detail-03) | 已核，保留 | <a id="vrm-07-03"></a> 核实题定 BI 穿越档位时只对超额部分应用较高系数；对照统一系数误解。 |
| [VRM-07 / 04](../02_Core_Readings/VRM-07.md#detail-04) | 已补写 | <a id="vrm-07-04"></a> 补上全方差公式推导，区分事件数变化与单次严重度波动。 |
| [VRM-07 / 05](../02_Core_Readings/VRM-07.md#detail-05) | 已补写 | <a id="vrm-07-05"></a> 补一组登记门槛前后可计数的事件，分开观察频数、平均额和总额。 |
| [VRM-07 / 06](../02_Core_Readings/VRM-07.md#detail-06) | 已补写 | <a id="vrm-07-06"></a> 将应急情景的停机量、赔付与一次性恢复费换算成单次严重度。 |
| [VRM-07 / 07](../02_Core_Readings/VRM-07.md#detail-07) | 已核，保留 | <a id="vrm-07-07"></a> 现有人员不足、业务高峰和复核率的例子区分了共同原因与因果。 |
| [VRM-07 / 08](../02_Core_Readings/VRM-07.md#detail-08) | 已补写 | <a id="vrm-07-08"></a> 补共同系统损失的分摊演练，并将各线分配额与全行总额对账。 |
| [VRM-07 / 09](../02_Core_Readings/VRM-07.md#detail-09) | 已补写 | <a id="vrm-07-09"></a> 从单笔幂律尾概率扩展到固定年事件数，演示不能直接报告年度概率。 |
| [VRM-07 / 10](../02_Core_Readings/VRM-07.md#detail-10) | 已核，保留 | <a id="vrm-07-10"></a> 承保前筛选与承保后减少控制均有对照，已联系免赔和共保。 |

## VRM-08

| 目标 | 处理 | 核查与补写内容 |
|---|---|---|
| [VRM-08 / 01](../02_Core_Readings/VRM-08.md#detail-01) | 已补写 | <a id="vrm-08-01"></a> 补在同一资本冲击中将生存天数和损失金额分别度量。 |
| [VRM-08 / 02](../02_Core_Readings/VRM-08.md#detail-02) | 已补写 | <a id="vrm-08-02"></a> 用同一抵押品的价格减值和追保需求做资本、现金分账。 |
| [VRM-08 / 03](../02_Core_Readings/VRM-08.md#detail-03) | 已核，保留 | <a id="vrm-08-03"></a> 20 个等权常态/压力日的 95% 尾部位置与窗口代表性已解清。 |
| [VRM-08 / 04](../02_Core_Readings/VRM-08.md#detail-04) | 已补写 | <a id="vrm-08-04"></a> 比较相同月末价格、不同月中回撤路径对保证金的实际影响。 |
| [VRM-08 / 05](../02_Core_Readings/VRM-08.md#detail-05) | 已核，保留 | <a id="vrm-08-05"></a> 反向演算的严格阈值、刚好打平与监管正推情景已分别说明。 |
| [VRM-08 / 06](../02_Core_Readings/VRM-08.md#detail-06) | 已核，保留 | <a id="vrm-08-06"></a> 对同一无法售债假设，已区分董事会、管理层和内部审计的职责。 |
| [VRM-08 / 07](../02_Core_Readings/VRM-08.md#detail-07) | 已补写 | <a id="vrm-08-07"></a> 补说明模型验证和独立治理复核的材料分别能回答哪种问题。 |
| [VRM-08 / 08](../02_Core_Readings/VRM-08.md#detail-08) | 已补写 | <a id="vrm-08-08"></a> 用一条演练失败回推到数据、模型挑战和结果使用三项原则。 |

## VRM-09

| 目标 | 处理 | 核查与补写内容 |
|---|---|---|
| [VRM-09 / 01](../02_Core_Readings/VRM-09.md#detail-01) | 已补写 | <a id="vrm-09-01"></a> 补写远期锁定估值与一年后再按市场利率滚存之间的区别。 |
| [VRM-09 / 02](../02_Core_Readings/VRM-09.md#detail-02) | 已核，保留 | <a id="vrm-09-02"></a> 买便宜、卖贵在逐期相同支付且可同时成交的前提下有净收入，两类边界已足。 |
| [VRM-09 / 03](../02_Core_Readings/VRM-09.md#detail-03) | 已补写 | <a id="vrm-09-03"></a> 用债券高估和被低估两个买卖方向及逐期现金对消检验套利。 |
| [VRM-09 / 04](../02_Core_Readings/VRM-09.md#detail-04) | 已补写 | <a id="vrm-09-04"></a> 补用同日的末期息票和本金说明拆分后的权利及组合重建。 |
| [VRM-09 / 05](../02_Core_Readings/VRM-09.md#detail-05) | 已补写 | <a id="vrm-09-05"></a> 补验复制的空头方向与“最终期限相同”不足以复制第一期付款。 |
| [VRM-09 / 06](../02_Core_Readings/VRM-09.md#detail-06) | 已核，保留 | <a id="vrm-09-06"></a> 全价、净价、票息采用相同持有日期，已说明按净价差看回报的遗漏。 |
| [VRM-09 / 07](../02_Core_Readings/VRM-09.md#detail-07) | 已补写 | <a id="vrm-09-07"></a> 为 30/360 和 ACT/ACT 增补无月末歧义的相同日历例。 |

## VRM-10

| 目标 | 处理 | 核查与补写内容 |
|---|---|---|
| [VRM-10 / 01](../02_Core_Readings/VRM-10.md#detail-01) | 已核，保留 | <a id="vrm-10-01"></a> 名义利率相同和有效利率相同下两种债价已有同题对照。 |
| [VRM-10 / 02](../02_Core_Readings/VRM-10.md#detail-02) | 已补写 | <a id="vrm-10-02"></a> 用正向再投资复核折现因子，并纠正“以此因子买入收 100”的金额表达。 |
| [VRM-10 / 03](../02_Core_Readings/VRM-10.md#detail-03) | 已补写 | <a id="vrm-10-03"></a> 补以单一贴现因子价格复制借贷现金流并解释远期锁定利率。 |
| [VRM-10 / 04](../02_Core_Readings/VRM-10.md#detail-04) | 已补写 | <a id="vrm-10-04"></a> 用平价券息应满足的现值核账，区分年息与半年实付利息。 |
| [VRM-10 / 05](../02_Core_Readings/VRM-10.md#detail-05) | 已补写 | <a id="vrm-10-05"></a> 三个率同源于折现曲线的代数关系已有，补入同一曲线的算例。 |
| [VRM-10 / 06](../02_Core_Readings/VRM-10.md#detail-06) | 已补写 | <a id="vrm-10-06"></a> 把剩余期限缩短导致的溢价回落与实际持有期总回报明确对读。 |
| [VRM-10 / 07](../02_Core_Readings/VRM-10.md#detail-07) | 已核，保留 | <a id="vrm-10-07"></a> 配平的两腿 DV01 和牛市变陡已有金额与曲线斜率对照。 |
| [VRM-10 / 08](../02_Core_Readings/VRM-10.md#detail-08) | 已补写 | <a id="vrm-10-08"></a> 把平价固定率与旧互换市值区分，用单腿接收方向检验符号。 |

## VRM-11

| 目标 | 处理 | 核查与补写内容 |
|---|---|---|
| [VRM-11 / 01](../02_Core_Readings/VRM-11.md#detail-01) | 已核，保留 | <a id="vrm-11-01"></a> 票息再投资、毛净终值及费用计入投资分母的顺序齐全。 |
| [VRM-11 / 02](../02_Core_Readings/VRM-11.md#detail-02) | 已补写 | <a id="vrm-11-02"></a> 增设两期带息债用连续复利 spot 与市价实际反解 Z-spread。 |
| [VRM-11 / 03](../02_Core_Readings/VRM-11.md#detail-03) | 已核，保留 | <a id="vrm-11-03"></a> 半年名义 YTM 的每期贴现、价格与票息的关系已够，举例也提示年有效换算。 |
| [VRM-11 / 04](../02_Core_Readings/VRM-11.md#detail-04) | 已补写 | <a id="vrm-11-04"></a> 给出反解前的试率区间，便于不使用求根器时判断答案。 |
| [VRM-11 / 05](../02_Core_Readings/VRM-11.md#detail-05) | 已补写 | <a id="vrm-11-05"></a> 补写年金求和消项的中间步骤与推迟收款降低价值的解释。 |
| [VRM-11 / 06](../02_Core_Readings/VRM-11.md#detail-06) | 已补写 | <a id="vrm-11-06"></a> 将带息债的 YTM 方程实际求解，与同期限零息债作数值比较。 |
| [VRM-11 / 07](../02_Core_Readings/VRM-11.md#detail-07) | 已核，保留 | <a id="vrm-11-07"></a> 同期限高票息与零息债的价格、YTM 及平曲线反例齐全。 |
| [VRM-11 / 08](../02_Core_Readings/VRM-11.md#detail-08) | 已核，保留 | <a id="vrm-11-08"></a> 按同一顺序分别算 carry roll-down、无风险利率、信用利差三步，已有闭合对账。 |
| [VRM-11 / 09](../02_Core_Readings/VRM-11.md#detail-09) | 已补写 | <a id="vrm-11-09"></a> 把原有第三种恒 YTM 假设的结果补完，并指出三种计算各固定什么。 |

## VRM-12

| 目标 | 处理 | 核查与补写内容 |
|---|---|---|
| [VRM-12 / 01](../02_Core_Readings/VRM-12.md#detail-01) | 已核，保留 | <a id="vrm-12-01"></a> 因子载荷相同与不同两例已说明单因子和曲线平移的关系。 |
| [VRM-12 / 02](../02_Core_Readings/VRM-12.md#detail-02) | 已核，保留 | <a id="vrm-12-02"></a> 中心差分的两边跨度、每百价格与整笔持仓的货币结果已解清。 |
| [VRM-12 / 03](../02_Core_Readings/VRM-12.md#detail-03) | 已补写 | <a id="vrm-12-03"></a> 补写以利率向上冲击时净损益为零的方程，检验对冲方向。 |
| [VRM-12 / 04](../02_Core_Readings/VRM-12.md#detail-04) | 已补写 | <a id="vrm-12-04"></a> 从价格的一阶导数解释中心差分的负号及按年率报价的单位。 |
| [VRM-12 / 05](../02_Core_Readings/VRM-12.md#detail-05) | 已核，保留 | <a id="vrm-12-05"></a> 同久期、不同市值的货币敏感度及净价值很小时的限制均已涵盖。 |
| [VRM-12 / 06](../02_Core_Readings/VRM-12.md#detail-06) | 已核，保留 | <a id="vrm-12-06"></a> 上下价格相加消去一阶项，原例的二阶与一阶差异已足。 |
| [VRM-12 / 07](../02_Core_Readings/VRM-12.md#detail-07) | 已补写 | <a id="vrm-12-07"></a> 补用净久期和整笔 DV01 两条路径核对同一小冲击。 |
| [VRM-12 / 08](../02_Core_Readings/VRM-12.md#detail-08) | 已核，保留 | <a id="vrm-12-08"></a> 同时匹配金额久期、凸性与只配久期的剩余曲率有可复算对照。 |
| [VRM-12 / 09](../02_Core_Readings/VRM-12.md#detail-09) | 已补写 | <a id="vrm-12-09"></a> 补杠铃相对凸性优势的货币金额和对称涨跌方向。 |

## VRM-13

| 目标 | 处理 | 核查与补写内容 |
|---|---|---|
| [VRM-13 / 01](../02_Core_Readings/VRM-13.md#detail-01) | 已补写 | <a id="vrm-13-01"></a> 把水平对冲后仍可能暴露斜率的判断写成两节点金额例。 |
| [VRM-13 / 02](../02_Core_Readings/VRM-13.md#detail-02) | 已补写 | <a id="vrm-13-02"></a> 用分段线性插值展示节点不动和相邻现金流仍会受影响可以同时成立。 |
| [VRM-13 / 03](../02_Core_Readings/VRM-13.md#detail-03) | 已补写 | <a id="vrm-13-03"></a> 回算三节点 KR01 与平移，并用扭曲冲击展示向量的额外信息。 |
| [VRM-13 / 04](../02_Core_Readings/VRM-13.md#detail-04) | 已核，保留 | <a id="vrm-13-04"></a> 联立方程、持仓符号和整数手留下的节点风险均有逐项复算。 |
| [VRM-13 / 05](../02_Core_Readings/VRM-13.md#detail-05) | 已补写 | <a id="vrm-13-05"></a> 从全组合角度量化丢弃第二主成分后的波动低估。 |
| [VRM-13 / 06](../02_Core_Readings/VRM-13.md#detail-06) | 已补写 | <a id="vrm-13-06"></a> 用同一四年期零息支付分别施加局部 spot 冲击和单段 forward 冲击。 |
| [VRM-13 / 07](../02_Core_Readings/VRM-13.md#detail-07) | 已核，保留 | <a id="vrm-13-07"></a> 由局部金额变化除以市值与利率幅度推回两种 duration，已有符号与金额检验。 |

## VRM-14

| 目标 | 处理 | 核查与补写内容 |
|---|---|---|
| [VRM-14 / 01](../02_Core_Readings/VRM-14.md#detail-01) | 已补写 | <a id="vrm-14-01"></a> 对树的风险中性权重补推导并解释美式溢价可回溯到唯一一个节点。 |
| [VRM-14 / 02](../02_Core_Readings/VRM-14.md#detail-02) | 已核，保留 | <a id="vrm-14-02"></a> 股票价格跳幅随步长开方缩放、真实向上概率与风险中性权重已有辨析。 |
| [VRM-14 / 03](../02_Core_Readings/VRM-14.md#detail-03) | 已补写 | <a id="vrm-14-03"></a> 以固定输入的不同步数实际验证树价从奇偶两侧逼近连续模型。 |
| [VRM-14 / 04](../02_Core_Readings/VRM-14.md#detail-04) | 已核，保留 | <a id="vrm-14-04"></a> 两种状态的复制现金流、借贷腿与到下一节点重算的解释已完整。 |
| [VRM-14 / 05](../02_Core_Readings/VRM-14.md#detail-05) | 已补写 | <a id="vrm-14-05"></a> 对有、无连续收益和期货设置同一个一步树，算出三种价格。 |

## VRM-15

| 目标 | 处理 | 核查与补写内容 |
|---|---|---|
| [VRM-15 / 01](../02_Core_Readings/VRM-15.md#detail-01) | 已补写 | <a id="vrm-15-01"></a> 用对数正态指数矩证明真实简单期望收益为何含半方差修正。 |
| [VRM-15 / 02](../02_Core_Readings/VRM-15.md#detail-02) | 已核，保留 | <a id="vrm-15-02"></a> 累计价格回报、样本日波动及年化，已用回到原点的价格路径说明。 |
| [VRM-15 / 03](../02_Core_Readings/VRM-15.md#detail-03) | 已核，保留 | <a id="vrm-15-03"></a> 连续对冲与现实隔夜跳空、费用相对应，假设和失效环节已有对照。 |
| [VRM-15 / 04](../02_Core_Readings/VRM-15.md#detail-04) | 已补写 | <a id="vrm-15-04"></a> 把 BSM 看涨期权分解成有条件的标的交付价值与付款价值，区别 d1 和 d2。 |
| [VRM-15 / 05](../02_Core_Readings/VRM-15.md#detail-05) | 已补写 | <a id="vrm-15-05"></a> 补无套利界限、到期时内在价值和 IV 对观察精度的影响。 |
| [VRM-15 / 06](../02_Core_Readings/VRM-15.md#detail-06) | 已补写 | <a id="vrm-15-06"></a> 用除息前同一股票的即时行权和持有至明日的现金流定量比较。 |
| [VRM-15 / 07](../02_Core_Readings/VRM-15.md#detail-07) | 已补写 | <a id="vrm-15-07"></a> 补足对数变量、概率及贴现步骤，另用 put–call parity 核实对应 put。 |
| [VRM-15 / 08](../02_Core_Readings/VRM-15.md#detail-08) | 已补写 | <a id="vrm-15-08"></a> 补终点整体股权总值到每份权证支付及现有股东受影响规模的映射。 |

## VRM-16

| 目标 | 处理 | 核查与补写内容 |
|---|---|---|
| [VRM-16 / 01](../02_Core_Readings/VRM-16.md#detail-01) | 已核，保留 | <a id="vrm-16-01"></a> 备兑和裸卖在涨跌两端的四个损益以及现金担保 put 的边界已清楚。 |
| [VRM-16 / 02](../02_Core_Readings/VRM-16.md#detail-02) | 已核，保留 | <a id="vrm-16-02"></a> 越过执行价而成交价不同的往返买卖已经说明何时裸、何时备兑。 |
| [VRM-16 / 03](../02_Core_Readings/VRM-16.md#detail-03) | 已补写 | <a id="vrm-16-03"></a> 补用一元小幅变动把 BSM delta 还原为货币及与股息贴现的关系。 |
| [VRM-16 / 04](../02_Core_Readings/VRM-16.md#detail-04) | 已核，保留 | <a id="vrm-16-04"></a> 已分别记载已持股票与期权更新后的 delta，再计算净调仓数。 |
| [VRM-16 / 05](../02_Core_Readings/VRM-16.md#detail-05) | 已补写 | <a id="vrm-16-05"></a> 用对 call delta 再求导推 gamma，并从年化波动率的单位解释 vega。 |
| [VRM-16 / 06](../02_Core_Readings/VRM-16.md#detail-06) | 已核，保留 | <a id="vrm-16-06"></a> 清除 gamma 的期权手数、再调整股票与次日重新测量均有算例。 |
| [VRM-16 / 07](../02_Core_Readings/VRM-16.md#detail-07) | 已补写 | <a id="vrm-16-07"></a> 在固定估值波动下比较实际移动为零、恰好等于模型尺度两种损益。 |
| [VRM-16 / 08](../02_Core_Readings/VRM-16.md#detail-08) | 已补写 | <a id="vrm-16-08"></a> 补三类组合 Greeks 在一个联合小冲击中的带方向损益。 |
| [VRM-16 / 09](../02_Core_Readings/VRM-16.md#detail-09) | 已补写 | <a id="vrm-16-09"></a> 用相同保护性 put 在到期两种股价下比较财富下限与扣权利金后损益。 |

当前共 130 条，其中补写 84 条，保留 46 条。新增算例逐项计算并比对显示精度，覆盖 VaR、违约强度、曲线、套利、久期和期权等。另以逐层倒推复核 10、11、50、51 步 CRR 价格，以二分法检查带息债 Z-spread 约 88 bp，按现金流再次核对三种滚降的融资前后损益。
