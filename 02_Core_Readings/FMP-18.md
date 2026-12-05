# FMP-18 · 把一池按揭的提前还款变成可估值现金流

<a id="read-nav"></a>

**官方 Reading [FMP–18]** · Mortgages and Mortgage-Backed Securities · [英文 LO 与出处](#objectives)。分两次阅读时，第二次从[「现金流分档的风险归属」](#lo-06)接起。

**读完可做**　拆分月供的利息与本金，用 WAC、WAM、SMM 和 CPR 刻画贷款池与提前偿付。

**建议先修**　[FMP-17 · Corporate Bonds](../02_Core_Readings/FMP-17.md)、[FMP-16 · Properties of Interest Rates](../02_Core_Readings/FMP-16.md)

第 50 / 70 篇 · [总入口](../README.md) · [教学路线](../00_Start_Here/Route.md)

**分次精读**　[LO 01–03](#detail-01) · [LO 04–06](#detail-04) · [LO 07–10](#detail-07)。每组读完，可以从下一组接着读。

买按揭证券的人无法决定借款人下月会不会卖房或再融资。与普通债券相比，最关键的变化是本金归还日期本身依赖市场利率和借款人行为。

## 第一段 · 从一户家庭到一个池

<a id="lo-01"></a>
<a id="lo-02"></a>

### 月供中的利息与本金在变化

Fixed-rate mortgage 锁定票率，adjustable-rate mortgage 随基准重设并可有调整上限；interest-only 在指定期间只付息，balloon 到期留有大笔本金，amortizing 按计划摊还。固定利率等额月供取本金 $B$、月率 $i$、剩余月数 $n$，由年金现值解得 $A=Bi/[1-(1+i)^{-n}]$。贷款 100,000，名义年率 6% 按月计息，360 月，$i=0.005$，月末还 599.55；首月利息 $100000(0.005)=500$，其余 99.55 还本，期末余额 99,900.45。第二月先按新余额计息。不能将 6% 当作月率。

<a id="lo-03"></a>
<a id="lo-05"></a>

### 谁保、谁收钱、何时知道是哪一池

发起人形成贷款，按合格条件组成 pool，证券化载体发行 pass-through（将收取的本金利息转付给投资者）；servicer 代收月供，扣服务费和适用保证费。美国 agency MBS 的担保依机构与项目而异，信用增级仍保留利率、提前还款与价格风险。Specified pool 在交易时指定具体池；TBA（to-be-announced）先商定发行/担保机构、期限、票率、面额、价格及结算日期等标准条件，之后才指定合格池。可替代交付集中流动性，但买方承担被交付池质量与预付特征的不确定性。[纽约联储 TBA 研究](../07_Sources/FMP.md#mbs)

<a id="lo-04"></a>

### Pool 指标先选择权重与分母

按当前本金加权。余额为 60 和 40（百万元）的贷款组，票率 6%、4%，剩余 240、120 月，则 WAC（加权平均票率）$=0.6(6\%)+0.4(4\%)=5.2\%$，WAM（加权平均期限）$=192$ 月。另设本月初本金 100，计划还本 1，非计划还本 0.99，则 SMM（单月提前偿还比例）$=0.99/(100-1)=1\%$。假定每月速度相同，年化 CPR $=1-(1-\mathrm{SMM})^{12}=11.3615\%$；仅乘 12 会忽略可被继续偿还的本金逐渐减少。

## 第二段 · 同一批房贷如何产生不同证券

<a id="lo-06"></a>

### 现金流分档的风险归属

CMO（抵押贷款担保债券）按合同把同一抵押池的本金和利息重分配给不同 tranche（分档）。Sequential-pay 让前档先收本金；计划摊还档可在约定预付速度区间内由支持档吸收变化。IO（interest-only strip）只分到未还本金产生的利息，提前还快则利息基础消失；PO（principal-only strip）只分本金，早收往往提高现值。WAC 是借款人票率，传给投资者的 pass-through coupon 通常扣费后较低。

<a id="lo-07"></a>

### Dollar roll 的近远月差价在补偿什么

原持有人近月卖 TBA、同时买回同规格远月 TBA，可能收回不同池。Drop 为近价减远价；其好处要与放弃的期间本息、筹资或再投资利息及换池价值比较。简化例按同一 100 面值、当月无还本、两次结算间利息按期末计：近卖 102，所得可赚 0.30；一月后买回价 101，期间若持有可收息 0.55。滚动相对持有的增益 $102-101+0.30-0.55=0.75$。实际本金下降时要按余额、票息、应计和归还的本金重算远月规模与现金流。

<a id="lo-08"></a>
<a id="lo-09"></a>
<a id="lo-10"></a>

### 从提前还款模型到 OAS

借款人保留提前还款权。利率下降可能刺激 refinancing，搬家出售导致 turnover；defaults 可引起担保支付或处置后本金返回，金额和时间依项目；curtailments 是自愿部分提前还款。借款人资质、季节、贷款年龄和已多次经历降息后的 burnout 会改变速度。降息时早还压低上涨空间，升息时晚还延长久期。
Monte Carlo 估值先用与市场曲线一致的风险中性利率模型生成路径，在每条路径按预付模型更新月供、余额、手续费与投资者现金流 $CF_{j,t}$，用该路径贴现因子 $D_j(0,t)$ 折现再平均。OAS（option-adjusted spread）是在考虑内含预付权后令模型价格匹配市价的常数利差 $s$，使用连续利差时满足 $P_{\rm market}=M^{-1}\sum_j\sum_t CF_{j,t}D_j(0,t)e^{-st}$。可统一口径比较相近产品；输入利率波动、预付行为和曲线都会改变解，OAS 也包含流动性等补偿，不能读作纯违约概率。

<a id="deep-dive"></a>

## 先摸清贷款的本金路径，再给证券定价

<a id="detail-01"></a>

### LO 01 · 什么样的住房贷款会改变付款金额，什么样只改变本金路径？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Describe the various types of residential mortgage products.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=18">GARP 2027 Learning Objectives · PDF 第 18 页</a></p></details>

Level-payment fixed-rate mortgage 固定利率、期限和规则化月供；adjustable-rate mortgage 按指数和利差重设，可能有首次/周期/终身调整上限。Interest-only 期间只付利息，本金未下降，转为摊还时月供会跃升；balloon 允许到期一次偿还大额剩余本金。负摊还产品甚至可令未付利息并入本金。分类时同时列“利率固定吗”“当期月供覆盖利息吗”“到期还剩本金吗”，可看出低初始月供怎样转为重定价或再融资风险。

<!-- reread-fmp-start -->

同为本金 10 万元，月利率 0.5%，本月利息为 500 元。不计费用，月付 700 后未偿本金变 99,800；只付 500 时本金仍为 100,000；若合同允许仅付 300 并资本化欠息，则本金反升至 100,200。是否固定利率是另一个合同问题，单看“月供低”并不能判断本金是否在还。

<!-- reread-fmp-end -->

<a id="detail-02"></a>

### LO 02 · 为什么同额月供中首月本金比较少？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Calculate a fixed-rate mortgage payment and its principal and interest components.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=18">GARP 2027 Learning Objectives · PDF 第 18 页</a></p></details>

本金 120,000 元，5 年、60 期、月末付、名义年率 6% 按月复利，月率 $i=.005$。把每个月供 $A$ 的现值加到贷款本金，等比数列得 $A=120000i/[1-(1+i)^{-60}]=2{,}319.94$。首月利息 600 元，归本 1,719.94；还款后余额 118,280.06。第二月利息按新余额计算为 591.40，故同额月供中归本增加。提前还款、费用和月中计息均需另行处理。

<!-- reread-fmp-start -->

如果不记年金公式，也可由余额推回。设 $B_0=120000$，则 $B_t=B_{t-1}(1+i)-A$。不断展开并要求最后 $B_{60}=0$，得到 $120000(1+i)^{60}=A[(1+i)^{60}-1]/i$。每期先按**期初剩余本金**生息，再扣固定月供，所以即使现金支出相同，利息与本金的比例也每月改变。

<!-- reread-fmp-end -->

<a id="detail-03"></a>

### LO 03 · 贷款如何变成 pass-through，卖 TBA 时已选好贷款了吗？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Summarize the securitization process of mortgage-backed securities (MBS), particularly the formation of mortgage pools, including specific pools and to-be-announced (TBAs).</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=18">GARP 2027 Learning Objectives · PDF 第 18 页</a></p></details>

放贷人先按条件发放和汇集贷款，按池标准把贷款转给信托或合格发行结构。服务机构收取借款人本息、处理服务和担保等扣费，再将按比例的现金流分配给 MBS 投资者。Specific/specified pool 交易锁定池标识及贷款特征；TBA（to-be-announced）成交时只约定担保机构、票息、到期类别、价格、面值和结算月份等标准项，具体合格池按规则在后续分配。交付方的选择权意味着特定池的预付特征可能单独产生价格差。

<a id="beginner-03"></a>

设有 A、B 两个按揭池，都满足同一 TBA 的交付条件，但 A 池借款人预计迁居较快，可能更早还本金。选特定池 A 成交，投资者买到的就是 A 的偿还路径；签只写标准交割条件的 TBA，则此刻尚未指定 A，卖方可以按合约规则交符合条件的 A 或 B。即便同票息、同面值，买方在两份合约里锁住的信息也不同。借款人仍把月付款交给服务机构，投资者持有的是池子分配的权益；更换交割池并不把投资者变成每户家庭的直接收账人。

<a id="detail-04"></a>

### LO 04 · 已约定归本后，为什么要从剩余本金算 SMM？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Calculate the weighted average coupon, weighted average maturity, single monthly mortality rate (SMM), and conditional prepayment rate (CPR) for a mortgage pool.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=18">GARP 2027 Learning Objectives · PDF 第 18 页</a></p></details>

池中两贷款余额 60、40 百万，年合同票息 5%、7%，剩余期限 120、240 月。按当前余额权重 $WAC=.6(5\%)+.4(7\%)=5.80\%$，$WAM=.6(120)+.4(240)=168.0$ 月。下月初本金为 100 百万，正常月供中归本 1 百万，额外提前偿还 0.99 百万，$SMM=.99/(100-1)=1\%$。若每月保持同一条件提前率，年 $CPR=1-(1-SMM)^{12}=11.362\%$。12% 是一阶近似，重复相加忽略本金每月已缩小。

<!-- reread-fmp-start -->

若给年 CPR 为 6%，先取一年保持未提前偿还的比例 .94，再求等效每月存续 $1-SMM=.94^{1/12}$，得 $SMM=0.5143\%$。若某月期初 100 万、计划还本 1 万，则该期自愿提前本金估计为 $99(0.005143\ldots)\approx0.5092$ 万。若直接把全年 6% 乘全部本金，等于把整年的发生率拿来预测一个月。

<!-- reread-fmp-end -->

<a id="detail-05"></a>

### LO 05 · 买方下单后，哪些现金流还不能由票息一项决定？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Describe the process of trading pass-through agency MBS.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=18">GARP 2027 Learning Objectives · PDF 第 18 页</a></p></details>

Agency pass-through 的交易可按 TBA 或 specific pool。确认价格按每百当前面值、适用 pool factor（剩余本金占原始本金比例）和交割日应计处理。本例原始面值 100 万，factor .80，每百净价 102，无应计时结算款为 816,000 元。随后收到的投资者现金流包括净息、约定归本和额外提前归本；保证安排、付款延迟和服务费依发行项目。信用保障可降低特定违约损失，无法固定本金何时返还。

<a id="beginner-05"></a>

把结算单拆成“还有多少本金”和“每元未偿本金多少钱”。$1{,}000{,}000(0.80)=800{,}000$ 元是当前本金；每百报 102，即每 1 元当前本金付 1.02 元，因此全批按净价付 $800{,}000(1.02)=816{,}000$ 元。只把 factor 改为 0.75，同时假定同样按每百 102 报价且无应计利息，结算额就成 765,000 元。少付 51,000 元是因为购入的未偿本金更少，不能由此断定每百元证券跌价。已还掉的本金以后也不再为新持有人产生票息。

<a id="detail-06"></a>

### LO 06 · 同一笔提前偿还为什么常令 IO 受损、PO 受益？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Explain the mechanics of different types of agency MBS products, including collateralized mortgage obligations (CMOs), interest-only securities (IOs), and principal-only securities (POs).</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=18">GARP 2027 Learning Objectives · PDF 第 18 页</a></p></details>

银行将池现金流分拆：IO（interest-only）持有人收利息，其计息基数是未偿本金；PO（principal-only）收本金，常以折价买入。若预计本可再生息一年的 10 万本金现在提前归还，IO 失去该部分后续利息，PO 提早拿钱，现值通常上升。CMO（collateralized mortgage obligation）则按结构规定分层分配本金与利息；顺序偿还结构先还优先本金档，后档承担更多延长风险。情景判断要把每一笔提前还款实际分配到哪一档写清，保障本金不等于保障各档到期日。

<!-- reread-fmp-start -->

若一笔 10 万元的贷款原可再收一年 5% 利息，现在立即偿清，简化下 IO 未来少收 5,000 元，PO 提前收到 10 万元。在一只顺序偿还 CMO 中，若优先档还剩 6 万本金，则该 10 万先还 A 档 6 万，剩余 4 万才流向下一档。这三个安排分别切分利息与本金，或规定本金先后次序；分配并没有创造额外本金。

<!-- reread-fmp-end -->

<a id="detail-07"></a>

### LO 07 · Dollar roll 的 drop 是否足以补偿放弃的本息？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Describe a dollar roll transaction and how to value a dollar roll.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=18">GARP 2027 Learning Objectives · PDF 第 18 页</a></p></details>

持有人卖近月 TBA、买下月相似合格池，常可取回类似而非同一池。精确比较要把较早结算所得滚到同一日，扣除回购成本、与替代持券策略相比错过的期间现金流，并处理本金 factor 和质量选择。简化例：同口径每百面值，近端卖 101.00、远端买 100.60、期间无本金摊还；近端款在外赚 0.20，原持有可得息 0.55。滚动相对持有增益 $(101-100.60)+.20-.55=0.05$。因此 drop 0.40 不是净赚 0.40，质较差交付或快速预付可进一步改变结果。

<a id="beginner-07"></a>

在本例无本金摊还且假设远端交回经济上可比证券。卖近买远者到远端日重新持有证券，并有 $101.00+0.20-100.60=0.60$ 元现金；始终持有者保有证券并获得 0.55 元。同日、同证券状态下，滚动多得 0.05 元。若只把错过的息款改成 0.70，买卖价差仍为 0.40，滚动却少得 $0.60-0.70=-0.10$ 元。由“卖买价差＋融资收益＝放弃的期间收款”可得原题盈亏平衡 drop 为 $0.55-0.20=0.35$ 元/每百；只盯第一笔卖价会漏掉退出持有期间的现金机会成本。

<a id="detail-08"></a>

### LO 08 · 提前偿还模型的四类渠道怎样区分？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Describe the mortgage prepayment option and factors that affect it; explain prepayment modeling and its four components: refinancing, turnover, defaults, and curtailments.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=18">GARP 2027 Learning Objectives · PDF 第 18 页</a></p></details>

Refinancing：当替代贷款利率显著较低、节省现值超过交易成本且借款人符合授信条件，旧贷款可能被全额替换。Turnover：搬家或卖房导致还清，不一定与市场利率同向。Default：违约处置、担保项目买回等可使池端提前退出本金，时间与金额依条款；curtailment 是未结清贷款的额外部分归本。长期已享有再融资机会但仍留池者可能对今后降息反应较弱（burnout）。用同一 CPR 对所有地区与贷款年龄可能忽略客户选择及贷款历史。

<a id="beginner-08"></a>

看同一笔剩余 100 万元的贷款。若利率下降，借款人改借便宜的新贷还清旧贷，旧池由 refinancing 一次退出 100 万；若利率不变而借款人为搬家卖房并清偿，也会一次退出 100 万，此时模型要捕捉的是 turnover。若仍住原房，只用奖金额外归还 2 万、暂不计正常摊还，旧贷款余 98 万且合同继续，这是 curtailment。若借款人失去收入拖欠，则处理及本金回收日期、金额取决于担保、垫款或处置安排；不能把“发生违约”直接填成“当天自愿全额预还”。投资者要据此判断可再投资本金**何时、以多少金额**到手。

<a id="detail-09"></a>

### LO 09 · 为什么利率路径必须同时进入贴现与预付？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Describe the steps in valuing an MBS using Monte Carlo simulation.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=18">GARP 2027 Learning Objectives · PDF 第 18 页</a></p></details>

在风险中性模型中生成许多与初始曲线一致的利率路径，逐月得到各路径的再融资诱因、预付与剩余本金；先形成该路径的投资者现金流，再乘同一路径的折现因子并求和，最后取路径平均。简单的两路径同概率示例：一年后现金分别为 104、96，贴现因子 .98、.92，则估值为 95.120。将平均现金 100 乘平均贴现因子 .95 会得 95，遗漏现金流与折现因子的共同变化。完整 MBS 还须处理支付日、服务费和模型抽样误差。

<!-- reread-fmp-start -->

上述两条路径分别贡献 $104(.98)=101.92$ 与 $96(.92)=88.32$，均值为 95.12。若固定预付模型，多模拟若干独立路径可缩小抽样标准误；若模型漏掉了再融资准入门槛，增加路径只会更精确地计算错误的现金流。可用留出时期的实际还款速度另作模型检查。

<!-- reread-fmp-end -->

<a id="detail-10"></a>

### LO 10 · OAS 怎样从一个价格反解，何时不能直接横比？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Define Option Adjusted Spread (OAS) and explain its uses and challenges.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=18">GARP 2027 Learning Objectives · PDF 第 18 页</a></p></details>

先按给定利率及预付模型得每路径 $CF_{j,t},D_{j,t}$，再对每笔增加同一连续贴现利差 $s$，求解 $\text{price}=\operatorname{mean}_j\sum_t CF_{j,t}D_{j,t}e^{-st}$。若所有示意现金均在一年后、$s=0$ 时模型价 101、市价 100，解得 $s=\ln(101/100)=99.50$ bp。更大 $s$ 会压低正现金流现值。改变利率波动、客户预付、基础曲线或担保假设会改变 OAS；两只券的 OAS 只有在一致模型和口径上才有可比性。

<!-- reread-fmp-start -->

若粗略假设所有业主都按原计划还款，由一条固定现金流序列求出的静态贴现利差通常称 Z-spread。OAS 的现金流可随每条利率路径改变。两者从同一市场价格反解，输入却不同；故前者与后者的差只有在一致的曲线及模型约定下，才有作为嵌入式期权影响的解释。

<!-- reread-fmp-end -->

[本章专题来源与版本](../07_Sources/FMP.md#mbs) · [新增算例复核](../08_Quality_Checks/Deep-FMP.md)

## 读后检验

先算一个借款人的剩余本金，再把贷款合成池；画出相同一笔提前还本对 IO 和 PO 的相反影响。若换了预付模型，说明 OAS 为何可能跟着变。

[英文自测](../04_Practice/FMP-18.md) · [分主题来源与核验范围](../07_Sources/FMP.md)

<a id="objectives"></a>

## 英文 Learning Objectives

下列顺序号为本库自建。题目中的动词和范围可与[原件页码及完整映射](../00_Start_Here/Scope.md#fmp-18)逐项核对。

1. [基础讲解](#lo-01) · [精读 01](#detail-01) · Describe the various types of residential mortgage products.

2. [基础讲解](#lo-02) · [精读 02](#detail-02) · Calculate a fixed-rate mortgage payment and its principal and interest components.

3. [基础讲解](#lo-03) · [精读 03](#detail-03) · Summarize the securitization process of mortgage-backed securities (MBS), particularly the formation of mortgage pools, including specific pools and to-be-announced (TBAs).

4. [基础讲解](#lo-04) · [精读 04](#detail-04) · Calculate the weighted average coupon, weighted average maturity, single monthly mortality rate (SMM), and conditional prepayment rate (CPR) for a mortgage pool.

5. [基础讲解](#lo-05) · [精读 05](#detail-05) · Describe the process of trading pass-through agency MBS.

6. [基础讲解](#lo-06) · [精读 06](#detail-06) · Explain the mechanics of different types of agency MBS products, including collateralized mortgage obligations (CMOs), interest-only securities (IOs), and principal-only securities (POs).

7. [基础讲解](#lo-07) · [精读 07](#detail-07) · Describe a dollar roll transaction and how to value a dollar roll.

8. [基础讲解](#lo-08) · [精读 08](#detail-08) · Describe the mortgage prepayment option and factors that affect it; explain prepayment modeling and its four components: refinancing, turnover, defaults, and curtailments.

9. [基础讲解](#lo-09) · [精读 09](#detail-09) · Describe the steps in valuing an MBS using Monte Carlo simulation.

10. [基础讲解](#lo-10) · [精读 10](#detail-10) · Define Option Adjusted Spread (OAS) and explain its uses and challenges.

---

上一篇 [FMP-17 · Corporate Bonds](../02_Core_Readings/FMP-17.md)　｜　**下一篇** [VRM-09 · Pricing Conventions, Discounting, and Arbitrage](../02_Core_Readings/VRM-09.md)
