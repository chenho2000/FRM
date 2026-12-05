# FRM-02｜为什么一家咖啡商愿意牺牲一部分上涨收益

<a id="read-nav"></a>

**官方 Reading [FRM–2]** · How Do Firms Manage Financial Risk? · [英文 LO 与出处](#objectives)

**建议先修**　[FRM-01 · The Building Blocks of Risk Management](../02_Core_Readings/FRM-01.md)、[B-07 · 四类衍生品的承诺](../01_Finance_Foundations/07.md)

第 13 / 70 篇 · [总入口](../README.md) · [教学路线](../00_Start_Here/Route.md)

**分次精读**　[LO 01–02](#detail-01) · [LO 03–05](#detail-03)。每组读完，可以从下一组接着读。

**相关讲义**　[仓位与损益](../01_Finance_Foundations/06.md)、[衍生品现金流](../01_Finance_Foundations/07.md)、[风险分类](FRM-01.md)。

**读完可做**　从企业未来收付款选取应对办法，能解释 hedge 在经济价值与当期现金之间的差别。

<a id="lo-01"></a>

### 接受、减少、避免与转移

烘焙厂签下三个月后的固定价供货合同，尚未购买咖啡豆。豆价一涨，交货收入不变，毛利却下降。先画出未对冲时的净现金流。若波动小且公司有现金吸收，可 retain（自留），节省交易费用；改用两地采购、提高良率、分散供应商属于 mitigate（减少），可减少断供风险。若某地交货风险无法承受，退出该合同属于 avoid（避免），同时放弃销售机会。签订固定价采购、买看涨期权或投保特定中断事件，是把相应损失转给对手方。四种方法可并用，保险赔付上限、免赔额和对手方信用都会留下 residual risk（剩余风险）。

<a id="lo-02"></a>

### 哪一种波动是企业愿意承担的

Risk capacity（最大可承受风险）受现金、资本与债务约束限制；risk appetite（风险偏好）是企业为实现目标而愿意承担的风险种类与程度；risk limit（限额）把偏好翻译成业务边界。即使企业有能力承受一笔商品投机损失，董事会仍可能只允许为锁定生产毛利而交易。实务步骤是预测需求量和收入、识别有意保留的风险、检查可能损失是否侵蚀现金底线，再确定期限和数量。销售只有七成把握时全额锁量，可能在订单取消后留下无实物需求的多头。

<a id="lo-03"></a>

### 对冲改善了哪一项，代价由谁承担

Hedging（对冲）用另一项现金流抵消不利变化。它可使企业有钱按期完成采购、守住债务契约、维持研发，减少因融资困难放弃好项目的机会。从分散持股的股东角度，单纯消除可分散波动未必增加企业价值，对冲的交易费用、期权费、信用额度与管理成本都是真实代价。若实际采购品级、地点或日期与合约不匹配，会有 basis risk（现货与套保价格的差额变化风险）。期货还要每日缴付损失现金；经济上有效的对冲可以先产生现金缺口。

<a id="lo-04"></a>

### 由现金流方向决定工具

三个月后需买入 10,000 kg，题设同品级、同到期、无交易成本，以每 kg 4.00 元做多等量 forward（远期）。到期市价 4.60 元时采购需 46,000 元，远期多头现金收益 $10{,}000(4.60-4.00)=6{,}000$ 元，净支出 40,000 元；市价 3.70 元，采购 37,000 元，远期赔 3,000 元，净支出仍 40,000 元。若买 call（看涨期权），锁的是最高买入价加期权费，仍可享受现货下跌。

出口商三个月后收 50 万美元而用人民币付成本，怕美元贬值，可按 7.00 人民币/美元远期卖出美元，确定收 350 万人民币；若同时有 20 万美元同日采购，先自然对冲后，只须锁净额 30 万美元。浮息借款人怕利率升高，可 pay fixed / receive floating（付固定、收浮动）做利率 swap。若借款利率为参考利率加 1%，互换付固定 3%、收同一参考利率，净成本为 4%，须匹配名义本金、计息期、重设日和参考指标。仓库火灾时买仓单期货无法恢复生产，备用仓库、灭火设施、业务中断保险直接处理这一 operational risk。

<a id="lo-05"></a>

### 制定限额后，谁来监测例外

Position limit 限制数量，stress-loss limit 限制指定冲击下损失，liquidity limit 可要求最低可用现金。数量限额简单，却可被杠杆不同的合约绕过；压力限额能识别组合抵消，也依赖情景选取。衍生品能减少净价格敞口，却带来保证金、期限、法律文本与交易对手风险。应明确负责人、数据频率、触发点、升级路径、纠偏期限，以及独立监测和例外授权。桌面演练可从「明早追加保证金由谁付款」开始。

<a id="deep-dive"></a>

## 逐项精读

<a id="detail-01"></a>

### LO 01 · 在接受、避免、降低、转移之间怎样做选择？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Compare different strategies that a firm can use to manage its risk exposures and explain situations in which a firm would want to use each strategy.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=5">GARP 2027 Learning Objectives · PDF 第 5 页</a></p></details>

一家面包厂担心面粉价格上涨。停止某条低毛利产线会消掉相应采购义务，是避免；允许小量成本波动并预留现金，是接受；同时采购两地品种或改进库存周转，是降低部分集中敞口；与供应商签固定价采购合同，将约定数量的价格风险转给履约方，是转移。若供应商违约，面包厂仍需在高价市场补货。判断工具时写出改变了哪些价格、数量、日期及对手方，而不能仅凭“签了合同”判风险消失。

选择时要比较保留风险的经济意义、坏状态的可承受程度，以及控制的直接成本。若只在一百年一遇的极端供应中断时才会停产，即使衍生品能保价格，也买不到缺失的实物。这时多来源采购与最低安全库存更贴近经营目标；已确定数量的日常采购则适合在价格市场套保。

<a id="beginner-01"></a>

假定工厂每周必须用 10 袋面粉，每袋锁价 100 元。若市场涨到 120 元而供应商照常交货，本周可按约付 1,000 元，较临时采购少付 $10(120-100)=200$ 元。只改供应商能否交货：若其停产，合同又未能及时赔付，当天有货的替代供应商要价 120 元，工厂仍要先筹 1,200 元。锁价能转移这批货的价格波动；备用供应商、安全库存和应急现金分别解决能否交货、能等多久和何时付款的问题。

<a id="detail-02"></a>

### LO 02 · 从容量到偏好再到限额，数字如何落到交易台？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Explain the relationship between risk appetite and a firm’s risk management decisions.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=5">GARP 2027 Learning Objectives · PDF 第 5 页</a></p></details>

假定公司一周内最多有 1,200 万可供筹措，董事会决定正常压力情景下最多动用 800 万，给某个交易台 300 万追保预算。1,200 万反映该情景与当周约束下的 risk capacity；愿意动用 800 万是 risk appetite 的量化表达；拆到交易台的 300 万构成 risk limit。交易台新增头寸预计压力追保 320 万，单看全公司仍有容量也不等于该台有权绕过限额。应削减、取得获授权豁免或正式重分配，再复算全公司压力需求。

若授信行刚撤回额度，容量可能先变小；如果市场冲击使持仓变得更危险，risk profile（当前实际风险状况）可在公司没有新下单时上升。这些变化应触发再评估。将超限后追认的新数字直接称为风险偏好，会混淆事前选择与事后事实。[FSB 的定义与职责](../07_Sources/FRM.md#s01)

<a id="beginner-02"></a>

“追保”是头寸向不利方向变动时，交易台需要再交现金或合格抵押品。把 300 万看成这家交易台获批的压力追保**总额上限**，并设新增交易后本台总需求为 320 万。情形甲：其他交易台同周合计需 450 万，集团共需 $450+320=770$ 万，仍在集团愿用的 800 万内，但本台超过获批额度 20 万，需重分额度或减仓。情形乙：只把其他台需求改成 550 万，集团共需 870 万，已经超过偏好 70 万。两种情形都还低于可筹的 1,200 万；“能付”与“获准这样做”回答不同问题。

<a id="detail-03"></a>

### LO 03 · 套保“方向做对”却经营恶化，可能发生了什么？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Evaluate some advantages and disadvantages of hedging risk exposures and explain challenges that can arise when implementing a hedging strategy.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=5">GARP 2027 Learning Objectives · PDF 第 5 页</a></p></details>

卖方按每吨 100 卖出 80 吨期货，对冲原计划收获的 100 吨。到期现货与期货均为 120，期货亏 $80(120-100)=1{,}600$。若实际收获 100 吨，净售得 $12{,}000-1{,}600=10{,}400$；若因旱灾仅收 40 吨，则净得 $4{,}800-1{,}600=3{,}200$，每吨只有 80。期货方向符合“生产者怕跌”，但数量已从部分套保变为超额套保。在期货逐日结算时，丰收前还可能先出现现金追加需求。

比较有无套保应使用净经营现金流，并给出销量、基差和保证金可用性的假设。公司可能愿意放弃上涨收益，以换来坏状态下维持设备投资的能力；若股东可以低成本分散、公司流动性充足而合约错配严重，套保成本就可能超过收益。

把收获量记作 $Q$、套保数量记作 $H$，同日同品种交割且基差为零。生产者到期现金收入等于现售收入加空头合约支付，即 $QS_T+H(K-S_T)=HK+(Q-H)S_T$。第一项是已锁定金额，第二项是剩余方向。原例 $Q=100,H=80$ 时，每涨 1 元/吨总收入涨 20 元；歉收后 $Q=40$，同样上涨反使收入少 40 元。即便两个头寸方向都下对，数量假设改变也会把风险翻转。

<a id="detail-04"></a>

### LO 04 · 如何把一道价格、汇率或利率题翻译为现金流？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Apply appropriate methods to hedge operational and financial risks, including pricing, foreign currency, and interest rate risk.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=5">GARP 2027 Learning Objectives · PDF 第 5 页</a></p></details>

一家工厂三个月后收客户 USD 1.4m，同时要付 USD 1.0m，净收 USD 0.4m。若以每美元 1.30 加元卖美元远期，未对冲美元价格下跌的风险可在这 0.4m 上锁定。到期汇率为 1.20，净现货回款 CAD 0.48m、现金结算远期收益 CAD 0.04m，合计 0.52m；按 1.4m 卖远期会把原本自然抵消的付款也算进套保，留下 1.0m 的额外美元空头。若回款日晚于应付日，还须单独解决中间过桥融资。

售价风险可用在合约中设成本转嫁条款、与客户锁价，或按已承诺的销售额卖期货；每种方法对销量和合同执行的影响不同。浮息债务在利率上升时多付利息，故可用 pay-fixed / receive-floating swap，用“收浮动”抵消原债“付浮动”。若贷款按基准 A 加利差，而互换按基准 B 收息，剩余成本是固定息加原利差，再加 A 与 B 之差，所以还保留 basis risk。

浮息套保也可这样核账。一家企业借本币 1,000 万元，每季按年率 $A+1\%$ 付息，用等名义互换付固定 4%、收指数 $B$。本季取年化 $A=5\%, B=4.6\%$、计息分数 0.25，合并付息为 $1{,}000(0.25)[(5\%+1\%)+4\%-4.6\%]=13.5$ 万元。若 $B=A$，同一笔资金只付 12.5 万元。多出的 1 万元源于年化 40 bp 的基差在一季内作用于本金，不能把 40 bp 直接当季度利率。

<a id="detail-05"></a>

### LO 05 · 设置限额和买入衍生品，各自改变哪一端？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Assess the impact of risk management tools and instruments, including risk limits and derivatives.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=5">GARP 2027 Learning Objectives · PDF 第 5 页</a></p></details>

限额规定允许持仓的界线。若交易员已持有风险资产，电脑发出“超限”警报，本身没有生成任何相反现金流。衍生品则会真实改变状态下的收款和付款，例如买入灾难保护可把一段损失转给保险人，但需要付保费并承受对手方风险。公司可以对冲之后仍违反名义金额限额，也可以名义限额匹配却在跳空情形亏钱。

设计限额时可同时监控面值、敏感度、压力损失与现金需求。例如期权组合今日 delta 接近零而 gamma 很大，单看 delta 限额会准许继续增加尾部暴露。写方案时给出监测频率、例外审批人、超限后减仓或筹资的时限。只有限额触发了具备权限且及时的行动，才真正改变了风险。

两家交易台都按期货每手名义 10 万元登记。甲手上有 10 手多头和 10 手同到期空头；乙有 20 手多头。两者毛名义金额都是 200 万元，若同乘数、同合约且无其他敞口，标的涨 1% 时甲的净盯市损益为零，乙约赚 2 万。毛额能提醒运营和履约规模，净方向才回答本例的价格冲击；若两腿交易对手或结算安排不同，现金能否相抵还须另查。

## 合上讲义后

给出一个企业值得对冲的真实经营约束。再为同一笔未来采购画出远期、看涨期权两种选择下的净采购成本，并标出数量不足时的风险。

**依据与边界**　英文 LO 确定考试范围。下列公开资料支持对应概念或事实，例子与讲解为教学自编。[S01](../07_Sources/FRM.md#s01) · [S02](../07_Sources/FRM.md#s02) · [C04](../07_Sources/FRM.md#c04)

[练习](../04_Practice/FRM-02.md) · [解析](../05_Solutions/FRM-02.md) · [分区复习](../03_Review_Handbooks/FRM.md)

<a id="objectives"></a>

## 英文 Learning Objectives

下列顺序号为本库自建。题目中的动词和范围可与[原件页码及完整映射](../00_Start_Here/Scope.md#frm-02)逐项核对。

1. [基础讲解](#lo-01) · [精读 01](#detail-01) · Compare different strategies that a firm can use to manage its risk exposures and explain situations in which a firm would want to use each strategy.

2. [基础讲解](#lo-02) · [精读 02](#detail-02) · Explain the relationship between risk appetite and a firm’s risk management decisions.

3. [基础讲解](#lo-03) · [精读 03](#detail-03) · Evaluate some advantages and disadvantages of hedging risk exposures and explain challenges that can arise when implementing a hedging strategy.

4. [基础讲解](#lo-04) · [精读 04](#detail-04) · Apply appropriate methods to hedge operational and financial risks, including pricing, foreign currency, and interest rate risk.

5. [基础讲解](#lo-05) · [精读 05](#detail-05) · Assess the impact of risk management tools and instruments, including risk limits and derivatives.

---

上一篇 [FMP-03 · Fund Management](../02_Core_Readings/FMP-03.md)　｜　**下一篇** [FRM-03 · The Governance of Risk Management](../02_Core_Readings/FRM-03.md)
