# VRM-01 · 一家银行的损失到底有多大？

<a id="read-nav"></a>

**官方 Reading [VRM–1]** · Measures of Financial Risk · [英文 LO 与出处](#objectives)

**读完可做**　在相同持有期和损失符号下，区分阈值 VaR、尾部均值 ES 与均值—方差法。

**建议先修**　[QA-02 · Random Variables](../02_Core_Readings/QA-02.md)、[QA-05 · Sample Moments](../02_Core_Readings/QA-05.md)、[B-08 · 把不确定性写成损失分布](../01_Finance_Foundations/08.md)

第 61 / 70 篇 · [总入口](../README.md) · [教学路线](../00_Start_Here/Route.md)

**分次精读**　[LO 01–03](#detail-01) · [LO 04–06](#detail-04)。每组读完，可以从下一组接着读。

交易主管有两张报表。第一张说组合每天通常波动 20 万美元，第二张说最坏的 5% 日子平均损失 50 万。风险委员会应该用哪张？先定持有期、计价货币和损失方向。本章 $L=-\mathrm{P\&L}$，赚 3 元记作损失 −3 元。[先修：风险和统计](../01_Finance_Foundations/08.md)

<a id="lo-01"></a>
<a id="lo-02"></a>

## 两个具有相同均值和方差的组合


Mean–variance（均值—方差）用期望收益代表报酬，用方差代表波动。权重向量 $w$ 对应 $E[R_p]=w^\top\mu$、$\sigma_p^2=w^\top\Sigma w$；协方差矩阵 $\Sigma$ 保留相互抵消的信息。给定预期收益选择最小方差，取其中没有被“同风险更高回报”支配的部分，得到 efficient frontier（有效前沿）。两个独立资产各占一半、各自波动率 20%，组合波动率为 $\sqrt{2(0.5\times0.2)^2}=14.14\%$。前沿取决于估计输入和卖空限制。

正态收益对称、尾部随离均值距离很快衰减，均值和方差决定全部形状。股票收益常见尖峰厚尾、下跌方向的不对称和波动聚集。两个均值、方差相同的组合可能拥有很不同的连续亏损或单日暴跌风险。均值—方差尤其适用于收益近似椭圆分布或投资者以该准则评价组合的情形。

<a id="lo-03"></a>

## 尾部从哪里开始


$\mathrm{VaR}_c(L)=\inf\{x:P(L\le x)\ge c\}$ 是损失分位数。一天 95% VaR 为 30 万，等价于模型下损失超过 30 万的概率至多 5%。超出时可能只多一元，也可能使企业破产。VaR 的定义允许非正态分布；**计算方法**才决定是否假设正态、能否外推、持仓在持有期是否不变。把一天值乘 $\sqrt{10}$ 还需要零均值、收益独立同分布且多日分位数有相应缩放（如正态），并须有线性可加的损益。

<a id="lo-04"></a>

## 损失跨过门槛之后


Expected shortfall (ES) 是最坏 $1-c$ 的概率质量中的平均损失，$\mathrm{ES}_c=(1-c)^{-1}\int_c^1\mathrm{VaR}_u\,du$。设一天的损失为 0、10、100 万，概率为 94%、4%、2%。损失不超过 0 的概率未达 95%，不超过 10 的概率达 98%，故 VaR 为 10 万。最坏 5% 取全部 2% 的 100 万及 3% 的 10 万，ES 为 $(0.02\times100+0.03\times10)/0.05=46$ 万。若直接取所有 $L\ge10$ 的平均，会错误纳入 6%。连续且无门槛质量时可用条件尾均值。ES 对末端巨损敏感，估计也需要更多尾部数据。

<a id="lo-05"></a>
<a id="lo-06"></a>

## 合并头寸会不会让度量失真


在统一持有期、相同计价单位及损失口径下，coherent risk measure（满足四项相容性公理的风险度量）要求：逐情景损失更大则风险不小（monotonicity）；每种情景多损失现金 $a$ 则风险加 $a$（translation invariance）；非负倍数倍增头寸，风险同比例变（positive homogeneity）；合并两项的风险不超过分开之和（subadditivity）。最后一条允许分散化，不强求一定带来好处。

反例：两笔各损失 50 万或零的贷款，违约分别发生在互斥的 3% 情景。单笔 95% VaR 都为零，合计出现损失的概率为 6%，组合 VaR 为 50 万。这个例子只需推翻一条公理即可说明 VaR 总体不相容。ES 在可积损失下满足四条。

<a id="deep-dive"></a>

## 深读一 · 如何从效率走到尾部阈值

<a id="detail-01"></a>

### LO 01 · 已经知道目标回报，怎样找出有效组合？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Describe the mean-variance framework and the efficient frontier.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=20">GARP 2027 Learning Objectives · PDF 第 20 页</a></p></details>

假设 A、B 的年预期收益 4%、8%，波动 5%、15%，相关 .2，只允许多头且权重和为 1。目标收益 6% 强制各持一半；组合波动为 $\sqrt{(.5\cdot.05)^2+(.5\cdot.15)^2+2(.5)^2(.05)(.15)(.2)}$，即 8.37%。引入第三只资产后，同一回报通常能用多个权重组合达到。先在所有可行权重中求最低方差，再丢弃同风险可获更高期望回报的点，剩下的上部边界才是 efficient frontier。波动对正、负偏差一视同仁；重视破产概率的投资者还需看左尾。

题目给的是收益目标，第一步先解 $.04w+.08(1-w)=.06$，于是 $w=.5$；这一步只确定头寸。两项收益同日可能一起变动，展开 $\operatorname{Var}(wR_A+(1-w)R_B)$ 才出现两倍交叉项，因此不能直接平均 5% 与 15%。若经理编制 100 万元的一年期线性风险预算，8.37% 表示金额标准差约 8.37 万元，上下波动都计入，不能读成一年最大损失。

<a id="detail-02"></a>

### LO 02 · 直方图中哪些差异真正影响交易簿？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Compare the normal distribution with the typical distribution of returns of risky financial assets such as equities.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=20">GARP 2027 Learning Objectives · PDF 第 20 页</a></p></details>

将样本日收益去均值并除以标准差，标准正态会给超过正负三个标准差的日子约 0.27%。若观察到成串的大跌、少数极大反弹、两端点在 QQ 图上系统偏离直线，同均值方差的正态拟合会错配坏日子的次数和幅度。负偏度描述两侧不对称，厚尾描述远端概率；左右对称的分布仍能有厚尾。没有观察到极端事件的小样本也不能支撑正态假设。

风险人员只关心亏损超过三倍标准差时，标准正态基准是 $P(Z<-3)$，约 0.135%，是上述双侧概率的一半。若实际数据左右尾均比正态多而且对称，偏度仍可能接近零；若主要多出来的是大跌，除厚尾外还可能呈负偏。把右尾的大涨也计作“超过损失限额”会把比较的事件改掉。

<a id="detail-03"></a>

### LO 03 · 为什么交代“99%、一天、当前头寸”缺一不可？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Define the VaR measure of risk, describe assumptions about return distributions and holding periods, and explain the limitations of VaR.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=20">GARP 2027 Learning Objectives · PDF 第 20 页</a></p></details>

VaR 是使 $P(L\le x)\ge c$ 的最小损失阈值。向管理层报“一日 99% VaR 为 200 万”表示在选定模型与头寸下，超过该阈值的概率至多约 1%；它没有规定发生超越时损失多少，也没有表示每 100 日恰好超越一次。历史模拟不必假定正态，参数法则要明确分布。将单日 VaR 乘 $\sqrt{10}$ 隐含可比头寸、稳定方差、适当独立增量和近似零漂移等条件；非线性重估、逐日平仓或保证金触发会改变十日损失。

以 100 个等权的一日场景核对报表。前 99 个损失均为 200 万，最后一个为 201 万，则 99% VaR 为 200 万；将最后一个改成 2,000 万，VaR 仍为 200 万。仅最坏一天的严重度改变，99% ES 从 201 万变成 2,000 万。相同 VaR 可对应完全不同的应急融资需求。

## 深读二 · 用尾部严重度与公理检验风险量

<a id="detail-04"></a>

### LO 04 · 碰到大量相同损失，ES 究竟平均哪一些？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Explain and calculate ES and compare and contrast VaR and ES.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=20">GARP 2027 Learning Objectives · PDF 第 20 页</a></p></details>

按损失从大到小排。假定 1% 情景亏 80，6% 亏 20，其余亏 0，单位万元。95% VaR 是 20，因为 0 的累计质量只有 93%，到 20 已超过 95%。最坏 5% 包含 1% 的 80 和剩下 4% 的 20，$ES=(.01\cdot80+.04\cdot20)/.05=32$ 万。直接对严格超过 20 的损失求均值会得到 80。若只把灾难损失从 80 提至 200，VaR 不动，而 ES 变为 56 万，这正是风险委员会想看到的严重度变化。

<a id="beginner-04"></a>

把这些概率换成 100 个等权模拟日：93 日零损失、6 日亏 20 万、1 日亏 80 万。委员会问“账上最糟的 5 天，平均一天损失多少”，就给最坏那天一个席位，其余四席由 6 个并列日中任选四个。合计 $80+4(20)=160$ 万，再除以 5 天得每天 32 万。若将所有“损失至少 20 万”的日子都选上，会收进 7 天，得到 $200/7\approx28.57$ 万；它是另一组日子的均值。损失并列时先写清尾部占几天，可以避免把两个问题混在一起。

<a id="detail-05"></a>

### LO 05 · 用四个业务动作检验相容性

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Define the properties of a coherent risk measure and explain the meaning of each property.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=20">GARP 2027 Learning Objectives · PDF 第 20 页</a></p></details>

在损失口径，若每个情景 $L_A\le L_B$，单调性要求 $\rho(L_A)\le\rho(L_B)$；加一笔到期确定损失 $m$，平移性给 $\rho(L+m)=\rho(L)+m$。将所有头寸正比例放大 $a$ 倍，同次性给 $\rho(aL)=a\rho(L)$，前提是价格冲击、平仓成本不因规模另变。最后把两个台账合并，次可加性要求 $\rho(L_A+L_B)\le\rho(L_A)+\rho(L_B)$。这些是关于同一日期、币种与分布的函数性质；超大交易有额外市场冲击，需先改损失模型。

假定某损失组合的风险量为 12 万元。在同一未来结算日确定收到 3 万元，所有状态损失都减去 3，平移性给 9 万元。若将全部交易数量减半，风险量变成 6 万元，这是齐次性。两种做法只在极特殊的损失分布下才会产生相同的逐状态现金流。

<a id="detail-06"></a>

### LO 06 · 分台账均报零，合并后为什么能报正？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Explain why VaR is not a coherent risk measure.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=20">GARP 2027 Learning Objectives · PDF 第 20 页</a></p></details>

设两条不同业务线一年各有 3% 概率亏 100 万、否则零，且两者独立。每条线有 97% 概率亏零，95% VaR 为零；组合无损概率 $.97^2=94.09\%$，至少一笔出险的概率 5.91%，两者都出险仅 0.09%。于是组合的 95% 分位为 100 万，大于单项 VaR 之和。即使独立，阈值仍可能因离散概率穿过 5% 而跳变。正态线性组合下常有次可加性，不能把那个特例推广到所有损失分布。

<a id="beginner-06"></a>

若银行按 95% ES 留意严重度，单笔最坏 5% 的情景含 3% 的 100 万和 2% 的零，单笔 ES 为 60 万。合并后最坏 5% 先取两笔都坏的 0.09%（亏 200 万），剩 4.91% 取仅一笔坏的情景（亏 100 万），故 $ES=(.0009\times200+.0491\times100)/.05=101.8$ 万。它低于分开报出的 $60+60=120$ 万。合并时 VaR 从零跳高而 ES 仍给出分散收益，差别出在所用的风险量。

## 合上讲义后

把“95%”与“最坏一定损失多少”分开；用 100 个等权场景重画上面的尾部，解释为什么门槛质量只取一部分。下一步要决定如何生成这些场景。

[本章练习](../04_Practice/VRM-01.md) · [本区来源与核验边界](../07_Sources/VRM.md)

<a id="objectives"></a>

## 英文 Learning Objectives

下列顺序号为本库自建。题目中的动词和范围可与[原件页码及完整映射](../00_Start_Here/Scope.md#vrm-01)逐项核对。

1. [基础讲解](#lo-01) · [精读 01](#detail-01) · Describe the mean-variance framework and the efficient frontier.

2. [基础讲解](#lo-02) · [精读 02](#detail-02) · Compare the normal distribution with the typical distribution of returns of risky financial assets such as equities.

3. [基础讲解](#lo-03) · [精读 03](#detail-03) · Define the VaR measure of risk, describe assumptions about return distributions and holding periods, and explain the limitations of VaR.

4. [基础讲解](#lo-04) · [精读 04](#detail-04) · Explain and calculate ES and compare and contrast VaR and ES.

5. [基础讲解](#lo-05) · [精读 05](#detail-05) · Define the properties of a coherent risk measure and explain the meaning of each property.

6. [基础讲解](#lo-06) · [精读 06](#detail-06) · Explain why VaR is not a coherent risk measure.

---

上一篇 [VRM-16 · Option Sensitivity Measures: The “Greeks”](../02_Core_Readings/VRM-16.md)　｜　**下一篇** [VRM-02 · Calculating and Applying VaR](../02_Core_Readings/VRM-02.md)
