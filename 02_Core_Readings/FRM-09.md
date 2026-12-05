# FRM-09｜十五个案例怎样把一种风险变成另一种

<a id="read-nav"></a>

**官方 Reading [FRM–9]** · Learning from Financial Disasters · [英文 LO 与出处](#objectives)

**建议先修**　[FRM-08 · Enterprise Risk Management and Future Trends](../02_Core_Readings/FRM-08.md)、[FMP-08 · Using Futures for Hedging](../02_Core_Readings/FMP-08.md)、[VRM-08 · Stress Testing](../02_Core_Readings/VRM-08.md)

第 69 / 70 篇 · [总入口](../README.md) · [教学路线](../00_Start_Here/Route.md)

**分次精读**　[用十五个案例辨认九类风险机制](#detail-01)。可以在每一类风险之后停下，重新说明触发事件、损失如何传递，以及哪道控制能改变结果。

**相关讲义**　[风险分类](FRM-01.md)、[对冲与现金流](FRM-02.md)、[证券化](FRM-04.md)、[资本与情景](FRM-08.md)。

**读完可做**　对每个指定案例说明原始敞口、触发因素、放大机制与可以检验的控制。

<a id="lo-01"></a>

### 同一个分析问题，分三次阅读

本 Reading 在官方 LO 中只有一个主项目，下面列九类风险、十五个具名案例。下列小节逐项说明。每个案例先找「必须何时付款」，再找「谁有权提前看到异常」。事实链接直达本分区来源记录；纠偏措施与算例是根据事实作出的教学推演。

## 第一次 · 利率、融资与套保

<a id="case-01"></a>

**美国 savings and loan crisis（储贷机构危机）。** 许多机构持有较长期固定利率住房贷款，以较短、会流出的存款融资。通胀及利率上升时，存款流向回报更高的工具，或须提高融资成本，旧贷款现金收入调整得慢，长期资产现值也下降。随后部分机构冒险转向更高风险资产，信用损失加重。可用重定价缺口、利率冲击下的净利息收入与资本变化联合检验；只检查历史违约率会漏掉最初的利率冲击。[C01](../07_Sources/FRM.md#c01)

<a id="case-02"></a>

**Continental Illinois（1984）。** 银行用大额货币市场资金支持快速放贷，并积累能源贷款。资产质量疑虑使大额、未保险资金提供者迅速撤资，资金流失又加剧市场疑虑。资产问题与融资集中度在同一事件中相互加强。控制人员应把相互关联的大额存款与同业资金视作可能一同流出的群体，估算可承受的提款速度。[C02](../07_Sources/FRM.md#c02)

<a id="case-05"></a>

**Northern Rock（2007）。** 英国住房贷款机构在批发市场和证券化渠道筹资，市场关闭首先破坏续借。紧急流动性支持公布后，又出现零售存款人排队提款。排队画面是较晚的可见阶段；应从批发融资冻结找原始缺口。演练须同时考虑融资期限、备用抵押品和公开沟通引发的第二轮反应。[C05](../07_Sources/FRM.md#c05)

<a id="case-03"></a>

**Lehman Brothers（2008）。** 高杠杆资产负债表依赖短期融资与对手方信心，房地产相关资产难以在压力价下出售。担忧加剧后，融资方缩减融资、要求更多抵押，交易伙伴撤离，资金紧张与资产损失互相作用。与 Northern Rock 比，关注批发融资、回购和对手方授信；与 Continental 比，两者都显示迅速撤走的大额资金比平均到期表更危险。检验应估算真正可动用的无抵押负担资产与压力下的融资折扣。[C03](../07_Sources/FRM.md#c03)

<a id="case-04"></a>

**Metallgesellschaft。** 美国子公司向客户提供长期固定价石油供应，为应对未来采购价格上涨而建立近期期货等多头，并随到期不断展期。油价下跌能改善未来实物合约的经济价值，却令近月多头立即现金亏损；不同到期月份的价格变化和展期成本也不完全对应。决定能否等到经营现金流兑现的是授信与保证金能力。围绕原策略是否具经济价值存在研究争论，风险管理者应分别检验长期经济敞口、基差和短期筹资能力。[C04](../07_Sources/FRM.md#c04)

**演算一次。** 自编简化情景中，公司三个月后需采购 1 万桶，未来销售价已定，近月多头期货下跌 5 元/桶，须付 $10{,}000\times5=50{,}000$ 元变动保证金。若现货也跌 5 元/桶，采购成本减少同样金额，但今天只有 30,000 元现金，仍有 20,000 元现金缺口。不能用未来的采购节约直接支付今天的保证金。

## 第二次 · 模型、授权与复杂结构

<a id="case-06"></a>

**Niederhoffer（1997）。** 股票市场急跌并提前停市，期权组合的估值和按模型价格变现的能力变得不可靠。该经理在自己的回顾中说明，其与经纪商对如何处置组合达成安排。用卖出看跌期权作教学类比：平日收取有限权利金，急跌时履约损失和保证金需求可同时激增，无法自由交易时连续调仓的模型假设也会失效。应把跳跃、停市和抵押需求合并压力测试。区分当事人的叙述与教学例子。[C06](../07_Sources/FRM.md#c06)

<a id="case-07"></a>

**Long-Term Capital Management（LTCM，1998）。** 基金用高杠杆押注相近证券价格趋同；市场避险时，流动性较好资产更受追捧，价差先扩大，原计划通过久持等待回归却受保证金和资本限制。看似不同市场的交易暴露于共同流动性因素，常态协方差低估危机中的联动。控制应问多个大型投资者同时减仓后还剩多少买盘，并将价差反向扩大作为独立情景。[C07](../07_Sources/FRM.md#c07)

<a id="case-08"></a>

**London Whale（JPMorgan Chase）。** 首席投资办公室持有庞大的信用衍生品组合，模型变动、风险限额突破与对异常信号的处理成为调查重点。更换 VaR 模型可使报出的风险降低，而原头寸的现金义务和可平仓性仍相同。管理者需要并行展示新旧模型结果、独立验证、真实成交价、限额报警与压力损失；授权提高限额不能替代对敞口的解释。[C08](../07_Sources/FRM.md#c08)

<a id="case-09"></a>

**Barings（1995）。** 新加坡交易业务积累未授权的期货、期权风险，交易和后台记录职责未有效分离，亏损能被隐藏。资金需求与上报的低风险套利利润之间出现明显矛盾。即使交易策略名称叫 arbitrage，也应由独立后台直接向交易所核实账户、头寸与保证金，并由非交易人员批准资金划付。此案把 rogue trading（越权交易）与 misleading reporting（误导性报告）连在一起。[C09](../07_Sources/FRM.md#c09)

<a id="case-10"></a>

**Bankers Trust。** 与 Gibson Greetings 的复杂场外利率衍生交易包含杠杆与难以独立定价的条款，少量利率变化即可放大客户损失。客户依赖销售对手方报值，美国调查材料记录了误导性估值问题。适当性、利率冲击下的完整付款表以及独立估值是不同控制；让卖方重复解释产品不能代替后两项。[C10](../07_Sources/FRM.md#c10)

<a id="case-11"></a>

**Orange County。** 地方公共资金池通过回购类融资扩大固定收益投资，并持有 inverse floaters（票息随参考利率上升而下降的证券）。利率上升可同时打击资产价格、提高短期融资成本并触发抵押要求，杠杆把价格冲击放大到权益。应按资产与负债合并做升息压力，追问保证金来自哪里，并核查公共资金的流动性目标是否与期限相容。[C11](../07_Sources/FRM.md#c11)

<a id="case-12"></a>

**Sachsen Landesbank。** 其 Ormond Quay 表外载体买入较长期资产支持证券，以短期 commercial paper（商业票据）滚动筹资。市场担心资产质量后，票据难以续发；即使较高信用评级仍无法解决几天内到期的付款义务。应把表外载体的流动性承诺与母行现金同时纳入压力情景，区别资产最终信用损失与融资无法滚动。[C12](../07_Sources/FRM.md#c12)

## 第三次 · 信任、治理和支付系统

<a id="case-13"></a>

**Volkswagen。** 美国 EPA 于 2015 年就特定柴油车的排放测试规避机制发出违规通知。购买者和监管者原以为测试体现正常使用，事实公开后，合规、修复与品牌信任同时受损。Reputation risk（声誉风险）的金融渠道是消费者、融资方或合作伙伴改变行为。外部通知是事实；假设客户流失引起收入下降属于压力分析，估算时应与已计罚款区分。[C13](../07_Sources/FRM.md#c13)

<a id="case-14"></a>

**Enron。** SEC 对前 CFO Fastow 的诉讼材料描述了与关联实体的交易和个人利益冲突，结构使市场难以理解真实损失和义务。若交易对手与本公司由相同决策者控制，所谓风险转移就需要检查资金是否真正独立、是否承诺回购，以及为谁谋利。独立董事、审计委员会与审计人员应追查实质现金流、关联方、账外承诺和利益披露。[C14](../07_Sources/FRM.md#c14)

<a id="case-15"></a>

**SWIFT 与 Bangladesh Bank。** 2016 年的跨境支付欺诈说明，使用受信任的报文渠道，仍需判断每笔指令是否获得本机构真实授权。联合声明谈及加强 Bangladesh Bank 的 SWIFT 相关基础设施与资金追回。经营风险会变成即时付款损失及信任受损。可采用独立批准、异常支付复核、对账与跨机构应急联络，演练异常汇款能否被及时升级。案例不支持直接推断 SWIFT 核心网络遭入侵。[C15](../07_Sources/FRM.md#c15)

**跨案辨析。** 若题干强调「高评级资产也卖不掉」，可想到 Sachsen LB 的短债融资和 Lehman 的压力出售；若强调「账上显示风险下降而现金不断流出」，比较 London Whale 的模型变化与 Barings 的权限及报告失灵。先写事实链，再选风险标签；否则同一个「流动性风险」无法告诉你应调整哪项控制。

<a id="deep-dive"></a>

## 逐项精读

<a id="detail-01"></a>

### LO 01 · 十五个案例的失效机制怎样从题干识别出来？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Analyze the following factors that contributed to the given case studies of financial disasters and examine the key lessons learned from these case studies:</p><ul lang="en"><li>Interest rate risk, including the 1980s savings and loan crisis in the U.S.</li><li>Funding liquidity risk, including Lehman Brothers, Continental Illinois, and Northern Rock.</li><li>Constructing and implementing a hedging strategy, including the Metallgesellschaft case.</li><li>Model risk, including the Niederhoffer case, Long Term Capital Management, and the London Whale case.</li><li>Rogue trading and misleading reporting, including the Barings case.</li><li>Financial engineering, including Bankers Trust, the Orange County case, and Sachsen Landesbank.</li><li>Reputation risk, including the Volkswagen case.</li><li>Corporate governance, including the Enron case.</li><li>Cyber risk, including the SWIFT case.</li></ul><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=6">GARP 2027 Learning Objectives · PDF 第 6 页</a></p></details>

案例问答常给出两条都“像是真的”的风险描述。可用反事实区分主导机制：若保持最终资产现金流不变，只停止明早融资，哪些机构会先陷入危机？若融资无限但定价模型错、交易授权失效或报表隐瞒，哪些损失仍会出现？下表按最能区分机制的证据组织。案件事实来源在前文各案；表中拟议的追问和控制为原创分析，不代表当时实际执行。

| 官方风险组与案例 | 题干中最有辨识力的线索 | 改变一项条件，检验哪一种控制能起作用 |
|---|---|---|
| Interest rate · [美国储贷机构](#case-01) | 老固定息住房资产慢重定价，融资成本较快上升 | 假定贷款均按约付款，现金息差仍会受损；重定价缺口与净利息收入压力能揭露纯利率渠道。 |
| Funding liquidity · [Continental Illinois](#case-02)、[Northern Rock](#case-05)、[Lehman](#case-03) | 前者突出信贷疑虑触发集中大额资金撤离；Northern Rock 依赖批发融资、并出现零售挤兑；Lehman 的杠杆与短期担保融资使对手信心尤为重要 | 分别测大额存款流出、批发市场关闭、抵押折扣/可融资资产减少；用资产的账面总额回答“明天能付多少”会遗漏时点。 |
| Hedging · [Metallgesellschaft](#case-04) | 长期固定销售承诺对应短期滚动套保，实物收益和衍生品付款不同时到账 | 保持长期油价预期不变，仅假设近期期货下跌与授信缩减，测试每日备款及跨月基差。 |
| Model risk · [Niederhoffer](#case-06)、[LTCM](#case-07)、[London Whale](#case-08) | 分别追问极端变化与无法连续调仓、共同去杠杆引起的价差扩大、模型修改和限额突破后风险数字的可信度 | 分别加入跳空/停市、拥挤平仓交易成本、以及新旧模型并行。提高历史样本拟合度不能自动补上这些机制。 |
| Rogue trading · [Barings](#case-09) | 报告里的低风险业务与真实保证金需求不一致，交易与后台职责未充分分离 | 直接向交易所或独立清算渠道核对头寸及资金。仅让交易员解释差额，未引入独立信息。 |
| Financial engineering · [Bankers Trust](#case-10)、[Orange County](#case-11)、[Sachsen LB](#case-12) | 分别是复杂 OTC 付款与客户估值、杠杆固定收益组合的利率/融资联动、表外载体的短债融资及银行支持 | 分别选独立重估与客户适当性测试、利率上行加融资折扣的联合压力、全集团表外承诺与到期缺口。 |
| Reputation · [Volkswagen](#case-13) | 违规被揭露后，消费者、经销商和融资方对未来行为的判断改变 | 若测未来销售下降，另列已确认的罚款/补偿，避免同一支出既计为直接损失又计为全额商誉损失。 |
| Corporate governance · [Enron](#case-14) | 关联方控制与私人利益妨碍独立审批，复杂关联交易掩盖真实义务 | 问“在坏状态下谁还要付钱”和“谁既提议又批准”；用独立审查与穿透分析测试所谓风险转移。 |
| Cyber risk · [SWIFT 案例](#case-15) | 支付信息与真实客户指令之间的授权、复核和结算控制 | 将异常支付侦测、独立确认、应急止付及跨机构协作当作控制；单靠交易价格或信用额度很难发现未经授权付款。 |

**把两宗看似相同的损失分开。** 某只基金报出“市场没按模型收敛”，另一个交易台报出“期货保证金突然增加”。要求两者给出原有头寸登记、压力重估和当日资金流水。如果头寸未经授权且此前被隐瞒，即使波动确实升高，改进相关性估计也无法预防该治理缺口。如果头寸得到授权、风险来自短期筹资与长期经济对冲错配，则仅加强交易录入审批也不能补足现金。这正是同一题里要分别写出事件、触发、传导与控制的原因。

**用成对案例检验因果。** 同样是短期现金告急，Northern Rock 的线索是批发融资续不上，Metallgesellschaft 的线索是已承诺的远期实物经营现金流赶不上近期套保付款。前者应重排负债到期与可用资金，后者还得逐月配对实物数量、期货到期和保证金。再看“损失比模型提示的大”：LTCM 要检查拥挤持仓在流动性枯竭时能否退出，Barings 要先独立确认报告里的头寸是否真实完整。最后，Enron 案例应追查关联方审批和实际担保，Volkswagen 案例则可把直接处罚和公众信任下降引起的后续经营损失分别估计。答题时选出一条能改变处置的事实，并说明如果该事实相反，原来的控制为何会失效。

可回读不同证据视角的原案材料：[Metallgesellschaft](../07_Sources/FRM.md#c04) · [LTCM](../07_Sources/FRM.md#c07) · [London Whale](../07_Sources/FRM.md#c08) · [Barings](../07_Sources/FRM.md#c09) · [支付系统事件](../07_Sources/FRM.md#c15)。

## 合上讲义后

任选三个案例，各写下四项：借款或付款义务、最先失效的假设、放大损失的机制、当时可观察的预警。再说明 Northern Rock 与 Barings 为什么不能靠同一个控制解决。

**依据与边界**　英文 LO 确定考试范围。下列公开资料支持对应概念或事实，例子与讲解为教学自编。[C01](../07_Sources/FRM.md#c01) · [C03](../07_Sources/FRM.md#c03) · [C04](../07_Sources/FRM.md#c04) · [C08](../07_Sources/FRM.md#c08) · [C15](../07_Sources/FRM.md#c15)

[练习](../04_Practice/FRM-09.md) · [解析](../05_Solutions/FRM-09.md) · [分区复习](../03_Review_Handbooks/FRM.md)

<a id="objectives"></a>

## 英文 Learning Objectives

下列顺序号为本库自建。题目中的动词和范围可与[原件页码及完整映射](../00_Start_Here/Scope.md#frm-09)逐项核对。

1. [基础讲解](#lo-01) · [精读 01](#detail-01) · Analyze the following factors that contributed to the given case studies of financial disasters and examine the key lessons learned from these case studies:
   - Interest rate risk, including the 1980s savings and loan crisis in the U.S.
   - Funding liquidity risk, including Lehman Brothers, Continental Illinois, and Northern Rock.
   - Constructing and implementing a hedging strategy, including the Metallgesellschaft case.
   - Model risk, including the Niederhoffer case, Long Term Capital Management, and the London Whale case.
   - Rogue trading and misleading reporting, including the Barings case.
   - Financial engineering, including Bankers Trust, the Orange County case, and Sachsen Landesbank.
   - Reputation risk, including the Volkswagen case.
   - Corporate governance, including the Enron case.
   - Cyber risk, including the SWIFT case.

---

上一篇 [VRM-08 · Stress Testing](../02_Core_Readings/VRM-08.md)　｜　**下一篇** [FRM-10 · Anatomy of the Great Financial Crisis of 2007-2009](../02_Core_Readings/FRM-10.md)
