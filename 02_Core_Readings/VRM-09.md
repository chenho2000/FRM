# VRM-09 · 同一组现金流究竟值多少钱？

<a id="read-nav"></a>

**官方 Reading [VRM–9]** · Pricing Conventions, Discounting, and Arbitrage · [英文 LO 与出处](#objectives)。分两次阅读时，第二次从[「把一张付息债拆开，再拼回去」](#lo-04)接起。

**读完可做**　按同一币种与日期复制一组现金流，求折现、含息价格和可能的套利价差。

**建议先修**　[FMP-16 · Properties of Interest Rates](../02_Core_Readings/FMP-16.md)、[B-05 · 债券：从票息到价格](../01_Finance_Foundations/05.md)

第 51 / 70 篇 · [总入口](../README.md) · [教学路线](../00_Start_Here/Route.md)

**分次精读**　[LO 01–03](#detail-01) · [LO 04–07](#detail-04)。每组读完，可以从下一组接着读。

交易员看到同一货币、同一信用等级、同一天付款的证券报出不同价格。先把票面上的文字改写成按日期排列的现金流。[先修：折现](../01_Finance_Foundations/03.md) · [债券](../01_Finance_Foundations/05.md)

<a id="lo-01"></a>
<a id="lo-02"></a>
<a id="lo-03"></a>

## 贴现与同价法则


Discount factor $D(t,T)$（贴现因子）是 $t$ 日得到 $T$ 日确定一元的成本，无量纲。若 $D(0,1)=.96, D(0,2)=.91$，一、二年后分别收 5、105 元的现值 $5(.96)+105(.91)=100.35$ 元；当前 91 元按相同二年折现条件积累，为 $91/.91=100$ 元。不同期限分别用自己的因子。

Law of one price（同价法则）：可交易、相同币种、日期、状态及偿付优先级的现金流，在可同时买卖、相同融资条件且忽略摩擦下必须同价。上例若债券报 102 元，卖空债券收 102 元，同时花 100.35 元购买完全相同的零息现金流，初始净得 1.65 元；未来收到的款项逐笔付给空头出借者，净额零。若不能借券、存在信用或税务差异、买卖价差吞掉价差，就不能认定可执行套利。

<a id="lo-04"></a>
<a id="lo-05"></a>

## 把一张付息债拆开，再拼回去


普通美国固定本金 Treasury note/bond（中长期国债）每半年付一笔息，到期另付本金。STRIPS 将各笔支付分别变为只到期付一次的独立零息工具。P-STRIP 来源于本金，C-STRIP 来源于息票，即使同日到期，来源、标识与可替代性规则也可能不同。例：还有两年、年息 4%、面值 100 美元的半年付息国债有四笔 2 美元的息和最后一笔 100 美元的本金。还原定价时把到期同日的 2 和 100 都计入。

不必有全套零息券才可复制。若债 A 在一年付 100 后终止，债 B 在一年、二年付 4、104，目标为 5、105。设买 A、B 的数量为 $x,y$，先配最后一期 $104y=105$，再向前 $100x+4y=5$。故 $y=105/104=1.009615$、$x=(5-4y)/100=0.009615$。假设 A=96、B=4$(.96)+104(.91)=98.48$，组合成本回到 100.35 元。仅匹配总现金额或平均日期不能完成复制。

<a id="lo-06"></a>
<a id="lo-07"></a>

## 结算日不是付息日


Dirty price（全价）是实际结算价；clean price（净价）从全价扣去 accrued interest（应计利息）。付息期间内，买方给卖方补偿自上次付息起已累积的部分；下个付息日由登记持有人收整笔息。固定面值 100、年息 6%、半年付息，本期有 180 实际天、已过 60 天，按当期实际天数比例应计 $3(60/180)=1$ 元；净价 99.40 时全价 100.40。使用折现现金流的是全价；付息、除息及结算规则须匹配。

Day count（计息日数）解决“这一段占一年多少”。Actual/360 用实际天数除 360；Actual/365 Fixed 除 365；Actual/Actual 有多种版本，规则付息券常用本期实际天数相对于实际息票期长度；30/360 按约定把月份处理为 30 天，月底与二月在不同变体有特别规则。同样跨 90 个实际天，简单年率 4%、本金 100，ACT/360 利息 1，ACT/365F 则为 $100(.04)(90/365)=0.9863$。题目未写市场规则时需明确所用约定。

<a id="deep-dive"></a>

## 深读一 · 期限支付、套利与 STRIPS

<a id="detail-01"></a>

### LO 01 · 贴现函数不平坦时怎样把现金从一年搬到两年？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Define discount factor and calculate present and future values using a discount function.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=23">GARP 2027 Learning Objectives · PDF 第 23 页</a></p></details>

给定同币种无违约贴现因子 $D_1=.97,D_2=.90$，一年后 100 元的现值为 97，两年后与之等值的确定金额由 $FV D_2=97$ 得 107.78 元。两个未来时点间的无套利折现因子为 $D_2/D_1$。使用 $100/D_2$ 会把一年后的现金误当成今日现金；若现金有违约性或抵押折现基础不同，仍需先匹配风险和合同。

今天比较这两笔确定支付时，可由 97 元购买一年后付 100 的权利，也可用 97 元购买二年后付 $97/.90$ 的权利。故今天锁定的年一到年二增长率为 $.97/.90-1=7.78\%$。若投资者等到一年后才决定将现金以届时利率再投，实际终值可以更高或更低；题给曲线决定的是今天能锁定的交换条件。

<a id="detail-02"></a>

### LO 02 · 复制同一现金流为何能约束价格？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Define the “law of one price,” explain it using an arbitrage argument, and describe how it can be applied to bond pricing.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=23">GARP 2027 Learning Objectives · PDF 第 23 页</a></p></details>

若两份合约在所有日期、所有相关状态给出完全相同的现金流，买便宜、卖贵的组合可以今天收到价差，未来净支付为零。例：能按 99 买一份确定支付 105 的工具，同时按 100 卖出相同期限相同偿付优先级的复制包，今天留下 1。只有借券、融资、交易成本及税务允许实际锁住净收益才构成可执行套利。仅有相同名义面值或期望支付不够。

<a id="beginner-02"></a>

将确定收 105 的工具与一份风险债比较：同日后者有一半机会收 90、一半机会收 120，期望也为 105。若卖空确定工具、买风险债，到期在好状态余 15、坏状态缺 15；即使今天入账 1，也须筹钱应付坏状态。反过来，若能买入一个**逐状态**都付 105 的复制包，再卖出较贵的确定工具，到期余额在两个状态都是零。画好坏两列再选方向，可以避免把冒风险的价差买卖误称套利。

<a id="detail-03"></a>

### LO 03 · 怎样从一张债价表识别套利方向？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Identify arbitrage opportunities for fixed-income securities with certain cash flows.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=23">GARP 2027 Learning Objectives · PDF 第 23 页</a></p></details>

假定一年和两年零息债每百面值分别报 97、92，目标债第 1 年付 6、第 2 年付 106。复制成本 $.06(97)+1.06(92)=103.34$。若目标可卖出价为 105，复制包可买入成本等于该值，今天能锁 1.66；在两个支付日复制包的收款逐项覆盖空头付款。若 105 只是卖方要价、你无法按此卖出，观察到报价差不足以证明套利。

用正负号做三日净额表。目标债按 105 卖出、复制包按 103.34 买入，今天净收 1.66；一年后复制包收 6、支付空头所欠 6，净额零；二年后复制包收 106、支付 106，净额也为零。反过来，若目标债实际可按 102 买到，而复制包可按 103.34 卖出，需买债、卖复制包，今天净收 1.34。只有能成交的价差在两种方向都可能形成套利。

<a id="detail-04"></a>

### LO 04 · 拆票息会不会改变发行人的义务？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Identify the components of a U.S. Treasury coupon bond and compare the structure to Treasury STRIPS, including the difference between P-STRIPS and C-STRIPS.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=23">GARP 2027 Learning Objectives · PDF 第 23 页</a></p></details>

美国名义 coupon Treasury 中，付息日支付半年度息，最后还本金。拆分后，单次票息对应 C-STRIP，到期本金对应 P-STRIP；每张都是只有一次到期现金流的证券。十年剩余、半年付息有 20 张息票成分和 1 张本金成分。相同日到期的普通名义息票成分可具有可替代性；本金成分保留原券标识并关联再组成原债所需的本金。先看支付权利、到期日及可交割性，才能判断在组合中能否替代。[TreasuryDirect](https://www.treasurydirect.gov/marketable-securities/strips/)

若两年后最后一次付息，面值 100、半年度息票 2，该日有本金 100 与息票 2 两种来源。只买某日到期的一份面值 2 的 C-STRIP，当日只收 2；同时买对应面值 100 的 P-STRIP 才收足 102。能兑现相同货币金额与能否交回以重组某一特定原券，应分别核查。

## 深读二 · 构造复制包，核对结算款

<a id="detail-05"></a>

### LO 05 · 如何用两张有票息的债，复制第三张债？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Construct a replicating portfolio using multiple fixed-income securities to match the cash flows of a given fixed-income security.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=23">GARP 2027 Learning Objectives · PDF 第 23 页</a></p></details>

面值均取一单位，工具 A 在一年支付 102，此后无支付，现价 99；B 第一年付 4、第二年付 104，现价 96。目标第一年付 3、第二年付 106。先配最晚日期得 $b=106/104$，再倒推 $a=(3-4b)/102=-0.010558$。负号要求卖空少量 A；成本 $99a+96b=96.8009$。若卖空受限，此复制路径不可执行，仍可用现金流矩阵辨认缺少的融资工具。

先按第二年确定数量 $b=1.01923$，买这些 B 会在第一年收到约 4.0769，超过目标 3。于是借入并卖空少量 A，以未来第一年的偿款抵掉多余的约 1.0769；第二年 A 已到期，不再干扰终点匹配。若误把 $a$ 取正，第二年仍能对上，第一年却超收，组合便无法按原现金流称为复制。

<a id="detail-06"></a>

### LO 06 · 为什么某日买债的付款额会高于报价？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Differentiate between “clean” and “dirty” bond pricing and explain the implications of accrued interest with respect to bond pricing.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=23">GARP 2027 Learning Objectives · PDF 第 23 页</a></p></details>

每百面值半年票息为 2，已过 60 天、完整票息期 180 天，按该期实际天数比例累计的应计利息为 $2(60/180)=0.6667$。净价 99.20 时，全价即结算款为 99.8667。收息日除息后，应计回到零，全价相应扣除付出的票息；持有人的“债券加收息”财富并非凭空减少。跨付息日算持有收益必须用全价及实际票息，单看净价差会丢现金流。

<a id="beginner-06"></a>

现在按全价 99.8667 元买入每百面值的债，至下次付息日领到全张票息 2 元，并在付息后按净价 99.20 元卖出，此刻应计已归零、净价等于全价。忽略税费，实际利润为 $2+99.20-(99.20+2\times60/180)=1.3333$ 元。买卖净价相同也能有正利润；完整的 2 元中，有约 0.6667 元在当初买入时已补给前持有人。不能再将整张票息既记作收益，又把全部应计当作另一笔收入。

<a id="detail-07"></a>

### LO 07 · ACT/360、ACT/365 与 30/360 是在改分子还是分母？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Describe the common day-count conventions used to calculate interest on a fixed-income security.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=23">GARP 2027 Learning Objectives · PDF 第 23 页</a></p></details>

名义本金 100,000、年简单利率 6%，若实际走过 31 天，ACT/360 利息 516.67，ACT/365 Fixed 为 509.59。30/360 把开始和结束日期按合同具体规则映成每月 30 天，它改变的是计数方式，不能只把分母从 365 换成 360。Actual/Actual 还需指明采用付息期比例还是按不同历年天数拆分。给定实际日期、币种与合同类型后才能确定适用规则。

取非闰年 7 月 1 日至 8 月 1 日，实际 31 天，常见 30/360 的两日期均非月末，计作 30 天。本金 10 万、年息 6% 时该法给 $100000(.06)(30/360)=500$ 元。若改成半年付息债，本期从 7 月 1 日到次年 1 月 1 日共 184 天，息票期式 Actual/Actual 应计为 $3000(31/184)=505.43$ 元。分母换成 184 是因为分子对照的是这一笔半年度票息。

## 合上讲义后

把报价还原成实际结算金额，再逐期列两个组合的支付向量。日期、单位、信用或交割条件任一项不同都要解释。

[本章练习](../04_Practice/VRM-09.md) · [本区来源与核验边界](../07_Sources/VRM.md)

<a id="objectives"></a>

## 英文 Learning Objectives

下列顺序号为本库自建。题目中的动词和范围可与[原件页码及完整映射](../00_Start_Here/Scope.md#vrm-09)逐项核对。

1. [基础讲解](#lo-01) · [精读 01](#detail-01) · Define discount factor and calculate present and future values using a discount function.

2. [基础讲解](#lo-02) · [精读 02](#detail-02) · Define the “law of one price,” explain it using an arbitrage argument, and describe how it can be applied to bond pricing.

3. [基础讲解](#lo-03) · [精读 03](#detail-03) · Identify arbitrage opportunities for fixed-income securities with certain cash flows.

4. [基础讲解](#lo-04) · [精读 04](#detail-04) · Identify the components of a U.S. Treasury coupon bond and compare the structure to Treasury STRIPS, including the difference between P-STRIPS and C-STRIPS.

5. [基础讲解](#lo-05) · [精读 05](#detail-05) · Construct a replicating portfolio using multiple fixed-income securities to match the cash flows of a given fixed-income security.

6. [基础讲解](#lo-06) · [精读 06](#detail-06) · Differentiate between “clean” and “dirty” bond pricing and explain the implications of accrued interest with respect to bond pricing.

7. [基础讲解](#lo-07) · [精读 07](#detail-07) · Describe the common day-count conventions used to calculate interest on a fixed-income security.

---

上一篇 [FMP-18 · Mortgages and Mortgage-Backed Securities](../02_Core_Readings/FMP-18.md)　｜　**下一篇** [VRM-10 · Interest Rates](../02_Core_Readings/VRM-10.md)
