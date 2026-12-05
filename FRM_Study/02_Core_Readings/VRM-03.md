# VRM-03 · 昨天的一次暴跌该怎样影响明天的限额？

<a id="read-nav"></a>

**官方 Reading [VRM–3]** · Measuring and Monitoring Volatility · [英文 LO 与出处](#objectives)。分两次阅读时，第二次从[「多日损失要累计方差」](#lo-07)接起。

**读完可做**　用新的市场冲击更新预测方差和相关性，辨认 EWMA 与 GARCH 的长期行为。

**建议先修**　[VRM-02 · Calculating and Applying VaR](../02_Core_Readings/VRM-02.md)、[QA-10 · Stationary Time Series](../02_Core_Readings/QA-10.md)

第 63 / 70 篇 · [总入口](../README.md) · [教学路线](../00_Start_Here/Route.md)

**分次精读**　[LO 01–03](#detail-01) · [LO 04–06](#detail-04) · [LO 07–09](#detail-07)。每组读完，可以从下一组接着读。

债券交易员观察到清淡月份波动小、危机期间连续数天大幅波动。估计一年平均波动固然方便，但明天的风险限额需要反映今天所处的状态。[先修：VaR 的应用](VRM-02.md)

<a id="lo-01"></a>
<a id="lo-02"></a>
<a id="lo-03"></a>

## 厚尾可以来自“每天都正态”的市场


Fat tails（厚尾）指远端极端回报比相同均值和方差的正态分布更常见，可能与价格跳跃、杠杆平仓和市场波动状态切换有关。它与 skewness（偏度，左右不对称）独立；对称分布也能厚尾。若平静日和危机日分别条件正态，后者方差远大，混合两类日期得到的无条件分布仍可尖峰厚尾。Regime switching（状态切换）用隐藏状态及其转移概率描述从平静到危机及持续的机会。给定截至今天的信息的分布是 conditional，长期混合各种状态的分布是 unconditional。混淆二者会把同一个长期 VaR 用于每天。

<a id="lo-04"></a>
<a id="lo-05"></a>
<a id="lo-06"></a>

## 三种方式给今天的平方冲击称重


令 $\epsilon_t$ 为当日收益减去条件均值（小数），$h_t$ 为对当日收益的条件方差。滚动窗口给最近 $n$ 天等权，方便但边界日突然退出。EWMA（指数加权移动平均）用
$$h_{t+1}=\lambda h_t+(1-\lambda)\epsilon_t^2.$$
最近冲击权重 $1-\lambda$，再前一天乘 $\lambda$，$\lambda$ 越大越平滑。若 $\lambda=.94,h_t=.0001,\epsilon_t=-.03$，明日方差为 $.94(.0001)+.06(.0009)=.000148$，标准差 $\sqrt{.000148}=1.217\%$。负号平方后消失，模型对涨跌对称。还可以设置截断窗口、递减线性权重或将收益先按各自条件波动率标准化；权重必须非负并归一。

GARCH(1,1) 增加长期锚：
$$h_{t+1}=\omega+\alpha\epsilon_t^2+\beta h_t,\qquad \bar h=\omega/(1-\alpha-\beta).$$
取 $\omega=.000002,\alpha=.08,\beta=.90$，同一观察得 $.000002+.08(.0009)+.90(.0001)=.000164$，故波动率为 1.281%。三个参数非负，$\alpha+\beta<1$ 时长期方差有限；此例 $\bar h=.0001$。EWMA 相当于系数和为 1、无常数的特例，没有独立设定的长期回复水平。

<a id="lo-07"></a>

## 多日损失要累计方差


对不自相关的零均值收益，跨日方差为未来各日条件方差期望之和。GARCH 的 $j$ 日后单日预测为 $\bar h+(\alpha+\beta)^{j-1}(h_{t+1}-\bar h)$；本例第 2 日是 $.0001+.98(.000164-.0001)=.00016272$。两日总波动率 $\sqrt{.000164+.00016272}=1.808\%$，若把累计损益近似正态，100 万美元线性头寸两日 99% VaR 约 $10^6 z_{.99}\sqrt{.00032672}=42,050$ 美元。GARCH 下多期无条件联合分布一般非正态，精细尾部可模拟路径。固定日波动乘 $\sqrt n$ 等价于假定未来每天方差不变。

<a id="lo-08"></a>
<a id="lo-09"></a>

## 交易价格带来的信号与两条时间序列的联动


Implied volatility（隐含波动率）使期权理论价等于市价，汇集面向未来的市场信息。它受风险溢价、报价流动性、执行价和期限影响；用某个期权的 IV 预测现货的实际波动，要匹配预测期限，而且风险中性定价的波动未必等于实际波动。

协方差也可用 EWMA，$c'=\lambda c+(1-\lambda)\epsilon_x\epsilon_y$，再算 $\rho'=c'/\sqrt{h'_x h'_y}$。示例令旧方差均为 .0001，旧协方差 .00005，当日冲击分别 −.03、+.01，$\lambda=.94$。新协方差 $=.94(.00005)+.06(-.0003)=.000029$；新方差分别 .000148、.0001，相关为 0.238。方向相反削弱联动。协方差与两腿方差要用相同日期和权重，否则相关矩阵可能无效。

<a id="deep-dive"></a>

## 深读一 · 分布形状与条件状态

<a id="detail-01"></a>

### LO 01 · 相同的均值和波动为何容许截然不同的尾部？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Explain how asset return distributions tend to deviate from the normal distribution.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=21">GARP 2027 Learning Objectives · PDF 第 21 页</a></p></details>

零均值日收益若稳定正态，标准化后左右对称，跨日大绝对值也不应在独立假设下持续聚集。现实可能呈现左偏、峰度高、绝对收益序列相关而收益本身自相关很弱。应分别画收益、平方收益和尾部分位图；单看均值附近的密度拟合良好不能说明 ES 合理。极端亏损程度的模型判断尤其依赖持有期和是否含不活跃价格。

用一个尾部极稀少的分布试算。设日损益为 0 的概率为 98%，为 +10 万、−10 万的概率各为 1%。均值为 0，方差为 2 万元平方，标准差约 1.414 万。与它同均值、同方差的正态分布中，损失至少 4 万的概率约为 0.234%，在这个三点分布中却是 1%。匹配均值和方差会保留日常风险的一个尺度，同时可能明显低估这类损失的概率。

<a id="beginner-01"></a>

设有 100 个交易日，每日损益完全取自同一张清单。把大变动全排在相邻几天，再把顺序随机打乱，两张直方图、均值和标准差都一模一样。若要决定**明天**能承担多少头寸，第一种排序中的今日剧烈震荡却可能是明日仍处在危机状态的线索。因此应把单日极端值的频率与大幅变动是否结伴出现分开检查；前者看分布，后者需要带日期的数据。

<a id="detail-02"></a>

### LO 02 · 没有任何单日厚尾创新，混合起来为什么仍会厚尾？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Explain reasons for fat tails in a return distribution and describe their implications.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=21">GARP 2027 Learning Objectives · PDF 第 21 页</a></p></details>

假设 90% 日子条件标准差 1%，10% 日子为 3%，各状态均为零均值正态。无条件方差 $=.9(.01)^2+.1(.03)^2$，而四阶矩 $=3[.9(.01)^4+.1(.03)^4]$。相除得峰度 8.33，明显大于正态基准 3。跳跃、集中清算和突然失去流动性也会形成大变动。风险预算若只用相同无条件标准差的正态分布，极远尾的损失会偏小。

因为各状态均值为零，总体方差为 0.00018；正态条件四阶矩为方差平方的三倍。标准化时分母是**总体方差的平方**，所以峰度等于 $3[.9(.01)^4+.1(.03)^4]/(.00018)^2$，超额峰度为 5.33。若误用各状态峰度的加权平均会得到 3，恰好掩盖方差随状态改变的影响。

<a id="detail-03"></a>

### LO 03 · 已知今日处在高波动状态，该采用哪一个分布？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Differentiate between conditional and unconditional distributions and describe regime switching.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=21">GARP 2027 Learning Objectives · PDF 第 21 页</a></p></details>

无条件分布按长期状态占比加权；条件预测使用已知信息更新**明日**状态权重。假如高波动状态的持续概率为 80%，今天已在该状态，明日方差是 $.8(.03)^2+.2(.01)^2$，标准差 2.72%，不能继续使用长期 10% 的高波动权重。Regime switching 用状态转换概率表示持续与转换；若状态不可直接观察，就用数据更新对各状态的概率，而不能事后用未来样本指认当天。

沿用上一例的长期权重，随机抽一天的总体波动约为 1.34%；知道今天处在危机状态后，对明天的预测升到 2.72%。两个数字都使用相同的状态内波动率，差异来自对明天处于哪种状态的概率更新。若投委会问的是未来一天的限额，应使用当时可获得的条件信息。

<a id="detail-04"></a>

### LO 04 · 选择估计器时，想让一次冲击影响多久？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Compare and contrast different approaches for estimating conditional volatility.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=21">GARP 2027 Learning Objectives · PDF 第 21 页</a></p></details>

等权滚动窗口使冲击在窗口内一直占相同权重，退出窗口当天预测可陡降；EWMA 则让影响逐日指数衰减；GARCH 把近期冲击、上一期方差与长期水平一起纳入。若两天前波动的来源是已结束的单一事件，长记忆可能过于保守；若环境已长期转入危机，短窗口又会显著增加估计噪声。可在逐期滚动的样本外比较预测方差与随后实现方差，确保每期只用当时可获得的信息。

设一个去均值收益窗口里仅有一天出现较大冲击。采用 20 日等权法，该日今天权重为 5%，只要仍在窗内，明天也是 5%，离开窗口立刻变为零；采用 $\lambda=.94$ 的 EWMA，新冲击初始权重 6%，下一步为 5.64%，继续逐步减弱。若重大损失恰好在上月末，两个估计器会发出不同的限额信号，即使今天未发生新事件。

## 深读二 · 更新参数，再判断多久回归

<a id="detail-05"></a>

### LO 05 · EWMA 的一项权重怎样变成下一天的风险？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Apply the exponentially weighted moving average (EWMA) approach to estimate volatility, and describe alternative approaches to weighting historical return data.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=21">GARP 2027 Learning Objectives · PDF 第 21 页</a></p></details>

取 $\lambda=.94$、昨日已估日标准差 1.2%，新的一日去均值收益 −3%。次日方差为 $.94(.012)^2+.06(-.03)^2$，标准差 1.376%。必须先平方再加权，正负同幅创新的影响相同。一次冲击在两期以后尚占的平方收益权重是 $(1-\lambda)\lambda^2$。若用固定长度等权窗口或按日期衰减的历史情景权重，分别是在估二阶矩或改变整个经验分布，结果不等价。

把 $h_t$ 再向前展开一次，得 $h_{t+1}=(1-\lambda)\epsilon_t^2+(1-\lambda)\lambda\epsilon_{t-1}^2+\lambda^2h_{t-1}$。因此最新冲击权重为 6%，前一期为 5.64%，再前一期约 5.30%。近期大幅涨跌都会提高明天的风险预算；若交易台要对下跌施加额外惩罚，对称平方项本身做不到。

<a id="detail-06"></a>

### LO 06 · GARCH 的截距为何不能直接当长期方差？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Apply the GARCH (1,1) model to estimate volatility.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=21">GARP 2027 Learning Objectives · PDF 第 21 页</a></p></details>

以日收益小数为单位，令 $h_{t+1}=.000002+.08\epsilon_t^2+.90h_t$。昨日 $h_t=.0001$，今日 $\epsilon_t=-.04$，代入得 0.000220，日标准差 1.483%。在稳定且参数合适时取无条件期望，$E[h]=\omega+(\alpha+\beta)E[h]$，故长期方差 $=.000002/.02=.0001$。截距只是每期注入的方差量，$\alpha+\beta$ 越接近 1，冲击衰减越慢。

<a id="beginner-06"></a>

这里的 $\epsilon_t=-.04$ 表示今天比模型预期少赚 4 个百分点；$h_t=.0001$ 是看到今天走势**之前**对今日收益的方差预测。为预测明天，把数代回得到 $.000002+.08(.04^2)+.90(.0001)=.000002+.000128+.000090=.000220$。开方才与收益同单位。若头寸市值为 100 万元且价格涨跌与收益线性对应，一日货币标准差约为 14,832 元；长期日标准差 1% 对应 10,000 元。大跌影响的是下一日可承受的波动，14,832 元并非“一天最多能亏”的上限。

<a id="detail-07"></a>

### LO 07 · 两日预测为何要加两笔不同的方差？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Explain and apply approaches to estimate long horizon volatility/VaR and describe the process of mean reversion according to a GARCH (1,1) model.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=21">GARP 2027 Learning Objectives · PDF 第 21 页</a></p></details>

上例第一日预测方差 .000220；第二日尚未见到冲击，条件期望取 $E_t[\epsilon_{t+1}^2]=h_{t+1}$，得 $.000002+.98(.000220)=0.0002176$。若日收益条件均值为零、跨日创新不相关，两日合计方差为这两项之和。对 100 万元线性头寸，以正态近似两日 99% VaR 得 48,665 元。后续方差预测与长期方差的偏差按 $.98^{k}$ 衰减；多期真实损失是方差混合，正态换算属于额外近似。

题目要的是两日合计风险，应开方一次，得到两日收益的标准差 $\sqrt{.000220+.0002176}=2.092\%$。再乘头寸 100 万元与 99% 分位，才得到约 4.87 万元的损失门槛。若仅问第二天这一天，则只对 .0002176 开方；这两个期限不能互换。

<a id="detail-08"></a>

### LO 08 · 用隐含波动预测前先解决哪两个口径问题？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Evaluate implied volatility as a predictor of future volatility and its shortcomings.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=21">GARP 2027 Learning Objectives · PDF 第 21 页</a></p></details>

第一是期限和单位：一个月期权的年化 IV 要与未来一个月的实现波动按同一口径比较。第二是测度：IV 从期权价格反推，包含投资者对尾部保护的愿付价格和风险溢价。即使它比滞后历史数据反应快，也可能系统偏高。比较同到期不同执行价还能看见 smile/skew，说明“一个波动参数描述所有尾部”会失真；报价稀疏、bid/ask 和定价模型都会传入反解结果。

例如以 252 个交易日为一年，一张剩 21 个交易日的期权给出年化 IV 为 24%。仅为尺度比较，假设期间方差率固定，整月的波动量级为 $24\%\sqrt{21/252}=6.93\%$。可将其与该月日收益平方和开方比较；即使月初月末股价相同，中间仍可能大幅波动，用月度净涨幅作实现波动会把路径信息丢掉。

<a id="detail-09"></a>

### LO 09 · 昨日负相关，今天两个资产同涨，如何更新？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Explain and apply the process for updating correlation estimates.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=21">GARP 2027 Learning Objectives · PDF 第 21 页</a></p></details>

设旧方差 $h_X=h_Y=.0001$、协方差 −.00002，新创新分别 .02、.03，$\lambda=.9$。用同一权重更新协方差，$c'=.9(-.00002)+.1(.02)(.03)=.000042$；两个新方差分别 .00013、.00018，故新相关 $c'/\sqrt{.00013(.00018)}=0.275$。变化来自交叉乘积和两项标准差，不能只更新旧相关的分子。若 X 与 Y 的缺数日期不同，先同步观察日期，否则矩阵可能与实际可同时发生的风险不符。

<a id="beginner-09"></a>

更新前相关为 $-.00002/\sqrt{.0001(.0001)}=-.20$。今天 X、Y 都高于各自预期，交叉乘积为正，旧协方差的九成和新交叉乘积的一成共同形成明天的协方差估计。若两只资产各持 50 万元，用相同金额权重传播方差，更新前组合日标准差为 $500000\sqrt{.0001+.0001+2(-.00002)}\approx6,325$ 元，更新后约为 $500000\sqrt{.00013+.00018+2(.000042)}\approx9,925$ 元。增幅同时反映单腿波动上升和分散作用减弱，不能全归因于相关变号。

## 合上讲义后

区分“明日方差”“第十日的单日方差”与“未来十日总方差”。先将百分数变成小数，最后一步才开方。

[本章练习](../04_Practice/VRM-03.md) · [本区来源与核验边界](../07_Sources/VRM.md)

<a id="objectives"></a>

## 英文 Learning Objectives

下列顺序号为本库自建。题目中的动词和范围可与[原件页码及完整映射](../00_Start_Here/Scope.md#vrm-03)逐项核对。

1. [基础讲解](#lo-01) · [精读 01](#detail-01) · Explain how asset return distributions tend to deviate from the normal distribution.

2. [基础讲解](#lo-02) · [精读 02](#detail-02) · Explain reasons for fat tails in a return distribution and describe their implications.

3. [基础讲解](#lo-03) · [精读 03](#detail-03) · Differentiate between conditional and unconditional distributions and describe regime switching.

4. [基础讲解](#lo-04) · [精读 04](#detail-04) · Compare and contrast different approaches for estimating conditional volatility.

5. [基础讲解](#lo-05) · [精读 05](#detail-05) · Apply the exponentially weighted moving average (EWMA) approach to estimate volatility, and describe alternative approaches to weighting historical return data.

6. [基础讲解](#lo-06) · [精读 06](#detail-06) · Apply the GARCH (1,1) model to estimate volatility.

7. [基础讲解](#lo-07) · [精读 07](#detail-07) · Explain and apply approaches to estimate long horizon volatility/VaR and describe the process of mean reversion according to a GARCH (1,1) model.

8. [基础讲解](#lo-08) · [精读 08](#detail-08) · Evaluate implied volatility as a predictor of future volatility and its shortcomings.

9. [基础讲解](#lo-09) · [精读 09](#detail-09) · Explain and apply the process for updating correlation estimates.

---

上一篇 [VRM-02 · Calculating and Applying VaR](../02_Core_Readings/VRM-02.md)　｜　**下一篇** [VRM-04 · External and Internal Credit Ratings](../02_Core_Readings/VRM-04.md)
