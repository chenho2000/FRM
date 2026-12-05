# FMP-10 · 金融远期的公平交割价和旧合约价值

<a id="read-nav"></a>

**官方 Reading [FMP–10]** · Pricing Financial Forwards and Futures · [英文 LO 与出处](#objectives)。分两次阅读时，第二次从[「旧合约估值是新旧交割价差的现值」](#lo-05)接起。

**读完可做**　用借款和持有标的复制金融远期，把新交割价与存量合约价值分开。

**建议先修**　[FMP-04 · Introduction to Derivatives](../02_Core_Readings/FMP-04.md)、[FMP-09 · Foreign Exchange Markets](../02_Core_Readings/FMP-09.md)

第 42 / 70 篇 · [总入口](../README.md) · [教学路线](../00_Start_Here/Route.md)

**分次精读**　[LO 01–04](#detail-01) · [LO 05–08](#detail-05)。每组读完，可以从下一组接着读。

持有现货与约定未来买入有一个根本差别：持有人今天付钱，还可能在到期前收到收入。定价就是把两种办法的现金流调整到同一日期。需要[折现](../01_Finance_Foundations/03.md)和[远期损益](FMP-04.md)。

<a id="lo-01"></a>
<a id="lo-02"></a>

### 金融资产与卖空

股票、债券和外币代表权利、债权或支付能力，持有可获得股息、息票或外币利息。Short sale 先借券卖出，随后买回归还；借券人需补偿期间股息并可能支付借券费。卖空一股得 80，后以 69 买回，期间补付股息 2、借券费 1，忽略现金利息，净赚 $80-69-2-1=8$。若上涨，买回成本无固定上限。

<a id="lo-03"></a>
<a id="lo-04"></a>

### 融资复制决定交割价

无收入资产 $S_0$，零息贴现因子 $D(0,T)$，借钱买现货与买入远期相比，在终点都取得资产，故公平交割价 $F_{0,T}=S_0/D(0,T)$。连续复利常数 $r$ 时等于 $S_0e^{rT}$。现价 100、年有效 5%、一年期公平价 105；若可卖远期 108，借 100 买现货并卖远期，到期收 108 还 105，锁 3。反向套利需要能借券卖出。期货逐日付现、远期通常到期付现。

<a id="lo-05"></a>
<a id="lo-06"></a>

### 旧合约估值是新旧交割价差的现值

$K$ 是旧合约的固定交割价，$F_{t,T}$ 是今天新合约的公平交割价。卖出一笔同到期新远期抵消旧多头，剩下到期确定价差，故 $v_t=D(t,T)(F_{t,T}-K)$，是一单位旧多头的价值。若不付息股票现价 108、余一年，$D=1/1.05$，旧 $K=105$，则 $v=108-105/1.05=8$。若余期确定股息现值为 3，要减去持有现货才可领取的股息，得 $v=(108-3)-105/1.05=5$，新 $F=105(1.05)=110.25$。若连续比例收益率 $q$，预付远期价值为 $S_te^{-q(T-t)}$，再减 $KD$；例如 $S=100,q=2\%,r=5\%,T-t=1,K=100$，得 $100(e^{-0.02}-e^{-0.05})=2.90$。持有与买入远期的收入归属决定符号。

<a id="lo-07"></a>
<a id="lo-08"></a>

### 期货每日结算带来的利率效应

利率确定时，同标的同到期的期货、远期理论报价相同。利率随机且现货与利率正相关，多期货者一般在利率高时收到盈利、低时为亏损融资，这一特性通常使期货报价较远期高；相关性相反则方向反转。股指把分红视为连续 $q$，$F=S e^{(r-q)\tau}$。指数 4000、$r=4\%,q=2\%,\tau=0.5$，得 4040.20 点。每点 50 美元的名义价值为 202,010.03 美元；公平新开期货本身价值为零，随后若上涨 10 点，多一手现金收益 500 美元。期货偏贵可买复制篮子、卖期货；股指调整、交易成本和分红不确定会吞噬价差。[MIT 远期定价](../07_Sources/FMP.md#forward)

<a id="deep-dive"></a>

## 用复制关系为远期定价

<a id="detail-01"></a>

### LO 01 · 哪些权利属于持有资产，哪些只属于远期？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Define and describe financial assets.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=16">GARP 2027 Learning Objectives · PDF 第 16 页</a></p></details>

股票给现持有人股息和所有者权利，债券给息票与本金，存款给约定利息。它们是对未来现金流或权益的金融请求权。买一份未来交割某股的 forward，在交割日前通常没有股东表决权，也不直接收到这段期间的股息。应先列标的持有者独享的收入，算复制成本时从现货价格扣去收入现值。一个金融资产即使没有固定合同收益，也可有可转让的市场价值。

<a id="beginner-01"></a>

把“请求权”译成两张收款单。甲今天买入一股；乙今天签远期，只约定半年后以 50 元买入同一股票。若三个月后股票对有权股东派 2 元股息，届时由甲领取，乙当日没有这笔收款。半年后即使股价跌成 46 元，乙仍须付 50 元接股，交割时损益为 $46-50=-4$ 元；若涨到 54 元则为 +4 元。甲已提前出资并享有期间股东权益，乙承诺未来交割。两份头寸虽然都受股价影响，比较价格时还要补上期间的股息和垫资。

<a id="detail-02"></a>

### LO 02 · 借来的股在除息日发生了什么？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Define short-selling and calculate the net profit of a short sale of a dividend-paying stock.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=16">GARP 2027 Learning Objectives · PDF 第 16 页</a></p></details>

卖空者借 80 股以每股 25 卖出，之后按 22 买回。期间付出替代股息每股 .40、借券费总共 16，忽略卖空所得利息。已实现利润 $80(25-22)-80(.40)-16=192$ 元。若股票在借券期间分红，出借人原有经济权益仍须补偿；股价跌幅不等于空头利润。若借券被提前召回，要在不同日期重算买回价与费用。

<!-- reread-fmp-start -->

可以反问买回价要低到多少才有正利润。空头起初收 $80(25)$，最终要付 $80S_T$、股息补偿 32 和借券费 16。令净额为零，得 $S_T=25-(32+16)/80=24.40$ 元。若只跌到 24.80，方向判断虽对，净亏仍为 32 元。

<!-- reread-fmp-end -->

<a id="detail-03"></a>

### LO 03 · 价值、报价和逐日盯市该放在哪张时间线上？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Describe the differences between forward and futures contracts and explain the relationship between forward and spot prices.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=16">GARP 2027 Learning Objectives · PDF 第 16 页</a></p></details>

现货 $S_t$ 是今天买一单位立即交付资产的价格；$F_{t,T}$ 是今天订立、到 $T$ 交付的公允价格；期货报价则用来计算每日结算款。若标的不产生收入且只需融资买入，一年利率为正，交割价通常高于今日现货以补偿资金成本。持有期间若收高股息，净 carry 可能为负，远期也可能低于现货。这个比较来自可复制的跨期现金流，与对明年涨跌的预测分开。

<a id="beginner-03"></a>

两人都按 100 元买入一单位相同标的的合约，第一天结算价 92 元，第二天到期价 105 元。设期货到期收敛到现货价，远期按差额在第二天结算，忽略利息和费用。期货多头先付 $100-92=8$ 元，次日收 $105-92=13$ 元，合计赚 5 元；远期多头第一天不收付，第二天一次收 $105-100=5$ 元。期末结果在这个假设下相同，但只有期货多头必须在第一天拿出 8 元。如果题目给的是今天的现货价，要先把整段持有的融资和收入换算到交割日，才能求今天可以锁定的远期价。

<a id="detail-04"></a>

### LO 04 · 市场远期过低时，反套利如何运作？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Calculate the forward price given the underlying asset’s spot price and describe an arbitrage argument between spot and forward prices.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=16">GARP 2027 Learning Objectives · PDF 第 16 页</a></p></details>

无收入资产现货 150，六个月贴现因子 .98，公允交割价 $150/.98=153.0612$。实际可买远期价 151，低于该值。若可无费用借到一股，今天卖空收 150 并存至到期，到期存款成为 153.0612，付 151 依远期买股还给出借人，净得 2.0612 元。若卖空所得受限、借券费高或标的不能交付，理论复制下界可能无法实现；反方向套利需要的交易条件与正向不完全对称。

<a id="beginner-04"></a>

为什么从 150 **除以** .98 开始？贴现因子 .98 的意思是今天存 .98 元，在到期日可取 1 元。要比较半年后的交割价，就问“现在借 150 买一股，半年后须还多少”：若到期还 $X$，则 $.98X=150$，故 $X=153.0612$ 元。只改市场报价，若有人愿按 156 元买入半年远期，今天借 150 元买股，同时卖出这份远期；到期交股收 156 元，还债后剩 $156-153.0612=2.9388$ 元。配合前文 151 元的低报价，可以看出贵了就锁定未来售价，便宜了则锁定未来买价。两种自融资策略都依赖能执行题设中的现货、融资和交割交易。

<a id="detail-05"></a>

### LO 05 · 为什么同一标的和到期会有不同的旧合约价值？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Differentiate between the forward price and the value of a forward contract.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=16">GARP 2027 Learning Objectives · PDF 第 16 页</a></p></details>

交割价 $K$ 是签订时固定在合同中的数字；今日公允远期价 $F$ 随市场重定。用一张反向新远期锁定旧多头的到期金额 $F-K$，今日价值为 $D(F-K)$。例如尚有六个月，$D=.98$，新价 110，旧 $K=108$，每单位多头值 1.96 元；另一张旧多头若 $K=114$ 则值 -3.92 元。新签公允合约初值零，旧合约的交割价不会自动改成 110。

<a id="beginner-05"></a>

设你手上的旧合同是以每股 108 元买入 **100 股**。今天无需改旧合同，只需反向签一张同日按 110 元卖 100 股的新远期。到期不论股价是 80 还是 140 元，先付 10,800 元收股，再交同样的股收回 11,000 元，都确定净收 200 元。既然到期款已锁定，就用六个月贴现因子 .98 换算成今天的 196 元。这是旧多头的公允价值；若从承诺按 108 元卖股的一方看，同一合同现值为 −196 元。估值题要区分每股报价、股数和整份合同的价值。

<a id="detail-06"></a>

### LO 06 · 有现金股息、有股息率和无收入时怎样共用一个估值式？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Calculate the value of a forward contract on a financial asset that does or does not provide income or yield.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=16">GARP 2027 Learning Objectives · PDF 第 16 页</a></p></details>

先找能保证在到期收到一单位资产的今日成本 $A$（prepaid forward）。无收入时 $A=S$；已知现金收入现值 $I$ 时 $A=S-I$；可连续按比例再投资、股息率确定为 $q$ 时 $A=Se^{-q\tau}$。旧多头都用 $v=A-KD$。同取 $S=80,D=.96,K=82$，无收入得 1.28 元，现金股息现值 2 时得 -0.72 元。若改为一年连续股息率 2%，则得 -0.3041 元。三种情况互斥；不要既减现金股息又使用含同一股息的 $q$。

<!-- reread-fmp-start -->

若标的按连续比例 $q$ 分派并可立即按原股价再投资，今天买 $e^{-q\tau}$ 股，到期股数增长为 $e^{-q\tau}e^{q\tau}=1$。这就说明预付取得未来一股的成本为何是 $Se^{-q\tau}$。旧多头还要到期支付 $K$，因此从该成本减去 $KD$。本例无收入的旧合约账面为正；有股息后少了持货收入，旧多头可能转成负值，却不改变原定交割价 82。

<!-- reread-fmp-end -->

<a id="detail-07"></a>

### LO 07 · 标的价格和利率同涨时，谁从日结算受益？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Explain the relationship between forward and futures prices.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=16">GARP 2027 Learning Objectives · PDF 第 16 页</a></p></details>

若标的涨时短期利率也较高，期货多头收到正 VM 时可以高利率投资，而亏损时融资利率较低。其他条件相同，这使同一报价下多头偏爱期货；均衡期货报价可高于对应远期。负相关可能反向。确定利率或相关影响可忽略时两者近等价。此判断依交易现金流和相关方向，不能仅由“都在未来交割”推出严格相等。

可把中间的利润放到同一天比较。假设两份合约到期日相同，价格先涨或先跌，每单位期货第一天分别收 10 或付 10，到期价格恰好回到最初约定价。若先涨那天可按余期利率 2% 投资，到期连本带息为 10.20，再付回 10，剩 +0.20。若先跌时只能按余期利率 0.5% 融资，到期收回 10 再还 10.05，剩 −0.05。同一路径下，到期一次净结算的远期都为零。这两个情景解释利率与盯市现金流共变的方向；市场报价差还需要各情景的定价权重。

<a id="detail-08"></a>

### LO 08 · 指数期货怎样检查价格偏离并把指数点数变成钱？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Calculate the value of a stock index futures contract and explain the concept of index arbitrage.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=16">GARP 2027 Learning Objectives · PDF 第 16 页</a></p></details>

指数 3,000 点、合同乘数每点 25 元、$T=.5$ 年、连续 $r=.04,q=.02$。可重建指数篮子、股息按假设再投资时，理论期货 $3000e^{(.04-.02).5}=3{,}030.151$ 点。一张的理论名义为 75,753.76 元，不是买入时必须付出的价款。若期货报 3,050 点且可锁融资，买篮子卖期货的简化到期价差约 $(3050-F_{\rm fair})25=496.24$ 元，需再扣跟踪误差、税费和交易成本。每日重置后合约市值与名义金额也须分开。

<!-- reread-fmp-start -->

复制 1 单位到期指数篮子，股息再投资时今天只需买 $e^{-qT}$ 单位。以连续利率借钱持有到期，资金成本为 $S_0e^{-qT}e^{rT}$，即式中的远期价；本题利率确定，采用相同理论期货价。若次日结算价由 3,050 降至 3,045，空一手的当日现金收入只是 $(3050-3045)25=125$ 元，不能把约 7.6 万的合约名义当作收到的款项。

<!-- reread-fmp-end -->

[本章专题来源与版本](../07_Sources/FMP.md#forward) · [新增算例复核](../08_Quality_Checks/Deep-FMP.md)

## 读后检验

逐一说明 $S,F,K,v$ 的单位和观察日期。拿到一项股息时，问远期买方在结算前能否收到它。

[英文自测](../04_Practice/FMP-10.md) · [分主题来源与核验范围](../07_Sources/FMP.md)

<a id="objectives"></a>

## 英文 Learning Objectives

下列顺序号为本库自建。题目中的动词和范围可与[原件页码及完整映射](../00_Start_Here/Scope.md#fmp-10)逐项核对。

1. [基础讲解](#lo-01) · [精读 01](#detail-01) · Define and describe financial assets.

2. [基础讲解](#lo-02) · [精读 02](#detail-02) · Define short-selling and calculate the net profit of a short sale of a dividend-paying stock.

3. [基础讲解](#lo-03) · [精读 03](#detail-03) · Describe the differences between forward and futures contracts and explain the relationship between forward and spot prices.

4. [基础讲解](#lo-04) · [精读 04](#detail-04) · Calculate the forward price given the underlying asset’s spot price and describe an arbitrage argument between spot and forward prices.

5. [基础讲解](#lo-05) · [精读 05](#detail-05) · Differentiate between the forward price and the value of a forward contract.

6. [基础讲解](#lo-06) · [精读 06](#detail-06) · Calculate the value of a forward contract on a financial asset that does or does not provide income or yield.

7. [基础讲解](#lo-07) · [精读 07](#detail-07) · Explain the relationship between forward and futures prices.

8. [基础讲解](#lo-08) · [精读 08](#detail-08) · Calculate the value of a stock index futures contract and explain the concept of index arbitrage.

---

上一篇 [FMP-09 · Foreign Exchange Markets](../02_Core_Readings/FMP-09.md)　｜　**下一篇** [FMP-11 · Commodity Forwards and Futures](../02_Core_Readings/FMP-11.md)
