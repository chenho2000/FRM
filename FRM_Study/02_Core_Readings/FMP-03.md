# FMP-03 · 基金净值、交易方式与收费

<a id="read-nav"></a>

**官方 Reading [FMP–3]** · Fund Management · [英文 LO 与出处](#objectives)。分两次阅读时，第二次从[「Hedge fund 的收益要按合同重算」](#lo-04)接起。

**读完可做**　从基金单位净值和费率条款算投资者回报，比较不同基金及策略的风险。

**建议先修**　[B-02 · 金融机构与市场：一笔融资的两端](../01_Finance_Foundations/02.md)、[B-04 · 利率报价与投资收益](../01_Finance_Foundations/04.md)、[B-06 · 仓位、到期支付与损益](../01_Finance_Foundations/06.md)

第 12 / 70 篇 · [总入口](../README.md) · [教学路线](../00_Start_Here/Route.md)

**分次精读**　[LO 01–03](#detail-01) · [LO 04–07](#detail-04)。每组读完，可以从下一组接着读。

一只基金报出每份净值 10 元，屏幕交易价却是 9.80 元。判断能不能以 10 元变现，要先弄清投资者究竟向谁卖。先修为[市场与机构](../01_Finance_Foundations/02.md)。

<a id="lo-01"></a>
<a id="lo-03"></a>

### 申赎决定价格和净值的关系

Net asset value（NAV，每份净资产）$=(\text{资产市值}-\text{负债})/\text{流通份额}$。资产 105 百万元，负债 5 百万元，份额 10 百万，NAV 为 10 元。Open-end mutual fund 接受申购和赎回，通常按订单后下一次算出的 NAV 加减适用费用结算；closed-end fund 的普通投资者在市场转售，供需能让折价长期存在。ETF 在交易所盘中按市价交易，授权参与人可按大额单位创建、赎回，套利约束折溢价；标的交易不畅、市场休市时折溢价能扩大。[美国 SEC 对交易方式的说明](../07_Sources/FMP.md#fund)

<a id="lo-02"></a>

### 谁会被过时价格损害

Late trading 是收盘知道新消息后仍取得本应只供截止前订单的旧 NAV；market timing 可利用海外休市的陈旧报价频繁申赎，稀释长线持有人。基于未公开客户大单抢先交易是 front-running。订单时间戳、公允价值定价、交易监控和个人交易限制分别针对不同机制。

<a id="lo-04"></a>
<a id="lo-05"></a>

### Hedge fund 的收益要按合同重算

Hedge fund 通常私募，投资策略、杠杆和卖空更灵活，常有限定赎回窗口；开放式公募通常面向更广投资者，披露、流动性约束不同。设年初 NAV=100，年末费前 120，管理费按期初的 2% 收取；hard hurdle（只对超过门槛部分收费）5%，前次 high-water mark（已收费高水位）110。约定业绩费为扣管理费后超出两者较高者部分的 20%。先得 118，门槛 $\max(105,110)=110$，业绩费 $0.2(118-110)=1.6$，投资人期末得 116.4，净收益率 16.4%。Soft hurdle 触及后可对更广收益收费，取决合同。Clawback 约定事后符合条件须返还已付费用；高水位通常仅限制后续重复收费。

<a id="lo-06"></a>

### 策略名称隐含了哪一项可能出错

Long-short equity 买相对低估股并卖空高估股，仍有选股及市场残余；dedicated short 集中卖空，怕逼空。Distressed 买困境债押回收；merger arbitrage 买目标公司、必要时空收购方，怕并购失败。Convertible arbitrage 常买可转债卖空股票，保留信用、波动和对冲风险。Fixed-income arbitrage 押相近债价差收敛，杠杆放大流动性风险；emerging markets 承担政策和汇兑限制；global macro 押利率、货币等宏观变化；managed futures 常以规则跟随趋势，震荡反转会反复亏损。

<a id="lo-07"></a>

### 谁从业绩数据库消失了

费用和基准不同，比较时应看相同区间、净费回报及风险敞口。Survivorship bias 排除清盘基金，backfill bias 只补录愿意入库者的历史，self-selection 使上报者不具代表性；不活跃资产的平滑估值还能压低表观波动、夸大风险调整回报。核查是否纳入死亡基金、回填期及定价频率。[SEC 对私募基金合同的说明](../07_Sources/FMP.md#fund)

<a id="deep-dive"></a>

## 从投资者的一次申赎看基金

<a id="detail-01"></a>

### LO 01 · 买入的一份钱流到基金还是另一名投资者？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Differentiate among open-end mutual funds, closed-end mutual funds, and exchange-traded funds (ETFs).</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=14">GARP 2027 Learning Objectives · PDF 第 14 页</a></p></details>

普通开放式基金按规则向基金申购或赎回，份额数随资金进出变化，通常按下一个适用估值时点 NAV 成交。封闭式基金持有人主要在二级市场互相成交，折溢价可持续。ETF 的散户也在场内按市价交易，但授权参与者可对大单位份额做创建/赎回，以证券篮子或现金交换份额，使明显偏离 NAV 存在套利压力。成分券停牌或交易成本高时，套利带会扩大，盘中价格不保证等于最后公布 NAV。

<!-- reread-fmp-start -->

假设两种基金每份篮子现值都是 100 元，二级市场均报 97。对允许赎回且篮子可按估值卖出的 ETF，授权参与者若每份折算成本 1 元，可买份额换篮子，示意净差 $100-97-1=2$ 元。封闭式基金一般无这条按篮子赎回的通路，买入人可能须长期承担折价。普通开放式基金则按基金的申赎机制处理，无须先在场内找到卖方。

<!-- reread-fmp-end -->

<a id="detail-02"></a>

### LO 02 · 挑时间交易为何可能在基金持有人之间转移财富？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Identify and describe potential undesirable trading behaviors at mutual funds.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=14">GARP 2027 Learning Objectives · PDF 第 14 页</a></p></details>

跨市场基金先用海外已收市的最后价估 NAV，随后当地仍可观察到相关市场的新消息。交易者利用陈旧估值做短期 market timing，申赎成本与错误估值可能稀释长期持有人。Late trading 是在截止后获得本应只给截止前订单的旧价格，会带来不公平优势。Front-running 则是利用未公开的基金即将大额交易信息为自己先交易。公允估值政策、统一时间戳、限制频繁申赎和个人交易监控分别针对不同机制。

<!-- beginner-fmp-start -->

<a id="beginner-02"></a>

设申购截止为下午 4 点。订单在 3:55 收到，交易者利用海外市场已收盘、净值尚未反映新闻的时差，是陈旧价格择时的例子。若在 4:05 看到新闻才提交，却倒填 3:55 取得旧净值，则改变了订单的真实时间。若掌握的信息其实是基金经理未公开的大买单，先买同一股票的获利又来自订单信息，适用的控制是权限与个人交易监测。

<!-- beginner-fmp-end -->

<a id="detail-03"></a>

### LO 03 · 基金收到新申购而没有赚到钱，NAV 会怎样变化？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Explain the concept of net asset value (NAV) of an open-end mutual fund and how it relates to share price.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=14">GARP 2027 Learning Objectives · PDF 第 14 页</a></p></details>

基金资产 1050 万、负债 50 万、份额 100 万，每份净值 $(1050-50)/100=10$ 元。投资者按 NAV 申购 100 万元，基金增发 10 万份：新增后净资产 1100 万、份额 110 万，NAV 仍是 10.00 元。现金流入规模不等于投资收益。若公布每份派息 0.50，除息后净值相应下降；比较投资者回报要把收到的分配加回。销售费或成交价差还会使个人实际成本偏离公布净值。

<!-- reread-fmp-start -->

若除息前 NAV 为 10 元，当天除息后为 9.50 元，每份派现 0.50 元，期初持有人的单日总回报为 $(9.50+0.50-10)/10=0$。若当天没有派息却从 10 跌到 9.50，则亏损 5%。两天看见同一个收盘净值，持有人的财富变化可以不同。

<!-- reread-fmp-end -->

<a id="detail-04"></a>

### LO 04 · 为什么同样做多股票，赎回条款仍会显著改变风险？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Explain the key differences between hedge funds and mutual funds.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=14">GARP 2027 Learning Objectives · PDF 第 14 页</a></p></details>

有每日赎回义务的 mutual fund 需要保留现金或易售资产，应对现金流时可能被迫变现。Hedge fund 可按章程设锁定期、通知期或特定情况下的赎回限制，因而能持有估值与变现更困难的头寸；杠杆、衍生品、业绩报酬也会改变回报分布。较低的赎回频率能缓解被迫出售，却增加投资者资金被锁住的风险。判断某个实际基金须看授权、披露和合同，名称无法直接决定策略或杠杆。

<!-- beginner-fmp-start -->

<a id="beginner-04"></a>

两只基金都持有通常要 30 天才卖得出合理价的贷款。一只承诺每日现金赎回，投资者明天大量提款可能迫使它先卖别的流动资产或折价卖贷款；另一只仅能按季度赎回且需提前通知，可提早安排现金，但投资人急需用钱时也须等待。改变的是谁承受变现时间的压力，资产本身的借款人信用质量并未因此改善。

<!-- beginner-fmp-end -->

<a id="detail-05"></a>

### LO 05 · 高水位与门槛相遇时，管理人能收哪部分业绩费？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Calculate the return on a hedge fund investment and explain the incentive fee structure of a hedge fund, including the terms hurdle rate, high-water mark, and clawback.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=14">GARP 2027 Learning Objectives · PDF 第 14 页</a></p></details>

先画三层。期初投资 100，年末费前 118，管理费按期初收 2，得到计提业绩费前价值 116；合同设 hard hurdle 为期初值加 5%、过去收费后高水位 112，对超过两者较高值的部分收 20%。因此本期业绩费 $.2(116-112)=0.80$，投资者净回报 $(116-0.8)/100-1=15.2\%$。若费前只回升到 110，管理费仍依约产生但没有新的业绩费。高水位防止就收复旧损失重复收费；clawback 是否让已收款项退回取决于事后调整条款。

<!-- reread-fmp-start -->

为了单独观察 hurdle，设另一年期初及旧高水位均为 100，扣管理费后为 108，门槛 5%，费率 20%。Hard hurdle 只让高于 105 的 3 计费，得到 0.60，投资者净回报 7.4%。若合同的 soft hurdle 规定一旦越过门槛即对本年全部 8 收费，则费为 1.60，净回报 6.4%。该约定和是否退回历年费用是两件独立的事。

<!-- reread-fmp-end -->

<a id="detail-06"></a>

### LO 06 · 九类对冲基金策略各在押哪一个价差或方向？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Describe various hedge fund strategies including long-short equity, dedicated short, distressed securities, merger arbitrage, convertible arbitrage, fixed income arbitrage, emerging markets, global macro, and managed futures, and identify the risks faced by hedge funds.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=14">GARP 2027 Learning Objectives · PDF 第 14 页</a></p></details>

Long–short equity 做多个股同时卖空其他股票，净市场敞口可能不为零；dedicated short 靠股价下跌获益，持续上涨、借券召回或挤空会放大损失。Distressed 买入陷入困境的公司债权，依赖清偿顺位和重组回收；merger arbitrage 主要赚成交价与要约价的差，交易失败时可能跳亏。Convertible arbitrage 常买可转债并卖股票，剩余风险包括信用、波动率和借券；fixed income arbitrage 押相关利率价差收敛，微小价差配高杠杆，融资中断可先于收敛到来。

Emerging markets 还暴露于汇率、资本管制和交易流动性；global macro 用多资产表达政策、汇率和利率判断；managed futures 常用系统化规则交易期货，震荡市场可反复止损。同称“套利”的收敛交易有持有期和融资风险，不能从名字推断无风险。

<!-- reread-fmp-start -->

例如现金收购要约每股 50 元，目标股报 47，交易员买入 1 股。若成交并收到 50，价差盈利 3；若失败后股价跌至 32，则亏 15，均忽略成本、折现和股息。成交概率须超过 $15/(15+3)=83.33\%$ 才有正的简化期望损益。这说明 merger arbitrage 的风险来自具有不对称支付的事件。

<!-- reread-fmp-end -->

<a id="detail-07"></a>

### LO 07 · 数据库里的平均基金回报为何可能高过当时实际可投资的平均数？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Describe characteristics of mutual fund and hedge fund performance and explain the effect of measurement biases on performance measurement.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=14">GARP 2027 Learning Objectives · PDF 第 14 页</a></p></details>

若亏损关闭的基金退出数据库，只看仍在营者会有 survivorship bias；若管理人只在表现好以后才提交旧业绩，会有 backfill bias。自愿报告又带来自我选择。非流动资产估值更新慢可机械压低观测波动、造出较高 Sharpe。比较公募和对冲基金时应纳入清盘样本、固定信息可得日期、统一费后总回报、币种、流动性和基准。某只基金对股票因子的暴露可能解释其收益，剩余收益是否稳定还须样本外验证。

<!-- reread-fmp-start -->

假设库内两只等权基金年初各 100，一只年末涨 20%，另一只清盘返还 60。以年初可投资名单计，期末共 180，对 200 的初始资金是 −10%。若删掉清盘者，就会报告 +20%。若两者都保留、却只在表现好时补登过去的月份，则是另一种回填偏差。

<!-- reread-fmp-end -->

[本章专题来源与版本](../07_Sources/FMP.md#fund) · [新增算例复核](../08_Quality_Checks/Deep-FMP.md)

## 读后检验

用一张纸分出交易价格、每份净资产、基金经理扣费基数。对同一策略，换成难以变现的资产，说明为什么估值与赎回都可能改变。

[英文自测](../04_Practice/FMP-03.md) · [分主题来源与核验范围](../07_Sources/FMP.md)

<a id="objectives"></a>

## 英文 Learning Objectives

下列顺序号为本库自建。题目中的动词和范围可与[原件页码及完整映射](../00_Start_Here/Scope.md#fmp-03)逐项核对。

1. [基础讲解](#lo-01) · [精读 01](#detail-01) · Differentiate among open-end mutual funds, closed-end mutual funds, and exchange-traded funds (ETFs).

2. [基础讲解](#lo-02) · [精读 02](#detail-02) · Identify and describe potential undesirable trading behaviors at mutual funds.

3. [基础讲解](#lo-03) · [精读 03](#detail-03) · Explain the concept of net asset value (NAV) of an open-end mutual fund and how it relates to share price.

4. [基础讲解](#lo-04) · [精读 04](#detail-04) · Explain the key differences between hedge funds and mutual funds.

5. [基础讲解](#lo-05) · [精读 05](#detail-05) · Calculate the return on a hedge fund investment and explain the incentive fee structure of a hedge fund, including the terms hurdle rate, high-water mark, and clawback.

6. [基础讲解](#lo-06) · [精读 06](#detail-06) · Describe various hedge fund strategies including long-short equity, dedicated short, distressed securities, merger arbitrage, convertible arbitrage, fixed income arbitrage, emerging markets, global macro, and managed futures, and identify the risks faced by hedge funds.

7. [基础讲解](#lo-07) · [精读 07](#detail-07) · Describe characteristics of mutual fund and hedge fund performance and explain the effect of measurement biases on performance measurement.

---

上一篇 [FMP-02 · Insurance Companies and Pension Plans](../02_Core_Readings/FMP-02.md)　｜　**下一篇** [FRM-02 · How Do Firms Manage Financial Risk?](../02_Core_Readings/FRM-02.md)
