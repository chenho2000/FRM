# FMP-07 · 期货合约从下单到交割

<a id="read-nav"></a>

**官方 Reading [FMP–7]** · Futures Markets · [英文 LO 与出处](#objectives)。分两次阅读时，第二次从[「下单时是优先成交还是限制价格」](#lo-05)接起。

**读完可做**　从合约规格、委托、盯市到交割列出期货生命周期，并解释到期收敛。

**建议先修**　[FMP-04 · Introduction to Derivatives](../02_Core_Readings/FMP-04.md)、[FMP-05 · Exchanges and OTC Markets](../02_Core_Readings/FMP-05.md)

第 39 / 70 篇 · [总入口](../README.md) · [教学路线](../00_Start_Here/Route.md)

**分次精读**　[LO 01–03](#detail-01) · [LO 04–07](#detail-04)。每组读完，可以从下一组接着读。

食品厂月底要货，但标准小麦期货允许按指定等级、地点和日期交割。读报价前先把“每手是什么”写出来，才知道一跳价格对应多少钱。

<a id="lo-01"></a>
<a id="lo-03"></a>

### 合约规格和市场记录

合约规格规定品种质量、数量、交割月、地点、报价单位、tick（最小报价变动）及限额。若每手 5000 单位，每单位 tick 为 0.01 元，一跳就是每手 50 元。Volume 统计当日成交手数；open interest 统计未了结合约对数。双方都新开仓，成交一手，两者各增一；若一开一平，volume 增一而 open interest 不变。交易所组织撮合、发布价格和规则，清算机构办理履约保障。价格涨跌停限制成交价格；position limit 限制持仓规模。

<a id="lo-02"></a>
<a id="lo-04"></a>

### 到期时为什么会收敛

若可交割品即期 50、交割即刻的期货 53，忽略摩擦，买现货交付空头期货可锁 3，买盘和卖盘推动两个价格靠拢。适用于约定等级、地点和时间，本地另一种等级的现货未必收敛。实物交割由可履约空头按规则发通知，交割凭证或资产、支付发票金额；现金结算按最终参考指数和持仓乘数计算最后一次差额，无实物转手。

<a id="lo-05"></a>

### 下单时是优先成交还是限制价格

Market order 优先成交、价格可能滑移；buy limit 只在限价或更低买入，可能不成交。Sell stop 在价格触及触发点时成为市价卖单，跳空可使成交价低于触发点；stop-limit 触发后仍按限价，可能完全未成交。止损指令不保证止损金额。

<a id="lo-06"></a>
<a id="lo-07"></a>

### 到期收益相同，过程中能否生存不同

一手 100 单位，多头成交 50，连续两个结算价 48、53。逐日 mark-to-market（盯市）现金流为 $100(48-50)=-200$ 与 $100(53-48)=500$，累计 300。相同交割价的远期到期才结算 $100(53-50)=300$；若考虑中间融资，经济结果会有差异。保证金账户反映真实资金流。Hedge accounting（套期会计）在符合指定、记录及有效性等条件时，使工具和被套期项目的会计确认更协调；例如符合条件的现金流套期，有效部分可先计入其他综合收益。会计列报不改变每日付现义务。[MIT 期货机制](../07_Sources/FMP.md#forward)

<a id="deep-dive"></a>

## 从合约规格到平仓交割

<a id="detail-01"></a>

### LO 01 · 看期货报价屏的数字，能否还原一张合约？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Define and describe the key features and specifications of a futures contract, including the underlying asset, the contract price and size, trading volume, open interest, delivery, and limits.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=15">GARP 2027 Learning Objectives · PDF 第 15 页</a></p></details>

标的规格决定可交品的等级与地点，contract size 把报价单位换算为每手数量；乘以最小报价变动可得 tick value。若每手 250 件、每件最小跳动 0.02 元，一跳每手 5.00 元。Volume 是当日成交手数，open interest 是仍未对冲或交割的未平仓合约数；两方均新开使未平仓量加一，双方均平仓使其减一，换手可保持不变。价格限制、持仓限制以及最后交易和交付日各自限制不同活动。

<!-- reread-fmp-start -->

三笔交易各一手。甲开多、乙开空，未平仓量增加 1。甲后来把多头卖给新入场的丙，未平仓手数不变。最终丙卖平、乙买平，未平仓量减少 1。全天成交量为 3 手，收盘未平仓量较开盘净变动为 0。每笔匹配买卖双方，统计成交量时不可把两边再算两手。

<!-- reread-fmp-end -->

<a id="detail-02"></a>

### LO 02 · 现货和期货在哪个时点必须收敛？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Explain the convergence of futures and spot prices.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=15">GARP 2027 Learning Objectives · PDF 第 15 页</a></p></details>

若到期可交同品质同地点的标的，期货高于现货加上可执行交付费用时，卖期货、买现货并交付能锁差价；相反方向在可借券/借货和可取货时也有约束。价格因此趋向合同交割条件的现货价值。某地现货仍有地区运输差，不能用全国平均现货直接检验。现金交割合约收敛到规定结算指数，该指数的取样日或方法也可能不同于某笔现货交易。

<!-- reread-fmp-start -->

到期可交割现货卖价为 100，每件运到指定仓库并交付花 1。若期货可卖 103，买现货并交付的确定净差为 $103-100-1=2$ 元；期货若报 100.80，同一操作亏 0.20 元。到期时只看到地方报价相差 0.80，不能据此断言有可执行套利。

<!-- reread-fmp-end -->

<a id="detail-03"></a>

### LO 03 · 交易所与清算机构各自改变了交易的哪一步？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Describe the role of an exchange in futures transactions.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=15">GARP 2027 Learning Objectives · PDF 第 15 页</a></p></details>

交易所定义可交易合约、交易时段、最小变动、委托撮合、价格限制及市场监察，让分散买卖意愿形成可观察成交价。清算机构承担或处理成交后的履约、逐日资金、交割和违约程序。会员经纪商还负责向客户收保证金。用故障定位：错误等级交付看合约及交割规则，客户没付追加保证金查会员与清算安排，操纵或违规成交查市场监察。

<!-- beginner-fmp-start -->

<a id="beginner-03"></a>

客户先查看交易所公布的每手吨数和交割月份，再把委托交给经纪商进入市场。出现相反报价并成交后，清算机构计算会员应收应付，经纪商按客户协议记入客户账。若客户只是想买“半手”，障碍来自标准化合约规格；若已买到整手却交不出追加款，则问题发生在成交之后。把流程分开能判断找交易所、会员还是清算机构。

<!-- beginner-fmp-end -->

<a id="detail-04"></a>

### LO 04 · 实物交货与现金交割如何结束一份合约？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Describe the mechanics of the delivery process and contrast it with cash settlement.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=15">GARP 2027 Learning Objectives · PDF 第 15 页</a></p></details>

实物结算时按规则由交割方提交意向，匹配接货方，移交仓单、证券或标的，同时支付交割款；可交品、品质差与日历选择有时赋予空方选择权。现金结算只按最后结算指数划转与前日结算价的差额，之前的逐日盈亏已结清。避免重复算钱：最后一天的 VM 加此前每日 VM 才等于从开仓到期的价差总额。多数套保者可在到期前反向平仓，业务端另行买卖现货。

<!-- reread-fmp-start -->

若开多一单位的价格为 100，最后交易日前结算价 105，最终现金指数 107，最后一笔只收 2 元，整个存续期累计收 7 元。改为按 107 支付交割发票并收到实物，则买方早前累计收到的 7 元将业务端有效成本拉回 100 元。此处忽略利息及交割差异。

<!-- reread-fmp-end -->

<a id="detail-05"></a>

### LO 05 · 市场单、限价单、止损单各放弃了什么确定性？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Describe and compare different trading order types.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=15">GARP 2027 Learning Objectives · PDF 第 15 页</a></p></details>

Market order 追求尽快成交，薄市场中成交价可能远离屏幕最后价。Limit buy 只在不高于限价时成交，限制最坏买价却可能一直未成交。卖出 stop 单在下穿触发价后通常转为市价单，跳空会使执行价更低；stop-limit 增加限价，代价是触发后也可能无法平仓。比如持有多头、止损触发 98，市场从 100 直接跳到 94：98 是触发条件，不能当作必得卖价。

<!-- beginner-fmp-start -->

<a id="beginner-05"></a>

股票在 100，投资者同时考虑两种卖出保护。普通卖出 stop 的触发价为 98，若价格直接到 94，触发后卖单在可得买价附近成交，实际未必是 98。若改用 stop-limit，触发价仍为 98、卖出限价 97，则依旧触发，但只有买家愿付至少 97 时才能成交。若报价一直低于 97，持仓仍在，亏损还会随行情继续变化。

<!-- beginner-fmp-end -->

<a id="detail-06"></a>

### LO 06 · 每天结算的经济盈亏与当期会计利润有何差别？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Describe the application of marking to market and hedge accounting for futures.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=15">GARP 2027 Learning Objectives · PDF 第 15 页</a></p></details>

买入两手、每手 100 单位，结算价由 30 先到 28 再到 31。每日 VM 依次 -400、600 元，两日合计 +200，但第一日必须有 400 元流动性。若期货经济上对冲未来采购，当期已付 VM，采购尚未确认；符合特定准则并正式指定的套期会计可改变相关利得损失进入报表的时点或类别。现金收付、市场价值变动和会计确认分三行，经济对冲本身不自动取得套期会计资格。

<!-- beginner-fmp-start -->

<a id="beginner-06"></a>

每日盯市（marking to market）是在每次结算时把**相对上一次结算**的变化变成现金。第一天从 30 到 28，两个合约各 100 单位，所以多头要付 $2(100)(30-28)=400$ 元；第二天从 28 到 31，才收 $2(100)(31-28)=600$ 元。可用首尾差 $2(100)(31-30)=200$ 核对累计损益，但这个简便算法看不到第一天需要垫付的 400。取得套期会计资格也不改变银行账户这两天的实际划款。

<!-- beginner-fmp-end -->

<a id="detail-07"></a>

### LO 07 · 到期总价差相同，远期和期货最终财富会相同吗？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Compare and contrast forward and futures contracts.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=15">GARP 2027 Learning Objectives · PDF 第 15 页</a></p></details>

固定交割量与开仓价、忽略违约，期货累计未计利息的每日价差与相同终价远期的支付相同；期货在不同日发生，早收可投资、早付须融资。路径中先升后跌和先跌后升，终点虽同，对有融资成本或有限现金的多头可能产生不同财富。远期可定制，通常到期按约结算，但有抵押协议的远期也可能中途划款。算题要先读条款，不可将“远期”自动等同于“没有任何中间现金需求”。

<!-- beginner-fmp-start -->

<a id="beginner-07"></a>

若到期统一回到开仓价，远期到期净收零。期货若先涨 5，第一天先收 5、第二天再付 5；若这 5 可在中间赚 1% 利息，期末留下 0.05。反过来先跌 5，且须借款支付，按相同中间期利率最后付出 0.05。忽略利息时两条路径累计都为零。区别来自现金先后，而非人为改变合约数量。

<!-- beginner-fmp-end -->

[本章专题来源与版本](../07_Sources/FMP.md#forward) · [新增算例复核](../08_Quality_Checks/Deep-FMP.md)

## 读后检验

说明“空头平仓”和“向买方交货”分别如何终止暴露；再说出什么条件下到期的两种价格才应当收敛。

[英文自测](../04_Practice/FMP-07.md) · [分主题来源与核验范围](../07_Sources/FMP.md)

<a id="objectives"></a>

## 英文 Learning Objectives

下列顺序号为本库自建。题目中的动词和范围可与[原件页码及完整映射](../00_Start_Here/Scope.md#fmp-07)逐项核对。

1. [基础讲解](#lo-01) · [精读 01](#detail-01) · Define and describe the key features and specifications of a futures contract, including the underlying asset, the contract price and size, trading volume, open interest, delivery, and limits.

2. [基础讲解](#lo-02) · [精读 02](#detail-02) · Explain the convergence of futures and spot prices.

3. [基础讲解](#lo-03) · [精读 03](#detail-03) · Describe the role of an exchange in futures transactions.

4. [基础讲解](#lo-04) · [精读 04](#detail-04) · Describe the mechanics of the delivery process and contrast it with cash settlement.

5. [基础讲解](#lo-05) · [精读 05](#detail-05) · Describe and compare different trading order types.

6. [基础讲解](#lo-06) · [精读 06](#detail-06) · Describe the application of marking to market and hedge accounting for futures.

7. [基础讲解](#lo-07) · [精读 07](#detail-07) · Compare and contrast forward and futures contracts.

---

上一篇 [FMP-06 · Central Clearing](../02_Core_Readings/FMP-06.md)　｜　**下一篇** [FMP-08 · Using Futures for Hedging](../02_Core_Readings/FMP-08.md)
