# FMP-08 · 套保时该买卖几手

<a id="read-nav"></a>

**官方 Reading [FMP–8]** · Using Futures for Hedging · [英文 LO 与出处](#objectives)。分两次阅读时，第二次从[「最小方差解与逐日结算」](#lo-04)接起。

**读完可做**　为采购或持仓选多空方向，按基差和相关性估手数、实现价格及剩余风险。

**建议先修**　[FMP-07 · Futures Markets](../02_Core_Readings/FMP-07.md)、[QA-04 · Multivariate Random Variables](../02_Core_Readings/QA-04.md)、[FRM-05 · Modern Portfolio Theory (MPT) and the Capital Asset Pricing Model (CAPM)](../02_Core_Readings/FRM-05.md)

第 40 / 70 篇 · [总入口](../README.md) · [教学路线](../00_Start_Here/Route.md)

**分次精读**　[LO 01–04](#detail-01) · [LO 05–08](#detail-05)。每组读完，可以从下一组接着读。

机场三个月后买航油，但可交易合约的标的是另一种燃料。价格同向还不够，必须算出变动幅度、数量和结算时间。需懂上一章的[合约乘数](FMP-07.md)。

## 第一段 · 从业务方向到残余风险

<a id="lo-01"></a>
<a id="lo-02"></a>
<a id="lo-05"></a>

### 先写未套保业务怕什么

未来出售商品怕跌，卖期货 short hedge；未来采购怕涨，买期货 long hedge。农户预计出售 100 吨，开仓时现货 101、期货 102，收获时现货 92、平仓期货 94。空期货赚 $(102-94)\times100=800$，现货收入 9200，有效售价每吨 100。若买方在相同价格买期货则亏 800，加到现货支出 9200 后每吨也付 100。套保平滑经营现金流、降低融资困难，但会放弃有利价格变动并产生交易和追保成本；股东可自行分散的风险未必值得公司高成本对冲。

<a id="lo-03"></a>

### 基差剩在哪里

本文 basis 统一记 $b_t=S_t-F_t$。上例开仓 −1，平仓 −2。空期货配未来出售的有效售价为 $S_1+F_0-F_1=F_0+b_1$；基差走弱使卖方实际收入低于按初始基差估算的 101。买方有效成本同式。品级、地区、平仓日期不同或交叉套保都使平仓基差不确定。[CME 谷物基差](../07_Sources/FMP.md#basis)

<a id="lo-04"></a>
<a id="lo-06"></a>

### 最小方差解与逐日结算

每单位现货配 $h$ 单位反向期货，残余变化 $\Delta S-h\Delta F$。对方差求极小，得 $h^*=\mathrm{Cov}(\Delta S,\Delta F)/\mathrm{Var}(\Delta F)=\rho\sigma_S/\sigma_F$。系数用同期间、同计价单位的价格变动估计。若相关性 0.8，波动分别 3、2 元/吨，$h^*=1.2$；对 1000 吨现货，每手 100 吨需 12 手。单一线性回归样本内方差降低比例为 $\rho^2=64\%$，样本外关系能变。
Tailing the hedge 调整每日结算产生的利息或现值差异。以单一到期暴露、确定利率、期货每日结算并按同一利率再投资为例，今日对**终值**目标的单位价格变动套保，可用贴现因子缩小当前合约数；距到期越近越接近原数。上例原 12 手、贴现因子 0.98，则先按 $12\times0.98=11.76$ 手，取整 12 并记录误差。另一种约定直接对百分比收益估计 $\hat h$，则用 $\hat h V_S/V_F$ 按现时市值换算，不要把价格更改成收益率后仍机械套用数量比或重复贴现。

## 第二段 · 换标的和换月份

<a id="lo-07"></a>
<a id="lo-08"></a>

### 指数调整与滚动合约

Beta 衡量组合相对指数的系统性敏感度。组合 1200 万、$\beta_P=1.2$，要降至 0.7，期货每手名义价值 10 万，所需多头手数 $(0.7-1.2)1200/10=-60$，即卖 60 手。仍有个股和跟踪误差。远月不活跃时可用近期合约 stack-and-roll（集中持有近月并滚动）：到期前平掉近月、建立下一期。新旧月份价差、再平衡时的流动性、每日追加款都会改变实际成本，远期业务即使稳健也需要流动资金。

<a id="deep-dive"></a>

## 先暴露、后下单

<a id="detail-01"></a>

### LO 01 · 为什么预期有收入的生产商通常先卖期货？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Define and differentiate between short and long hedges and identify their appropriate uses.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=15">GARP 2027 Learning Objectives · PDF 第 15 页</a></p></details>

把未来业务近似写成已有价格敞口。已计划销售 1,000 吨油，售价随油价一起涨跌，如同持有正数量；若要保护收入，期货须贡献相反斜率，即 short hedge。确知将采购 1,000 吨，成本随价格上涨而增加利润下降，宜 long hedge。若订单可随时取消，采购数量不确定，按最大预测量完全套保可能留下裸多头；逐步套保或选择权可降低过度对冲风险。

<!-- beginner-fmp-start -->

<a id="beginner-01"></a>

在一吨的例子里，农户将来卖粮，若期价和实售价都从 50 降为 45，现货收入少 5；先卖期货后买回恰赚 5。面包厂将来买同一吨粮，担心的是升到 55 时多付 5，所以须先买期货、届时卖出赚 5。先写“价格上升时我的经营现金更好还是更坏”，会比机械背诵“原料应做空”更可靠。

<!-- beginner-fmp-end -->

<a id="detail-02"></a>

### LO 02 · 为什么企业不一定愿意消灭每一种价格波动？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Describe the arguments for and against hedging and the potential impact of hedging on firm profitability.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=15">GARP 2027 Learning Objectives · PDF 第 15 页</a></p></details>

稳定税后现金流可减少财务困境、昂贵外部融资和因资金不足放弃好项目的概率。另一方面，股东若易于低成本分散风险，企业支付套保成本未必增值；行业竞争对手在原料价格下跌时可降价，锁成本的企业可能失去相对利润。评价套保效果要把现货业务、融资压力和锁价成本一并比较，不能凭衍生品腿当期亏损就判策略失败。

例如企业三个月后买 100 单位原料，其上涨或下跌对每单位采购金额的影响设为 10 元。暂忽略基差和成本，锁价 70 单位以后，企业对这项价格变化的净影响为 $30(10)=300$ 元，原先为 1,000 元。若企业可动用的现金缓冲仅 400 元，这一比例足以覆盖本例中的涨价；仍须给期货保证金另留资金。如果销量随价格变化，100 单位的采购预测本身也要重估。

<!-- beginner-fmp-start -->

<a id="beginner-02"></a>

设企业已将一件原料成本锁为 50，竞争对手没有锁。若原料跌到 40 且双方产品售价都因竞争从 70 降至 60，锁价企业的单位毛利由 20 降至 10；未锁者仍有 $60-40=20$。若售价已签约固定为 70，锁成本对利润波动的保护又更直接。评估套保前先查销售收入能否也随原料变化，否则仅比较衍生品账单会选错判断对象。

<!-- beginner-fmp-end -->

<a id="detail-03"></a>

### LO 03 · 基差走强对买方与卖方怎样产生相反的商业后果？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Define and calculate the basis, discuss various sources of basis risk, and explain how basis risks arise when hedging with futures.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=15">GARP 2027 Learning Objectives · PDF 第 15 页</a></p></details>

用 $b_t=S_t-F_t$。某仓库卖期货锁定未来销售，开仓 $F_0=90$，平仓地区现货 82、期货 84，则 $b_1=-2$，每单位合并售价 $S_1+(F_0-F_1)=88$。若地区供应短缺使同日现货变 87，期货仍 84，$b_1$ 变 +3，有效售价变 93；对 future purchaser 的 long hedge，同一公式给有效采购成本，基差走强反而不利。交割地、等级、到期月份和对冲的不同标的，都可能使平仓基差与预期偏离。

<!-- reread-fmp-start -->

对卖方，有效收入是现货收款加空期货盈利 $S_1+(F_0-F_1)$。对买方，有效支出是现货付款减多期货盈利 $S_1-(F_1-F_0)$。两式都化成 $F_0+b_1$。因此同一基差变化使两边的金额都变大；卖方收到更多而买方付出更多，经济方向相反。

<!-- reread-fmp-end -->

<a id="detail-04"></a>

### LO 04 · 交叉套保为什么需要回归，相关系数本身够不够？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Define cross hedging, calculate the hedge ratio and interpret hedge effectiveness.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=15">GARP 2027 Learning Objectives · PDF 第 15 页</a></p></details>

在同期限同单位估计 $\Delta S$ 对 $\Delta F$ 的线性敏感度。单单位现货、期货反向数量 $h$ 的残余方差为 $\sigma_S^2+h^2\sigma_F^2-2h\rho\sigma_S\sigma_F$；对 $h$ 求导并令零，得 $h^*=\rho\sigma_S/\sigma_F$。若两者价格变化标准差为 4 和 5、相关 .75，则 $h^*=0.60$；残余方差 $16(1-.75^2)=7.00$，线性对冲在样本中降低 56.25% 方差。改变价格单位会改 $h$，不会改变相关系数。

<!-- beginner-fmp-start -->

<a id="beginner-04"></a>

这里的 $\Delta S$ 是每单位现货价格变化，$\Delta F$ 是每单位期货价格变化。若已有 100 单位现货，多头原本随 $\Delta S$ 变化；卖出 60 个期货单位后，残余是 $100\Delta S-60\Delta F$。代回上例，每单位现货的残余方差为 $16+(.6)^2(25)-2(.6)(.75)(4)(5)=7$。若机械卖满 100 单位，则方差为 $16+25-2(.75)(4)(5)=11$。交叉套保两价格不会同步一比一移动，100% 数量覆盖反而风险更大。

<!-- beginner-fmp-end -->

<a id="detail-05"></a>

### LO 05 · 平仓时业务端和期货端分别收多少钱？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Calculate the profit and loss on a short or a long hedge.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=15">GARP 2027 Learning Objectives · PDF 第 15 页</a></p></details>

出口商将在现货出售 600 件，卖出合计 600 件等量期货，开仓 40、平仓 36，现货卖价 35。期货利润 $600(40-36)=2{,}400$，现货收 21,000，合并收入 23,400，有效售价 39。若换成采购商买期货，期货亏 2,400、采购付款 21,000，有效成本同为 23,400。合同数量不足或超额时不能直接复用 $F_0+b_1$；应逐腿算金额后除以真实业务数量。

<!-- reread-fmp-start -->

若只卖期货 400 件、实物仍售 600 件，期货盈利 $400(40-36)=1600$ 元，合计收 $21000+1600=22600$ 元，平均每件 37.67。剩余 200 件未被期货覆盖。若要计算整个企业的经营利润，还需从总收入减去生产或购入成本；这里给的是套保后收入。

<!-- reread-fmp-end -->

<a id="detail-06"></a>

### LO 06 · 数量回归和按价值套保为何不能混着用？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Calculate the optimal number of futures contracts needed to hedge an exposure and explain and calculate the “tailing the hedge” adjustment.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=15">GARP 2027 Learning Objectives · PDF 第 15 页</a></p></details>

若回归的是价格变动，$h^*$ 是每单位现货需要多少期货单位，手数 $N=h^*Q_S/Q_F$。若回归的是百分比回报，得到的 $\hat h$ 乘上敞口市值除以每手期货的合约价值。举例：$h^*=0.60,Q_S=12{,}000,Q_F=500$，原手数 14.40。单一终值目标、确定融资利率且逐日结算的简化 tailing 用同期贴现因子 .96，今日约 13.824 手；四舍五入 14 手。贴现的理由是较早收到/付出的盯市现金到期会累积利息。动态策略可随到期临近调整，按现值口径估过的手数要避免重复贴现。

<!-- reread-fmp-start -->

这里的 .96 是**题设的单一终值近似**。按今日每单位现金在目标日能累积到 $1/.96$ 计，同样的终值冲击只需配置未贴现数量的 .96 倍，$14.40(.96)=13.824$ 手；到期期限缩短，贴现因子逐渐接近 1。另一类题直接给以现货与期货**回报率**估出的回归系数，按今日美元价值配比 $\hat h V_S/V_F$。须先核对回归输入和题设要求，不能把数量比、价值比和额外贴现因子连乘而重复调整。

<!-- reread-fmp-end -->

<a id="detail-07"></a>

### LO 07 · 把 beta 从 1.3 降到 0.8 要卖几手？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Explain how to use stock index futures contracts to change a stock portfolio’s beta.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=15">GARP 2027 Learning Objectives · PDF 第 15 页</a></p></details>

以指数为共同市场因子，题设期货的市场 beta 近 1，现有组合市值 1,200 万、每手期货合约价值 30 万。需减少市场敏感金额 $(1.3-.8)1200=600$ 万，故卖出 20 手。若目标高于当前 beta，方向改为买入。此举主要调整系统性风险，股票选择、行业偏离、股息与期货基差仍在；beta 是估计量，执行数量不可能保证样本外精确达到目标。

<!-- reread-fmp-start -->

用一个小冲击检验方向。指数升 1% 时，原组合按 beta 1.3 约赚 15.6 万。卖出的 20 手期货各对应 30 万名义，合计约亏 6 万，剩 9.6 万，恰为 $1200(0.01)(0.8)$ 万。若误买期货，将得到 21.6 万的净敏感额，beta 会高于原来的 1.3。

<!-- reread-fmp-end -->

<a id="detail-08"></a>

### LO 08 · 到期太短时滚动卖期货会新增什么暴露？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Explain how to create a long-term hedge using a stack-and-roll strategy and describe some of the risks that arise from this strategy.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=15">GARP 2027 Learning Objectives · PDF 第 15 页</a></p></details>

十二个月后出售商品，但流动合约只有三个月。Stack-and-roll 可以先在近月建立较大数量，再于临近到期时买回旧空头、卖出下一期合约并滚动。每次旧腿的平仓价和新腿的开仓价都依当时曲线，远近合约相对价格变化引入 roll risk；可用期限错配、流动性及交易容量另行监控。即使多年后总货款理想，中途行情上涨仍须交保证金。因此应配套时间分段的现金预算与替代融资。

<!-- reread-fmp-start -->

每单位近月先卖 50、展期时买回 48，第一段盈利 2；同日新合约卖 52，最终以 55 买回，第二段亏 3，累计亏 1。若第二段开仓只能卖 49，其他价格相同，则累计亏 4。展期日新旧报价直接影响最终锁价，还要另加实际现货销售收入。

<!-- reread-fmp-end -->

[本章专题来源与版本](../07_Sources/FMP.md#basis) · [新增算例复核](../08_Quality_Checks/Deep-FMP.md)

## 读后检验

用“现货业务＋期货”两行解释正负号；指出相关性下降、额外一个月仓储、可交易手数只能取整时，各自留下哪一种误差。

[英文自测](../04_Practice/FMP-08.md) · [分主题来源与核验范围](../07_Sources/FMP.md)

<a id="objectives"></a>

## 英文 Learning Objectives

下列顺序号为本库自建。题目中的动词和范围可与[原件页码及完整映射](../00_Start_Here/Scope.md#fmp-08)逐项核对。

1. [基础讲解](#lo-01) · [精读 01](#detail-01) · Define and differentiate between short and long hedges and identify their appropriate uses.

2. [基础讲解](#lo-02) · [精读 02](#detail-02) · Describe the arguments for and against hedging and the potential impact of hedging on firm profitability.

3. [基础讲解](#lo-03) · [精读 03](#detail-03) · Define and calculate the basis, discuss various sources of basis risk, and explain how basis risks arise when hedging with futures.

4. [基础讲解](#lo-04) · [精读 04](#detail-04) · Define cross hedging, calculate the hedge ratio and interpret hedge effectiveness.

5. [基础讲解](#lo-05) · [精读 05](#detail-05) · Calculate the profit and loss on a short or a long hedge.

6. [基础讲解](#lo-06) · [精读 06](#detail-06) · Calculate the optimal number of futures contracts needed to hedge an exposure and explain and calculate the “tailing the hedge” adjustment.

7. [基础讲解](#lo-07) · [精读 07](#detail-07) · Explain how to use stock index futures contracts to change a stock portfolio’s beta.

8. [基础讲解](#lo-08) · [精读 08](#detail-08) · Explain how to create a long-term hedge using a stack-and-roll strategy and describe some of the risks that arise from this strategy.

---

上一篇 [FMP-07 · Futures Markets](../02_Core_Readings/FMP-07.md)　｜　**下一篇** [FMP-09 · Foreign Exchange Markets](../02_Core_Readings/FMP-09.md)
