# VRM-16 · 动态对冲一份已经卖出的期权

<a id="read-nav"></a>

**官方 Reading [VRM–16]** · Option Sensitivity Measures: The “Greeks” · [英文 LO 与出处](#objectives)。分两次阅读时，第二次从[「先调 gamma 再调 delta」](#lo-06)接起。

**读完可做**　按合约乘数汇总 Greeks，先调 gamma 再调 delta，并解释再平衡后仍存的风险。

**建议先修**　[VRM-15 · The Black-Scholes-Merton Model](../02_Core_Readings/VRM-15.md)、[FMP-14 · Trading Strategies](../02_Core_Readings/FMP-14.md)

第 60 / 70 篇 · [总入口](../README.md) · [教学路线](../00_Start_Here/Route.md)

**分次精读**　[LO 01–03](#detail-01) · [LO 04–06](#detail-04) · [LO 07–09](#detail-07)。每组读完，可以从下一组接着读。

做市商卖出股票 call，赚取的权利金已经确定，未来交割成本还随标的、波动率和剩余时间变化。用 Greeks（价格对各输入的局部敏感度）决定今天做什么，以及什么时候再做。[先修：BSM](VRM-15.md)

<a id="lo-01"></a>
<a id="lo-02"></a>

## 裸头寸、备兑与止损


卖一份 call 却没有标的称为 naked short call，股价大涨时理论亏损无上限；covered call 是持股同时卖出对应数量 call，已有股票可交割，上涨收益被截断，股价大跌仍会亏。卖 put 即使留足现金，也要承担按执行价买入暴跌标的的损失。每次谈“有保护”先问哪个方向和数量已覆盖。

Stop-loss hedging 可在股价上涨越过执行价时买入标的以覆盖空 call，跌回时卖掉恢复裸头寸。直觉是到期实值时手上有股票。但在震荡中可能反复高买低卖，有价差、费用和跳空；只要越过阈值后才成交，买入价便未必是 $K$。这与按连续变化的 delta 配股不同。

<a id="lo-03"></a>
<a id="lo-04"></a>
<a id="lo-05"></a>
<a id="lo-07"></a>

## 一股标的到底该配多少


设欧式期权每份对应一股，$T$ 为剩余年数，$r,q,\sigma$ 均按年，$\phi,N$ 为标准正态密度和分布函数，$d_1,d_2$ 如前章。Delta 为 $\partial V/\partial S$，call 的 $\Delta_C=e^{-qT}N(d_1)$，put 的 $\Delta_P=e^{-qT}[N(d_1)-1]$。若 $S=K=100,r=.05,q=0,\sigma=.2,T=1$，call delta $=N(.35)=0.63683$ 股/份，put delta 为 -0.36317。卖出 1,000 股权利对应的 call 得约 −637 股 delta，应买入约 637 股抵消对很小股价移动的一阶损益。delta 会随时间、标的和波动变化，需再平衡并计入手续费和融资。

Gamma 是 delta 对股价的斜率 $\Gamma=e^{-qT}\phi(d_1)/(S\sigma\sqrt{T})$，vega 是波动上调 1.00 时的价格导数 $\nu=Se^{-qT}\phi(d_1)\sqrt{T}$。本例 $\Gamma=0.018762$，$\nu=37.5240$；波动率从 20% 到 21% 只增加 .01，故每股期权约涨 0.3752 元。Call 和 put 在同输入下 gamma、vega 相同。长 vanilla 期权两者为正。Rho 是价格对利率的偏导，欧式 call 的 $KTe^{-rT}N(d_2)>0$；报“每 1 个百分点”仍须乘 .01。Theta 是日历时间流逝的偏导，$\Theta=-\partial V/\partial T$，年 theta 换日 theta 要声明日历天或交易天口径。

小变动时 $\Delta V\approx\Delta\,\Delta S+\frac12\Gamma(\Delta S)^2+\Theta\Delta t+\nu\Delta\sigma+\mathrm{Rho}\,\Delta r$；不要把百分比变化直接代作价格变化。BSM 的限制式 $\Theta+(r-q)S\Delta+\tfrac12\sigma^2S^2\Gamma=rV$ 把时间损耗与持仓、曲率及融资联系起来；相同欧式标的参数下 $\nu=S^2\sigma T\Gamma$。Long gamma 常以 theta 损耗为代价，但利息与股息可影响 theta 符号。

<a id="lo-06"></a>
<a id="lo-08"></a>

## 先调 gamma 再调 delta


组合敏感度按**带符号数量 × 合约乘数**加总。例如现有组合 delta $+120$ 股，gamma $-40$（股/元），vega $-800$ 元/单位波动率。可交易另一只同标的期权每股权利 $\Delta_H=.50,\Gamma_H=.02,\nu_H=8$。先买 $40/.02=2,000$ 股权利（若每合约 100 股则 20 张），使 gamma 为零，随后 delta 变 $120+2,000(.5)=1,120$ 股，卖空 1,120 股现货使其也为零。最终 vega 为 $-800+2,000(8)=15,200$ 元/单位波动率，等于每 1 个波动率百分点 152 元。股票 gamma、vega 为零，故最后一步不会破坏 gamma 匹配。要再消去 vega，一般需要另一种敏感度比例不同的期权，等式独立才有解。

下个估值日，每个期权的 gamma 和 delta 都可能变化。先用新行情重算原组合及对冲工具的 Greeks，解使总 gamma 为零的新合约数量；再汇总新 delta，买卖股票补齐差额。若跳空或流动性不足，报告实际残余敞口和调整成本。

<a id="lo-09"></a>

## 为股票组合设下限


Portfolio insurance（组合保险）可以持有股票并买保护性 put，到期价值为 $S_T+(K-S_T)^+=\max(S_T,K)$，但需先付权利金。没有可交易 put 时，可动态复制整个“股票加 put”的 delta $1+\Delta_P$，把剩余资金配给无风险资产；股价跌时 put delta 更负，减少股票权重，股价涨时增加。初始资金要能覆盖股票加 put 的价值，且离散调仓、跳空、交易成本或指数与实际组合不完全对应都会削弱保护。它与对冲一本空期权交易簿共享 delta 复制逻辑，但目标分别是造出保护性支付与消除已有局部暴露。

<a id="deep-dive"></a>

## 深读一 · 仓位方向、止损与动态 delta

<a id="detail-01"></a>

### LO 01 · 备兑会消除哪些风险、保留哪些风险？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Describe and assess the risks associated with naked and covered option positions.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=25">GARP 2027 Learning Objectives · PDF 第 25 页</a></p></details>

以 100 买 1 股、以 4 卖执行价 110 的 call，到期若股价 140，持股加卖权利按 $110+4-100=14$ 净赚；若仅裸卖 call，则 $4-(140-110)=-26$。若终价 60，备兑净亏 36，裸卖该 call 却保住权利金 4。Covered 只说明行权时已有交付标的，不表示整笔组合有下跌保护。对 put 的保证金或现金担保也只保证有资金履约，不保证买入的标的保持价值。

<a id="beginner-01"></a>

由两条腿写总账。到期持股价值是 $S_T$，卖出 call 要付 $\max(S_T-110,0)$，最初股票和权利金合计净投入 96 元。利润于是为 $\min(S_T,110)-96$。横盘在 100 时赚 4 元，终价低于 96 时开始亏损，涨到 110 以后利润统一为 14 元。裸卖的起始状态则只有 4 元权利金，股价越过 114 才从盈利变成亏损，继续上涨还要继续赔。两种头寸即使都卖出同一份 call，资产来源不同，盈亏分界也不同。

<a id="detail-02"></a>

### LO 02 · 阈值对冲为何会在来回穿越时亏钱？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Describe the use of a stop-loss hedging strategy, including its advantages and disadvantages, and explain how this strategy can generate naked and covered option positions.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=25">GARP 2027 Learning Objectives · PDF 第 25 页</a></p></details>

卖出 $K=100$ 的 call，规则设“高于 100 时持一股，低于 100 时不持”。若市场从 99 跳到 102，买股需付 102；随后跌至 98，卖出收 98。即使忽略佣金，仅这一轮股票交易已亏 4，而此时又回到 naked 状态。规则容易执行且深度实值时可备交割，但越过阈值的跳跃、买卖价差和反复穿越的成本决定终值，不能只看最后是否拥有股票。

<a id="beginner-02"></a>

假设投资者最初裸卖该 call 收入 3 元且忽略利息。路径甲从 99 缓跌到到期 98，全程无需买股，call 到期不行权，利润 3 元。路径乙从 99 跳至 102 又跌至 98，按规则的股票往返亏 4 元，同样的 call 到期仍无支付，组合却净亏 1 元。两条路径终价相同，差额全来自途中把空 call 由裸头寸变成备兑、又解除备兑的实际成交。判断止损策略不能只查看到期支付图。

<a id="detail-03"></a>

### LO 03 · 股息改变 delta 时，照搬无股息数字会怎样？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Calculate the delta of an option.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=25">GARP 2027 Learning Objectives · PDF 第 25 页</a></p></details>

对连续股息率 $q$ 的欧式 call，$\Delta=e^{-qT}\Phi(d_1)$；put 为 $e^{-qT}[\Phi(d_1)-1]$。取 $S=K=100,q=r=.03,\sigma=.2,T=1$，得 $d_1=.1$，两者 delta 为 0.52387 与 -0.44657 股/股权利。差值等于 $e^{-.03}$，可由带股息的 put–call parity 对 $S$ 求导检验。delta 是局部价格斜率，不是任意一次大涨中确定能实现的损益，通常也不等于真实行权概率。

设现在分别买入 100 股权利的 call 与 put，除此无仓位。标的从 100 上移 0.10 元，call 头寸的一阶损益约为 $100(.52387)(.10)=+5.24$ 元；put 头寸约为 $100(-.44657)(.10)=-4.47$ 元。两组头寸的结果分别计算。delta 正负保留了谁在上涨时受益，份数、乘数与每股报价则把斜率转换为交易台的货币量。

<a id="detail-04"></a>

### LO 04 · delta 从 .55 到 .68 时实际要买几股？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Explain delta hedging for an option position, including its dynamic aspects.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=25">GARP 2027 Learning Objectives · PDF 第 25 页</a></p></details>

做市商卖出 30 张每张 100 股的 call，初始 option delta 为 −1,650 股，买入 1,650 股做局部中性。股价上涨后每股 call 的 delta 变 .68，此时空期权为 −2,040 股；原股票仍为 +1,650，净 −390，须再买 390 股。应只交易差额；若反复买入整套新对冲，头寸会成倍膨胀。连续调仓的理论复制在实际会留下跳空、离散 gamma 与执行成本。

<a id="beginner-04"></a>

把“要持有的股票总数”和“今天要下单的数量”分两列。新的目标由 $30\times100\times.68=2040$ 得出，已有 1,650 股，所以要交易 390 股。若股价此后再小涨 0.10 元且其他输入暂稳，旧股票约赚 165 元，空 call 一阶约亏 204 元，未调仓净亏 39 元。新买 390 股会额外赚 39 元，抵掉这次局部变化。它无法追回 delta 改变之前已经发生的损益。

## 深读二 · 二阶风险、聚合与组合保险

<a id="detail-05"></a>

### LO 05 · 为什么 gamma 与 vega 对同一欧式期权都可能为正？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Define and describe vega, gamma, theta, and rho for option positions and calculate the gamma and vega of an option.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=25">GARP 2027 Learning Objectives · PDF 第 25 页</a></p></details>

Gamma 是斜率随股价变化的速度，长普通期权可在不利端少亏、有利端多赚，产生正曲率；vega 是期权对波动参数的小变动，波动增大提升这一非对称收益的价值。沿用 $r=q=.03,\sigma=.2,T=1,S=100$，$\Gamma=e^{-.03}\phi(.1)/(100\cdot.2)=0.019261$ 股/元，$\nu=100e^{-.03}\phi(.1)=38.5221$ 元/单位波动率，即每升一个百分点约 0.3852 元。Theta 衡量日历时间推进的价格变化，rho 衡量无风险利率改变；两者的方向取决于权利、持仓及资金现金流。

因为 $\partial d_1/\partial S=1/(S\sigma\sqrt T)$，对 $\Delta_C=e^{-qT}\Phi(d_1)$ 再求一次导数便得到上式的 gamma。若股价升 1 元，本例 delta 约增加 0.01926 股/份；这与期权价格在原 delta 上另外获得的二阶项 $\tfrac12(.019261)(1)^2$ 不是同一个量。若改动的是波动率从 20% 至 20.5%，则 vega 一阶价格影响约 $38.5221(.005)=0.1926$ 元/份。

<a id="detail-06"></a>

### LO 06 · 昨天双中性的组合今天该按什么顺序恢复？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Explain how to implement and maintain a delta-neutral and gamma-neutral position.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=25">GARP 2027 Learning Objectives · PDF 第 25 页</a></p></details>

对冲前全组合 gamma 为 +120 股/元、delta 为 −300 股；可交易期权每股权利 gamma .04、delta .60。先变动 $x=-120/.04=-3{,}000$ 股权利，使 gamma 清零；此时总 delta 为 $-300-3{,}000(.60)=-2{,}100$ 股，再买 2,100 股现货。明天按**整本现存头寸**的新 Greeks 重算差额。无法整手成交时复核剩余 gamma 与 delta；单只股票的 gamma 为零，无法代替第一步的期权。

<a id="beginner-06"></a>

试把次序倒过来：先买 300 股，会令现有 delta 暂时归零，但股票本身 gamma 为零，所以 +120 的 gamma 仍全在。随后卖出 3,000 股权利的期权虽将 gamma 调零，又产生 $-3000(.60)=-1800$ 股 delta，还得再买 1,800 股。两笔股票合计 2,100 股，恰好是先配 gamma 时只需成交一次的股数。若每张合约对应 100 股，这笔期权交易为卖 30 张。最终双中性仅针对标的价格的一阶、二阶局部冲击，若市场隐含波动率变了，组合仍可能有 vega 损益。

<a id="detail-07"></a>

### LO 07 · theta 损耗是否总可由已赚的 gamma 抵消？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Describe the relationship between delta, theta, gamma, and vega.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=25">GARP 2027 Learning Objectives · PDF 第 25 页</a></p></details>

在 $r=q=0$ 的 BSM 条件下，$\Theta=-\tfrac12\sigma^2 S^2\Gamma$，其中 $\Theta$ 按年。连续自融资的 delta 对冲消去一阶价格风险；一天的小步近似为 $\Theta\Delta t+\tfrac12\Gamma(\Delta S)^2$。若当日实际价格移动的平方恰等于模型方差项 $\sigma^2S^2\Delta t$，才在此近似下恰抵。由 $\nu=S^2\sigma T\Gamma$ 可知同一欧式头寸的曲率与波动率暴露相关；期限或标的不同的对冲期权，其 gamma/vega 比率也不同。

设 $S=100,\sigma=.2,\Gamma=.02$，零利率、零股息，近似一年 250 个交易日。由公式年度 theta 为 $-.5(.2)^2(100)^2(.02)=-4$ 元，一天约 −0.016 元。若股价完全不动，局部 delta 中性头寸主要承受这笔时间损耗。若移动幅度为 $100(.2)/\sqrt{250}\approx1.265$ 元，则 gamma 项约 +0.016 元，恰抵 theta。上述比较固定估值波动；若隐含波动也重估，还要另加 vega 项。

<a id="detail-08"></a>

### LO 08 · 交易台的 Greeks 报告如何按头寸对账？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Calculate the delta, gamma, and vega of a portfolio.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=25">GARP 2027 Learning Objectives · PDF 第 25 页</a></p></details>

组合有 2 张多头 call 和 1 张空头 put，乘数均为 100 股；每股权利的 $(\Delta,\Gamma,\nu)$ 分别为 $(.60,.02,15)$ 与 $(-.35,.03,12)$，vega 以每 1.00 波动率计。总 delta $=200(.60)-100(-.35)=155$ 股，gamma $=200(.02)-100(.03)=1$ 股/元，vega $=200(15)-100(12)=1{,}800$ 元/单位波动率，即每个百分点 18 元。空头 put 的 delta 为正，但 gamma 和 vega 为负；若单位本来就是每个百分点，不可再乘 .01。

若股价涨 0.50 元、隐含波动率同时升 1 个百分点，暂忽略时间及交叉项，近似损益为 $155(.5)+\tfrac12(1)(.5)^2+1800(.01)=95.625$ 元。这里 gamma 用股价变化的平方，vega 用年化波动率的小数变化；把“1 个百分点”代为 1 会让 vega 贡献从 18 错成 1,800 元。

<a id="detail-09"></a>

### LO 09 · 一个到期保底的组合，在下跌后为什么反而卖股？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Describe how to implement portfolio insurance and how this strategy compares with delta hedging.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=25">GARP 2027 Learning Objectives · PDF 第 25 页</a></p></details>

持 1 股加执行价 $K$ 的保护性 put，到期最终价值至少 $K$，前提是权利可履约并持有到期，初始权利金另付。若用动态持仓复制该组合，股票配置按 $1+\Delta_P$：例如股价下跌后 put delta 从 −.25 降至 −.70，每个原始股单位的目标股票从 .75 降至 .30，需要卖 .45 股并增加无风险资产。它模拟未来的保底支付；普通 delta 对冲整本交易簿追求当下净敏感度为零。隔夜大跌、停牌或融资紧张时来不及卖股，动态方案的名义保底可能失效。

若 $S_0=100$、保护性 put 的 $K=95$、权利金 3，买股加买权利的初始成本为 103，忽略利息。到期股价 70 时，股票值 70 加 put 收 25，财富为 95，损益为 −8；若股价 120，put 无支付，财富为 120，损益为 +17。保护的是到期资产价值下限，且付费后仍可能亏损。用股票动态复制时，隔夜从 100 直接跳到 70 可能使交易员赶不上目标仓位调整。

## 合上讲义后

先问期权是买还是卖、合约乘数和 vega 单位，再选能产生所需二阶敏感度的工具。局部中性只描述当前状态，不能当作长期保证。

[本章练习](../04_Practice/VRM-16.md) · [本区来源与核验边界](../07_Sources/VRM.md)

<a id="objectives"></a>

## 英文 Learning Objectives

下列顺序号为本库自建。题目中的动词和范围可与[原件页码及完整映射](../00_Start_Here/Scope.md#vrm-16)逐项核对。

1. [基础讲解](#lo-01) · [精读 01](#detail-01) · Describe and assess the risks associated with naked and covered option positions.

2. [基础讲解](#lo-02) · [精读 02](#detail-02) · Describe the use of a stop-loss hedging strategy, including its advantages and disadvantages, and explain how this strategy can generate naked and covered option positions.

3. [基础讲解](#lo-03) · [精读 03](#detail-03) · Calculate the delta of an option.

4. [基础讲解](#lo-04) · [精读 04](#detail-04) · Explain delta hedging for an option position, including its dynamic aspects.

5. [基础讲解](#lo-05) · [精读 05](#detail-05) · Define and describe vega, gamma, theta, and rho for option positions and calculate the gamma and vega of an option.

6. [基础讲解](#lo-06) · [精读 06](#detail-06) · Explain how to implement and maintain a delta-neutral and gamma-neutral position.

7. [基础讲解](#lo-07) · [精读 07](#detail-07) · Describe the relationship between delta, theta, gamma, and vega.

8. [基础讲解](#lo-08) · [精读 08](#detail-08) · Calculate the delta, gamma, and vega of a portfolio.

9. [基础讲解](#lo-09) · [精读 09](#detail-09) · Describe how to implement portfolio insurance and how this strategy compares with delta hedging.

---

上一篇 [VRM-15 · The Black-Scholes-Merton Model](../02_Core_Readings/VRM-15.md)　｜　**下一篇** [VRM-01 · Measures of Financial Risk](../02_Core_Readings/VRM-01.md)
