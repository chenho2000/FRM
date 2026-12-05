# FMP-19 · 国债期货：从净价到交割选择

<a id="read-nav"></a>

**官方 Reading [FMP–19]** · Interest Rate Futures · [英文 LO 与出处](#objectives)。分两次阅读时，第二次从[「谁是 cheapest-to-deliver」](#lo-05)接起。

**读完可做**　从报价得到含息交割成本，选最便宜可交割债券，并用金额久期配置期货。

**建议先修**　[FMP-07 · Futures Markets](../02_Core_Readings/FMP-07.md)、[VRM-12 · Applying Duration, Convexity, and DV01](../02_Core_Readings/VRM-12.md)

第 56 / 70 篇 · [总入口](../README.md) · [教学路线](../00_Start_Here/Route.md)

**分次精读**　[LO 01–03](#detail-01) · [LO 04–06](#detail-04) · [LO 07–09](#detail-07)。每组读完，可以从下一组接着读。

同一张国债期货往往允许交不同息票和期限的债券。空头在合格券中选择最划算的一只，才能解释期货对哪一个利率最敏感。先会[债券贴现和久期](FMP-16.md)。

## 第一段 · 报价转换与计息

<a id="lo-01"></a>
<a id="lo-02"></a>

### 日数和票据折价

利息按 $N r\delta$ 算，本金 $N$、年率 $r$、计息年分数 $\delta$。以非闰年 2 月 1 日到 3 月 1 日为例，实际 28 天，名义 100 万、年率 6%。货币市场常见 ACT/360 得 $1000000(0.06)(28/360)=4666.67$；ACT/365 Fixed 在若干英镑等市场使用，得 4602.74。30/360 常见于美国公司债，例中算 30 天，得 5000；月末规则按具体变体。美国附息国债可用实际天数占本半年度息票期的比例；假定完整息票期 181 天，得半年度息票 $30000(28/181)=4640.88$。实际/实际的其他变体不可互换。
美国 T-bill 的 bank discount rate 按面值、360 天年分母报价。面值 100，余 91 天，折价率 $d=4.8\%$，$P=100[1-0.048(91/360)]=98.7867$；买价作分母的投资收益率不同。

<a id="lo-03"></a>

### Clean 与 dirty

Clean price 是不含应计利息的报价，结算付 dirty = clean + accrued interest。每 100 面值年票率 4%、半年付一次，当前息票期 182 天，已过 60 天，应计 $2(60/182)=0.65934$。若净报价 $99\text{-}16$ 即 $99+16/32=99.5$，全价为 100.15934。债券买入、持有和交割各日须各用当日应计额。

## 第二段 · 空头怎样选券

<a id="lo-04"></a>

### 转换因子是统一交割尺度

Conversion factor（CF）近似为每 1 面值合格券用指定标准收益率定价的净价。美国国债期货的基准年率为 6%、半年复利，交易所另设期限取整和应计调整。简化实例恰在付息日，未到期整 10 年、息票 4%、半年付，不触发取整差异；每 100 面值标准价格 $2\sum_{k=1}^{20}1.03^{-k}+100/1.03^{20}=85.1225$，故 CF 约 0.8512。具体券/合约按公布合格清单和因子。交割发票每 100 面值 = 期货结算报价乘 CF 加交割日应计利息。[CME 因子计算规则](../07_Sources/FMP.md#treasury)

<a id="lo-05"></a>
<a id="lo-06"></a>

### 谁是 cheapest-to-deliver

交割时短方花全价购券，收到发票，两边应计相消；同一交割日的净取得成本为 $P_\mathrm{clean}-F\times CF$。设 $F=110$，甲净价 100、CF=0.90，净成本 1.00；乙净价 95、CF=0.86，净成本 0.40，乙更便宜。若今日预筹持券待未来交割，要计付息、再投资、融资与交割时点，比较 net basis 或 implied repo。一般市场收益率高于转换基准时，长久期低息票券相对容易成为 CTD；低于基准时倾向短久期高息票。曲线斜率、不同期限相对便宜程度、回购融资会改变实际赢家，必须逐券算。

<a id="lo-07"></a>

### 从现券复制理论期货报价

假定已知 CTD、交割日且融资确定，忽略交割选择权。若当前全价 104，交割前息票现值为 2，期间融资累积因子 1.02，交割日应计 1，CF=0.95，则交割时理论全价 $(104-2)1.02=104.04$；期货清洁报价为 $(104.04-1)/0.95=108.4632$。起点用全价才与真实资金占用匹配。融资随机或交割权显著时，这只是一种近似。

<a id="lo-08"></a>
<a id="lo-09"></a>

### 用 DV01 配手数，而非用面额

DV01 用收益率变动 1 bp 的美元变动绝对值计。固定收益组合为多头，每升 1 bp 约亏 4500 美元；每手期货对应的 CTD 现券 DV01=72 美元，CF=0.90，故期货 DV01 约 $72/0.90=80$ 美元/手，应卖 $4500/80=56.25$ 手，整手卖 56，余 20 美元/bp。一般手数 $N=D_PV_P/(D_FV_F)$（统一敏感度、价格单位和收益率尺度）。曲线非平移、CTD 切换、利差变动、凸性和整数舍入都会留下残余；大的非平行冲击应分期限测试。

<a id="deep-dive"></a>

## 从交割账单理解国债期货

<a id="detail-01"></a>

### LO 01 · 比较 ACT/360、ACT/365、Actual/Actual 和 30/360

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Identify the most commonly used day count conventions, describe the markets that each one is typically used in, and apply each to an interest calculation.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=18">GARP 2027 Learning Objectives · PDF 第 18 页</a></p></details>

以非闰年 4 月 1 日至 5 月 1 日、本金 100,000、单利年率 6% 为例，实际经过 30 天，ACT/360 利息 500.00，ACT/365 Fixed 493.15。30/360 把各月按规则标准化，本例同得 500；换成 2 月 1 日至 3 月 1 日，实际 28 天与标准 30 天分开。美元货币市场常见 ACT/360，部分英镑产品常用 ACT/365F，许多公司债使用某种 30/360。美国国债息票常按 Actual/Actual 的息票期方法，如已过 30 天、该半年 182 天、每百面值半年度息票 3，则应计 0.4945。Actual/Actual 与 30/360 均有变种，须按证券文件选规则。

<!-- reread-fmp-start -->

以同一本金和年率改取非闰年 2 月 1 日到 3 月 1 日，以起日含、止日不含的实际 28 天计。ACT/360 利息 $100000(.06)(28/360)=466.67$ 元；30/360 仍按 30 天得 500.00 元。报价“6%”在两个合同里相同，真正决定本期发票的是该期日数分数。

<!-- reread-fmp-end -->

<a id="detail-02"></a>

### LO 02 · 为什么 T-bill 银行贴现率不等于投资回报率？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Calculate the conversion of a discount rate to a price for a U.S. Treasury bill.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=18">GARP 2027 Learning Objectives · PDF 第 18 页</a></p></details>

若银行贴现报价 $d$ 按面值与 ACT/360，面值 100、余 120 天、报价 4.5%，折扣额 $100(.045)(120/360)=1.50$，净价 98.50。持到期实际赚 1.50，但初始投入 98.50，简单持有回报为 1.5228%，以 365 天简单年化为 4.6320%。转换次序是从贴现率先还原价格，再以价格作分母；折扣率分母直接用面值会压低相同时间尺度下的投资收益率。

<a id="beginner-02"></a>

国库券没有中途息票，买方今天付价格 $P$，到期只收面值 $M$。题干给的是银行贴现率，它先量“折扣占面值的比例”，再按 360 天把这个比例年化，即 $d=[(M-P)/M](360/t)$。反推今天要付 $P=M[1-d(t/360)]$。把例中的每百报价换成一张到期付 10,000 美元的券：今天付 9,850，到期赚 150。若同一张券只余 60 天且报价仍为 4.5%，折扣降为 75，价格升至 9,925。两笔到期都收 10,000；剩余时间短，按同一贴现报价能赚的美元金额也较少。

<a id="detail-03"></a>

### LO 03 · 交易台报价不含息，实际怎么付？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Differentiate between the clean and dirty price for a U.S. Treasury bond; calculate the accrued interest and dirty price on a U.S. Treasury bond.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=18">GARP 2027 Learning Objectives · PDF 第 18 页</a></p></details>

假设国债报价为 $101+16/32=101.5$，年息票 4%、半年一付、每百面值本期息票 2。距上次付息经过 61 天，当前息票期共 184 天，应计 $AI=2(61/184)=0.66304$，全价为 102.16304。持有面值 10 万，结算金额按“每百”再乘 1,000。除息/付息日前后应计重置，不能看到报价未变就断言旧持有人没有收到利息。日期、票息期与休假处理以合约为准。

<!-- reread-fmp-start -->

买方在下一付息日通常收整期 2 元息票，当前先付 0.66304 元应计，用来补偿前持有人已持有的 61 天。面值 10 万的全款约为 $1000[101.5+2(61/184)]=102163.04$ 元。换报价或计算收益时先确定使用净价还是全价；仅比较两个结算日的净价也会遗漏期间票息。

<!-- reread-fmp-end -->

<a id="detail-04"></a>

### LO 04 · Conversion factor 为什么通常不会恰为 1？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Explain and calculate a U.S. Treasury bond futures contract conversion factor.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=18">GARP 2027 Learning Objectives · PDF 第 18 页</a></p></details>

合格券的现金流不同，交易所用基准收益率给相应交割月份计算转换因子。简化设交割参考日恰是付息日、余下整 8 年，无期限取整或应计调整，标准 6% 名义年率、半年复利，票息 5%、面值 100。基准价格为 $2.5[1-(1.03)^{-16}]/.03+100(1.03)^{-16}=93.7194$，除 100 得 CF 0.9372。票息低于基准率故 CF 小于 1。此算例用于因子原理，真实合格性、月份取整和发布精度须以相应合约为准。

<a id="beginner-04"></a>

按每 100 美元面值看，5% 年票息表示一年付 5 美元，半年各付 2.50 美元；8 年共有 16 笔。将第 1 至第 16 期的 2.50 美元各除以对应的 $(1.03)^j$，再加第 16 期还本的现值。这串息票现值是等比数列，所以会出现 $[1-(1.03)^{-16}]/.03$。只把年票息改成 6%，每半年就付 3 美元，恰与 3% 半年贴现率匹配；同样计算得每百面值价格 100，转换因子正好是 1。原券每半年少付 0.50 美元，这 16 次差额的现值约为 6.28 美元，因而基准折算价格为 93.72。CF 用来把标准期货报价转换为特定券的交割价因子；算一笔现实交割款还须知道期货结算报价和应计利息。

<a id="detail-05"></a>

### LO 05 · 同日买券交割，怎样避免把应计利息计算两次？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Calculate the cost of delivering a bond into a Treasury bond futures contract.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=18">GARP 2027 Learning Objectives · PDF 第 18 页</a></p></details>

期货结算报价 $F=112$。券 A 的净价 98.70、CF .88、交割日应计 .60；购券付 99.30，交割发票收 $112(.88)+.60=99.16$，净成本 0.14。券 B 的净价 100、CF .89、应计 .30，净成本 0.32，若其他条件相同 A 较便宜。若今日先买券持到未来交割，今天与交割日应计不同，且期间有融资与票息，不能把本例的同日抵消照搬。

<a id="beginner-05"></a>

把自己放到卖出期货、现在必须交券的一方。要交 10 万美元面值的 A 券，本例中每百面值实际付 99.30 美元，就要付 $99.30(100000/100)=99{,}300$ 美元。对方按发票每百付 99.16，合计收回 99,160，自己贴 140 美元。同样改交 B 券要贴 320 美元，A 能少贴 180。之所以本题可以比较“净价减期货报价乘 CF”，是因为同一券的同日应计利息同时出现在购券全价与交割收入里，相减后消失。这个成本只比较此刻交哪张券；若要算整笔期货交易的总盈亏，还要计入此前逐日结算的现金。

<a id="detail-06"></a>

### LO 06 · 收益率水平和斜率怎样使 CTD 改变？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Describe the impact of the level and shape of the yield curve on the cheapest-to-deliver Treasury bond decision.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=18">GARP 2027 Learning Objectives · PDF 第 18 页</a></p></details>

转换因子固定按标准收益率衡量不同现金流。当实际市场收益率显著高于标准且近似平坦，长久期债价格相对其基准定价往往跌更多，低息长券更可能便宜；反之则短久期高息券常更有利。若长端特别昂贵、某券回购融资特别便宜，净成本排名又可能反转。检验方法为每只合格券计算含持有成本的净基差或 implied repo，并在平行、变陡、变平情景下重新排序，而不只看绝对现货报价。

<!-- reread-fmp-start -->

沿上例保持期货报价和 CF 不变，交割当日若长端收益率上升、令券 B 净价由 100 降至 99.60，A 仍为 98.70，则 B 的净交割成本 $99.60-112(.89)=-0.08$，低于 A 的 0.14，空方改选 B。此处是冻结其他输入的敏感性演示；实际期货报价和融资率也可能响应曲线变动。

<!-- reread-fmp-end -->

<a id="detail-07"></a>

### LO 07 · 用现货融资复制特定交割，如何推回期货报价？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Calculate the theoretical futures price for a Treasury bond futures contract.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=18">GARP 2027 Learning Objectives · PDF 第 18 页</a></p></details>

假设已知 CTD 和交割日、融资确定，现券今日全价 102.4，交割前息票现值 1.2，融资累积因子 1.015。则交割时净融资成本 $(102.4-1.2)(1.015)=102.7180$。发票全价要匹配这个成本，故若交割日应计 .45、CF .92，理论期货报价为 $[(102.4-1.2)1.015-.45]/.92=111.1609$。融资利率随机、存在交割时点选择或 CTD 能切换时，该固定券复制只是条件定价。

<a id="beginner-07"></a>

从同一交割日的两笔现金入手。空方今天买券、借钱持有，持有期间息票归自己，所以息票现值可以先抵减资金成本。到交割时，融资本息扣除这项收入后，每百面值需收回 102.718。对方的发票为 $F(0.92)+0.45$；令它等于 102.718，先扣应计再除以 CF，才得到报价 111.1609。检验方法是把报价乘回去再加应计。若屏幕上可按 112 卖出、其余条件完全不变，每百可收 $112(0.92)+0.45=103.49$，比复制成本多 0.772 美元。这里假定交割券和日期锁定、融资确定且忽略费用与逐日资金差异；真实合约的交割选择会改变这项比较。

<a id="detail-08"></a>

### LO 08 · 为什么手数配的是 dollar DV01？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Calculate the duration-based hedge ratio and create a duration-based hedging strategy using interest rate futures.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=19">GARP 2027 Learning Objectives · PDF 第 19 页</a></p></details>

为久期近似稳定的债券多头组合买入价格下跌保护，卖出期货。组合一基点敏感度 3,600 元/bp，单手对应 CTD 在合约面额下 DV01 为 60，CF .8，因此期货 DV01 约 $60/.8=75$ 元/bp，卖 48 手。利率升 3 bp 时组合近似亏 10,800，期货空头近似赚 10,800。若目标是保留原风险的一半，只卖 24 手。每手面额已反映在单手 DV01 内，不要再乘名义本金。

<!-- reread-fmp-start -->

冻结 CTD 与应计、融资变化，交割关系近似 $F=(P_{\rm CTD}-AI)/CF$。小幅移息时 $\Delta F\approx\Delta P_{\rm CTD}/CF$，所以每手 CTD 的 60 元/bp 要**除**以 .8。令组合损益与空期货收益在 1 bp 上抵消，即 $-3600+75N=0$。解得卖出 48 手，若换成债券空头需做相反方向。

<!-- reread-fmp-end -->

<a id="detail-09"></a>

### LO 09 · 某一天组合方向做对了，为何套保仍会亏？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Explain the limitations of using a duration-based hedging strategy.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=19">GARP 2027 Learning Objectives · PDF 第 19 页</a></p></details>

若企业债组合的久期对冲使用国债期货，它降的是国债基准风险，信用利差仍可能同时扩大。即使均是政府债，也可能因关键期限分布不同、曲线扭转、凸性差异、CTD 切换或整数取整而有损益。举例：基准利率不变、企业利差上升时，国债期货没有对应盈利。应把暴露分解到基准节点、信用和期权因子；每次重新估算 CTD、DV01 与持有期，并考虑逐日 VM 资金需求。

<!-- reread-fmp-start -->

设套保后剩余两年节点的带符号 DV01 为 +1,000 元/bp，十年节点为 −1,000 元/bp，约定损益为负的敏感度乘以利率变动。平行升 1 bp 时两个损益相抵；若两年升 2 bp、十年降 2 bp，组合约亏 $1000(2)+1000(2)=4000$ 元。标量净久期相同，不能保证对曲线扭转中性。

<!-- reread-fmp-end -->

[本章专题来源与版本](../07_Sources/FMP.md#treasury) · [新增算例复核](../08_Quality_Checks/Deep-FMP.md)

## 读后检验

按顺序抄一个现金流链：今天买券的全价，持有期息票，交割日全价，交割日应计，再除 CF。说明其中哪两项只在相同交割日选择 CTD 时恰好相消。

[英文自测](../04_Practice/FMP-19.md) · [分主题来源与核验范围](../07_Sources/FMP.md)

<a id="objectives"></a>

## 英文 Learning Objectives

下列顺序号为本库自建。题目中的动词和范围可与[原件页码及完整映射](../00_Start_Here/Scope.md#fmp-19)逐项核对。

1. [基础讲解](#lo-01) · [精读 01](#detail-01) · Identify the most commonly used day count conventions, describe the markets that each one is typically used in, and apply each to an interest calculation.

2. [基础讲解](#lo-02) · [精读 02](#detail-02) · Calculate the conversion of a discount rate to a price for a U.S. Treasury bill.

3. [基础讲解](#lo-03) · [精读 03](#detail-03) · Differentiate between the clean and dirty price for a U.S. Treasury bond; calculate the accrued interest and dirty price on a U.S. Treasury bond.

4. [基础讲解](#lo-04) · [精读 04](#detail-04) · Explain and calculate a U.S. Treasury bond futures contract conversion factor.

5. [基础讲解](#lo-05) · [精读 05](#detail-05) · Calculate the cost of delivering a bond into a Treasury bond futures contract.

6. [基础讲解](#lo-06) · [精读 06](#detail-06) · Describe the impact of the level and shape of the yield curve on the cheapest-to-deliver Treasury bond decision.

7. [基础讲解](#lo-07) · [精读 07](#detail-07) · Calculate the theoretical futures price for a Treasury bond futures contract.

8. [基础讲解](#lo-08) · [精读 08](#detail-08) · Calculate the duration-based hedge ratio and create a duration-based hedging strategy using interest rate futures.

9. [基础讲解](#lo-09) · [精读 09](#detail-09) · Explain the limitations of using a duration-based hedging strategy.

---

上一篇 [VRM-13 · Modeling Non-Parallel Term Structure Shifts and Hedging](../02_Core_Readings/VRM-13.md)　｜　**下一篇** [FMP-20 · Swaps](../02_Core_Readings/FMP-20.md)
