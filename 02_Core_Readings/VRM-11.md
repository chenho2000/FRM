# VRM-11 · 收到息票后，实际赚了多少？

<a id="read-nav"></a>

**官方 Reading [VRM–11]** · Bond Yields and Return Calculations · [英文 LO 与出处](#objectives)。分两次阅读时，第二次从[「年金与永续年金」](#lo-05)接起。

**读完可做**　把债券持有收益拆成票息、再投资与卖价，计算 YTM、年金及曲线滚降。

**建议先修**　[VRM-09 · Pricing Conventions, Discounting, and Arbitrage](../02_Core_Readings/VRM-09.md)、[VRM-10 · Interest Rates](../02_Core_Readings/VRM-10.md)

第 53 / 70 篇 · [总入口](../README.md) · [教学路线](../00_Start_Here/Route.md)

**分次精读**　[LO 01–03](#detail-01) · [LO 04–06](#detail-04) · [LO 07–09](#detail-07)。每组读完，可以从下一组接着读。

一只债券报 5% YTM，但客户只准备持有一年。交易员需要把买价、期间息票、再投资、卖价和费用接成一条时间线。[先修：即期与远期曲线](VRM-10.md)

<a id="lo-01"></a>

## 期初一元怎样走到期末


Holding-period return（持有期收益）按实际现金流计算。将每笔息票按实际再投资率滚至卖出日，与期末全价相加再除以期初全价、减一。例：以 98 元全价买债，半年后收 2 元，在余下半年赚简单年率 4%，期末收另一笔 2 并按除息全价 99 卖出。期末财富 $99+2+2(1+.04/2)=103.04$，gross return 为 $103.04/98-1=5.143\%$。若买入另付 .2 元，卖出另付 .3 元，则 net return 为 $(103.04-.3)/(98+.2)-1=4.623\%$。税、融资、费用与年化应按题意另列。

<a id="lo-02"></a>
<a id="lo-03"></a>
<a id="lo-04"></a>

## 一个利差与一个到期收益率


Spread 指为匹配市价相对基准要求的额外利率。Z-spread（静态利差）对各期 spot 加同一数值，用调整后利率贴现所有约定现金流，解市价方程。若一年零息承诺付 100，年复利基准 4%，全价 $100/1.06$，平移后 6% 恰好匹配，故 Z-spread 为 200 bp。带嵌入期权时现金流会随利率变，直接 Z-spread 也含期权成分。

Yield to maturity (YTM) 是使所有约定现金流现值等于全价的单一内部收益率。每年付 4、第二年付 104，若年复利 $y=.05$，价格 $4/1.05+104/1.05^2=98.14059$ 元。反算时用此未舍入价格 $P$ 解 $P(1+y)^2=4(1+y)+104$ 的正根，即 $1+y=(4+\sqrt{16+416P})/(2P)$，得到 5%。较长债券常用二分试率；折现率提高时正常正现金流的现值下降。承诺现金流无违约、持有至到期且息票以 YTM 再投资才把 YTM 实现为同口径的复合回报。

<a id="lo-05"></a>

## 年金与永续年金


等额期末支付 $A$、每期利率 $r$、共 $n$ 期时，对 $A/(1+r)^i$ 求几何级数得 $PV=A[1-(1+r)^{-n}]/r$。每年末付 10、共三年、年率 5%，现值 27.232；若永续且 $r>0$，极限为 $10/.05=200$。期初年金再乘 $(1+r)$，零利率有限年金为 $nA$；尚未到第一笔支付时先定位年金价值的时点。

<a id="lo-06"></a>
<a id="lo-07"></a>

## 为什么同期限债券可能有不同 YTM


同一条 spot 曲线按期折现，可得到不同债券的整组价格，各自再压缩为单一 YTM。YTM 与各期权重有关，不是 spot 的简单算术平均。曲线上升时，高息票把更多现值放在较早、较低的 spot，通常同期限高票息债 YTM 更低；曲线下降时方向可逆。这是 coupon effect（息票效应）。固定 YTM 和期限，提高息票则价格提高；指定息票时提高 YTM 则价格下降。不要把这两个控制变量不同的比较混在一起。

<a id="lo-08"></a>
<a id="lo-09"></a>

## 债券损益归因与滚降


选定归因顺序：从期初全价出发，把时钟向前推、收息、再投资并按假设曲线重估，扣融资（若有），得到 carry roll-down；再只改无风险曲线重估得 rate effect；最后改信用利差得 spread effect。最后两项对非线性头寸的分摊会随更新顺序变化，总损益需能还原。

例：买一张两年后付 100 的无违约零息债，起始年复利 $s_2=5\%,s_1=4\%$，无费用融资。若一年后**按剩余期限的 spot 曲线形状保持不变**，剩余一年用 4% 计，carry roll-down 为 $100/1.04-100/1.05^2=5.4509$ 元。若假设**未来 spot 等于今日对应远期**，一年后用 $1.05^2/1.04-1$，增值为 3.6281 元。若假设**该债 YTM 保持 5%**，则增值为 4.5351 元。假设不同不应共用同一个滚降数。若在第一种基线上实际一年利率 4.5%，另有利差 .5%，则 rate effect 为 $100/1.045-100/1.04$，spread effect 为 $100/1.05-100/1.045$。三项相加回到期末 5% 全价与初始全价之差。

<a id="deep-dive"></a>

## 深读一 · 从实际收款到估值收益率

<a id="detail-01"></a>

### LO 01 · 同一持有期如何单列再投资、交易费用和融资？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Differentiate between gross and net realized returns and calculate the realized return for a bond over a holding period including reinvestments.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=23">GARP 2027 Learning Objectives · PDF 第 23 页</a></p></details>

年初全价 102 买入，半年收息 3 并按半年简单回报 1% 再投，年末收息 3 且以除息全价 100 卖出；未扣费终值 $3(1.01)+3+100=106.03$，税费前持有回报 3.951%。若买入另付 .10、卖出另付 .20，净回报 $(106.03-.20)/(102+.10)-1=3.653\%$。若另有融资利息，按实际收付日扣减并声明收益分母是全投资还是股本；有些统计将 gross return 写成 $1+R$，须先看题目定义。

<a id="beginner-01"></a>

若年初为上述交易借入 50 元，一年期只在期末还本付息 51 元，期间应收票息照题设再投，则股东自己出的资金为 $102+.10-50=52.10$ 元，年末给股东留下 $106.03-.20-51=54.83$ 元。股本实际回报为 $54.83/52.10-1\approx5.240\%$。融资提高了本例的股本回报，同时也会放大亏损。不能把期末已经扣掉的本金再当成利息扣第二次。

<a id="detail-02"></a>

### LO 02 · 收益率差和 Z-spread 在什么情形相等？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Define and interpret the spread of a bond and explain how a spread is derived from a bond price and a term structure of rates.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=23">GARP 2027 Learning Objectives · PDF 第 23 页</a></p></details>

到期两年的零息债、基准连续复利 spot 4%，若价对应连续年收益率 6%，固定附加于每个即期利率的 Z-spread 为 2 个百分点。带息债则有多个期限；求 $z$ 要解 $P=\sum CF_t\exp[-(s_t+z)t]$。同一笔票息变动会改变 YTM，却未必改变信用贴现加点。含权债的选择权也会进入价格；静态 z 不能单独识别预期违约损失或 option-adjusted spread。

若一年付 4、二年付 104，基准连续复利 spot 各为 2%、4%，市场全价 98.2171。由于普通债每笔现金流为正，加大共同的 $z$ 会降低现值，可用试率夹逼。$z=0$ 时价格约 99.925；$z=.01$ 时为 97.985，市价落在两者之间。用同一方程细分可得约 88 bp，含义是在给定基准曲线的**每一个到期点**加入同一连续复利年差后能复现成交价。

<a id="detail-03"></a>

### LO 03 · 给出半年报价 YTM 时，息票应与什么比较？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Define, interpret, and apply a bond’s yield to maturity (YTM) to bond pricing.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=23">GARP 2027 Learning Objectives · PDF 第 23 页</a></p></details>

一只面值 100、票面年率 6%、半年付息、余一年且刚付息的债，每期现金为 3，末期另还 100。若 YTM 为名义年率 8% 半年复利，每期收益率 4%，价格 $3/1.04+103/1.04^2=98.1139$。折价来自票息低于贴现要求。若 8% 改为年有效率，应改每期率 $\sqrt{1.08}-1$。同理，提前卖出或无法按 YTM 再投资，就要根据实际现金流另算持有回报。

<a id="beginner-03"></a>

先标日期：第 6 个月实际收到 3 元，第 12 个月收到 103 元。若第 6 个月收到的 3 元也以半年的 4% 再投，年末合计 $3(1.04)+103=106.12$ 元。以未舍入买价 98.1139 为起点，有效一年回报是 $(1.04)^2-1=8.16\%$；8% 是每半年复利的**名义**年报价。若中途收息后只放零息账户，年末只有 106 元，实际复合回报就低于 8.16%。

<a id="detail-04"></a>

### LO 04 · 非线性反解 YTM 时如何验证根？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Calculate a bond’s YTM given its structure and price.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=23">GARP 2027 Learning Objectives · PDF 第 23 页</a></p></details>

刚付息、剩两个年末分别收 5 和 105 的债报价全价 95。置 $x=1+y$ 得 $95x^2-5x-105=0$；有效解需要 $x>0$，于是 $y=[5+\sqrt{25+4(95)(105)}]/190-1=7.7960\%$。用未舍入根代回两笔现金流应重获 95。普通正支付的价格随收益率单调下降；若含多次变号现金流，内部回报可能有多个根，不能直接套单调结论。

先判断方向。票面 5%，价格却低于面值，要求收益率应高于 5%。用 7% 和 8% 分别贴现，价格约为 96.384 与 94.650。因此价格 95 对应的解应位于 7% 与 8% 之间；二次公式得出的 7.7960% 满足这个先验检查。若用净价且有应计，要先换成全价再反解。

<a id="detail-05"></a>

### LO 05 · 年金与永续年金为何只差一个极限？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Calculate the price of an annuity and a perpetuity.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=23">GARP 2027 Learning Objectives · PDF 第 23 页</a></p></details>

若每年末付 10、贴现年率 5%，四期年金现值是几何级数 $10[1-(1.05)^{-4}]/.05=35.460$。当 $n\to\infty$ 且利率为正，末端折现因子趋零，等额永续年金现值为 $10/.05=200$。若首笔今天即付，整串支付向前移一期，价值乘 1.05；若每期增长 $g$，稳定永续值为 $CF_1/(r-g)$ 要求 $r>g$。写明“第一笔什么时候”比记住永续公式更重要。

令 $q=1/(1+r)$，每期末付 $A$ 的现值 $P=A(q+q^2+\cdots+q^n)$。将 $qP$ 从 $P$ 中扣除，中间各项正好抵消，只余 $(1-q)P=A(q-q^{n+1})$；代回 $q/(1-q)=1/r$ 即得上述公式。若永续每年付 10，当首笔由一年后延至两年后，今天的价格由 200 降为 $200/1.05=190.48$，因为整串现金流都晚了一年。

## 深读二 · 分辨票息、曲线与持有期损益

<a id="detail-06"></a>

### LO 06 · YTM 是 spot 的算术平均吗？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Explain the relationship between spot rates and YTM.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=23">GARP 2027 Learning Objectives · PDF 第 23 页</a></p></details>

设一年、两年折现因子分别为 .98、.90。票面 4 的两年债价值 $4(.98)+104(.90)=97.52$；其单一 YTM 必须解 $4/(1+y)+104/(1+y)^2=97.52$。若另一张两年零息债在同一曲线上，YTM 则只由 $.90$ 决定。YTM 整体压缩了不同日期现金流的折现信息；同一最终到期日并不迫使有不同票息结构的债有相同 YTM。

令 $x=1+y$，则 $97.52x^2-4x-104=0$，取正根得到 $y=5.340\%$。同样两年到期，零息债为 $.90^{-1/2}-1=5.409\%$。带息债第一年已拿回 4 元，并以较低的一年期 spot 折现，因此压缩其全部支付得到的单一 YTM 较低。期限相同并不保证现金流的时间分配相同。

<a id="detail-07"></a>

### LO 07 · 上倾曲线下，票息越高为什么可能带来越低的 YTM？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Define the coupon effect and explain the relationship between coupon rate, YTM, and bond prices.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=23">GARP 2027 Learning Objectives · PDF 第 23 页</a></p></details>

仍用上一项的两年曲线。零息债的年 YTM 为 $1/\sqrt{.90}-1=5.409\%$。若票面增至 10，按曲线全价 $10(.98)+110(.90)=108.80$，YTM 由对应二次方程得 5.251%。更多价值落在低即期利率的早期，单一内部贴现率被拉低。这就是 coupon effect；若曲线平坦且信用、条款相同，票息仍改变价格，但不会产生这种由期限权重导致的 YTM 差。

<a id="beginner-07"></a>

对照两次不同操作。第一组固定贴现因子 .98、.90，把年票息由 0 改为 10，债价由 90 变成 108.80；新增的两笔息票分别值 $10(.98)$、$10(.90)$。第二组固定同一张年票息 10 的债，只把投资者要求的年 YTM 从 5% 改为 6%，全价由 $10/1.05+110/1.05^2\approx109.30$ 降到 $10/1.06+110/1.06^2\approx107.33$。第一组比较不同证券，第二组给同一证券改贴现要求，两种“利率变高”对债价的方向自然不同。

<a id="detail-08"></a>

### LO 08 · 用连续三次估值如何核对归因总和？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Explain the decomposition of the profit and loss (P&amp;L) for a bond position or portfolio into separate factors including carry roll-down, rate change, and spread change effects.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=23">GARP 2027 Learning Objectives · PDF 第 23 页</a></p></details>

期初全价 100。假设基准曲线与利差按指定方式滚动，计入已收息和融资后期末财富 102.0；仅换用实际无风险曲线得到 100.4；再换实际信用利差得到 99.1。按此顺序 carry roll-down 为 +2.0，rate effect 为 −1.6，spread effect 为 −1.3，三项共 −.9，与期末财富减期初资金相符。若利率和利差同时移动，曲率会使分项依重估顺序变化；要复现结果必须记录归因顺序。

<a id="beginner-08"></a>

单独练一次不含票息的归因。今天买入两年末付 100 的债，题设全价 90，不计融资。一年后若按基准情景把剩余全年总贴现率设为 5%，基线财富为 $100/1.05=95.2381$，时间与滚降合计 +5.2381。只让无风险利率升 1 个百分点，财富变为 $100/1.06=94.3396$，利率影响 −0.8985。再让信用利差升 2 个百分点，财富变为 $100/1.08=92.5926$，利差影响 −1.7470。三项合计约 2.5926 元，正好是卖价减买价。每一步只换一个输入，才有办法解释谁贡献了当期损益。

<a id="detail-09"></a>

### LO 09 · 沿不变 spot 曲线滚降与实现远期有何数值差别？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Describe the common assumptions made about interest rates when calculating carry roll-down, and calculate carry roll-down under these assumptions.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=23">GARP 2027 Learning Objectives · PDF 第 23 页</a></p></details>

一年 spot 为 3%、两年为 6%，两年零息债付 100，今日价格 $P_0=100/1.06^2=89.000$。一年后若**剩余期限**曲线保持原形，按一年 3% 重估，滚降金额 $100/1.03-P_0=8.088$；若一年后的利率实现今日一年远期，则 $1+f=1.06^2/1.03$，金额为 $100/(1+f)-P_0=2.670$。均未扣融资。假设债券自身 YTM 恒为 6% 又给第三个结果；选择哪条基线要与题意和管理目的匹配。

若题目指定“债自身 YTM 恒为 6%”，一年后价格为 $100/1.06$，故收益金额 $100/1.06-100/1.06^2=5.340$ 元。与 8.088、2.670 元比较：第一项固定剩余期限的 spot 曲线形状，第二项固定今天的远期无套利增长路径，这一项固定特定债券的 YTM。三者都假设无违约且没有息票。若按期初全价 89.000 元借入全额、锁定一年融资年率 3%，融资利息为 2.670 元，三条基线的融资后净损益约 5.418、0 和 2.670 元。归因报告须写明采用哪种融资与滚降口径。

## 合上讲义后

用实际发生的数据求收益，用能解释现价的未知数求 YTM，用选定的不变条件做归因。三者所回答的问题不同。

[本章练习](../04_Practice/VRM-11.md) · [本区来源与核验边界](../07_Sources/VRM.md)

<a id="objectives"></a>

## 英文 Learning Objectives

下列顺序号为本库自建。题目中的动词和范围可与[原件页码及完整映射](../00_Start_Here/Scope.md#vrm-11)逐项核对。

1. [基础讲解](#lo-01) · [精读 01](#detail-01) · Differentiate between gross and net realized returns and calculate the realized return for a bond over a holding period including reinvestments.

2. [基础讲解](#lo-02) · [精读 02](#detail-02) · Define and interpret the spread of a bond and explain how a spread is derived from a bond price and a term structure of rates.

3. [基础讲解](#lo-03) · [精读 03](#detail-03) · Define, interpret, and apply a bond’s yield to maturity (YTM) to bond pricing.

4. [基础讲解](#lo-04) · [精读 04](#detail-04) · Calculate a bond’s YTM given its structure and price.

5. [基础讲解](#lo-05) · [精读 05](#detail-05) · Calculate the price of an annuity and a perpetuity.

6. [基础讲解](#lo-06) · [精读 06](#detail-06) · Explain the relationship between spot rates and YTM.

7. [基础讲解](#lo-07) · [精读 07](#detail-07) · Define the coupon effect and explain the relationship between coupon rate, YTM, and bond prices.

8. [基础讲解](#lo-08) · [精读 08](#detail-08) · Explain the decomposition of the profit and loss (P&L) for a bond position or portfolio into separate factors including carry roll-down, rate change, and spread change effects.

9. [基础讲解](#lo-09) · [精读 09](#detail-09) · Describe the common assumptions made about interest rates when calculating carry roll-down, and calculate carry roll-down under these assumptions.

---

上一篇 [VRM-10 · Interest Rates](../02_Core_Readings/VRM-10.md)　｜　**下一篇** [VRM-12 · Applying Duration, Convexity, and DV01](../02_Core_Readings/VRM-12.md)
