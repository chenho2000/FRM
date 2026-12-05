# FMP-12 · 期权市场：权利、履约与成本

<a id="read-nav"></a>

**官方 Reading [FMP–12]** · Options Markets · [英文 LO 与出处](#objectives)

**读完可做**　按行权权利、到期支付、净利润和合约调整解释不同期权头寸。

**建议先修**　[FMP-04 · Introduction to Derivatives](../02_Core_Readings/FMP-04.md)、[B-06 · 仓位、到期支付与损益](../01_Finance_Foundations/06.md)

第 44 / 70 篇 · [总入口](../README.md) · [教学路线](../00_Start_Here/Route.md)

**分次精读**　[LO 01–02](#detail-01) · [LO 03–05](#detail-03)。每组读完，可以从下一组接着读。

以 3 元买了一份可以按 50 元买股的权利。到期股价 52 元应当行权吗？会不会赚钱？这两个问题恰好可以有不同的答案。

<a id="lo-01"></a>
<a id="lo-02"></a>

### 实值和盈利分属两条线

Call 给予买权，put 给予卖权；European 仅到期可行权，American 可在允许期间提前行权。按现货比较，call 在 $S>K$ 时 in-the-money，put 相反；$S=K$ 为 at-the-money。对欧式到期多头，payoff 分别是 $(S_T-K)^+$、$(K-S_T)^+$；在忽略利息时减初始 premium 即为利润。例中股价 52，行权得 2，净亏 $2-3=-1$，行权仍优于放弃；call 盈亏平衡为 53。若计终值，需从 payoff 减去权利金的到期累积值。空头的收益与损失方向颠倒。

<a id="lo-03"></a>

### 发生公司行动后比较何种合约

普通现金股息一般不直接调整标准美股期权条款，但除息导致参考股价变化，影响估值及提前行权动机。特殊现金分配是否调整按清算机构公告；股票分割通常调整合约交付和/或数量以保持经济权利。例如标准 2-for-1 分拆时，一张可买 100 股、行权价 80 的合约，在典型调整下变两张各买 100 股、行权价 40，总行权支出仍 8000。零股、并购及非标准合约须看交割说明。

<a id="lo-04"></a>

### 从交易到 exercise 与 assignment

上市期权有到期日、行权价、乘数、行权方式与结算方式。买方付保费及佣金，普通全额付费 long option 的亏损上限为保费加费用；卖方可能需缴风险保证金，裸卖 call 理论亏损无上限。行权由买方按经纪商时限提交或按到期规则处理；被指派的卖方承担交货或现金结算。平仓是在市场做相反交易，未到期时可保留时间价值，执行则可能放弃它。

<a id="lo-05"></a>

### 谁发行权利会影响谁被稀释

Warrant（认股权证）可由公司发行，行权从公司取得新股时原股东受稀释；市场参与者写出的普通股票期权通常仅转移现有权利。Convertible bond 让持有人按条款以债换股，兼有信用风险和转换权；employee stock option 常有 vesting（归属）期限、不可转让及离职条款，行权行为可能不同于公开交易期权。

<a id="deep-dive"></a>

## 行权权利怎样转化为市场头寸？

<a id="detail-01"></a>

### LO 01 · 买权和卖权的实虚值以什么比较？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Describe the various types and uses of options, define moneyness.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=17">GARP 2027 Learning Objectives · PDF 第 17 页</a></p></details>

买入 call 获得以 $K$ 买入的权利，买入 put 获得以 $K$ 卖出的权利；American 可在合同允许期间行权，European 仅到期。对股票现货 moneyness，$S=98,K=100$ 时，put 实值 2，call 虚值 2。尚有期限的虚值 call 仍可能有价格，因为未来可变成实值。用 put 保护已有股票与纯买 put 押下跌，权利方向相同，全投资组合的风险方向不同。

<!-- reread-fmp-start -->

把行权价固定为 100。现货从 98 到 100 再到 104 时，call 从虚值到平值再到实值；同三种状态下，put 恰好从实值到平值再到虚值。若最后的 call 起初花了 6，终价 104 仍有 4 的支付却亏 2。Moneyness 看合约能否立即取得正差，评价持有人是否赚钱则还需成本。

<!-- reread-fmp-end -->

<a id="detail-02"></a>

### LO 02 · 执行价、盈亏平衡价与行权决定怎样在同一题出现？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Explain the payoff function and calculate the profit and loss from an options position.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=17">GARP 2027 Learning Objectives · PDF 第 17 页</a></p></details>

买入一张执行价 40、权利金 3、每张 100 股的欧式 put，忽略利息费用。到期股价 38，行权净收的到期支付为 $(40-38)100=200$，计入起初保费后的交易损益为 -100 元。到期盈亏平衡价为 37，但在 37 至 40 之间仍值得行权，因 300 元权利金已支付。卖方同一合同到期损益取相反数；若按到期价值计成本，权利金还要滚入资金利息。

<!-- reread-fmp-start -->

写为每股利润，买方是 $\max(40-S_T,0)-3$。当 $S_T\ge40$ 时固定亏 3；当 $S_T<40$ 时变为 $37-S_T$。空头收了 3 元却要承担相反给付，每股利润为 $3-\max(40-S_T,0)$。所以股价 38 时买方每股亏 1、卖方赚 1；乘数 100 最后才乘。

<!-- reread-fmp-end -->

<a id="detail-03"></a>

### LO 03 · 除息和拆股如何分别改变价格或交割条款？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Explain how dividends and stock splits can impact the terms of a stock option.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=17">GARP 2027 Learning Objectives · PDF 第 17 页</a></p></details>

普通现金分红先从公司资产转给登记股东。期权持有人通常收不到普通股息，标的除息时的预期下跌影响 call、put 价值与提前行权选择。2 比 1 拆股将一股变成两股，公司经济价值整体未由此改变；一份控制 100 股、原执行价 60 的权利总执行款 6,000，典型调整后合计控制 200 股、每股 30，仍为 6,000。特殊股息、分拆及并购可能改变交付篮子，须读具体调整通告，不能机械对所有股息调低执行价。

<a id="beginner-03"></a>

拆股前股价 70 元、看涨执行价 60 元、可买 100 股。立即行权相当于付 6,000 元换到值 7,000 元的股票，内在价值 1,000 元。若只发生 2 比 1 拆股、每股市价相应变为 35 元，假设调整后合计可以买 200 股、每股付 30 元，内在价值仍为 $200(35-30)=1{,}000$ 元。普通每股现金股息 2 元则是向有权股东划现金，持有期权的人通常不会因持有合约就收到 200 元。拆股例展示保持同一经济单位的合约调整，派息例则要先问谁在登记条件下有权收钱；特别分配以具体公告为准。

<a id="detail-04"></a>

### LO 04 · 收到行权通知、被分配履约和卖出平仓有什么区别？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Describe the application of commissions, margin requirements, and exercise procedures to exchange-traded options, and explain the trading characteristics of these options.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=17">GARP 2027 Learning Objectives · PDF 第 17 页</a></p></details>

行权把合同权利转换为买卖标的或收付结算差额，assignment 是空头被分配该履约义务；平仓则通过反向交易解除市场头寸。长方一般先付全权利金，裸卖方可能被要求交保证金，以覆盖不对称尾部风险；费用及买卖价差影响提前行权和平仓的实际比较。若市场上期权可按 5 卖掉，而行权内在价值只有 3，忽略差费且能交易时出售可保留额外 2 元时间价值。实际截止时间、自动行权和结算方式查该合约。

<a id="beginner-04"></a>

假定美式实物交割 call（看涨期权）可以买 100 股，每股执行价 50 元、现货 53 元，合约当前可按每股 5 元卖出。卖出平仓收 $100(5)=500$ 元，假设佣金 2 元，到手 498 元。若现在行权，须备 5,000 元买股票，再立即卖股收 5,300 元；假设两笔操作合计费用 4 元，净取得 296 元。这里比较的是已持有期权后的两种退出方式，先前付的权利金在两条路径中相同。空头交的履约保证金是担保资金，买方行权时准备的 5,000 元却是实际买股款，计算损益时不能把二者混成一笔费用。

<a id="detail-05"></a>

### LO 05 · 同为股票挂钩的权利，最终给付者是谁？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Define and describe warrants, convertible bonds, and employee stock options.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=17">GARP 2027 Learning Objectives · PDF 第 17 页</a></p></details>

Warrant 通常由公司发行，行权可发行新股并带来认购资金，因此原股东可能稀释；交易所买卖的普通股票期权一般由投资者之间转移风险。Convertible bond 结合了公司借贷合同和转股选择，一旦转股，持有人放弃债权换股，违约与股价均影响价值。Employee stock option 作为薪酬常有归属期、离职和不可转让约束，员工也有就业收入与公司股票集中风险。因此同一 $S,K,T$ 的交易所期权价格不一定代表员工可实际套现的价值。

<!-- reread-fmp-start -->

若公司原有 100 股，另发可认购 10 股的权证，全部行权后公司股数增为 110，同时收到行权款。上市普通股票 call 的卖方若从市场买入 10 股用于交付，原公司仍只有 100 股。若是可转债转股，则发行人的债务也减少；应按融资合同确认是现金进入、债权消灭还是仅股东换手。

<!-- reread-fmp-end -->

[本章专题来源与版本](../07_Sources/FMP.md#option) · [新增算例复核](../08_Quality_Checks/Deep-FMP.md)

## 读后检验

画出履约义务箭头。逐一圈出改变标的价值、改变合约数量、改变可行权日期的事件，并说出哪个事件改变到期盈亏平衡点。

[英文自测](../04_Practice/FMP-12.md) · [分主题来源与核验范围](../07_Sources/FMP.md)

<a id="objectives"></a>

## 英文 Learning Objectives

下列顺序号为本库自建。题目中的动词和范围可与[原件页码及完整映射](../00_Start_Here/Scope.md#fmp-12)逐项核对。

1. [基础讲解](#lo-01) · [精读 01](#detail-01) · Describe the various types and uses of options, define moneyness.

2. [基础讲解](#lo-02) · [精读 02](#detail-02) · Explain the payoff function and calculate the profit and loss from an options position.

3. [基础讲解](#lo-03) · [精读 03](#detail-03) · Explain how dividends and stock splits can impact the terms of a stock option.

4. [基础讲解](#lo-04) · [精读 04](#detail-04) · Describe the application of commissions, margin requirements, and exercise procedures to exchange-traded options, and explain the trading characteristics of these options.

5. [基础讲解](#lo-05) · [精读 05](#detail-05) · Define and describe warrants, convertible bonds, and employee stock options.

---

上一篇 [FMP-11 · Commodity Forwards and Futures](../02_Core_Readings/FMP-11.md)　｜　**下一篇** [FMP-13 · Properties of Options](../02_Core_Readings/FMP-13.md)
