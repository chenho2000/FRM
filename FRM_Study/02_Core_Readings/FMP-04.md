# FMP-04 · 把衍生合约翻译成到期现金流

<a id="read-nav"></a>

**官方 Reading [FMP–4]** · Introduction to Derivatives · [英文 LO 与出处](#objectives)。分两次阅读时，第二次从[「身份由原始暴露决定」](#lo-05)接起。

**读完可做**　按交易动机与现金流区分衍生品，解释它们如何改变已有风险敞口。

**建议先修**　[B-07 · 四类衍生品的承诺](../01_Finance_Foundations/07.md)、[FRM-02 · How Do Firms Manage Financial Risk?](../02_Core_Readings/FRM-02.md)

第 36 / 70 篇 · [总入口](../README.md) · [教学路线](../00_Start_Here/Route.md)

**分次精读**　[LO 01–03](#detail-01) · [LO 04–06](#detail-04) · [LO 07–09](#detail-07)。每组读完，可以从下一组接着读。

面包厂三个月后买小麦。现在锁死价格，会放弃小麦跌价的好处；如果只想封顶成本，可以支付一笔钱购买选择权。先回顾[头寸与损益](../01_Finance_Foundations/06.md)。

<a id="lo-01"></a>
<a id="lo-02"></a>
<a id="lo-03"></a>

### 先问是否有义务，再问在哪里交易

Derivative（衍生工具）的价值来自标的价格、利率或指数。Forward 规定双方未来必须按 $K$ 买卖；futures 将类似承诺标准化并逐日按市价结算；call/put 让买方有权买入/卖出，卖方受指派时有义务履约。远期到期盈亏随 $S_T$ 线性变化；期权买方可放弃执行，曲线出现折点。交易所标准化有利撮合和平仓，却可能不匹配小麦品级；OTC（场外）可以定制数量和地点，但需管理交易对手、抵押品和退出安排。[MIT 远期与期货讲义](../07_Sources/FMP.md#forward)

<a id="lo-04"></a>
<a id="lo-06"></a>

### 一吨小麦的四种结局

设远期交割价和 call 行权价均为 100 元/吨，call premium（权利金）4 元/吨；忽略融资。多头远期 payoff $S_T-100$，long call 为 $(S_T-100)^+=\max(S_T-100,0)$；long put 为 $(100-S_T)^+$，空头取对应相反数。$S_T=85,120$ 时，远期分别为 −15、20，call 分别为 0、20。面包厂在现货市场付款 $S_T$，扣除远期所得后两种情形均净付 100；改买 call，加计权利金则付 89 或 104。别把 104 的成本上限写成零成本锁价。

<a id="lo-05"></a>
<a id="lo-07"></a>

### 身份由原始暴露决定

面包厂已有采购需求，是 hedger（套保者）；没有采购需求而押涨价的 speculator（投机者）买一吨同价期货或 call。忽略逐日结算的再投资差异，终价 85 时分别亏 15 或 4；终价 120 时分别赚 20 或 16。期货保证金仅为担保，不能当作最大亏损。Arbitrageur（套利者）组合若干可执行交易，在所设无摩擦条件下锁定无初始净投入的正收益。

<a id="lo-08"></a>
<a id="lo-09"></a>

### 何时真能锁定套利

无股息可储存资产现价 100，年有效利率 5%，一年远期报价 109。借 100 买资产并以 109 卖远期，今日净额零。一年后交付资产、收 109，还 105，得 4，无需预测市价。若市场禁借、费用高于 4 或交割资产不同，利润不再锁定。现实中另需检查杠杆、追加保证金、流动性、模型及法律风险。即使交易最终获利，中途缺现金也能迫使平仓。

<a id="deep-dive"></a>

## 把合同翻译成状态现金流

<a id="detail-01"></a>

### LO 01 · 线性究竟是针对哪一个变量？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Define derivatives, describe the features and uses of derivatives, and compare linear and non-linear derivatives.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=14">GARP 2027 Learning Objectives · PDF 第 14 页</a></p></details>

若一份合约到期支付为 $a+bS_T$，标的到期价每变 1 元，支付总是变 $b$ 元。买一份远期可对应 $a=-K,b=1$；买一份 call 则支付 $(S_T-K)^+$，在执行价下方斜率 0、上方斜率 1。线性针对指定风险变量，例如债券远期对到期债价线性，却可能对利率非线性。用衍生品可以改变风险暴露而无需今天支付标的的全部价格；低初始价值并不代表低风险。

<!-- reread-fmp-start -->

执行价 50 时，将到期股价依次取为 45、50、55。远期多头的支付依次为 −5、0、5，每涨 5 元支付都增加 5 元；call 买方则是 0、0、5，第二段才有斜率。这种“折角”描述到期支付。到期前即使现价低于 50，只要仍可能到期实值，call 可以有正的时间价值。

<!-- reread-fmp-end -->

<a id="detail-02"></a>

### LO 02 · 要标准流动性还是要精确匹配交付条件？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Describe the specifics of exchange-traded and over-the-counter markets, and evaluate the advantages and disadvantages of each.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=14">GARP 2027 Learning Objectives · PDF 第 14 页</a></p></details>

食品企业需要 11 月中旬交付特定等级的原料；交易所合约规定等级、月份、乘数和交割规则，集中成交及清算有利于退出与管理信用风险，但留下等级和日期 basis risk。OTC 可按企业的准确数量、时间与质量定制，代价是报价可比性、转让、抵押和对手风险管理更复杂。OTC 标准化产品也可能中央清算。分别问“在哪里成交”“谁保证履约”“条款能否改”，三个答案未必绑定。

<!-- beginner-fmp-start -->

<a id="beginner-02"></a>

企业需 11 月 20 日收到 750 单位原料，设唯一可买的标准合约每手 500 单位。买一手只匹配 500，仍有 250 单位暴露；买两手则比真实采购多 250。场外（over-the-counter，OTC）可商定恰好 750 单位与所需日期。若后来实际订单消失，定制交易的对面可能只剩一家愿意报价，退出代价也须纳入选择。

<!-- beginner-fmp-end -->

<a id="detail-03"></a>

### LO 03 · 义务、选择权、获利兑现时间如何同时比较？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Differentiate between options, forwards, and futures contracts.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=14">GARP 2027 Learning Objectives · PDF 第 14 页</a></p></details>

给未来采购写三份替代合同。买远期必须按 $K$ 买，通常按市场价订立时初值接近零，到期对手履约是关键；买期货亦有对称价格义务，逐日结算使中途须筹保证金；买 call 今天付权利金、到期可按市价与 $K$ 比较再决定。若采购最终取消，远期或期货仍有市场头寸，需要平仓或反向交易；期权可放弃执行但权利金已经支出。

<!-- beginner-fmp-start -->

<a id="beginner-03"></a>

原料每件约定买价 50，到期现货只要 42。远期买方仍以 50 买，或先付 42 现买再另结远期亏损 8，合计同为 50。若改买执行价 50 的 call、期初付 3 且忽略利息，买方可放弃执行，按现价采购，合计 45。期货的日结算会改变这 8 元在哪几天收到或付出；期权的单方选择权则从根本上改变下行分支。

<!-- beginner-fmp-end -->

<a id="detail-04"></a>

### LO 04 · 用同一终价怎样核对四个期权方向和远期？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Identify and calculate option and forward contract payoffs.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=14">GARP 2027 Learning Objectives · PDF 第 14 页</a></p></details>

令 $K=52$、$S_T=45$，一份对应一股，忽略费用。先从权利买方看：call 有权花 52 买一股值 45 的股票，到期支付 0；put 可用 52 卖出值 45 的股票，支付 7。相应卖方支付分别为 0、−7。同样的 long forward 无放弃权，支付 $45-52=-7$，short forward 获 7。若股票升至 60，long call 和 long forward 均收 8，但成本和下行分支仍不同；利润还应计初始权利金及题设融资。

<!-- reread-fmp-start -->

若上述 put 最初每股花 9 元，终价 45 时执行可收 7，比放弃多得 7；计入已经支付的 9，最终利润为 $7-9=-2$ 元。买方在到期决定是否执行时比较 7 与 0；在判断投资是否赚钱时比较 7 与历史成本 9。这两个问题的比较基准不同。

<!-- reread-fmp-end -->

<a id="detail-05"></a>

### LO 05 · 如何从全公司的账本判断交易者角色？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Differentiate among the broad categories of traders: hedgers, speculators, and arbitrageurs.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=14">GARP 2027 Learning Objectives · PDF 第 14 页</a></p></details>

同一笔买原油期货，航空公司抵消未来燃油成本上涨，是 hedger；没有采购或现货义务的基金因为预测上涨而买入，是 speculator。套利者若要锁无风险价差，需同时安排油的现货、仓储、融资、出售或交付，锁定相关日期与数量。单独看到“买入期货”无法分类。还要问头寸是否超过业务敞口：超出的份额会增加方向押注。

<!-- beginner-fmp-start -->

<a id="beginner-05"></a>

如果航司预计买 80 吨燃料，却建立了合计 100 吨的同标的期货多头，忽略基差，则其中 80 吨抵消实际采购涨价，余下 20 吨在采购不变时增加方向风险。某张成交单可以同时服务于对冲和投机。若经理声称后 20 吨是套利，还应指出已经锁住的反向现金流、融资、全部费用和交割条件。

<!-- beginner-fmp-end -->

<a id="detail-06"></a>

### LO 06 · 对冲买方的总采购成本为何不等于衍生品支付？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Calculate and compare the payoffs from hedging strategies involving forward contracts and options.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=14">GARP 2027 Learning Objectives · PDF 第 14 页</a></p></details>

三个月后需买 100 件，远期买价 50；另一方案买 $K=50$ 的 call，每件权利金 2。假设同货、同日、忽略利息。终价 43 时，远期亏 7、以 43 买现货，实际总支出 5,000；call 不执行，支付权利金后的总支出 4,500。终价 58 时，远期仍锁 5,000，call 每件给付 8、支出 5,200。期权把上涨损失封顶，同时让采购者保留下跌收益；把权利金漏掉会低估保护成本。

<!-- reread-fmp-start -->

令到期市价为 $S_T$，采购发票总额始终是 $100S_T$，合约收款在成本中须减去。远期净成本为 $100[S_T-(S_T-50)]=5000$；call 方案为 $100[S_T-\max(S_T-50,0)+2]=100[\min(S_T,50)+2]$。因而给定两方案，标的低于 48 时 call 加权利金更便宜，恰好 48 时相同，高于 48 时远期较便宜。哪个方案更好还取决于采购者给下跌收益和预算确定性的价值。

<!-- reread-fmp-end -->

<a id="detail-07"></a>

### LO 07 · 比较投机策略时为什么必须说明名义量与资本？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Calculate and compare the payoffs from speculative strategies involving futures and options.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=14">GARP 2027 Learning Objectives · PDF 第 14 页</a></p></details>

每单位期货以 100 开多；call 执行价 100、权利金 6，两者各一单位，利率为零。到期 115，期货获 15，call 净获 9；到期 80，期货亏 20，call 亏 6。若把每策略的初始现金限定为 6，期货所需保证金由合约决定，期间追加款也必须筹措；不能以期货初始合约价值近零为分母报无限回报。相同预算可买多份廉价权利，须重算张数和尾部损失。

<!-- reread-fmp-start -->

在本题同价执行、同为一单位的设定中，call 的盈亏平衡为 $100+6=106$：100 至 106 内股价虽然上涨，净利润仍为负。期货多头的到期方向损益则从 100 以上就转正。若另给每手保证金 20 并允许期权、期货下不同数量，要先按预算换算张数，再比较各自所需的追加资金和最坏损失。

<!-- reread-fmp-end -->

<a id="detail-08"></a>

### LO 08 · “买便宜、卖贵”怎样变成已锁定的套利金额？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Describe arbitrageurs’ strategy and calculate an arbitrage payoff.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=14">GARP 2027 Learning Objectives · PDF 第 14 页</a></p></details>

无收入且可持有的一单位资产今天 80，年有效借款利率 5%，一年远期有人愿以 86 买。今日借 80 买资产，同时卖一年远期；到期交货收 86，归还 84，净得 2.00 元，与未来现货价无关。若还要保险仓储 3 元、到期付款，净额变 −1，此方向已无可锁利润。报价是可发布的中价还是可实际成交的 bid，融资和交割能否锁住，都是将理论偏差变成交易收益的必要步骤。

<!-- beginner-fmp-start -->

<a id="beginner-08"></a>

设到期现货分别为 70 或 100。两种状态下手中的资产都可按远期合同交付而收到 86，到期借款都还 $80(1.05)=84$，所以余额同为 2。也可拆成资产市值 $S_T$ 与空远期支付 $86-S_T$，二者相加总是 86。这说明为什么选择**卖**远期，并表明只有可实际卖出的交割价高于 84 加全部成本，才有这笔正利润。

<!-- beginner-fmp-end -->

<a id="detail-09"></a>

### LO 09 · 对冲经济价值成功的企业为什么仍可能倒在途中？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Describe some of the risks that can arise from the use of derivatives.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=14">GARP 2027 Learning Objectives · PDF 第 14 页</a></p></details>

合约看对最终方向不保证现金流时间一致。卖期货的矿商遇到价格先涨后跌，矿石未交付前已需支付逐日亏损；它也许最终以锁定价格出售，却在交割前没有现金继续持有。再检查对手违约、可执行净额、模型低估曲率、交易授权和表外杠杆。可通过现金压力测试、抵押条款、独立估值及总敞口限额分别管理；用另一个到期日的期货替换现有合约还会新引入展期风险。

<!-- beginner-fmp-start -->

<a id="beginner-09"></a>

设矿商预计下月卖出一单位商品，今天相匹配的空期货亏了 6 元。若现货售价也提高 6 元，总售价日后可抵消，但今天客户尚未付款，结算所却已要求支付 6 元。若只备 4 元现金，则还有 2 元资金缺口；被迫平仓以后，未来现货又可能回落。相同的最终价格保护在融资能力不同的两家公司身上可能产生不同结果。

<!-- beginner-fmp-end -->

[本章专题来源与版本](../07_Sources/FMP.md#forward) · [新增算例复核](../08_Quality_Checks/Deep-FMP.md)

## 读后检验

分别画出“合约本身”和“业务加合约”的两条现金流线，并在零收益处检查行权价、权利金是否各用了一次。

[英文自测](../04_Practice/FMP-04.md) · [分主题来源与核验范围](../07_Sources/FMP.md)

<a id="objectives"></a>

## 英文 Learning Objectives

下列顺序号为本库自建。题目中的动词和范围可与[原件页码及完整映射](../00_Start_Here/Scope.md#fmp-04)逐项核对。

1. [基础讲解](#lo-01) · [精读 01](#detail-01) · Define derivatives, describe the features and uses of derivatives, and compare linear and non-linear derivatives.

2. [基础讲解](#lo-02) · [精读 02](#detail-02) · Describe the specifics of exchange-traded and over-the-counter markets, and evaluate the advantages and disadvantages of each.

3. [基础讲解](#lo-03) · [精读 03](#detail-03) · Differentiate between options, forwards, and futures contracts.

4. [基础讲解](#lo-04) · [精读 04](#detail-04) · Identify and calculate option and forward contract payoffs.

5. [基础讲解](#lo-05) · [精读 05](#detail-05) · Differentiate among the broad categories of traders: hedgers, speculators, and arbitrageurs.

6. [基础讲解](#lo-06) · [精读 06](#detail-06) · Calculate and compare the payoffs from hedging strategies involving forward contracts and options.

7. [基础讲解](#lo-07) · [精读 07](#detail-07) · Calculate and compare the payoffs from speculative strategies involving futures and options.

8. [基础讲解](#lo-08) · [精读 08](#detail-08) · Describe arbitrageurs’ strategy and calculate an arbitrage payoff.

9. [基础讲解](#lo-09) · [精读 09](#detail-09) · Describe some of the risks that can arise from the use of derivatives.

---

上一篇 [FRM-06 · The Arbitrage Pricing Theory and Multifactor Models of Risk and Return](../02_Core_Readings/FRM-06.md)　｜　**下一篇** [FMP-05 · Exchanges and OTC Markets](../02_Core_Readings/FMP-05.md)
