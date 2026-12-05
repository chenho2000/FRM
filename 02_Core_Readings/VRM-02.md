# VRM-02 · 给同一个交易簿算三次 VaR

<a id="read-nav"></a>

**官方 Reading [VRM–2]** · Calculating and Applying VaR · [英文 LO 与出处](#objectives)。分两次阅读时，第二次从[「用斜率把风险因子翻译成钱」](#lo-03)接起。

**读完可做**　用历史情景和 delta-normal 法计算损失分位，识别非线性与依赖造成的近似误差。

**建议先修**　[VRM-01 · Measures of Financial Risk](../02_Core_Readings/VRM-01.md)、[QA-12 · Measuring Returns, Volatility, and Correlation](../02_Core_Readings/QA-12.md)、[QA-13 · Simulation and Bootstrapping](../02_Core_Readings/QA-13.md)

第 62 / 70 篇 · [总入口](../README.md) · [教学路线](../00_Start_Here/Route.md)

**分次精读**　[LO 01–04](#detail-01) · [LO 05–08](#detail-05)。每组读完，可以从下一组接着读。

风险经理要在收市后估计明天的损失。输入是今天的持仓，输出是未来一天的货币损益分布。先学会从[分位数与 ES](VRM-01.md)读数，再选择重新定价的方法。

<a id="lo-01"></a>
<a id="lo-02"></a>

## 先问会损失多少，再排顺序


Linear portfolio（线性组合）对给定风险因子变动的损益是线性函数。如持有 500 股，股价每跌 1 美元便损失 500 美元。固定利率下，交割价已锁定的单只远期对标的价格也线性。Call option（看涨期权）在执行价附近斜率变化，是非线性的。线性与否必须说明**相对于什么因子**；债券对贴现因子线性，对收益率通常非线性。

Historical simulation（历史模拟）选取过去等长的一日因子变化向量，逐日整体施加在今天的曲线和价格上，用今天的头寸重新定价，再将损失排序。这样保留同日联动及定价函数曲率。不能直接把过去交易台的 P&L 当今天的组合。若 100 个等权损失从小到大排列，第 95 个为 8 万，末五个为 9、10、11、12、18 万，按经验分布左分位数 VaR 为 8 万，ES 为 $(9+10+11+12+18)/5=12$ 万。没有经历过的联合动荡不在样本内。

<a id="lo-03"></a>
<a id="lo-04"></a>
<a id="lo-05"></a>

## 用斜率把风险因子翻译成钱


Delta 是价格对标的价格的局部斜率。记 $b_i$ 为第 $i$ 个因子收益变动一个单位时的金额敏感度，近似 $\Delta V=b^\top R$。若 $R$ 联合正态，$\mu_V=b^\top E[R]$、$\sigma_V=\sqrt{b^\top\Sigma b}$，则 $\mathrm{VaR}_c=-\mu_V+z_c\sigma_V$。非线性期权先用交易量及合约乘数将 delta 换成股数；以短期、因子变化小、波动率等其他输入不动为前提。

**两张头寸卡**　一日零均值，股价 50 美元，收益波动率 2%，故股价标准差 1 美元。买入 10 张 call，每张 100 股，每股 delta 为 0.6，等价 $10\times100\times0.6=600$ 股。一日 99% VaR 为 $2.32635\times600\times1=1,395.81$ 美元。再看一份明日交割的 long forward（买入远期），约定买 1,000 股，忽略一日贴现，其一美元波动作用于 1,000 股，VaR 为 $2.32635\times1,000=2,326.35$ 美元。两者均按无漂移变化计。远期即使当前价值为零也有风险，不能用合约现值直接乘波动率。

若 long straddle（同执行价买 call 和 put）的净 delta 恰近零，线性近似会算出几乎为零的股价风险，实际大幅波动会显著改变组合价值。Gamma（斜率随价格的变化）、隐含波动率和跳跃都能使 delta-normal 偏离；误差方向因买卖方向而异。

<a id="lo-06"></a>
<a id="lo-07"></a>
<a id="lo-08"></a>

## 改变联合情景


Monte Carlo（蒙特卡罗）从设定的联合分布抽取因子或连续路径，每条路径在持有期末重估，扣除现值、计入期内现金流，再取损失分位数与尾均值。它可以生成多因子非线性组合和历史外情景，代价是计算、参数和尾部抽样误差。把路径数加倍只降低模拟噪声，不能修复错误的相关结构。

两项等额、同向的金额波动率各 1 万，组合标准差 $\sqrt{1^2+1^2+2\rho}$ 万；$\rho=0$ 时为 1.414 万，升至 1 时为 2 万。若一多一空，相关性下降反而可能破坏对冲。Worst-case scenario analysis（选定情景集合中的最不利结果）给出具体联合冲击下的最坏金额，无须给它 1% 等概率。结果受情景集合边界支配。实际报告可同时列历史、模型与极端情景，三种数值回答不同问题。

<a id="deep-dive"></a>

## 深读一 · 从情景重放到线性化定价

<a id="detail-01"></a>

### LO 01 · 线性是相对于哪个风险因子？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Explain and provide examples of linear and non-linear portfolios.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=20">GARP 2027 Learning Objectives · PDF 第 20 页</a></p></details>

持 20 股 A、欠 5 股 B 时，若因子是两只股票的**价格变动**，价差损益为 $20\Delta S_A-5\Delta S_B$，双倍冲击给双倍损益。一张欧式 call 对价格的斜率随价内程度改变，接近行权价时不能将今日斜率延伸到整段大涨或大跌。债券在各贴现因子下是现金流的线性和，对收益率却呈曲线；识别线性前务必同时写出持仓和所选风险因子。

到期看涨期权执行价为 50。让终价依次为 45、50、55 元，支付分别为 0、0、5 元。标的从 45 升到 50 与从 50 升到 55 都是涨 5 元，合约支付的增量却分别是 0 和 5。持有一股股票时两段增量均为 5。这项比较保持初始成本不变，考察支付随终价的斜率。

<a id="detail-02"></a>

### LO 02 · 用历史资料怎样得到今天头寸的尾部？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Describe and explain the historical simulation approach for calculating VaR and ES.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=20">GARP 2027 Learning Objectives · PDF 第 20 页</a></p></details>

保留每个历史日同时出现的所有风险因子变动，将它们施加于**今日仓位和市场水平**，对每个情景全量重估，转为正损失后排序。假设 40 个等权日，最大三项损失为 9、7、4 万，其他均小于 4。按广义逆定义 95% VaR 取升序第 38 项即 4 万；最坏两日 ES 为 $(9+7)/2=8$ 万。历史仓位损益若包含已经卖出的证券，直接排序会把别人的风险当作今天的风险。危机不在样本内时，增加常态日只会稀释尾部。

<a id="beginner-02"></a>

例如某个历史日市场跌 4%，当天交易台实际只持 100 股；今天持 1,000 股，当前股价 50 元。采用百分比冲击，历史那一天要放入**今天**的场景损失是 $1000(50-50\times.96)=2{,}000$ 元，不应拿旧账簿的损益填入排序。40 个等权场景各占 2.5%，所以 95% 尾部需要 $5\%/2.5\%=2$ 个场景。若今天改持期权，沿用同一个 −4% 价格冲击即可，但应重估期权支付权利，股数乘跌幅的算法不再适用。

<a id="detail-03"></a>

### LO 03 · 临近到期的 put 算出来的 delta-normal VaR 如何解读？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Describe the delta-normal approach and calculate VaR for non-linear derivatives using delta-normal approach.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=20">GARP 2027 Learning Objectives · PDF 第 20 页</a></p></details>

买 100 份每份对应一股的 put，$\Delta=-.4$，现价 80，日收益波动 1.5%，零漂移且近似正态。价格标准差 $80(.015)=1.2$ 元，组合损益标准差 $|100(-.4)|1.2=48$ 元，99% VaR 为 $z_{.99}\times48=111.66$ 元。这里坏的一侧是股价上涨，绝对值只用于标准差；画 P&L 图时仍需保留负斜率。若一天内可能跨过行权价，delta 会变，宜用树或完整定价函数重估尾部场景并比较。

题面同时给每股期权的 delta 与标的收益波动，要先把两者变成同一计量单位。由 $\Delta V\approx n\Delta S_0R$，损失 $L=-n\Delta S_0 R$；零均值近似正态下取 $z_{.99}$ 倍标准差。按本题参数，股价上涨 $2.32635(1.2)$ 元时，put 多头约亏 $100(.4)(2.32635)(1.2)$ 元，和分布法的 111.66 元一致。用 100 直接乘收益率会漏掉每股价格与每份敏感度。

<a id="detail-04"></a>

### LO 04 · 两个线性远期如何既看数量也看方向？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Describe and calculate VaR for linear derivatives.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=20">GARP 2027 Learning Objectives · PDF 第 20 页</a></p></details>

同一到期日持两项远期，忽略短期贴现变动。将合约乘数、数量和每单位因子波动相乘，得到带方向的一日金额波动 $+3$ 万和 $-2$ 万，因子相关 .5。组合方差为 $3^2+(-2)^2+2(3)(-2)(.5)=7$ 万元平方，零均值正态 99% VaR 为 6.155 万。若先把两项都取绝对值再计算交叉项，会误判方向；若利率也变化，还需计远期贴现敏感度。

这组输入可来自买入 1,000 单位 A 的远期，A 一日价格标准差 30 元；同时卖出 500 单位 B，B 一日标准差 40 元。标准化冲击为 $Z_A,Z_B$ 时，损益为 $3Z_A-2Z_B$ 万。方差所以有负交叉项，是因为共同上涨会令 A 赚钱而 B 亏钱。按题设，$z_{.99}\sqrt7=6.155$ 万是合并头寸的一日损失分位，不能把两笔各自 VaR 当作同时发生的损失相加。

## 深读二 · 改变分布与情景集合后会怎样

<a id="detail-05"></a>

### LO 05 · 哪种头寸最容易让一阶正态近似发出虚假的安全信号？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Describe the limitations of the delta-normal method.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=21">GARP 2027 Learning Objectives · PDF 第 21 页</a></p></details>

卖出接近平值的 straddle 时，call 与 put 的 delta 可以互相抵消；在今天这个点上净 delta 接近零，但两侧任一大幅移动都会让卖方损失。即使价格冲击正态，平方项 $\tfrac12\Gamma(\Delta S)^2$ 已使损益非正态；即使持仓确实线性，跳跃或厚尾又会击穿输入的正态分位。分别检验线性化误差和输入分布误差，可用相同的冲击样本比较精确重估与一阶损益，再改变冲击分布重算。

例如净 delta 为零、组合 gamma 为 −8 元/（元的平方），暂时固定时间和波动率。标的涨或跌 2 元时，二阶损益均约为 $\tfrac12(-8)(2^2)=-16$ 元；一阶模型两次都给零。对短跨式，维持 delta 中性无法消除曲率风险。冲击再增大时 gamma 自身也会变，需要检查完整重估结果。

<a id="detail-06"></a>

### LO 06 · 有了模拟路径，如何辨认不确定性来自哪里？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Explain the Monte Carlo simulation method for calculating VaR and ES and identify its strengths and weaknesses.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=21">GARP 2027 Learning Objectives · PDF 第 21 页</a></p></details>

例如模拟 10,000 个日终状态，先规定定价模型的状态变量与它们在现实概率下的一日联合变动，然后在每个状态用合约定价方法重估。99% ES 平均最坏的 100 个损失；它可能只由其中少数极端值主导。更换随机种子检验抽样波动，再改变相关结构或尾部分布检验模型风险。模拟允许路径依赖和期权全量重估，但错误的违约机制不会因路径增多自动纠正；风险预测的状态概率也不能直接沿用定价中的风险中性概率。

在 10,000 个等权模拟日按正损失从小到大排序，采用经验广义逆时第 9,900 项是 99% VaR，第 9,901 至 10,000 项平均得 ES。若第 9,900 项为 40 万，末百项合计 5,800 万，报告的分别是 40 万和 58 万。维持各期权定价模型不变但增加路径只检查模拟噪声；把所有交易重新放回同一危机因子下重估，才检验模型对共振损失的遗漏。

<a id="detail-07"></a>

### LO 07 · 为什么“相关性在危机中升高”不能一律解释成风险上升？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Describe the implications of correlation breakdown for a VaR or ES analysis.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=21">GARP 2027 Learning Objectives · PDF 第 21 页</a></p></details>

先把因子变动转为**带方向的损益暴露**。上面的 $+3,-2$ 万头寸，在相关 .5 时标准差为 $\sqrt7$ 万；若相关改为 −.5，方差升为 19，标准差 4.359 万。两个多头恰好相反。危机中还可能出现尾部相依增强，即使全样本 Pearson 相关近似未变，共同极端损失仍可更频繁。实做时在压力窗口同步重估协方差矩阵，检查矩阵可行性，再比较 VaR 和 ES 对尾部共同移动的反应。

<a id="beginner-07"></a>

把每个因子的“一倍标准差”记作 1。若两个因子一起跌一倍标准差，多头腿亏 3 万、空头腿赚 2 万，合计只亏 1 万；若第一个跌、第二个涨，同一头寸却亏 $3+2=5$ 万。用零均值正态近似，一日 99% VaR 在相关系数从 +.5 变为 −.5 时由 $2.32635\sqrt7\approx6.15$ 万升至 $2.32635\sqrt{19}\approx10.14$ 万。在后一种联动下，原本用来抵消多头损失的空头可能也在亏。

<a id="detail-08"></a>

### LO 08 · “最坏”是在哪些可能性中最坏？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Describe worst-case scenario analysis and compare it to VaR.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=21">GARP 2027 Learning Objectives · PDF 第 21 页</a></p></details>

某组指定情景给出损失 2、8、15 万；若未给概率，能断言的只是该集合内最坏 15 万。给三种情景重新加权，VaR 的分位可变，集合内最大值不变；再加入市场关闭、担保品无法变现的新情景，则最大值又可能改变。危机管理关心哪个机制能突破融资额度，适合看最坏情景；资本比较若要求统一概率尺度，需定义置信度、持有期和概率模型。

例如损失 2、8、15 万原本的概率为 94%、5%、1%，95% VaR 为 8 万；改为 96%、3%、1% 后 VaR 为 2 万。两组的最大损失都为 15 万。最坏场景测试可问 15 万会否用尽可变现抵押品；出现概率则是另一项需要单独建模的输入。

## 合上讲义后

盯住三个判断：重放的是今天的头寸还是昨天的账簿？价格按斜率更新还是全量重估？相关性如何进入损失分布？

[本章练习](../04_Practice/VRM-02.md) · [本区来源与核验边界](../07_Sources/VRM.md)

<a id="objectives"></a>

## 英文 Learning Objectives

下列顺序号为本库自建。题目中的动词和范围可与[原件页码及完整映射](../00_Start_Here/Scope.md#vrm-02)逐项核对。

1. [基础讲解](#lo-01) · [精读 01](#detail-01) · Explain and provide examples of linear and non-linear portfolios.

2. [基础讲解](#lo-02) · [精读 02](#detail-02) · Describe and explain the historical simulation approach for calculating VaR and ES.

3. [基础讲解](#lo-03) · [精读 03](#detail-03) · Describe the delta-normal approach and calculate VaR for non-linear derivatives using delta-normal approach.

4. [基础讲解](#lo-04) · [精读 04](#detail-04) · Describe and calculate VaR for linear derivatives.

5. [基础讲解](#lo-05) · [精读 05](#detail-05) · Describe the limitations of the delta-normal method.

6. [基础讲解](#lo-06) · [精读 06](#detail-06) · Explain the Monte Carlo simulation method for calculating VaR and ES and identify its strengths and weaknesses.

7. [基础讲解](#lo-07) · [精读 07](#detail-07) · Describe the implications of correlation breakdown for a VaR or ES analysis.

8. [基础讲解](#lo-08) · [精读 08](#detail-08) · Describe worst-case scenario analysis and compare it to VaR.

---

上一篇 [VRM-01 · Measures of Financial Risk](../02_Core_Readings/VRM-01.md)　｜　**下一篇** [VRM-03 · Measuring and Monitoring Volatility](../02_Core_Readings/VRM-03.md)
