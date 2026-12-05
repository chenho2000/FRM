# VRM-12 · 用一把尺量债券价格的斜率与弯曲

<a id="read-nav"></a>

**官方 Reading [VRM–12]** · Applying Duration, Convexity, and DV01 · [英文 LO 与出处](#objectives)。分两次阅读时，第二次从[「按金额配对冲，先看面值单位」](#lo-03)接起。

**读完可做**　从上下冲击估算 DV01、久期与凸性，按金额而非名义面额配置对冲。

**建议先修**　[VRM-11 · Bond Yields and Return Calculations](../02_Core_Readings/VRM-11.md)

第 54 / 70 篇 · [总入口](../README.md) · [教学路线](../00_Start_Here/Route.md)

**分次精读**　[LO 01–03](#detail-01) · [LO 04–06](#detail-04) · [LO 07–09](#detail-07)。每组读完，可以从下一组接着读。

投资组合市值 1,000 万，利率若齐升 1 bp，会少多少钱？若一次升 100 bp，损失仍恰好是前者的 100 倍吗？[先修：曲线与定价](VRM-10.md)

<a id="lo-01"></a>
<a id="lo-02"></a>
<a id="lo-04"></a>
<a id="lo-05"></a>
<a id="lo-06"></a>

## 报出两个受冲击的价格


One-factor model（单因子模型）用一个量描述曲线变化，例如所有零息率平行移动、某个基准利率或第一主成分得分变化。必须指明其余折现、利差及可变现金流如何处理。取因子变动 $h=.001$（10 bp），重估全价 $P_-=100.502$、$P_0=100$、$P_+=99.502$，下标为利率方向。对可赎回债券每次要重新评估赎回，才是 effective sensitivity。

由中心差分分别估计一阶斜率与二阶曲率：
$$DV01=\frac{P_- -P_+}{2h}\,10^{-4},\quad D_{\rm eff}=\frac{P_- -P_+}{2P_0h},\quad C=\frac{P_-+P_+-2P_0}{P_0h^2}.$$
以“利率上升时损失多少”为 DV01 的正号，例中每面值 100 的 DV01 为 $1/(.002)\times.0001=.05$ 元/bp，effective duration 为 $1/(2\cdot100\cdot.001)=5$，convexity 为 $.004/(100\times.001^2)=40$。Duration 表示利率按小数变动一单位时的近似相对价格敏感度，DV01 是指定头寸的金额，关系 $DV01=P_0D_{\rm eff}10^{-4}$。按年率报价时常将久期和凸性分别写作年、年平方。若仅给 +1 bp 的价，可近似用原价减受冲击价。注意部分系统以有符号的上行 P&L 报 PV01，会与本章相反。

二阶近似 $\Delta P/P\approx-D_{\rm eff}\Delta y+\tfrac12 C(\Delta y)^2$。本例升 100 bp，$-5(.01)+.5(40)(.01)^2=-4.80\%$。正凸性在涨跌两个方向都给一阶近似增加价格。含权债可能负凸性；大幅移动时要全量重估。

<a id="lo-03"></a>
<a id="lo-07"></a>
<a id="lo-08"></a>

## 按金额配对冲，先看面值单位


若原组合 DV01 为 5,000 元/bp，拟用债券每 100 面值 DV01 为 .08 元/bp，空头面值为 $5,000/.08\times100=6,250,000$ 元。若价格并非面值，仍按工具给出的“每 100 面值”换算。持有长头寸时用相反方向抵消，符号错会使暴露翻倍。

组合各债市值 60、40 百万，久期 3、7，凸性 12、58。总市值 100 百万，市值加权久期 $=.6(3)+.4(7)=4.6$，凸性 $=.6(12)+.4(58)=30.4$，总 DV01 为 $100,000,000(4.6)10^{-4}=46,000$ 元/bp。先求各笔金额 DV01 再加总得到相同结果。若要同时抵消斜率和曲率，应匹配金额久期 $PD$ 和金额凸性 $PC$。用两种独立敏感度的工具解两个线性方程；匹配久期只抵消小幅平移的一阶损失。净市值接近零时相对久期不稳定，优先看金额指标。

<a id="lo-09"></a>

## 子弹组合与杠铃组合


Bullet 的现金流／到期集中中段，barbell 分布于短长两端。目标投入 100 万、久期 5，短长工具久期 2、8。令短权重 $w$，价格预算给长权重 $1-w$，$2w+8(1-w)=5$ 得各投 50 万。若短、长、目标凸性分别 6、75、30，则杠铃凸性 40.5，大于目标。对平行大幅变动其曲率有利，但支付时点与中期负债不贴合，面临扭曲、短端再投资和调仓成本；获得较高凸性也可能付出较低初始收益。长短久期必须跨过目标，才有双腿都为正的解。

<a id="deep-dive"></a>

## 深读一 · 一阶冲击和对冲规模

<a id="detail-01"></a>

### LO 01 · 一个因子是否意味着所有期限平行移动？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Describe a one-factor interest rate model and identify common examples of interest rate factors.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=24">GARP 2027 Learning Objectives · PDF 第 24 页</a></p></details>

一因子是假设每个节点的微小变动可写成 $\Delta y_i=b_i\Delta f$。若因子是统一平移，全部 $b_i=1$；若因子是短端利率、某基准点或统计第一主成分，各节点加载可不同。例：因子上调 10 bp，两个节点加载 .5 和 1.2，对应节点动 5 与 12 bp。该模型只能覆盖一条预设变动方向，无法同时独立描述前端上升、长端下跌的另一种扭曲。

<a id="beginner-01"></a>

若观测到短端升 5 bp、长端只升 2 bp，加载为 .5 和 1.2 的那套模型能否解释？试用短端反推 $\Delta f=5/.5=10$ bp，模型便要求长端升 12 bp，与实测相差 10 bp。若交易簿仅长端的 DV01 为 300 元/bp，误把这次变化当作该单因子冲击，会预测亏损 3,600 元，实际长端一阶亏损约 600 元。这里的问题是用一个共同冲击捕捉两个节点的能力，不是计算精度。

<a id="detail-02"></a>

### LO 02 · 上下各敲 10 bp，如何读出每 1 bp 的金额？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Define and calculate the DV01 of a fixed-income security given a change in rates and the resulting change in price.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=24">GARP 2027 Learning Objectives · PDF 第 24 页</a></p></details>

每百面值债价 $P_0=100$，利率上调 10 bp 得 $P_+=99.505$，下调 10 bp 得 $P_-=100.505$。总冲击跨度为 20 bp，正值口径 $DV01=(100.505-99.505)/20=.05$ 元/bp。持有 200 万面值，每 bp 金额为 $.05(2{,}000{,}000/100)=1{,}000$ 元。若题目问“收益率升 1 bp 的价格变化”，应报约 −1,000 元。除 10 会把敏感度多算一倍。

<a id="beginner-02"></a>

面值 200 万可分成 20,000 份“每百面值”。实际由 100 跌至 99.505，各份损失 0.495，全仓实亏 $0.495(20000)=9{,}900$ 元；若利率反而下调 10 bp，各份赚 0.505，全仓实赚 10,100 元。DV01 的 1,000 元/bp 是上下两个方向的局部平均斜率，所以用它乘 10 给出的 10,000 元是近似。实际左右不完全对称，还包含价格曲率。

<a id="detail-03"></a>

### LO 03 · 工具给的是每百万面额 DV01，应该买多少还是卖多少？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Calculate the face amount of bonds required to hedge an interest rate-sensitive position given the DV01 of each.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=24">GARP 2027 Learning Objectives · PDF 第 24 页</a></p></details>

长持组合每 bp 正 DV01 为 12,000 元，同币种对冲债每百万面值 DV01 为 560 元。相同平行冲击下以相反敞口抵消，面值需卖空 $12{,}000/560=21.4286$ 百万。若每次只能交易 1 百万，卖 21 百万会留下 $12{,}000-21(560)=240$ 元/bp 的多头敏感度。没有对齐报价单位或忽略债券报价按每百面值，往往比四舍五入带来的误差大得多。

将空头面值记为 $m$ 百万。利率上调 1 bp 时，原多头亏 12,000 元，而新空头赚 $560m$ 元，于是解 $-12000+560m=0$。若实际只能卖 21 百万且同一曲线平移上升 5 bp，近似净亏 $5(240)=1{,}200$ 元。方向若误做多，对冲会变成追加同向风险；较大冲击还应检验凸性。

<a id="detail-04"></a>

### LO 04 · 价差法得到 effective duration，有什么单位？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Define, calculate, and interpret the effective duration of a fixed-income security given a change in rates and the resulting change in price.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=24">GARP 2027 Learning Objectives · PDF 第 24 页</a></p></details>

继续使用上下 10 bp 的三价格，$h=.001$ 是绝对年化利率变化。中心差分 $D_\mathrm{eff}=(P_--P_+)/(2hP_0)=1/(.2)=5$。利率上升 100 bp 时一阶相对价差约 −5%，上升 1 bp 约 −.05%。含权债应对上下冲击**重新决定现金流或行权行为**，从两次完整估值估 effective duration；只对固定现金流折现求导无法反映赎回或提前还款。

以绝对利率小数 $y$ 为横轴，久期近似为 $-(1/P)(dP/dy)$。上下价格差先除以两点距离 $2h$ 来估斜率，再除 $P_0$ 把每份债的金额变化换成百分比；负号使普通多头债取正久期。这里的 5 在年化利率报价下惯称“5 年久期”，用于计算局部风险，并没有说所有款项会在第 5 年才支付。

<a id="detail-05"></a>

### LO 05 · 按金额与按市值标准化，各解决哪种决策？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Compare and contrast DV01 and effective duration as measures of price sensitivity.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=24">GARP 2027 Learning Objectives · PDF 第 24 页</a></p></details>

同期限维持相同相对久期 5 的两组合，市值 200 万和 800 万，按每 1 bp 计，$DV01=P D\cdot10^{-4}$ 分别为 1,000 与 4,000 元。用 duration 比较每投入一元的利率敏感性，用 DV01 汇总台账、计算对冲手数和现金亏损。若净多空相抵，净组合价值很小，以净价值作除数会夸大相对久期，仍能稳定报告带符号的净 DV01。

<a id="beginner-05"></a>

一笔多头市值 1,000 万元、久期 5；一笔空头市值 −990 万元、久期 4。带符号的 DV01 为 $10000000(5)(.0001)-9900000(4)(.0001)=1,040$ 元/bp。净市值只有 10 万元，若用它标准化，净久期为 $1040/(100000\times.0001)=104$。这个数来自分母很小，不能理解为持有 104 年就一定收回投资。对资金主管而言，平移上涨 1 bp 约损失 1,040 元往往更便于与其他台账核对。

## 深读二 · 曲率、组合和期限配重

<a id="detail-06"></a>

### LO 06 · 为什么凸性用上下价格的和而不是差？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Define, calculate, and interpret the convexity of a fixed-income security given a change in rates and the resulting change in price.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=24">GARP 2027 Learning Objectives · PDF 第 24 页</a></p></details>

在 $P(y\pm h)$ 的 Taylor 展开中，一阶项相反、二阶项同号。将两边相加减 $2P_0$，再除以 $P_0h^2$ 得曲率。例中 $C=(100.505+99.505-200)/(100\times .001^2)=100$。若利率升 50 bp，二阶相对估计 $-5(.005)+\tfrac12(100)(.005)^2=-2.375\%$，比一阶 −2.5% 略少跌。含权债在某些区间可呈负凸性；冲击过细时价格舍入会淹没二阶差。

<a id="beginner-06"></a>

仍以价格 100、久期 5、凸性 100 为例，若利率**下降** 50 bp，令 $\Delta y=-.005$。一阶预测价格涨 2.5%，二阶再加 $\tfrac12(100)(-.005)^2=.125\%$，共涨 2.625%，约至 102.625。与上涨 50 bp 时约至 97.625 对照，取两种估价的平均为 100.125，高于中央价 100。正凸性的直观含义是同幅度的降息获利比加息损失更大；大幅变化时仍应完整重估。

<a id="detail-07"></a>

### LO 07 · 有空头的组合怎样算三项曲线指标？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Calculate the DV01, duration, and convexity of a portfolio of fixed-income securities.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=24">GARP 2027 Learning Objectives · PDF 第 24 页</a></p></details>

资产 A 多头市值 300 万、$D=4,C=20$，B 空头市值 −100 万、$D=7,C=60$。各自金额久期相加为 $300(4)-100(7)=500$ 万元，净 $DV01=500\times10^4\times10^{-4}=500$ 元/bp；净价值 200 万，故 $D_p=2.5$。金额凸性恰为 $300(20)-100(60)=0$，相对凸性也为零。该结论局限于一条共同收益率冲击方向；曲线任何两个节点各自不同的移动仍可能造成损失。

让共同曲线上升 10 bp，用净 DV01 得损益约 $-500(10)=-5{,}000$ 元；用净久期则是 $-(200\text{ 万})(2.5)(.001)=-5{,}000$ 元。二者一致是因为统一了同一曲线方向和净市值。这里净金额凸性恰好为零，仍不意味着所有更高阶价格变化或信用利差风险都被抵消。

<a id="detail-08"></a>

### LO 08 · 为什么同时抵消久期与凸性通常需要两支债？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Explain the hedging of a position based on effective duration and convexity.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=24">GARP 2027 Learning Objectives · PDF 第 24 页</a></p></details>

令未对冲组合的金额久期/金额凸性为 (100,700)，每单位 A 为 (4,20)，B 为 (8,80)，单位与计价日统一。求附加带符号持仓 $a,b$ 解 $4a+8b=-100,\ 20a+80b=-700$，得 $b=-5,a=-15$。代回两式；只卖 25 单位 A 虽把久期清零，却留下 $700-25(20)=200$ 的曲率。两工具若拥有相同“凸性/久期”比例，方程退化，无法独立匹配两个风险方向。

<a id="beginner-08"></a>

先把第一式乘 5，得到 $20a+40b=-500$，再用第二式减它，得到 $40b=-200$，所以 B 做空 5 单位。回到第一式，$4a=-100-8(-5)=-60$，A 做空 15 单位。用金额核账，增加的两腿久期合计 −100、凸性合计 −700，恰与原组合相抵。如果只做空 A 25 单位，久期虽抵掉，剩余金额凸性 200 对 $\Delta y$ 的二阶损益仍约为 $\tfrac12(200)(\Delta y)^2$。匹配的前提是用同一种利率冲击和货币单位衡量三种头寸。

<a id="detail-09"></a>

### LO 09 · 保持市值与久期相同后，barbell 还剩什么差异？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Construct a barbell portfolio to match the cost and duration of a given bullet investment and explain the advantages and disadvantages of bullet and barbell portfolios.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=24">GARP 2027 Learning Objectives · PDF 第 24 页</a></p></details>

目标 bullet 市值 120 万、久期 6，备选短债与长债久期 3、9。预算要求 $w_s+w_l=1$，久期要求 $3w_s+9w_l=6$，各投 60 万。若两腿凸性 12、95，合成凸性 53.5；若目标凸性 44，同幅平移时二阶相对优势约 $\tfrac12(53.5-44)(.02)^2=0.190\%$。它并未复制每期还款：中期支出需卖长债或再投资短端，利率扭曲和交易成本会改变结果。

以 120 万元初始市值、同一条曲线平移上下 200 bp 考察，久期的一阶比较相互抵消，额外二阶收益约 $120\text{ 万}(.00190)=2{,}280$ 元。正负冲击平方后相同，故此项对两种方向都为正。若只长端利率上升、中端不动，barbell 的长债会亏而 bullet 的中段可能近乎不动，平移下的结论不可搬用。

## 合上讲义后

给出价格时先记利率上涨对应哪个下标；用同一冲击、全价、币种和面值基准做对冲。接下来若只是五年利率跳升，整条曲线平移模型就不够用。

[本章练习](../04_Practice/VRM-12.md) · [本区来源与核验边界](../07_Sources/VRM.md)

<a id="objectives"></a>

## 英文 Learning Objectives

下列顺序号为本库自建。题目中的动词和范围可与[原件页码及完整映射](../00_Start_Here/Scope.md#vrm-12)逐项核对。

1. [基础讲解](#lo-01) · [精读 01](#detail-01) · Describe a one-factor interest rate model and identify common examples of interest rate factors.

2. [基础讲解](#lo-02) · [精读 02](#detail-02) · Define and calculate the DV01 of a fixed-income security given a change in rates and the resulting change in price.

3. [基础讲解](#lo-03) · [精读 03](#detail-03) · Calculate the face amount of bonds required to hedge an interest rate-sensitive position given the DV01 of each.

4. [基础讲解](#lo-04) · [精读 04](#detail-04) · Define, calculate, and interpret the effective duration of a fixed-income security given a change in rates and the resulting change in price.

5. [基础讲解](#lo-05) · [精读 05](#detail-05) · Compare and contrast DV01 and effective duration as measures of price sensitivity.

6. [基础讲解](#lo-06) · [精读 06](#detail-06) · Define, calculate, and interpret the convexity of a fixed-income security given a change in rates and the resulting change in price.

7. [基础讲解](#lo-07) · [精读 07](#detail-07) · Calculate the DV01, duration, and convexity of a portfolio of fixed-income securities.

8. [基础讲解](#lo-08) · [精读 08](#detail-08) · Explain the hedging of a position based on effective duration and convexity.

9. [基础讲解](#lo-09) · [精读 09](#detail-09) · Construct a barbell portfolio to match the cost and duration of a given bullet investment and explain the advantages and disadvantages of bullet and barbell portfolios.

---

上一篇 [VRM-11 · Bond Yields and Return Calculations](../02_Core_Readings/VRM-11.md)　｜　**下一篇** [VRM-13 · Modeling Non-Parallel Term Structure Shifts and Hedging](../02_Core_Readings/VRM-13.md)
