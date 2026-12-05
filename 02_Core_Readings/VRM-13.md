# VRM-13 · 平行移动已对冲，五年节点为什么还会亏？

<a id="read-nav"></a>

**官方 Reading [VRM–13]** · Modeling Non-Parallel Term Structure Shifts and Hedging · [英文 LO 与出处](#objectives)。分两次阅读时，第二次从[「把节点风险翻译成一天的金额波动」](#lo-05)接起。

**读完可做**　按关键利率节点与远期区间量化非平行移动，并求各工具的对冲规模。

**建议先修**　[VRM-12 · Applying Duration, Convexity, and DV01](../02_Core_Readings/VRM-12.md)、[QA-08 · Regression with Multiple Explanatory Variables](../02_Core_Readings/QA-08.md)

第 55 / 70 篇 · [总入口](../README.md) · [教学路线](../00_Start_Here/Route.md)

**分次精读**　[LO 01–03](#detail-01) · [LO 04–07](#detail-04)。每组读完，可以从下一组接着读。

基金用一只长债保护一组中短期债券，把总 DV01 调到零。第二天短端升、长端降，两边同时亏。需要把“整体利率”拆成按期限排列的风险。[先修：DV01](VRM-12.md)

<a id="lo-01"></a>

## 先让历史曲线告诉你常见的变化形状


把每天各期限的**利率变化**（统一 bp）排成一行，去均值，求协方差矩阵 $\Sigma$。Principal components analysis (PCA，主成分分析) 分解 $\Sigma=U\Lambda U^\top$；列 $u_j$ 是方向，特征值 $\lambda_j$ 是该方向得分方差，依次抽取最大且相互正交的方向。国债数据常见前三种近似 level（大致同向移动）、slope（长短端相对移动）、curvature（中段与两端相对移动）。符号可整体反转，具体形状与解释方差比例随样本、币种和期限变化。历史常见并不保证压力时也如此。

<a id="lo-02"></a>
<a id="lo-03"></a>
<a id="lo-04"></a>

## 把关键节点分别抬高 1 bp


Key rate（关键期限即期利率）选一组节点。只将指定节点上调，下一个／上一个节点保持，之间按规定插值成连续冲击。Key rate 01 (KR01) 以“上涨损失为正”计每个节点 +1 bp 的金额影响；中央差分也可。对同一冲击定义，组合 KR01 按头寸线性相加。例：某组合原全价 10,000,000 元，单独抬高 2 年或 10 年节点，分别得 9,999,700 和 9,999,500，故 $k=(300,500)$ 元/bp。若两个节点各同时涨 1 bp 且冲击形状之和复原平移，合计近似损失 800 元；分解依赖插值。

每单位工具 A 的节点 KR01 为 (100,20)，B 为 (0,80)。所需单位 $a,b$ 满足 $300+100a=0$、$500+20a+80b=0$，得 $a=-3,b=-5.5$。代回：短端 $300-300=0$，长端 $500-60-440=0$。负号为做空；若不能交易半单位则须取整并报告残余。矩阵若接近奇异，解会很大且对误差敏感。

<a id="lo-05"></a>

## 把节点风险翻译成一天的金额波动


日节点冲击 $x$ 用 bp，线性损益 $\Delta V=-k^\top x$。若标准差分别为 3、4 bp，相关 .5，则组合标准差
$$\sqrt{(300\cdot3)^2+(500\cdot4)^2+2(.5)(300\cdot3)(500\cdot4)}=2,570.99 \ \text{元/日}.$$
同一公式在主成分基底上成为 $\sqrt{\sum_j\lambda_j(k^\top u_j)^2}$。作为可手算的替代场景，假设两节点的 PCA 载荷为 $(1,1)/\sqrt2$ 和 $(1,-1)/\sqrt2$，得分方差为 16 和 4 bp²/日。同一个 $k$ 对两因子分别暴露 $800/\sqrt2$、$-200/\sqrt2$ 元/bp，标准差 2,280.35 元/日。只留第一项会丢掉扭曲风险。这两组协方差假设不同，结果无需相等。

<a id="lo-06"></a>
<a id="lo-07"></a>

## 即期节点与远期桶不是同一组旋钮


Forward bucket 01 把连续远期利率在某一时间区间整体提高 1 bp，再重算贴现因子，如 $D(T)=\exp[-\int_0^T f(u)du]$。提高第 2 至 5 年桶内远期，会影响 5 年后所有付款的累计折现，而单独抬升 5 年即期节点通常只改变局部插值区间。对同一经济风险可以使用两种坐标；不要把各自的分量逐项相减。区间完全覆盖曲线且 bump 定义相容时，两套分量各自的总和均近似平行 DV01。

Key rate duration（关键期限久期）将金额换成相对敏感度，$D_j=k_j/(P\,10^{-4})$，远期桶用该桶的 01 同理。上例 2 年、10 年分别为 $.30,.50$；若某远期桶 01 为 150 元，桶久期 $=150/(10^7\times10^{-4})=.15$。现金流、节点和币种必须一致，尤其不要把 bp 和小数利率混用。

<a id="deep-dive"></a>

## 深读一 · 定义节点与配置风险对冲

<a id="detail-01"></a>

### LO 01 · “第一主成分解释最多”是怎么算出来的？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Describe principal components analysis and identify the factors that are the most important drivers of term structure movements.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=24">GARP 2027 Learning Objectives · PDF 第 24 页</a></p></details>

把各期限利率按同一频率取变动、统一成 bp，再从样本协方差矩阵提取正交特征向量。对应特征值是沿该方向的变动方差。若三个特征值为 81、16、3 平方 bp，第一、二、三因子分别解释 81%、16%、3%。在不少利率样本中前三形状可解释为水平、斜率、曲率；特征向量整体变号是同一方向，不能凭正负号断言市场涨跌。组合若已对冲水平，即便第三项解释整体很少，也可能成为组合首要风险。

假设两端利率对水平因子的载荷同为 +1，对斜率因子则为 +1、−1；交易簿短、长节点的 KR01 为 +100、−100 元/bp。水平同涨 1 bp 的一阶损失为零，斜率因子单位冲击却使两条腿同向亏损，合为 200 元。主成分对全市场解释的方差与其对某个已对冲组合解释的风险可以相差很大。

<a id="detail-02"></a>

### LO 02 · 单个节点“升 1 bp”究竟改动哪条曲线？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Describe key rate shift analysis and define key rate 01 (KR01).</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=24">GARP 2027 Learning Objectives · PDF 第 24 页</a></p></details>

给出关键期限（如二、五、十年）后，在指定节点升 1 bp，其他关键点保持原值，中间期限按既定插值移动，重估组合。正值约定 $KR01_i=P_0-P_{\mathrm{bump}\,i}$，单位元/bp。它是收益率曲线方向的局部敏感度，必须说明 bump 是对 zero rate、par rate 还是某市场报价，及如何插值重建曲线；同一债用不同构造得到的节点风险可能不同。

设关键节点为 2、5、10 年，固定 2 与 10 年节点、把 5 年节点抬高 1 bp。若冲击采用关键期限间的线性插值，3.5 年处抬高半个 bp，7.5 年处也抬高半个 bp，10 年处仍为零。4 年付款的贴现值会因 5 年节点冲击而改变，故节点 KR01 并非只统计到期日恰好等于该节点的债券。

<a id="detail-03"></a>

### LO 03 · 用重估表求出的三个 KR01 如何对账？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Calculate the KR01s of a portfolio given a set of key rates.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=24">GARP 2027 Learning Objectives · PDF 第 24 页</a></p></details>

组合现值 1,000,000 元，在二、五、十年节点单独升 1 bp 后分别值 999,965、999,885、999,950。按正损失约定，节点 KR01 向量为 (35,115,50) 元/bp。当三个节点同步升 1 bp 且插值形成完整平移，一阶损失约 200 元。若实际联合重估亏 202 元，可能有曲率及插值影响；若差几千元，先查 bp 转换、节点覆盖与 rebootstrap 规则。

若短端升 2 bp、中端不动、长端降 1 bp，按正损失约定的净损失约为 $35(2)+115(0)+50(-1)=20$ 元，对应损益 −20 元。这条预测需要三笔节点风险；只知道合计平移 DV01 为 200 元，无法还原这个扭曲冲击。

<a id="detail-04"></a>

### LO 04 · 两个对冲工具都会影响两个节点，还能怎样解手数？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Calculate the positions in hedging instruments necessary to hedge the key rate risks of a portfolio.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=24">GARP 2027 Learning Objectives · PDF 第 24 页</a></p></details>

假设目标的二年、十年 KR01 向量为 (60,100)，每手工具 A 为 (5,1)，B 为 (2,6)，单位元/bp。要新增 $a,b$ 手使 $5a+2b=-60$、$a+6b=-100$。联立得 $b=-440/28=-15.714$，$a=-5.714$。先算连续解，再枚举附近整数；若取 A 空 6、B 空 16，剩余节点为 (−2,−2)。两工具敏感向量近共线时，解会要求巨大多空头寸，需检查流动性与残差容忍度。

<a id="beginner-04"></a>

从十年式先得 $a=-100-6b$，放进二年式后为 $5(-100-6b)+2b=-60$，所以 $b=-440/28$。负手数表示卖出，原因是原组合的两端都在利率上升时亏损。向整手交易取 A 卖 6、B 卖 16，二年端剩 $60-6(5)-16(2)=-2$ 元/bp，十年端剩 $100-6(1)-16(6)=-2$ 元/bp。若只二年端升 5 bp，净头寸一阶**获利**约 10 元，这也检验了负 KR01 的方向。

## 深读二 · 从节点预测波动与远期分桶

<a id="detail-05"></a>

### LO 05 · 用节点方差与用主成分方差，为什么应得到同一个答案？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Apply key rate analysis and principal components analysis to estimating portfolio volatility.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=24">GARP 2027 Learning Objectives · PDF 第 24 页</a></p></details>

假设两节点日变动协方差矩阵为 $\left(\begin{smallmatrix}5&3\\3&5\end{smallmatrix}\right)$ 平方 bp，节点 KR01 为 $(100,50)$ 元/bp。金额损益一阶为 $-k^\top\Delta y$；直接方差 $=5(100)^2+2(3)(100)(50)+5(50)^2=92{,}500$，日标准差 304.14 元。旋转到单位向量 $(1,1)/\sqrt2,(1,-1)/\sqrt2$，特征值为 8、2，方差变为 $8(150/\sqrt2)^2+2(50/\sqrt2)^2$，结果相同。只保留第一因子会漏掉斜率暴露，解释度要按该组合金额衡量。

若只保留水平因子，金额方差为 $8(150/\sqrt2)^2=90000$，得到日波动 300 元；差额 2,500 元平方来自第二项。恢复第二项应先加方差再开方，才是 304.14 元，而非在 300 上直接加第二因子的 50 元标准差。正交因子使协方差项为零，但标准差本身仍不能直接相加。

<a id="detail-06"></a>

### LO 06 · 改一段 forward，为什么可能使其后所有现金流都变价？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Describe an interest rate bucketing approach, define forward bucket 01, and compare forward bucket 01s to KR01s.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=24">GARP 2027 Learning Objectives · PDF 第 24 页</a></p></details>

按连续复利，$D(0,T)=\exp[-\int_0^T f(u)\,du]$。将 $[2,3]$ 年这一段远期利率整体升 1 bp，相当于把经过此段的现金流多折现一年的 .0001；四年、十年现金流都会受影响。节点 KR01 则按特定 spot 节点与插值改变曲线。两种分桶都能汇总利率风险，但冲击方向不同，所以不可将五年 KR01 直接当作第五段 forward bucket 01。

举例，四年后只付 100，现值为 90 元。固定四年 spot 节点不变且四年恰是关键节点时，单独上调另一个二年 spot 节点不改变这笔支付的贴现因子。若改为令第 2 至 3 年的连续远期率升 1 bp，四年因子要再乘 $e^{-.0001}$，价格下降 $90(1-e^{-.0001})=0.0090$ 元。两种冲击对相同证券给出不同敏感度，是其涵盖的时间区间不同。

<a id="detail-07"></a>

### LO 07 · 怎样把每 bp 的金额敏感度还原为可比较的 duration？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Calculate the corresponding duration measure given a KR01 or forward bucket 01.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=24">GARP 2027 Learning Objectives · PDF 第 24 页</a></p></details>

市值 250 万元组合的五年 $KR01=325$ 元/bp，同曲线下某远期区间的 bucket 01 为 −50 元/bp。相应标准化敏感度是 $325/[2{,}500{,}000(.0001)]=1.3$，远期分桶则为 $-50/[2{,}500{,}000(.0001)]=-.2$。在各自单一方向上升 10 bp 时，前者约亏 3,250 元，后者约赚 500。相加之前必须确认所有分量来自同一组可合成平移的方向。

<a id="beginner-07"></a>

先不记换算公式：五年节点升 1 bp 会损失 325 元，占净市值的 $325/2500000=.013\%$。把一个 bp 写成绝对年利率小数 .0001，再用 .00013 除以 .0001，得到每单位利率变化的相对敏感度 1.3。远期桶的 −50 元/bp 表示该段远期上升时现值反而增加，所以对应久期为负。节点和远期桶覆盖不同付款日期，报告两种久期时应分别写出所改的曲线坐标。

## 合上讲义后

同一组合先给节点损失，再按协方差合并；对冲要求一组同时方程，波动估计才需要相关矩阵。

[本章练习](../04_Practice/VRM-13.md) · [本区来源与核验边界](../07_Sources/VRM.md)

<a id="objectives"></a>

## 英文 Learning Objectives

下列顺序号为本库自建。题目中的动词和范围可与[原件页码及完整映射](../00_Start_Here/Scope.md#vrm-13)逐项核对。

1. [基础讲解](#lo-01) · [精读 01](#detail-01) · Describe principal components analysis and identify the factors that are the most important drivers of term structure movements.

2. [基础讲解](#lo-02) · [精读 02](#detail-02) · Describe key rate shift analysis and define key rate 01 (KR01).

3. [基础讲解](#lo-03) · [精读 03](#detail-03) · Calculate the KR01s of a portfolio given a set of key rates.

4. [基础讲解](#lo-04) · [精读 04](#detail-04) · Calculate the positions in hedging instruments necessary to hedge the key rate risks of a portfolio.

5. [基础讲解](#lo-05) · [精读 05](#detail-05) · Apply key rate analysis and principal components analysis to estimating portfolio volatility.

6. [基础讲解](#lo-06) · [精读 06](#detail-06) · Describe an interest rate bucketing approach, define forward bucket 01, and compare forward bucket 01s to KR01s.

7. [基础讲解](#lo-07) · [精读 07](#detail-07) · Calculate the corresponding duration measure given a KR01 or forward bucket 01.

---

上一篇 [VRM-12 · Applying Duration, Convexity, and DV01](../02_Core_Readings/VRM-12.md)　｜　**下一篇** [FMP-19 · Interest Rate Futures](../02_Core_Readings/FMP-19.md)
