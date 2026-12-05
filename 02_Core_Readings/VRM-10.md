# VRM-10 · 从今日的零息价格读出三条利率曲线

<a id="read-nav"></a>

**官方 Reading [VRM–10]** · Interest Rates · [英文 LO 与出处](#objectives)。分两次阅读时，第二次从[「时间流逝与斜率交易」](#lo-06)接起。

**读完可做**　在一致的复利口径下由 spot curve 推出远期与平价利率，解释曲线换算。

**建议先修**　[VRM-09 · Pricing Conventions, Discounting, and Arbitrage](../02_Core_Readings/VRM-09.md)

第 52 / 70 篇 · [总入口](../README.md) · [教学路线](../00_Start_Here/Route.md)

**分次精读**　[LO 01–04](#detail-01) · [LO 05–08](#detail-05)。每组读完，可以从下一组接着读。

企业想比较借两年固定利率与“先借一年，再锁定第二年利率”。财务人员必须让不同报价指向同一批日期和现金流。[先修：贴现因子](VRM-09.md)

<a id="lo-01"></a>
<a id="lo-02"></a>

## 同一个“5%”怎么得到不同现值


Spot rate（即期零息利率）是今天到某一到期日单笔支付对应的利率。年名义利率 $s_T$、每年复利 $m$ 次，则 $D(0,T)=(1+s_T/m)^{-mT}$；连续复利为 $e^{-s_TT}$。面值 100、两年零息，若都给名义 5%，年复利、半年复利、连续复利现值依次是 $100/1.05^2=90.7029$、$100/1.025^4=90.5951$、$100e^{-.10}=90.4837$。名义数值相同而复利次数提高，有效年率提高，现值下降。若报价已换算成等效利率，三种计息给相同现值。

<a id="lo-03"></a>
<a id="lo-04"></a>
<a id="lo-05"></a>

## 用同一条现金流链连接 spot、forward、par


Forward rate（远期利率）是今天可锁定的未来区间利率。设一、二年即期均按年复利，$s_1=4\%,s_2=5\%$。两年持有到期与第一年持有、第二年锁定滚存的终值相同，故 $(1+s_2)^2=(1+s_1)(1+f_{1,2})$，远期 $f=1.05^2/1.04-1=6.010\%$。等价地，$(1+f_{a,b})^{b-a}=D(0,a)/D(0,b)$。隐含利率能含期限溢价，不能直接当作未来现货利率预测。

Par rate（平价息票率）是使指定支付日的债券按面值成交的券息率。设两个年末各付年息 $100c$，第二年还本 100，解 $100=100c(D_1+D_2)+100D_2$ 得 $c=(1-D_2)/(D_1+D_2)=4.975\%$。一般有计息年分数 $\delta_i$ 时，分母为 $\sum\delta_iD_i$。曲线上升时，末期 forward 是边际区间成本，spot 综合前段和末段成本，par 又含较早支付的息；本例两年 par 略低于两年 spot，第二年 forward 更高。曲线平坦且计息一致时三者可相同。

<a id="lo-06"></a>
<a id="lo-07"></a>

## 时间流逝与斜率交易


在恒定正 YTM、无违约且息票支付后比较，折价债随剩余期限缩短向面值上行，溢价债向面值下行。这是 pull to par（向面值收敛）。两年零息在年率一直为 5% 时由 90.70 到剩一年时 95.24，到期 100。若曲线随日历变化、存在应计或刚支付息票，看到的全价会同时受其他项影响。

定义斜率为长端收益率减短端收益率，差变小是 flattening，差变大是 steepening，不取决于二者是否都升。期望变平可做多长端债、做空短端债；若两腿每 bp 价格敏感度相等，平行变化的一阶影响抵消。举例，两腿 DV01 各 100 美元/bp，长端升 5 bp、短端升 15 bp，长头寸亏 500、短头寸赚 1,500，净赚 1,000 美元。反向头寸受益于变陡。仓位要按风险匹配，面值相等通常不够，利差、融资与曲率仍影响结果。

<a id="lo-08"></a>

## 为什么市场也从 swap 报平价利率


Interest rate swap（利率互换）让同币种名义本金上的固定与浮动利息交换，一般不交换本金。初始价值为零时，固定腿现值等于浮动腿现值，固定率即 par swap rate。若单曲线、重设日平价起息、无价差，单位本金浮动息现值为 $1-D_T$，固定息现值 $K\sum\delta_iD_i$，与上面的 par 公式相同。多曲线市场用预测曲线给每期浮动 forward，用抵押贴现曲线给 $D_i$，$K=\sum\delta_iD_iF_i/\sum\delta_iD_i$。交换的是利息流，不意味着两方互换全部贷款信用风险。

<a id="deep-dive"></a>

## 深读一 · 把不同报价换成同一组现值

<a id="detail-01"></a>

### LO 01 · 同一个“6%”是名义值相同还是经济利率相同？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Calculate and interpret the impact of different compounding frequencies on a bond’s value.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=23">GARP 2027 Learning Objectives · PDF 第 23 页</a></p></details>

三年后付 100 的零息债：若 6% 是年有效即期利率，$P=100/1.06^3=83.9619$；若是名义年率、每月计息，$P=100/(1+.06/12)^{36}=83.5645$。频率更高使同名义利率的终值倍数更大、现值更小。若要经济利率相同，月利率改用 $1.06^{1/12}-1$，月复利价必回到第一种；因此“提高频率总会降价”需要固定名义报价作为前提。

<a id="beginner-01"></a>

若将 1 元以年名义 6%、每月复利存一年，每月先赚 $0.06/12=0.005$，下一月连利息一起滚存；一年增长率 $(1+.005)^{12}-1\approx6.168\%$。若目标是严格做到**年有效** 6%，每月增长率只能有 $1.06^{1/12}-1\approx0.487\%$。给三年期零息债定价时，由到期 100 元往回除以相同增长倍数即可；若算出 100 元以上，方向与正利率下贴现的现金时间线相反。

<a id="detail-02"></a>

### LO 02 · 一个二年 spot 是两年中的利率还是仅第二年的利率？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Define spot rate and calculate discount factors given spot rates.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=23">GARP 2027 Learning Objectives · PDF 第 23 页</a></p></details>

它是从今天到两年整段对一笔零息现金流使用的报价。若半年复利名义二年 spot 为 4%，则 $D(0,2)=(1+.04/2)^{-4}=0.923845$；每百面值零息债今天应付约 92.38 元，两年后收 100 元。若一年后另收票息，要用一年 spot 单独折现，不能用二年率覆盖中间一年。零息价是某一日期的支付价格，带息债是不同日期支付的组合。

$D(0,2)$ 是两年末每一元的现价。面值 100 应付 $100D=92.3845$ 元，正向复核为 $92.3845(1.02)^4\approx100$。年化报价 4% 换成每半年 2%，总期数同时由两年换成四期。若错用两个计息期，便相当于把两年后的付款提前到一年后。

<a id="detail-03"></a>

### LO 03 · 如何把贴现因子比率变成合约约定的远期年率？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Interpret the forward rate and calculate forward rates given spot rates.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=23">GARP 2027 Learning Objectives · PDF 第 23 页</a></p></details>

假定六个月和一年贴现因子为 .985、.965，未来六个月使用简单年率，年分数 $\delta=.5$。半年滚到一年的无套利增长倍数是 $.985/.965$，所以 $F=(.985/.965-1)/.5=4.1451\%$。反向验算：今天买入到一年有 1 元的支付，等价于先锁定至半年、再锁定余下半年的增长。风险溢价可以使真实未来半年利率的期望和这个锁定利率不同。

若想今天约定半年后借出 1 元、一年后回款 $1+.5F$，其初始公平价值应为 $-.985+.965(1+.5F)=0$。两笔未来确定现金流使用不同的无风险贴现因子，解方程即得到 4.1451% 的年率。这段**半年的**回报只有约 2.073%；把年率当半年已经挣到的利息，会把金额算成两倍。

<a id="detail-04"></a>

### LO 04 · 有票息的债如何从零息曲线读出 par coupon？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Define par rate and describe how to determine the par rate of a bond.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=23">GARP 2027 Learning Objectives · PDF 第 23 页</a></p></details>

设今天正好在付息日，剩三个半年，贴现因子 .98、.955、.93，固定年息 $c$，每半年每百面值付 $50c$。令三笔票息加本金的现值等于 100，得 $c=(1-.93)/[.5(.98+.955+.93)]=4.8866\%$。分母是单位年息流的现值（annuity factor）；少一项或漏乘年分数都会改变票息年率。若今天位于票息期中，还应先定义净价和全价基准。

每百面值的半年实付票息为 $50c\approx2.4433$ 元。三次票息的现值之和恰为 7 元，一年半后的末期本金现值为 93 元，合计 100 元。若报价票息高于该平价率且曲线不变，利息现值将高于 7，债价应在面值以上。

## 深读二 · 曲线形状、到期与互换

<a id="detail-05"></a>

### LO 05 · 为什么同一组贴现因子会生成三条曲线？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Interpret the relationship between spot, forward, and par rates.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=23">GARP 2027 Learning Objectives · PDF 第 23 页</a></p></details>

写出 $D_{i-1}-D_i=D_i\delta_iF_i$，对各期相加即 $1-D_n=\sum_iD_i\delta_iF_i$。因此同一单曲线、相同计息口径下，par rate 是各段远期简单利率的**贴现年分数加权平均**；spot 的增长倍数则是各段增长倍数相乘。这说明在单调上升结构中末段 forward 通常高于整个期限的平均；扭曲曲线下某一段排序可逆转。比较前先把连续率与单利换到可比口径。

设一年、二年折现因子 .98、.94，每年付一次息。第二年远期为 $.98/.94-1=4.255\%$，二年年复利 spot 为 $.94^{-1/2}-1=3.142\%$，二年 par 为 $(1-.94)/(.98+.94)=3.125\%$。末段较贵，远期只反映末段；spot 包含前一年较便宜的融资；par 再计入第一年已支付的息票。比较时三者都用一年为计息步长。

<a id="detail-06"></a>

### LO 06 · 为何时间缩短有时增加价格，有时降低价格？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Assess the impact of a change in time to maturity on the price of a bond.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=23">GARP 2027 Learning Objectives · PDF 第 23 页</a></p></details>

固定 YTM、在付息刚结束时比较：剩余期限减少一期，折价债逐渐接近到期本金，溢价债则逐步失去高票息的剩余价值。例如面值 100、每年付 8、年 YTM 恒定 4%，余两年价 107.54；一年后已收 8，余一年底价 103.85。债的报价下降，但期间持有者还收到票息。若收益率曲线重定价、信用恶化或可赎回条件改变，实际卖价不必沿这条收敛路径。

本例在付息后买入，并在下次收息后立刻卖出，以未舍入金额计算总回报为 $(8+108/1.04)/(8/1.04+108/1.04^2)-1=4\%$。虽然报价由 107.54 降至 103.85，期间 8 元现金足以补偿差价并给出要求的回报。若半年时卖出且需要应计，则要重新使用结算全价。

<a id="detail-07"></a>

### LO 07 · 做斜率交易为什么先把两腿 DV01 配平？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Define the “flattening” and “steepening” of rate curves and describe a trade to reflect expectations that a curve will flatten or steepen.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=23">GARP 2027 Learning Objectives · PDF 第 23 页</a></p></details>

以“两年率/十年率”两节点为例，预测长减短利差**变陡**，可做多短债、做空长债。两腿 DV01 各 250 元/bp；若短率跌 8 bp、长率跌 2 bp，多短端赚 2,000、空长端亏 500，净赚 1,500 元。两端都下跌仍可变陡，因为长减短利差扩大 6 bp。若两率等幅变动，一阶净收益约零；若配的是相同面值而非相同 DV01，方向投机可能掩盖曲线观点。

<a id="beginner-07"></a>

交易员若改为预测**变平**，用同样的 250 元/bp 做多长债、做空短债。假设两年率从 3.00% 升至 3.12%，十年率从 4.00% 升至 4.04%，长减短的利差由 100 bp 减至 92 bp。长端上涨 4 bp 使其多头约亏 1,000 元，短端上涨 12 bp 使空头约赚 3,000 元，合计赚 2,000 元。即使两端都在上涨，只要短端上升得更快，斜率仍可变平。

<a id="detail-08"></a>

### LO 08 · 双曲线互换的 par rate 怎么由报价推回？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Describe a swap transaction and explain how a swap market defines par rates.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=23">GARP 2027 Learning Objectives · PDF 第 23 页</a></p></details>

对收浮动、付固定的两期半年互换，未来浮动简单年率分别 3%、5%，用于抵押折现的因子 .98、.95。固定腿年率 $K$ 使 $\sum D_i\delta(F_i-K)=0$，故 $K=[.98(.03)+.95(.05)]/(.98+.95)=3.9845\%$。较早利率权重更大。若浮动预测和折现来自不同曲线，不能直接将浮动腿现金流现值写成单一曲线的 $1-D_T$；还要区分新签平价率与旧互换固定率。

沿用 .98、.95 的因子、每期半年和年化 3%、5% 的预测浮息。按 100 万元本金，若旧约固定付 3%，其相对平价的低付款是资产：首期浮固相抵，第二期净收 $100(.5)(.05-.03)=1$ 万元，现值 0.95 万元。若将旧合约的固定利率直接替换为新平价率，就会让所有旧约都被误估为零。

## 合上讲义后

分别在零息债、未来借款、平价付息债上写出使价格相容的方程。只要贴现因子一致，换一种报价不会凭空创造利润。

[本章练习](../04_Practice/VRM-10.md) · [本区来源与核验边界](../07_Sources/VRM.md)

<a id="objectives"></a>

## 英文 Learning Objectives

下列顺序号为本库自建。题目中的动词和范围可与[原件页码及完整映射](../00_Start_Here/Scope.md#vrm-10)逐项核对。

1. [基础讲解](#lo-01) · [精读 01](#detail-01) · Calculate and interpret the impact of different compounding frequencies on a bond’s value.

2. [基础讲解](#lo-02) · [精读 02](#detail-02) · Define spot rate and calculate discount factors given spot rates.

3. [基础讲解](#lo-03) · [精读 03](#detail-03) · Interpret the forward rate and calculate forward rates given spot rates.

4. [基础讲解](#lo-04) · [精读 04](#detail-04) · Define par rate and describe how to determine the par rate of a bond.

5. [基础讲解](#lo-05) · [精读 05](#detail-05) · Interpret the relationship between spot, forward, and par rates.

6. [基础讲解](#lo-06) · [精读 06](#detail-06) · Assess the impact of a change in time to maturity on the price of a bond.

7. [基础讲解](#lo-07) · [精读 07](#detail-07) · Define the “flattening” and “steepening” of rate curves and describe a trade to reflect expectations that a curve will flatten or steepen.

8. [基础讲解](#lo-08) · [精读 08](#detail-08) · Describe a swap transaction and explain how a swap market defines par rates.

---

上一篇 [VRM-09 · Pricing Conventions, Discounting, and Arbitrage](../02_Core_Readings/VRM-09.md)　｜　**下一篇** [VRM-11 · Bond Yields and Return Calculations](../02_Core_Readings/VRM-11.md)
