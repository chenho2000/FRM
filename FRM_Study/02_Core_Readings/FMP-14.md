# FMP-14 · 用到期图读懂期权组合

<a id="read-nav"></a>

**官方 Reading [FMP–14]** · Trading Strategies · [英文 LO 与出处](#objectives)

**读完可做**　逐腿画多腿期权的到期损益，定位拐点、限损和盈亏平衡位置。

**建议先修**　[FMP-13 · Properties of Options](../02_Core_Readings/FMP-13.md)

第 46 / 70 篇 · [总入口](../README.md) · [教学路线](../00_Start_Here/Route.md)

**分次精读**　[LO 01–04](#detail-01)。每组读完，可以从下一组接着读。

同一份 call 放在持股者手里，可以改变一段收益曲线；放在多腿组合中，可以精确限制风险区间。对每一腿先独立算 payoff，再合计权利金。记 $x^+=\max(x,0)$，以下每份对应一股、忽略利息与费用。

<a id="lo-01"></a>

### 持股者要增收，还是设置底价

Covered call 买股并卖 call，终值 $S_T-(S_T-K)^+=\min(S_T,K)$；收保费换取上方封顶，股票大跌仍受损。Protective put 买股与 put，终值 $S_T+(K-S_T)^+=\max(S_T,K)$；付保费购买下限。股价初值 100、$K=100$，call 收 6、put 付 5；若终价 80，前者总利润 $80-100+6=-14$，后者 $100-100-5=-5$；若终价 125，两者分别 +6、+20。[OIC 保护性看跌](../07_Sources/FMP.md#option)

<a id="lo-02"></a>

### Principal protected note 如何留出期权预算

到期承诺本金 100 的 principal protected note（本金保护票据），可用到期还本的零息债加 call 实现：$D=0.95$，留 95 买债，余 5 购期权；一份 call 价 10 则可买半份，终值 $100+0.5(S_T-K)^+$。需要正预算、期权价格可负担及本金承诺方能偿付；提前卖出没有到期面值保证。若折现因子大于 1，原预算下连完整固定还本腿都难筹足。

<a id="lo-03"></a>

### Spread 把增长限制在哪一段

Bull call spread 买低 $K_1$ call、卖同到期高 $K_2$ call，payoff $=(S_T-K_1)^+-(S_T-K_2)^+$。$K_1=90,K_2=110$，保费 14、5，净付 9。终价 80、100、125 时 payoff 为 0、10、20，利润 −9、1、11；$K_1$ 以下两腿都无价值，$K_2$ 上方多空斜率相抵。Bear put spread 买高执行价 put、卖低执行价 put，受益于有限下跌。若买 $K=110$、卖 $K=90$ 的 put，终价 80、100、125 的 payoff 依次为 20、10、0，与前述 bull call 的三个 payoff 各自相加均为 20。Butterfly 对等距 $90,100,110$ 的 call 取 $+1,-2,+1$；终价 95、100、115 分别得 5、10、0，押中间区间。Box 为同一执行价对的 bull call spread 加 bear put spread，欧式同到期时固定付宽度 20，价格应为 $20D$。Calendar spread 用同执行价不同到期合约，近腿到期时远腿还有时间价值，不能仅据当时内在价值算双腿收益；diagonal 同时改变执行价和到期日。

<a id="lo-04"></a>

### Combination 把方向预测变成波动预测

Long straddle 同 $K$ 买 call 和 put，payoff $=|S_T-K|$；$K=100$，合计保费 11，盈亏平衡点 89、111。Long strangle 买低执行价 put 和高执行价 call，较便宜但中间更宽的区间都无到期支付。Strip 买一 call 两 put，加重下跌；strap 买两 call 一 put，加重上涨。卖出这些组合的收益有限却承担尾部损失；确认保证金和能否持续持有。画组合时，按执行价排序，在每个拐点左右各代一个价格即可检查斜率。

<a id="deep-dive"></a>

## 拆开多腿组合再画折线

<a id="detail-01"></a>

### LO 01 · 愿意放弃上行，还是愿意花钱买下限？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Explain the motivation to initiate a covered call or a protective put strategy.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=17">GARP 2027 Learning Objectives · PDF 第 17 页</a></p></details>

一股成本 50。写一份执行价 55 的 call 收 2，covered call 净投资 48，到期利润 $\min(S_T,55)-48$；买一份执行价 48 的 put 花 1，protective put 净投资 51，利润 $\max(S_T,48)-51$。若到期跌到 30，前者亏 18 元（带符号损益为 −18），后者亏 3；若升至 70，前者只赚 7，后者赚 19。前者适合愿以目标价出售已持有股票并收权利金者；后者适合要留上行却需限定最大损失者。

<!-- reread-fmp-start -->

两种策略都含股票，但参与者要处理的是不同风险。Covered call 收 2 元只把成本从 50 降到 48，发生大跌时仍随股价下跌；protective put 在 48 以下可改按 48 卖股，故每股成本 51 对应最大损失 3。到期股价恰为 55 时，前者利润达上限 7，后者仍可随上涨继续获益。

<!-- reread-fmp-end -->

<a id="detail-02"></a>

### LO 02 · 本金保护票据的参与率由哪两项价格约束？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Describe principal protected notes (PPNs) and explain necessary conditions to create them.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=17">GARP 2027 Learning Objectives · PDF 第 17 页</a></p></details>

以今天募集 100、到期保证 100 的票据为例，若无违约零息债贴现因子 .92，复制本金需花 92，余 8 买股票上行权利。一份完整参与权期权成本 12，则零费用条件下参与率为 $8/12=66.67\%$。若另收 2 的销售费用，可用预算只剩 6，参与率 50%。较高期权波动率会贵化上行腿；贴现因子较高则贵化保本腿。投资者提前卖出时不保证面值，发行人信用还可能让到期承诺无法兑现。

<a id="beginner-02"></a>

把票据想成两笔采购。每募集 100 元，先花 92 元买一张到期付 100 元的零息债，尚余 8 元；一份完整上行权利要价 12 元，所以可购的份额为 $8/12=2/3$。设完整权利按参考投资高于 100 元的部分逐元付款，忽略费用和违约。参考值到期跌到 80 元，权利付零，但债券仍付 100 元；参考值涨到 130 元，完整权利值 30 元，只持有三分之二份，票据共付 $100+(2/3)30=120$ 元。换言之，参与率作用在涨幅产生的金额上。若发行人无法按约偿付，上述 100 元本金也承担发行人信用风险。

<a id="detail-03"></a>

### LO 03 · 怎样从每一段的斜率验证价差策略？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Describe the use and calculate the payoffs of various spread strategies.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=17">GARP 2027 Learning Objectives · PDF 第 17 页</a></p></details>

买 $K=45$ 的 call 付 6、卖 $K=55$ 的 call 收 2，bull spread 净支出 4。$S_T\le45$ 利润 −4；$45<S_T<55$ 为 $S_T-49$；$S_T\ge55$ 为 6。方向反转变 bear spread，每段斜率反号；用同到期 put 也可构建看跌价差。例：买 55 put、卖 45 put，终价 50 到期支付 5，与对应牛市看涨价差的支付相加恒为执行价差 10，即 box 的到期支付。

Butterfly 用等距 $45,50,55$ 的 call 权重 $+1,-2,+1$，终价 48 时得 3，终价 58 时为 0。Calendar 选相同 $K$ 不同到期：短腿到期时若远期存续的长 call 市价仍 4，而短腿内在值 2，平仓组合收 2；必须给远腿当时市价或模型输入才能求该日损益。Diagonal 同时跨执行价与期限。

![买入 45 看涨期权并卖出 55 看涨期权时，净权利金使利润曲线相对支付曲线下移 4 元。](../00_Start_Here/Figures/bull-spread.png)

按每股计，图中忽略交易成本及权利金的融资。标的到期为 49 时利润为零，低于 45 时最多损失 4，高于 55 时最多获利 6。

<!-- reread-fmp-start -->

把到期股价定在 50。牛市价差长 45 call 支付 5、空 55 call 支付 0，合计支付 5，扣净权利金 4 后利润 1 元。蝶式在同一终价则为 $5-2(0)+0=5$；升到 52 后为 $7-2(2)+0=3$。前者在 45 到 55 之间斜率持续为 +1，后者穿过中间执行价就由 +1 转为 −1，因此用于押注不同的价格范围。

<!-- reread-fmp-end -->

<a id="detail-04"></a>

### LO 04 · 同时买 call 和 put 怎样改变对大涨大跌的偏好？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Describe the use and explain the payoff functions of combination strategies.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=17">GARP 2027 Learning Objectives · PDF 第 17 页</a></p></details>

长 straddle 用同一 $K=50$，call 与 put 成本共 6，到期支付 $|S_T-50|$，必须低于 44 或高于 56 才有正利润。长 strangle 用 $K_p=45,K_c=55$，两腿共 3，盈亏平衡为 42、58：花费更少、需要走得更远。Strip 是一 call 两 put，同执行价 50，若终价在 40、60，支付分别 20、10；strap 两 call 一 put 则是 10、20。题目若问“波动越大一定赚钱吗”，区分买入时已支付的隐含波动率价格与实际到期偏离程度。

<!-- reread-fmp-start -->

终价 54 对长 straddle 的支付为 4，扣 6 后亏 2；长 strangle 两腿都虚值，扣 3 后亏 3。终价跌到 38，则前者净赚 $12-6=6$，后者净赚 $7-3=4$。对 strip 加一份 put 会放大下跌侧给付，也会增加今天的权利金。未给该额外权利金时可比较支付，无法仅凭支付断定哪种策略利润较高。

<!-- reread-fmp-end -->

[本章专题来源与版本](../07_Sources/FMP.md#option) · [新增算例复核](../08_Quality_Checks/Deep-FMP.md)

## 读后检验

不查公式，仅用一股和一个执行价勾画 covered call；给它增加 long put 后，写下新出现的下限与仍存在的上限。

[英文自测](../04_Practice/FMP-14.md) · [分主题来源与核验范围](../07_Sources/FMP.md)

<a id="objectives"></a>

## 英文 Learning Objectives

下列顺序号为本库自建。题目中的动词和范围可与[原件页码及完整映射](../00_Start_Here/Scope.md#fmp-14)逐项核对。

1. [基础讲解](#lo-01) · [精读 01](#detail-01) · Explain the motivation to initiate a covered call or a protective put strategy.

2. [基础讲解](#lo-02) · [精读 02](#detail-02) · Describe principal protected notes (PPNs) and explain necessary conditions to create them.

3. [基础讲解](#lo-03) · [精读 03](#detail-03) · Describe the use and calculate the payoffs of various spread strategies.

4. [基础讲解](#lo-04) · [精读 04](#detail-04) · Describe the use and explain the payoff functions of combination strategies.

---

上一篇 [FMP-13 · Properties of Options](../02_Core_Readings/FMP-13.md)　｜　**下一篇** [FMP-15 · Exotic Options](../02_Core_Readings/FMP-15.md)
