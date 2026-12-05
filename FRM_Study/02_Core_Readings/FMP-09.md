# FMP-09 · 外汇报价、汇率风险与利率平价

<a id="read-nav"></a>

**官方 Reading [FMP–9]** · Foreign Exchange Markets · [英文 LO 与出处](#objectives)。分两次阅读时，第二次从[「汇率方向先做单位换算」](#lo-07)接起。

**读完可做**　按报价币种换算 bid/ask、升贬值和远期汇率，并识别外汇套保后仍有的风险。

**建议先修**　[B-03 · 把现金流放回同一天](../01_Finance_Foundations/03.md)、[B-07 · 四类衍生品的承诺](../01_Finance_Foundations/07.md)

第 41 / 70 篇 · [总入口](../README.md) · [教学路线](../00_Start_Here/Route.md)

**分次精读**　[LO 01–04](#detail-01) · [LO 05–08](#detail-05) · [LO 09–12](#detail-09)。每组读完，可以从下一组接着读。

一家美国进口商将在一年后支付欧元。美元变强对它有利还是不利？先约定 $S$ 是 USD/EUR，即“一欧元值多少美元”，后面的正负号都由分母决定。

## 第一段 · 一张报价单能锁住什么

<a id="lo-01"></a>
<a id="lo-02"></a>
<a id="lo-03"></a>

### 谁以哪一边报价成交

USD/EUR 报 1.1000/1.1004，dealer 按 bid 1.1000 美元买一欧元、按 ask 1.1004 卖一欧元。客户买 10 万欧元现货需 110,040 美元；spread 是 0.0004 美元/欧元，即 4 pips；若以中点作分母，相对宽度为 $0.0004/1.1002=0.0364\%$。Spot 按即期价值日交收；outright forward 按未来某日的远期汇率交收；可按 outright 或远期点报价，需遵从点数刻度和买卖方向。FX futures 规格固定且逐日结算。FX swap 同时做近端兑换和反向远端兑换，解决暂时币种融资；远期两边资金成本、信用及流动性使价差未必等于即期。

<a id="lo-04"></a>
<a id="lo-05"></a>
<a id="lo-06"></a>

### 哪个风险能被固定数量远期覆盖

Transaction exposure 来自合同已定的未来收付款，如进口商用 long EUR forward 锁定账款；translation exposure 来自合并报表时外币净资产折算，可用匹配币种负债或净投资套期降低；economic exposure 是竞争力或未来经营利润随汇率变化，例如竞争对手本币贬值令其降价，可调整供应链、市场布局或动态套保。多个币种应先净额汇总；若现金流数量本身不确定，期权让企业有权但无须全额兑换。篮子期权可利用币种间的抵消、降低保护总篮子的成本，却不能保证每一币种下行都获赔。

<a id="lo-07"></a>
<a id="lo-08"></a>

### 汇率方向先做单位换算

外汇供求受货币政策、通胀预期、资本流动、贸易条件、风险偏好和干预等影响；提高本币利率有时反映通胀或风险恶化，不能由单一变量断定方向。$S$ 从 1.10 到 1.21，欧元对美元升值 $1.21/1.10-1=10\%$；倒数报价计美元对欧元变化 $1.10/1.21-1=-9.09\%$。百分比基数不同，一升一贬绝对值可不同。

## 第二段 · 商品与资金的两类平价

<a id="lo-09"></a>
<a id="lo-10"></a>

### Purchasing power parity 与真实购买力

若相同可贸易篮子无成本跨国运输，absolute PPP 给出 $S=P_d/P_f$（本币/外币）。相对 PPP 推出 $S_1/S_0=(1+\pi_d)/(1+\pi_f)$。美国通胀 5%、欧元区 2%，从 1.10 预测 $1.10(1.05/1.02)=1.13235$，欧元升 2.94%。非贸易品、关税、定价粘性使短期偏离持续。Fisher 关系 $1+i=(1+r_\mathrm{real})(1+\pi)$；如名义 6%、实际通胀 2%，实现的实际利率为 $1.06/1.02-1=3.92\%$。事前实际利率要用预期通胀，风险溢价会影响市场名义利率。

<a id="lo-11"></a>
<a id="lo-12"></a>

### Covered 与 uncovered 的关键区别

以 1 美元出发，国内投资一年得 $1+i_d$；换 $1/S$ 欧元投资并按远期 $F$ 售回，得 $(1+i_f)F/S$ 美元。借贷同价、能同时成交且无成本时，两条确定美元终值应相同，所以 $F=S(1+i_d)/(1+i_f)$。即期 1.10、美元 5%、欧元 3%（一年有效），得 1.12136 USD/EUR。Covered interest parity 锁定 $F$；uncovered parity 用预期未来即期替代远期、承担未对冲汇率风险，需要关于风险溢价的假设，不是可锁定的套利收益。实际 cross-currency basis 受融资、资产负债表约束等影响。[BIS 对两币融资与平价的推导](../07_Sources/FMP.md#fx)

<a id="deep-dive"></a>

## 从双边报价到汇率平价

<a id="detail-01"></a>

### LO 01 · USD/EUR 报价的“买”究竟是谁买什么？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Explain and describe the mechanics of spot quotes, forward quotes, and futures quotes in the foreign exchange markets; distinguish between bid and ask exchange rates.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=15">GARP 2027 Learning Objectives · PDF 第 15 页</a></p></details>

先把汇率写成单位。本例 $S=1.0900/1.0910$ 美元每欧元，报价者在 bid 1.0900 买欧元，在 ask 1.0910 卖欧元。客户要付 10 万欧元需买欧元，取 ask，付 109,100 美元。Spot 是近期按市场惯例交割；outright forward 约定将来交割的完整汇率；期货按场所定义的单位和乘数每日结算。倒置报价应交换买卖两端，欧元/美元的 bid 为 $1/1.0910$，ask 为 $1/1.0900$。

<!-- reread-fmp-start -->

若市场约定一个远期点为 0.0001、买卖两边的点均以带正负号的加数报告，三月点为 +15/+20，则用对应一边的即期加点，得到 1.0915/1.0930 美元每欧元。客户锁定将来买欧元使用 1.0930。若供应商的点数没有明示符号，应先查该屏幕的报价约定。

<!-- reread-fmp-end -->

<a id="detail-02"></a>

### LO 02 · 报价差该用点数还是基点？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Calculate a bid-ask spread and explain why the bid-ask spread for spot quotes may be different from the bid-ask spread for forward quotes.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=15">GARP 2027 Learning Objectives · PDF 第 15 页</a></p></details>

沿用 1.0900/1.0910，绝对 spread 为 0.0010 美元/欧元；按中点度量的相对差为 $(.0010/1.0905)10^4=9.17$ bp。若报价习惯 0.0001 为一 pip，这一绝对差等于 10 pips。远期做市商还要覆盖两币借贷 bid–ask、期限流动性和对手信用成本，远期绝对价差可能不同；比较前统一币种方向、到期日与相对差分母。

<!-- beginner-fmp-start -->

<a id="beginner-02"></a>

假设立即买入再卖出 10 万欧元，买时按卖方 ask 1.0910 付 109,100 美元，卖时按买方 bid 1.0900 收 109,000 美元，忽略费用，往返少 100 美元。这里 10 pips 乘数量就能换成美元；9.17 个基点是相对中间价的比例，须先转成小数再乘美元名义，两者单位不同。

<!-- beginner-fmp-end -->

<a id="detail-03"></a>

### LO 03 · 单笔远期与 FX swap 的近远两腿有什么用途？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Compare outright (forward) and swap transactions.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=16">GARP 2027 Learning Objectives · PDF 第 16 页</a></p></details>

企业三个月后才付美元，可签一笔买美元远期，今天无本金交换、到期支付本币。另一家银行今日有欧元但暂缺美元，可今日卖欧元买美元，同时约定三个月后卖美元买回欧元，形成 FX swap。近远两腿方向相反，点差反映两币融资及市场条件；不要把这种短期本金换回与按期交换两币利息、常含初末本金的 cross-currency swap 混淆。

<!-- beginner-fmp-start -->

<a id="beginner-03"></a>

银行现在交出 EUR 100 万，按 1.10 USD/EUR 收 USD 110 万；同时约定三个月后交回美元、按远期 1.11 收回同样 EUR 100 万，因此远期要交 USD 111 万。若删掉今日那笔交易，就只剩单独的购欧元远期，今天并没有筹到 110 万美元。两笔美元的差也包含两种货币的融资关系，不能把 1 万美元单独视为无风险利润。

<!-- beginner-fmp-end -->

<a id="detail-04"></a>

### LO 04 · 汇率变动通过真实付款、报表与竞争力哪条路传导？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Define, compare, and contrast transaction risk, translation risk, and economic risk.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=16">GARP 2027 Learning Objectives · PDF 第 16 页</a></p></details>

Transaction risk 针对金额和付款日已定的外币应收应付。Translation risk 是集团将外币子公司的净资产或报表换成本币时产生的汇兑变动，未必当期付现金。Economic risk 包括未来价格、销量和竞争力对汇率的长期敏感度，可能在尚无订单时存在。公司即使所有发票都开本币，也可能因竞争对手本币贬值而失去客户，故不能从开票币种排除经济风险。

<!-- reread-fmp-start -->

设子公司既有 100 万欧元净资产，集团另有下月 10 万欧元应收。欧元相对报告币每欧元下跌 0.05，在持仓不变、未套保的简化下，前者折算值少 5 万报告币，后者未来兑回少 0.5 万。客户还可能因竞争格局改变而取消后续订单，这项销量变化属于经营敞口，需另估数量，不能机械按 110 万欧元再计算一遍。

<!-- reread-fmp-end -->

<a id="detail-05"></a>

### LO 05 · 同一出口企业的三种敞口怎样分别管理？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Describe examples of transaction, translation, and economic risks and explain how to hedge these risks.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=16">GARP 2027 Learning Objectives · PDF 第 16 页</a></p></details>

应收 200 万美元的加拿大出口商可卖出对应日期的美元远期，锁定 CAD 回款。并表美国子公司时，净投资折算若影响集团权益，可在明确会计处理后考虑借入美元形成净投资对冲。长期产品被美元成本的竞争对手压价，则仅锁一张三个月远期覆盖不了未来销量；调整生产地点、采购币种或销售市场更直接。交易性和折算性对冲若由不同部门同时执行，应先净额统计，避免按同一美元收入重复下单。

<!-- beginner-fmp-start -->

<a id="beginner-05"></a>

假设三个月后必收 USD 200 万，协定卖出汇率 1.35 CAD/USD。若届时即期为 1.30，美元回款按市价只值 CAD 260 万，远期补 10 万；若即期为 1.40，市价值 280 万，远期损 10 万。两路均留 270 万加元。若本来是美国子公司账目折算、没有这笔实收美元，则照搬同一交割承诺可能需要额外筹美元，必须另行识别对冲对象。

<!-- beginner-fmp-end -->

<a id="detail-06"></a>

### LO 06 · 多货币期权怎样处理“哪一个订单会成交”？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Describe the rationale for multi-currency hedging using options.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=16">GARP 2027 Learning Objectives · PDF 第 16 页</a></p></details>

企业预计欧元或英镑订单可能成交，若全都卖远期、实际订单却被取消，会留下须交外币的裸头寸。买外币 put 可在订单落实且本币兑回不利时获得保护，订单落空时可卖掉或放弃，成本限于保费（作为买方）。若总收入相对稳定且可接受两币互相抵消，通过 basket option 按加权组合保护总收入，可省去逐币足额保护，但干系币种、金额或相关性和实际业务偏离会留下 basis risk。

<!-- reread-fmp-start -->

把两币种的收入分别换算成报告币。若相对各自基准一项少收 12 万，另一项多收 8 万，各币种各自保底的毛给付可为 12 万和 0；只给总收入设相同合计底线，篮子毛给付为 4 万。忽略保费时前者在此状态多付 8 万。比较报价前须看期权保护的是每笔应收还是合计金额，并确认币种权重。

<!-- reread-fmp-end -->

<a id="detail-07"></a>

### LO 07 · 为什么利率消息同一天可以引起相反的汇率反应？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Identify and explain the factors that determine exchange rates.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=16">GARP 2027 Learning Objectives · PDF 第 16 页</a></p></details>

货币购买力受通胀与贸易、储蓄投资、资本流动和生产率影响；短期资产价格还受相对利率、风险溢价、资金流动约束、政策干预及预期变化影响。意外加息若提高本币可得回报，可能吸引资金；若市场解读为对通胀或违约危险的紧急响应，本币也可能下跌。作答时说明冲击是意外还是已反映、影响预期实际收益还是风险溢价，不要把一个宏观变量写成机械方向规则。

<!-- beginner-fmp-start -->

<a id="beginner-07"></a>

假定消息公布前大家已预计加息 0.25 个百分点。实际正好加 0.25，即使报道写“加息”，交易者得到的新消息也很少；若同样背景下加 0.75，则意外部分是 0.50 个百分点。它可改变相对持币收益，也可能让人担心经济或信用风险。先分出意外成分，再判断哪种渠道主导，比只凭新闻动词判断本币方向更接近交易情境。

<!-- beginner-fmp-end -->

<a id="detail-08"></a>

### LO 08 · 同一次汇率变动，两币的百分比为什么不同？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Calculate and explain the effect of an appreciation/depreciation of one currency relative to another.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=16">GARP 2027 Learning Objectives · PDF 第 16 页</a></p></details>

从每欧元 1.20 美元变成 1.32，欧元相对美元涨 10.00%。美元以欧元计由 $1/1.20$ 变 $1/1.32$，变化为 $1.20/1.32-1=-9.09\%$。因为反向汇率取倒数，两组百分比的分母不同。若题目问美元购买固定数量欧元的成本上升多少，以原本的美元支出作分母。

<!-- beginner-fmp-start -->

<a id="beginner-08"></a>

涨价之前 USD 120 能买 EUR 100；涨到 1.32 后，同样 USD 120 只能买 $120/1.32=90.91$ 欧元，购买力约少 9.09%。反之，一个原本持 EUR 100 的人，其美元价值由 120 变为 132，增加 10%。写出“谁最初持有多少、最后按什么币衡量”，就能避免把两个变化率简单写成互为正负。

<!-- beginner-fmp-end -->

<a id="detail-09"></a>

### LO 09 · 购买力平价如何把两国的通胀放进同一比值？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Explain the purchasing power parity theorem and use this theorem to calculate the appreciation or depreciation of a foreign currency.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=16">GARP 2027 Learning Objectives · PDF 第 16 页</a></p></details>

以本币/外币为 $S$，相同商品篮子价格分别为 $P_d,P_f$。绝对 PPP 令 $S=P_d/P_f$；相对 PPP 比较两期价格增长，$S_1/S_0=(1+\pi_d)/(1+\pi_f)$。本国通胀 6%、外国 2%、初始汇率 1.50，预期汇率 $1.50(1.06)/1.02=1.5588$，外币升值 3.92%。运输、关税、不可贸易服务及不同消费篮子让短期汇率远离 PPP。

<!-- beginner-fmp-start -->

<a id="beginner-09"></a>

先把外币价格换成报告币。若同一篮子起初在国外为 100 外币、国内为 150 本币，则 $S_0=150/100=1.50$ 本币/外币。下一年国内价格升至 159、国外至 102，令两处篮子仍同价所需的汇率是 $159/102=1.55882$。方向也能先用文字判断，本国物价涨得更快，买一单位外币需要更多本币。若比较的是房租与理发等不能跨境运送的服务，偏离这个值没有可立即执行的无风险运输交易。

<!-- beginner-fmp-end -->

<a id="detail-10"></a>

### LO 10 · 名义利率高就一定有较高购买力收益吗？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Describe the relationship between nominal and real interest rates.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=16">GARP 2027 Learning Objectives · PDF 第 16 页</a></p></details>

若名义一年增长为 $1+i$，该年物价增长为 $1+\pi$，实际购买力增长为两者之比。名义 8%、实际通胀 5%，事后实际收益率 $1.08/1.05-1=2.857\%$。简单减法 3% 是一阶近似。事前比较则使用期望通胀并考虑通胀风险；已知名义收益不能预先锁定购买力。跨国比较还需统一持有期与风险。

<!-- beginner-fmp-start -->

<a id="beginner-10"></a>

设初始存款 100 元、生活篮子每个 10 元，今天可买 10 个。名义收益率 8% 使终值为 108 元，同时篮子涨 5% 到 10.50 元，期末只买得 $108/10.50=10.2857$ 个。多出的 0.2857 相对原来的 10 个即 2.857%；若通胀改为 10%，同样名义盈利仍可能造成购买力下降。

<!-- beginner-fmp-end -->

<a id="detail-11"></a>

### LO 11 · 从今天的 1 单位外币如何复制远期汇率？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Describe how a non-arbitrage assumption in the foreign exchange markets leads to the interest rate parity theorem and use this theorem to calculate forward foreign exchange rates.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=16">GARP 2027 Learning Objectives · PDF 第 16 页</a></p></details>

有两条锁定本币终值的路径。今天的 $S$ 单位本币投本币存款，得 $S(1+i_d)$；或兑换 1 外币、投外币存款，到期卖出 $1+i_f$ 外币远期，得 $F(1+i_f)$。在一期、同信用并可同价借贷时两者相等。若即期 1.25 本币/外币，本币利率 4%、外币 2%，$F=1.25(1.04)/1.02=1.27451$。交换报价方向时也要交换分子分母；存在借贷价差与融资限制时是套利带。

<!-- reread-fmp-start -->

若同一题可卖出一年远期 1.30 本币/外币，今天借 1.25 本币即期买 1 外币并投资。到期收 1.02 外币，以锁定价换回 1.326 本币，偿还 $1.25(1.04)=1.30$ 后余 0.026 本币。前提是借贷、双边报价和交割都能按这些价格完成。若 1.30 仅为做市商卖价，这个卖出远期的方向未必成交。

<!-- reread-fmp-end -->

<a id="detail-12"></a>

### LO 12 · Covered 与 uncovered 差在可锁定的哪一笔现金流？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Differentiate between covered and uncovered interest rate parity conditions.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=16">GARP 2027 Learning Objectives · PDF 第 16 页</a></p></details>

Covered interest parity 用可成交的远期价将未来外币本息锁成本币；所有现金流与利率若已锁，偏差可在交易成本范围外产生复制机会。Uncovered interest parity 用预期未来即期来比较回报，依赖预期和汇率风险溢价假设；真实现金流用届时未知即期换汇。融资低息币、投资高息币但不卖远期，是 carry trade，会受高息币贬值的尾部损失。事后赚取利差不能直接证明可执行的无风险套利。

<!-- reread-fmp-start -->

沿用 1.25 本币买 1 外币，外币存款到期为 1.02。若不卖远期而届时即期跌至 1.20，只换回 1.224 本币；同期限本币存款有 1.30，相差 −0.076。即使今天按预测得到两条路径期望回报相同，事后的支出或收益仍会因未锁汇而分开。

<!-- reread-fmp-end -->

[本章专题来源与版本](../07_Sources/FMP.md#fx) · [新增算例复核](../08_Quality_Checks/Deep-FMP.md)

## 读后检验

从“一美元”开始重建两条终值；把报价单位倒转再做一遍。分别指出哪一个平价依赖可执行交易、哪一个依赖价格或预期的经济假设。

[英文自测](../04_Practice/FMP-09.md) · [分主题来源与核验范围](../07_Sources/FMP.md)

<a id="objectives"></a>

## 英文 Learning Objectives

下列顺序号为本库自建。题目中的动词和范围可与[原件页码及完整映射](../00_Start_Here/Scope.md#fmp-09)逐项核对。

1. [基础讲解](#lo-01) · [精读 01](#detail-01) · Explain and describe the mechanics of spot quotes, forward quotes, and futures quotes in the foreign exchange markets; distinguish between bid and ask exchange rates.

2. [基础讲解](#lo-02) · [精读 02](#detail-02) · Calculate a bid-ask spread and explain why the bid-ask spread for spot quotes may be different from the bid-ask spread for forward quotes.

3. [基础讲解](#lo-03) · [精读 03](#detail-03) · Compare outright (forward) and swap transactions.

4. [基础讲解](#lo-04) · [精读 04](#detail-04) · Define, compare, and contrast transaction risk, translation risk, and economic risk.

5. [基础讲解](#lo-05) · [精读 05](#detail-05) · Describe examples of transaction, translation, and economic risks and explain how to hedge these risks.

6. [基础讲解](#lo-06) · [精读 06](#detail-06) · Describe the rationale for multi-currency hedging using options.

7. [基础讲解](#lo-07) · [精读 07](#detail-07) · Identify and explain the factors that determine exchange rates.

8. [基础讲解](#lo-08) · [精读 08](#detail-08) · Calculate and explain the effect of an appreciation/depreciation of one currency relative to another.

9. [基础讲解](#lo-09) · [精读 09](#detail-09) · Explain the purchasing power parity theorem and use this theorem to calculate the appreciation or depreciation of a foreign currency.

10. [基础讲解](#lo-10) · [精读 10](#detail-10) · Describe the relationship between nominal and real interest rates.

11. [基础讲解](#lo-11) · [精读 11](#detail-11) · Describe how a non-arbitrage assumption in the foreign exchange markets leads to the interest rate parity theorem and use this theorem to calculate forward foreign exchange rates.

12. [基础讲解](#lo-12) · [精读 12](#detail-12) · Differentiate between covered and uncovered interest rate parity conditions.

---

上一篇 [FMP-08 · Using Futures for Hedging](../02_Core_Readings/FMP-08.md)　｜　**下一篇** [FMP-10 · Pricing Financial Forwards and Futures](../02_Core_Readings/FMP-10.md)
