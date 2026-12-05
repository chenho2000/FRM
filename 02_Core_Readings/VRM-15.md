# VRM-15 · 从股价扩散到屏幕上的期权报价

<a id="read-nav"></a>

**官方 Reading [VRM–15]** · The Black-Scholes-Merton Model · [英文 LO 与出处](#objectives)。分两次阅读时，第二次从[「股息、外汇、期货与提前执行」](#lo-06)接起。

**读完可做**　从输入经 BSM 算欧式期权价值、反求隐含波动率，并处理股息、外汇和稀释。

**建议先修**　[VRM-14 · Binomial Trees](../02_Core_Readings/VRM-14.md)、[QA-03 · Common Univariate Random Variables](../02_Core_Readings/QA-03.md)

第 59 / 70 篇 · [总入口](../README.md) · [教学路线](../00_Start_Here/Route.md)

**分次精读**　[LO 01–04](#detail-01) · [LO 05–08](#detail-05)。每组读完，可以从下一组接着读。

交易员手上有股价、行权价、到期日和一张欧式期权报价。给定波动率可计算模型价值，反过来也可问“什么波动率会使报价成立”。[先修：复制与风险中性定价](VRM-14.md)

<a id="lo-01"></a>
<a id="lo-02"></a>

## 对数价格、实际收益和历史波动率


在无股息几何布朗运动 $dS/S=\mu\,dt+\sigma\,dW$ 中，年化瞬时漂移为 $\mu$，标准布朗增量 $dW$ 的方差为 $dt$。因此 $\ln(S_T/S_0)\sim N((\mu-\sigma^2/2)T,\sigma^2T)$，价格保持正值且为对数正态。实际概率下 $E[S_T]=S_0e^{\mu T}$，简单期望回报 $e^{\mu T}-1$，期望对数回报则为 $(\mu-\sigma^2/2)T$。若 $\mu=.08,\sigma=.20,T=1$，二者分别为 8.329% 和 6%；不能对平均对数收益简单取指数替代平均简单收益。若 $\mu$ 表示总回报漂移、另有连续股息 $q$，价格漂移须减 $q$。

例：无股息收盘价序列 $100,\ 100e^{.01},\ 100e^{-.01},\ 100e^{.02}$。日对数回报为 .01、−.02、.03；全期 realized simple return 为 $e^{.02}-1=2.020\%$。日样本标准差用分母 $n-1$，$s=0.02517$，假设日收益近似不自相关、波动可按时间换算，252 个交易日年化为 $s\sqrt{252}=39.95\%$。股息或拆股需按所求回报口径调整，三个观测仅演示运算。

<a id="lo-03"></a>
<a id="lo-04"></a>
<a id="lo-05"></a>

## 给定波动率求价格，给定价格求波动率


Black–Scholes–Merton (BSM) 假设可连续交易与无摩擦融资卖空、无套利、标的连续扩散、给定常数年化波动率和无风险利率，并按欧式到期一次行权和规定股息口径定价。动态复制消去瞬时股价风险，带来风险中性定价；真实漂移 $\mu$ 不进入欧式价格。

令 $T$ 为剩余年数，$S$ 为即期价格、$K$ 为行权价，$r,q$ 为连续复利年率与连续股息率，$N$ 为标准正态分布函数。无股息令 $q=0$。
$$d_1=\frac{\ln(S/K)+(r-q+\sigma^2/2)T}{\sigma\sqrt T},\quad d_2=d_1-\sigma\sqrt T,$$
$$C=Se^{-qT}N(d_1)-Ke^{-rT}N(d_2),\quad P=Ke^{-rT}N(-d_2)-Se^{-qT}N(-d_1).$$
取 $S=K=100,r=.05,q=0,\sigma=.20,T=1$，$d_1=.35,d_2=.15$，代入得 $C=10.4506$、$P=5.5735$ 元/股。检查 $C-P=S-Ke^{-rT}$。权利是未来获得上行或下行支付，支付期望用风险中性概率、无风险贴现，而不是用实际预期收益率折现。

Implied volatility (IV) 用市价反解 $\sigma$。给定相同输入，若 call 报 10.4506，10% 与 30% 的模型价格分别为 6.805 与 14.231，二分取中间 20% 刚好匹配报价精度。一般反复缩小区间或用 vega 作 Newton 更新。先查无套利上下界；逼近边界或接近到期时 vega 很小，一点价格误差会引起很大 IV 差异。

<a id="lo-06"></a>
<a id="lo-07"></a>

## 股息、外汇、期货与提前执行


在无股息、非负利率的经典模型中，美式 call 提前执行会放弃剩余时间价值和延付 $K$ 的利益。现金股息只给已持股者，可能使美式 call 在除息前值得执行，须比较立即行权与持有价值。对美式 put，早收行权价有利；即将除息使股价倾向下调，有利于继续持有 put，一般降低除息前抢先行权的吸引力。是否早行权仍须逐点比较，欧式 BSM 不直接给美式价格。

沿用 $S=K=100,r=.05,\sigma=.20,T=1$，连续股息 $q=.02$ 得 $d_1=.25,d_2=.05$，$C=9.2270$、$P=6.3301$。外币以本币/外币报价时以外币利率 $r_f$ 替代 $q$。如即期、执行价均为 1.10 美元/欧元，$r_{\rm USD}=.05,r_{\rm EUR}=.02$，其他输入不变，每欧元 call 价为 0.10150 美元。期货 Black 模型用 $C=e^{-rT}[FN(d_1)-KN(d_2)]$，$d_1=[\ln(F/K)+\sigma^2T/2]/(\sigma\sqrt T)$；$F=K=100$ 得 $d_1=.1,d_2=-.1$，call 为 7.5771 元。相应 put 由 $P=C-e^{-rT}(F-K)$ 得同价。期货现价和现货不可混用。

<a id="lo-08"></a>

## 公司发行认股权证会增加股份数


Warrant（认股权证）在本例由公司发行，每份使持有人以 $K$ 认购一股新股。现有 $n$ 股、可行权 $m$ 份；若行权前公司股权总值为 $V_T$，行权带来 $mK$ 现金，摊薄后每股为 $(V_T+mK)/(n+m)$。每份到期净支付因此为 $\tfrac{n}{n+m}(V_T/n-K)^+$。若给的是**发行前、以原股数平摊的权益包** $V_0/n=100$ 及其波动率 .20（零股息），取 $n=100$ 万、$m=25$ 万、$K=100$，其余同上，普通 call 值 10.4506，乘 $100/125$ 得每份 warrant 8.3605 元。忽略发行收入、无偿分给外部人时，原股东承担权利价值转移 $mW=2,090,116.71$ 元，即每原股 2.0901 元。若市场只给**发行后的普通股报价** $S$，则权益包每原股为 $S+(m/n)W$，需一致地求解而不能把已稀释股价直接乘折扣。若发行获得公允对价，经济净成本还应计入筹资所得。

<a id="deep-dive"></a>

## 深读一 · 从股价过程到欧式价值

<a id="detail-01"></a>

### LO 01 · 正态的是哪一种回报，平均回报又怎样读？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Explain the lognormal property of stock prices, the distribution of rates of return, and the calculation of expected return.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=24">GARP 2027 Learning Objectives · PDF 第 24 页</a></p></details>

若股票遵循几何布朗运动，实际测度下 $\ln(S_T/S_0)\sim N((\mu-\sigma^2/2)T,\sigma^2T)$，所以股价为正的对数正态变量。若 $\mu=.08,\sigma=.20,T=1$，平均对数回报 .06；期望简单回报却是 $e^{.08}-1=8.329\%$，因为先指数化再取平均包含方差修正。定价时在风险中性测度把连续漂移换为 $r-q$，不能将主观预期收益直接代入 BSM 的贴现。

若 $X=\ln(S_T/S_0)$ 服从均值 $m$、方差 $v$ 的正态，正态的指数矩给 $E[e^X]=e^{m+v/2}$。在例中 $m=.06,v=.04$，故 $E[S_T/S_0]=e^{.08}$；而 $e^{.06}$ 是股价增长倍数的中位数，低于均值。右尾的大涨能将期望终值拉高，故不能把平均对数回报直接当作一笔股票的期望货币回报。

<a id="detail-02"></a>

### LO 02 · 一只股票先涨后跌回原价，历史风险会是零吗？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Calculate the realized return and historical volatility of a stock.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=24">GARP 2027 Learning Objectives · PDF 第 24 页</a></p></details>

无股息收盘价为 100、105、100，两日实现简单累计回报为零；两次对数收益依次为 $a=\ln(1.05)$ 与 $-a$，样本均值为零，样本日标准差按 $n-1$ 为 $\sqrt2a=6.900\%$。若采用 252 日独立稳定增量的缩放，年化值为 109.53%。只有两个日回报，估计极不稳定；此例显示财富回到原点并不代表期间没有波动。除息或拆股时还要对价格序列作一致调整。

<a id="beginner-02"></a>

第一天的简单收益是 $105/100-1=5\%$，第二天是 $100/105-1\approx-4.762\%$。二者相加看似有正数，原始 100 元滚存的终值却是 $100(1.05)(100/105)=100$。对数收益改取两个增长倍数的自然对数，刚好为 $a,-a$，加总为零。样本方差要把两个非零偏差平方后相加，再除以 $2-1$；开方得到约 6.900% 的日波动。年化 109.53% 表示估计的波动尺度，没有预言一年后股票必涨这么多。

<a id="detail-03"></a>

### LO 03 · 哪几个市场条件支撑“复制后按无风险利率增长”？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Describe the assumptions underlying the Black-Scholes-Merton option pricing model.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=24">GARP 2027 Learning Objectives · PDF 第 24 页</a></p></details>

BSM 的连续、无跳跃价格路径使局部 delta 能抵消瞬时的随机项；连续交易、可分割、无交易成本及可按模型利率借贷使再平衡可执行；给定波动率、利率、股息处理和欧式行权让定价问题闭合。若隔夜跳空，即使昨收严格 delta-neutral 也无法在跳前补仓；若平仓费用高，频繁再平衡本身有成本。检查假设时指出哪一步复制失败，比背诵“市场有效”更能定位模型误差。

<a id="beginner-03"></a>

考虑卖出 1 份 call、买入 0.50 股来抵掉当时的 delta。若市场连续、小幅变动且能随时交易，股价小涨 0.10 元时股票约赚 0.05 元，空 call 一阶约亏 0.05 元，随后可以按新 delta 调仓。若收盘后到开盘直接涨 20 元，中间没有可成交时点；仅按昨晚 0.50 股计算只计入 10 元股票收益，call 的实际增值却要在新股价重新定价。BSM 消去真实漂移依赖可实施的动态复制，不能由“昨晚已中性”推得今天跳空损益为零。

<a id="detail-04"></a>

### LO 04 · 已知一个 call 价格如何同时验证 put？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Calculate the value of a European option on a non-dividend-paying stock using the Black-Scholes-Merton model.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=24">GARP 2027 Learning Objectives · PDF 第 24 页</a></p></details>

取一年欧式、无股息，$S=K=100,r=0,\sigma=.4$。$d_1=[\ln(S/K)+(r+\sigma^2/2)T]/(\sigma\sqrt T)=.2$，$d_2=-.2$。$C=100[\Phi(.2)-\Phi(-.2)]=15.8519$ 元。行权价现值等于股票现价，故 $C-P=S-Ke^{-rT}=0$，put 同价。若把波动写成 40 或忘记期限开方，结果极易违反价格界限或平价检查；要先换年与小数。

从到期支付 $(S_T-K)^+$ 出发，只有 $S_T>K$ 的状态会交收。风险中性估值把它拆为“取得标的的贴现期望”减去“行权付款的贴现期望”。无股息时两项分别为 $S\Phi(d_1)$ 与 $Ke^{-rT}\Phi(d_2)$。本例两项约为 57.9260、42.0740 元，相减即期权的约 15.85 元。$\Phi(d_2)$ 是模型下风险中性行权概率，第一项还按可交付股票的价值加权，不能把两个分布函数都读成现实上涨频率。

## 深读二 · 隐含波动、股息与公司行动

<a id="detail-05"></a>

### LO 05 · 反解 IV 有无解、一解还是很多解？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Define implied volatilities and describe how to calculate implied volatilities from market prices of options using the Black-Scholes-Merton model.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=24">GARP 2027 Learning Objectives · PDF 第 24 页</a></p></details>

对标准欧式期权，在正剩余期限、股价和执行价为正时，价格通常随波动严格增加。先比较报价与无套利下上界，再选两端波动夹住报价，用二分法或 Newton 迭代。沿用上例，若市价为 15.8519，30% 与 50% 输入给 11.9235 与 19.7413，中点 40% 已与报价精度相符。不同执行价得不同 IV 是市场价格与同一常波动模型之间的关系；深度价内或临近到期 vega 很小时，反解对微小报价误差敏感。

在本例 $S=K=100$、无股息且 $r=0$ 时，欧式 call 的下界为零、上界为 100。若屏幕显示 101，应先核对合约乘数、股价时间戳和报价；输入任何合理波动率都不能让每股只值 100 的标的看涨权利价值达到 101。到期当天期权价格等于内在价值，价格已经失去对未来波动的敏感度，此时单凭该到期价格也无法反解波动率。

<a id="detail-06"></a>

### LO 06 · 在除息日前，比较哪两笔价值才能决定行权？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Explain how dividends affect the decision to exercise early for American call and put options.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=24">GARP 2027 Learning Objectives · PDF 第 24 页</a></p></details>

持股者才能实际领取现金股息。美式 call 若仍持有，保留未来上涨权且不必立即支付执行款；若立刻执行，取得股息但放弃剩余时间价值并提早交 $K$。应在除息前节点比较 $S-K$ 与含未来股息安排的 continuation value。美式 put 若提前执行能早收 $K$，但即将除息会压低股价，这通常增加继续持有 put 的吸引力。单凭股息额大或 put 已实值不能决定，仍需把所有现金流放到同一时点比较。

只剩一个交易日、明天先除息再到期，忽略利息。某个已知节点 $S=105,K=100$，明日股息 4；假设除息后两种等风险中性权重的股价为 99 与 103（均值 101，与扣息后股价一致）。现在行权的 call 内在值为 5，继续持有只可得 0 或 3，平均 1.5，所以此节点应提前行权。若同一股价过程无股息而两种终价相应改为 103、107，继续价值为 5，与现在行权打平。两次检验均在同一日期比较，不把行权后的股息再加在已包含领息权的现股价值之上。

<a id="detail-07"></a>

### LO 07 · 股息股票、外汇和期货能用一张远期价格公式吗？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Calculate the value of a European option on a dividend-paying stock, futures, or foreign currency using the Black-Scholes-Merton model.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=25">GARP 2027 Learning Objectives · PDF 第 25 页</a></p></details>

对确定利率下到期远期 $F$，欧式 call 可统一写为 $e^{-rT}[F\Phi(d_1)-K\Phi(d_2)]$，$d_1=[\ln(F/K)+\sigma^2T/2]/(\sigma\sqrt T)$。例 $r=.04,T=1,\sigma=.2,K=100$。若股票 $S=100,q=.01$，$F=100e^{.03}$，call 为 9.3197 元；若外币与执行价为 1.00 本币/外币、外币率 .01，其余相同，价格为 0.09320 本币/外币。若期货**报价已是** $F=100$，直接代入，价格为 7.6532。报价相等不表示现货与期货应再次乘同一持有成本。

股息股票例中 $\ln(F/K)=.03$，故 $d_1=(.03+.02)/.20=.25$，$d_2=.05$。将贴现远期和贴现行权款各自乘相应权重后相减即为 9.3197。若求同一 put，用 $P=C-e^{-.04}(F-K)$，得 6.3937 元。期货例的 $F=K$ 时两者同价；以 1.00 本币/外币为标的的例子则要以**每一单位外币**报价，再乘约定外币数量才是总权利金。

<a id="detail-08"></a>

### LO 08 · 权证稀释是合约价值缩水，还是股东利益转移？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Describe warrants, calculate the value of a warrant, and calculate the dilution cost of the warrant to existing shareholders.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=25">GARP 2027 Learning Objectives · PDF 第 25 页</a></p></details>

假设公司原有 80 万股、发 20 万份每份认购一股的权证，若全部执行，新增现金 20 万份乘以执行价 $K$、总股数变 100 万。终期每份支付可写为 $.8(V_T/800{,}000-K)^+$，其中 $V_T$ 是行权资金投入前的股权总值。若题目给的**整个权益包按原股数摊算**为 100 元/股，$K=100,r=0,\sigma=.4,T=1$，则每份权证 $.8C=12.6816$；无偿发给外部人时转移的总价值为 2,536,311 元，每原股 3.1704 元。若输入只给**发行后普通股市价**，应把权证价值加回权益包再联立求解；出售权证收到的公允对价也影响股东净经济成本。

设到期行权前公司股权总值 1 亿元。若 20 万份权证全数以每股 100 元行权，公司收到 2,000 万元，新总股数 100 万。每股摊薄后值 120 元，外部权证持有人每份净得 20 元；若无权证，原每股对应 125 元。从原股东看，80 万股每股少 5 元共 400 万，恰等于外部人 $20\text{ 万}\times20$。这是到期情景值；今天的转移成本则取正文的期权估值，两个日期不能混算。

## 合上讲义后

区分真实概率的预期回报、风险中性价格、历史波动与报价隐含波动；凡涉及外币、分红或稀释，先写清标的及现金流。

[本章练习](../04_Practice/VRM-15.md) · [本区来源与核验边界](../07_Sources/VRM.md)

<a id="objectives"></a>

## 英文 Learning Objectives

下列顺序号为本库自建。题目中的动词和范围可与[原件页码及完整映射](../00_Start_Here/Scope.md#vrm-15)逐项核对。

1. [基础讲解](#lo-01) · [精读 01](#detail-01) · Explain the lognormal property of stock prices, the distribution of rates of return, and the calculation of expected return.

2. [基础讲解](#lo-02) · [精读 02](#detail-02) · Calculate the realized return and historical volatility of a stock.

3. [基础讲解](#lo-03) · [精读 03](#detail-03) · Describe the assumptions underlying the Black-Scholes-Merton option pricing model.

4. [基础讲解](#lo-04) · [精读 04](#detail-04) · Calculate the value of a European option on a non-dividend-paying stock using the Black-Scholes-Merton model.

5. [基础讲解](#lo-05) · [精读 05](#detail-05) · Define implied volatilities and describe how to calculate implied volatilities from market prices of options using the Black-Scholes-Merton model.

6. [基础讲解](#lo-06) · [精读 06](#detail-06) · Explain how dividends affect the decision to exercise early for American call and put options.

7. [基础讲解](#lo-07) · [精读 07](#detail-07) · Calculate the value of a European option on a dividend-paying stock, futures, or foreign currency using the Black-Scholes-Merton model.

8. [基础讲解](#lo-08) · [精读 08](#detail-08) · Describe warrants, calculate the value of a warrant, and calculate the dilution cost of the warrant to existing shareholders.

---

上一篇 [VRM-14 · Binomial Trees](../02_Core_Readings/VRM-14.md)　｜　**下一篇** [VRM-16 · Option Sensitivity Measures: The “Greeks”](../02_Core_Readings/VRM-16.md)
