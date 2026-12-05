# FMP-20 · 互换：把两组现金流放到同一时间轴

<a id="read-nav"></a>

**官方 Reading [FMP–20]** · Swaps · [英文 LO 与出处](#objectives)。分两次阅读时，第二次从[「同一旧互换的双债法与 FRA 法」](#lo-07)接起。

**读完可做**　为利率和货币互换列出双腿现金流，用两债券和一组远期分别估值。

**建议先修**　[FMP-10 · Pricing Financial Forwards and Futures](../02_Core_Readings/FMP-10.md)、[VRM-10 · Interest Rates](../02_Core_Readings/VRM-10.md)

第 57 / 70 篇 · [总入口](../README.md) · [教学路线](../00_Start_Here/Route.md)

**分次精读**　[LO 01–03](#detail-01) · [LO 04–06](#detail-04) · [LO 07–09](#detail-07) · [LO 10–13](#detail-10)。每组读完，可以从下一组接着读。

企业一边向债权人付浮息，一边希望预算固定。它未必需要重新借款，可以另签一个合同，把收到的浮息对冲借款的浮息，把支付的固定额留作融资成本。本章有三个可分开的阅读段，先懂[FRA 与折现曲线](FMP-16.md)。

## 第一段 · 利率互换的业务与合同

<a id="lo-01"></a>
<a id="lo-02"></a>

### 每次到底转多少钱

Plain vanilla interest rate swap 双方使用同一名义本金 $N$，交换固定和浮动利息，通常不交换本金。若收浮付固，期间 $\delta$ 年的期末净收为 $N\delta(L-K)$。$N=1000$ 万、季度 $\delta=0.25$，浮息 5%、固息 4%，净收 25,000。若另有相同期间借款成本 $L+1\%$，季度支付 150,000，扣互换收入后付 125,000，即年率 5%。若资产本来收浮息，反向收固付浮可变固定收入。浮息基准、重设及付款日期不匹配时仍有基差。隔夜复利型浮息可在计息结束时确定。

<a id="lo-03"></a>
<a id="lo-04"></a>

### 做市与 confirmation

中介可安排双方或作为 dealer 分别对两家企业报价赚取买卖差，持有或对冲留下的期限、基差和信用敞口。交易确认书细化名义额、币种、固定与浮动基准、日数、日期与假日、净额及重设条款，并与主协议和抵押附件共同确定执行方式。两份表面上都称“季度 5%”的合同可因重设规则不同而现金流不匹配。

<a id="lo-05"></a>

### 为什么有人从相对借款优势解释 swap

A 可借固定 4% 或 $L+0.2\%$，B 可借固定 6% 或 $L+1.2\%$。固定市场利差 2 个百分点，浮动市场利差 1 个点，毛空间 1 个点。A 想浮息、B 想固息，可让 A 先借固定、B 先借浮动，再让 A 收 4.3%、付 $L$；A 净成本 $L-0.3\%$，B 为 5.5%，各较直接融资节约 0.5 个点。报价差可能反映信用、重定价期、融资期限及展期条件；新增互换信用风险和交易费用会削弱此解释。

## 第二段 · 利率互换用两种办法算同一个数

<a id="lo-06"></a>

### 选曲线前先看抵押与浮息

贴现曲线提供各付款日的 $D_i$，可用相应市场工具逐段 bootstrap；抵押充分且按隔夜利率付抵押利息的标准交易，常用相应币种 OIS（隔夜指数互换）曲线贴现。浮息投影由相应的参考指数曲线给未来 $F_i$，两线未必相同。在单曲线教学例 $F_i=(D_{i-1}/D_i-1)/\delta_i$。平价固息 $K_{\rm par}=\sum D_i\delta_i F_i/\sum D_i\delta_i$，由初始两腿现值相等得到。[BIS 互换结构与基准](../07_Sources/FMP.md#swap)

<a id="lo-07"></a>
<a id="lo-08"></a>

### 同一旧互换的双债法与 FRA 法

估值时设收固定 6%、付浮动，本金 100 百万元，今天为重设日，余两次年末付款。单曲线 $D_0=1,D_1=0.95,D_2=0.90$，没有基差、信用调整。加到两腿的虚拟到期本金互相抵消。固定债 $B_{\rm fix}=6(0.95)+106(0.90)=101.10$；重设当日浮债为面值 100，故旧互换值 **+1.10 百万元**。若刚过重设日，下一期已知浮动息票要专项计入，浮债不再机械取面值。
拆为付浮收固的 FRA。$F_1=1/0.95-1=5.26316\%$，$F_2=0.95/0.90-1=5.55556\%$。净额分别为 $100(0.06-F_i)$；乘各期 $D_i$ 得 0.70 和 0.40 百万元，合 1.10。债券法和 FRA 法必须使用一致的投影与贴现假设；多曲线时按投影现金流算浮腿，不能普遍假定浮债重设等于面值。

## 第三段 · 外币互换与信用风险

<a id="lo-09"></a>

### 两种货币如何配平

Currency swap 交换两种币的利息，并常在起始和到期交换两笔不同币种本金。举例，在现汇 1.20 USD/EUR 时企业借入 100 百万 EUR、年付 2%，用互换起初交 EUR 100、收 USD 120，未来收 EUR 2 恰好偿债息、付 USD 6，最后收 EUR 100 偿还本金、付 USD 120，得到合成年息 5% 的美元债。要按币种分别列现金流，在同币同日方可直接相抵。

<a id="lo-10"></a>
<a id="lo-11"></a>

### 双币互换可以视作两只债或一串 FX forwards

承接企业**收欧元、付美元**的旧合约，只剩一年末，含末次息本金应收 EUR 102、付 USD 126（百万元）；今日 $S=1.20$ USD/EUR，欧、美贴现因子 0.97、0.95。两只零息现金流先在各自币种贴现，美元价值 $V=1.20(102\times0.97)-126\times0.95=-0.972$ 百万美元。也可按 covered parity 得 $F=1.20(0.97/0.95)=1.22526$ USD/EUR，锁住换汇后贴现 $0.95(102F-126)=-0.972$。若有多期，逐期按当期远期换汇再用本币贴现；现实抵押币种、跨币种 basis、信用风险会改变曲线。

<a id="lo-12"></a>
<a id="lo-13"></a>

### 用标的解释其他 swap 与违约暴露

Commodity swap 交换固定商品价与浮动参考价；volatility swap 交换实现波动率与约定值；CDS（credit default swap）由保护买方持续付费，发生约定信用事件时按合同结算损失；exotic swap 可加入可赎回条款、杠杆、区间累计或多指数。违约会使一方失去正替代价值，标准利率互换未直接贷出全部名义额。当前信用敞口常从 $\max(V-\text{可执行抵押净额},0)$ 出发，再考虑净额协议、未来利率变动及平仓期。跨币种本金实际交收，还涉及结算风险。

<a id="deep-dive"></a>

## 把合约逐行变成现金流

<a id="detail-01"></a>

### LO 01 · 固定腿和浮动腿在哪天定价，在哪天支付？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Explain the mechanics of a plain vanilla interest rate swap and calculate its cash flows.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=19">GARP 2027 Learning Objectives · PDF 第 19 页</a></p></details>

从支付固定利息的一方看，在起息日约定名义本金 $N$、年化固定息 $K$、浮息基准和未来付款日。以期初重设、期末付息的简单浮息为例，第一季的年化 $L$ 在季初已知，第二季的利率要等下一次重设；期末同币种结算可只划差额。若 $N=5{,}000$ 万元、每期实际计息分数均为 .25，固定 4%，前两季先后重设为 3.2% 与 5.2%，则固定腿每季付 50 万。收浮付固的第一季净收 $5000(.25)(.032-.04)=-10.00$ 万元，第二季为 15.00 万元。负号表示这次需要付款，名义本金仍是计息基数。若合约引用期内复合隔夜利率，最终浮息可能较晚才能确定，需要按约定的观察与支付日重画时间线。

<a id="beginner-01"></a>

为什么要乘 .25？年化 4% 指按全年计每 100 元本金产生 4 元利息；在题设单利计息的一季，每 100 元只付 1 元。先沿“企业收浮付固”的方向列出两张账单。第一季浮息收 $5000(.032)(.25)=40$ 万，固定付 50 万，故当季要另付 10 万；第二季固定仍付 50 万，浮息却收 65 万，所以当季收到 15 万。两季未折现的净额合计是收入 5 万，但这不能替第一季到期时支付的 10 万。另一方同日的现金方向恰好相反，两方都不用为此交换 5,000 万本金。

<a id="detail-02"></a>

### LO 02 · 同一笔 swap 如何把浮息借款变成固息，或改变资产收益？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Explain how a plain vanilla interest rate swap can be used to transform an asset or a liability and calculate the resulting cash flows.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=19">GARP 2027 Learning Objectives · PDF 第 19 页</a></p></details>

先写出原头寸，再逐项加互换。假设借款人付季度 $L+1.00\%$，互换同本金、基准、期限、计息分数，收 $L$ 付 4%。合计付 $L+1\%-L+4\%=5\%$。名义本金 2,000 万元、季度 .25 年，若 $L=3.2\%$，贷款付 21 万，互换另付 4 万，净付 25 万；若 $L=5.2\%$，贷款付 31 万，互换收 6 万，仍净付 25 万。换成一项收 $L+.60\%$ 的资产，可用反向互换收 4%、付 $L$，最终每季收入 23.00 万元。若借款按一月利率滚动而互换按三月利率重设，两条 $L$ 无法直接约掉。

<a id="beginner-02"></a>

若要判断该选“收浮”还是“付浮”，先问原头寸本来在哪个方向收到或付出利息。仍以 2,000 万元、一季 .25 年为例，持有收 $L+0.6\%$ 的资产、同时收固定 4% 付浮动的企业，在 $L=3.2\%$ 时，资产收 19 万，互换收 20 万付 16 万，合计收 23 万。仅把 $L$ 改为 5.2%，资产收 29 万，互换收 20 万付 26 万，仍收 23 万。负债企业的浮息变动体现在支出，要用一条浮动收入抵消；这里浮息变动体现在收入，要用一条浮动支出抵消。原借款或资产合同的权利义务仍在履行。

<a id="detail-03"></a>

### LO 03 · Dealer 双边报价赚取的价差，如何与其风险相联系？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Explain the role of financial intermediaries in the swaps market.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=19">GARP 2027 Learning Objectives · PDF 第 19 页</a></p></details>

企业甲希望付固定，乙希望收固定。Dealer 向甲收 4.10%、付 $L$，同时向乙付 4.00%、收 $L$。若两笔名义本金均为 1 亿元且日期相同，每季 .25 年，合同毛利差为 10 bp，对应 25,000 元。应区分撮合后退出的 broker 与分别成为两份合约当事人的 dealer。匹配使利率敞口相互抵消，但一方违约会留下另一份合约，抵押条款不同还会产生资金需求。若今天仅找到甲，中介还需要为尚未配对的利率风险进行对冲。报价毛差不能直接当成已实现净利润。

<a id="beginner-03"></a>

取该季浮息 3%，两份都按 1 亿元计息。中介向甲收固定 102.5 万、付浮动 75 万，净收 27.5 万；向乙收浮动 75 万、付固定 100 万，净付 25 万。两笔都按时履约后，中介才留 2.5 万。若它只是介绍双方直接签约的经纪人，甲乙之间直接交换约定现金流，经纪人依约收服务费；若它是 dealer，甲乙分别只对中介负有合同义务，甲延迟付款也不会自动推迟中介对乙的合同付款。因而相同的客户需求可以产生完全不同的资金与对手方风险。

<a id="detail-04"></a>

### LO 04 · Confirmation 中哪一处小差异会变成真实付款？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Describe the role of confirmation in a swap transaction.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=19">GARP 2027 Learning Objectives · PDF 第 19 页</a></p></details>

成交后，书面或电子 confirmation 把口头报价落实为可核对的交易条款。逐项核对交易方向、货币、本金、浮息指数、重设日、利差、日数、节假日调整、支付频率、首末短期及到期。看一份名义本金 1,000 万元、年息 4%、经过 92 天的固定腿：ACT/360 应付 102,222.22 元，ACT/365F 则为 100,821.92 元。双方即使认同“固定 4%”，也可能在第一笔现金流发生争议。确认书通常记录单笔经济条款，主协议和抵押附件另行约定多笔交易的终止净额、担保品等法律安排。

<a id="beginner-04"></a>

要核对确认书，可以试算第一张账单。名义本金 1,000 万元乘年率 4%，得到“每完整计息年 40 万元”。同样经过 92 个实际日，ACT/360 取 $92/360$ 个计息年，ACT/365F 取 $92/365$。单是这一个字段，就使本期固定息相差 $400000(92/360-92/365)=1{,}400.30$ 元。这个分歧在市场利率不动时也存在。交易双方若发现不一致，要核对成交记录并解决条款差异；更换未来利率预测无法让两张按不同日数口径计算的账单吻合。

<a id="detail-05"></a>

### LO 05 · 为什么两家公司即使都有绝对融资劣势或优势，也会谈互换？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Describe the comparative advantage argument for the existence of interest rate swaps and evaluate some of the criticisms of this argument.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=19">GARP 2027 Learning Objectives · PDF 第 19 页</a></p></details>

用相同币种、到期和基准比较。A 的固定借款为 4%、浮动为 $L+.2\%$；B 分别是 6%、$L+1.2\%$。A 在两边都较便宜，但固定端的相对优势为 2 个百分点，浮动端为 1 个，差额 100 bp 是在这些报价锁定且其它条件相同时可分配的毛空间。A 借固定后收固定 4.25%、付 $L$，净付 $L-.25\%$，较原先浮息节约 45 bp；B 借浮动后收 $L$、向中介付 4.40%，净付 5.60%，节约 40 bp；中介毛差 15 bp。三者加总 100 bp。若 B 的浮息借款利差一年后可以上调，长期 6% 固定报价却一直有效，则比较中包含了 B 的未来信用和展期选择，初始报价并没有锁定这 100 bp 的全期利润。

<a id="beginner-05"></a>

为什么把两个市场的利差相减？假设 A 最后想要付浮动、B 想要付固定，两家本金相同。举例令当年 $L=3\%$，直接借所需类型的贷款，A 付 3.2%、B 付 6%，两份同本金利息之和相当于一份本金的 9.2%。若 A 先借固定 4%、B 先借浮动 4.2%，合计只有 8.2%；互换可以重排两者的固定和浮动责任。每家借 1,000 万元时，两个借款人的年度利息合计相差 10 万元，按前文合约分给 A 4.5 万、B 4 万、中介 1.5 万。此处 1 个百分点以**一笔**本金为基数；若以两户合计 2,000 万作分母，则节约率为 0.5%。分析交易机会时还要核实不同报价是否覆盖相同期限。

## 沿着曲线逐期估值

<a id="detail-06"></a>

### LO 06 · 如何从市场报价推出折现因子，选对曲线？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Explain how the discount rates in a plain vanilla interest rate swap are calculated.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=19">GARP 2027 Learning Objectives · PDF 第 19 页</a></p></details>

折现因子 $D(t)$ 把日期 $t$ 的一元变成今天价值。仅作单曲线示范，起始和付款都在整年、每年付息一次，年一平价 OIS 固定率 4%、两年 4.5%，假设浮腿现值为 $1-D(T)$。第一年 $D_1=1/1.04=0.961538$；第二年用平价式 $.045(D_1+D_2)=1-D_2$，故 $D_2=(1-.045D_1)/1.045=0.915532$。期限两年的年复利零息率为 $D_2^{-1/2}-1=4.5113\%$。平价互换报价是多个日期现金流的价格约束，不能一律直接拿作同期限零息率。实务先看币种和抵押计息约定选折现曲线，再用浮息指数对应曲线预测每一笔浮息，尤其注意下一笔是否已定盘。

<!-- reread-fmp-start -->

式中 $1-D(T)$ 从哪里来？设名义本金为 1，计息分数为 $\delta_i$，各期远期率满足 $1+\delta_iF_i=D_{i-1}/D_i$。于是第 $i$ 笔浮息现值 $\delta_iF_iD_i=D_{i-1}-D_i$。各期相加中间项两两抵消，仅余 $D_0-D_T=1-D_T$。若浮息由另一条投影曲线给出，或下一次支付的浮息已经锁定且估值日不在重设时点，该简化要重新检查。

<!-- reread-fmp-end -->

<a id="detail-07"></a>

### LO 07 · 距下一次重设还有半年，如何用两只债券估值？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Calculate the value of a plain vanilla interest rate swap based on two simultaneous bond positions.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=19">GARP 2027 Learning Objectives · PDF 第 19 页</a></p></details>

设旧合约收固定 5%、付浮动；本金 100 百万元、每年付息一次，尚余 0.5、1.5 年两次付款。上一重设日已把下一期年息定为 4%，两期折现因子为 .98、.93。本例使用单曲线，浮息无点差且无信用调整。给两腿都加同样的虚拟到期本金，固定债值 $5(.98)+105(.93)=102.55$。浮债下一付款日将收到已定息票 4，付息后剩余浮债在重设时值 100，于是 $B_{fl}=(100+4)(.98)=101.92$。差额是收固方价值 +0.63 百万元；合约开始时无需投入同额本金。这也解释了为什么在两次重设之间不能直接把浮债记作面值。

<!-- reread-fmp-start -->

在本例单曲线模型，若在下一重设日刚付完已锁的 4，未来市场浮息会重设至当时平价，所以剩余无点差浮债按面值 100 估算。今天要折现的是 **下一付款日的 104**。若改由同一银行付固定、收浮动，未来两腿完全倒转，今天价值变为 −0.63 百万元。该符号检验也适用于下面的逐期远期法。

<!-- reread-fmp-end -->

<a id="detail-08"></a>

### LO 08 · 如何把同一笔旧合约拆为 FRA 并核对正负号？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Calculate the value of a plain vanilla interest rate swap from a sequence of FRAs.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=19">GARP 2027 Learning Objectives · PDF 第 19 页</a></p></details>

沿用上例，在各支付日先算收固付浮的利息差。第一次浮息已知，净收 $5-4=1$ 百万元，现值 .98。第二次是一整年，单曲线给出隐含远期 $F=.98/.93-1=5.3763\%$；未来的净收为 $5-100F$，折现后等于 -0.35 百万元。总现值 +0.63，应与同题的双债法一致。这里各净额都按互换支付日在期末结算；若改用在计息期初现金结算的 FRA 报价，需要先把其结算额与互换期末现金流放到同一天。可用检验是每一笔都写出“已知重设或曲线隐含、付款日、折现因子”。

<a id="beginner-08"></a>

设 $D(t)$ 表示今天存多少钱才能在 $t$ 收 1 元。若想让半年后拿到的 1 元再滚存一年，锁住的增长倍数必须为 $D(0.5)/D(1.5)=.98/.93$，因为今天花 .98 元，也能直接购买 1.5 年到期的 $.98/.93$ 元。扣掉本金 1 后才是整年远期利率。这使第二次浮息约为 5.3763 百万元，高于要收的固定 5，净付约 .3763 百万元，其今天的成本约 $.3763(.93)=.35$ 百万元。第一笔浮息已在上一重设日锁定为 4，无需再用曲线预测；半年后净收 1 百万元，今天值 .98。两笔都折到今天才可相加，$0.98-0.35=0.63$ 百万元是收固方今天平仓时的理论价值，和下一次应收的现金属于不同日期。

## 换币、换标的与信用暴露

<a id="detail-09"></a>

### LO 09 · 怎样把欧元负债变成美元负债，资产端又如何反向操作？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Explain how a currency swap can be used to transform an asset or a liability and calculate the resulting cash flows.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=19">GARP 2027 Learning Objectives · PDF 第 19 页</a></p></details>

公司借入 EUR 50 百万、两年期每年付 3%，业务所需资金却是美元。按即期 1.10 USD/EUR，起初交 EUR 50 给互换对方、收 USD 55。每年收 EUR 1.5 正好付借款息，另付 USD 2.2（4%）；到期从互换收 EUR 50 还贷，付 USD 55。合并初始、期间、到期三列，留下初始收 USD 55、每年付 USD 2.2、到期再还 USD 55 的美元融资。如果公司持有上述欧元债券、希望获得美元资产收入，则在互换中反转三列方向，期间债息交给互换方，换得美元息。如果到期本金按原合约即期锁定，不能用两年后的市场汇率去改合同本金；新的汇率仍会影响合约当时的市值。

<!-- reread-fmp-start -->

最后一年要同时还本付息。就互换一腿，收到 EUR $50+1.5=51.5$ 百万、支付 USD $55+2.2=57.2$ 百万；欧元债的付款正好抵掉 51.5。若把本金只记在起始日，末年就会把 57.2 误写成 2.2，严重低估融资所需现金。资产方把以上现金流反号即可得到最后的美元收款。

<!-- reread-fmp-end -->

<a id="detail-10"></a>

### LO 10 · 两币种的利息和本金怎样折成同一种价值？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Calculate the value of a currency swap based on two simultaneous bond positions.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=19">GARP 2027 Learning Objectives · PDF 第 19 页</a></p></details>

从收欧元、付美元的一方看，剩两次年末付息，到期交换本金。欧元现金流为 2、102 百万，美元为 5、105 百万。欧元折现因子 .98、.95，美元 .96、.91；即期为 1.10 USD/EUR。先在各自币种得到 $B_E=2(.98)+102(.95)=98.86$ 百万 EUR 与 $B_U=5(.96)+105(.91)=100.35$ 百万 USD，再得 $V_{USD}=1.10B_E-B_U=+8.396$ 百万 USD。正值表示旧合约的约定条款对本方有利。若对手此时违约、市场条件不变，重建相同的剩余现金流对本方约需 8.396 百万美元的替代成本，尚须考虑净额、抵押和追收。若汇率给成 EUR/USD，则用除法把 EUR 换成 USD。若这是单币种利率互换，到期加本金是估值技巧；此处本金是约定交割的真实现金流。

<!-- reread-fmp-start -->

本方收欧元，故即期每上升 0.01 USD/EUR，保持两币贴现曲线不动，价值增加 $98.86(0.01)=0.9886$ 百万美元。若即期从 1.10 降到 1.00，美元价值成为 $98.86-100.35=-1.49$ 百万。收外币的一方可以从正值变成负值，尽管两份合同约定的各币种本金和利息都未改动。

<!-- reread-fmp-end -->

<a id="detail-11"></a>

### LO 11 · 能否用两张不同时点的外汇远期还原同一价值？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Calculate the value of a currency swap based on a sequence of forward exchange rates.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=19">GARP 2027 Learning Objectives · PDF 第 19 页</a></p></details>

仍以上例为准，美元为报告币种。设资金市场可按给定两条曲线借贷且无跨币种基差，时点 $i$ 的远期为 $F_i=S D_{E,i}/D_{U,i}$。第一年为 1.12292、第二年为 1.14835 USD/EUR。各期把欧元按相应远期换成美元再减应付美元，两笔净额分别折现，第一笔为 $.96(2F_1-5)=-2.644$，第二笔为 $.91(102F_2-105)=+11.040$ 百万 USD，总和复现双债法。因为 $D_{U,i}F_i=S D_{E,i}$，两法在每个付款日已经相等。如果存在跨币种基差，应使用与抵押条款一致的市场远期和曲线，不能把教学式直接套到互不一致的市场报价。

<a id="beginner-11"></a>

为什么每年要用自己的远期汇率？以第一年末要收到的 1 EUR 为例，今天只需购买并存入 .98 EUR；按即期 1.10 USD/EUR，今天支出 1.078 USD。若改到一年末付美元，在美元折现因子 .96 下，等值美元付款是 $1.078/.96=1.12292$ USD，这就是无基差等假设下第一年的远期汇率。把第一年的 2 百万 EUR 按它换算，扣掉同日应付的 5 百万 USD，再折回今天；第二年同理，但到期还本金，须算 102 百万 EUR 对 105 百万 USD。两期现值相加为 $-2.644+11.040=8.396$ 百万 USD。第一年要净付美元，整个合约今天仍有正价值；若互换方向对调，两年的净额和现值都随之反号。

<a id="detail-12"></a>

### LO 12 · 对四类非标准利率互换，怎样说明双方交换的风险？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Identify and describe other types of swaps, including commodity, volatility, credit default, and exotic swaps.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=19">GARP 2027 Learning Objectives · PDF 第 19 页</a></p></details>

商品互换按实物数量把浮动均价换成固定价。航司收浮动、付固定 80 元，每单位参考价 86，数量 1 万，结算净收 6 万元；燃料实物采购仍依自己的品种与地点，保留基差。Volatility swap 直接依据实现波动率付差额：每一波动率百分点的名义额 2 万元，收到实现波动 23%、支付约定 20%，净收 6 万元。换成 variance swap 则以方差为标的，平方运算改变风险。CDS 中保护买方交保费，发生合约定义的信用事件时适用结算规则；100 万元名义、本例拍卖价为面值的 40%，保护腿现金结算 60 万元，还须另看应计保费。Exotic swap 可约定某一方有权提前取消，改变之后的付款期数。先辨认触发变量、观察期、计量单位以及选择权归属，再画现金流。

<a id="beginner-12"></a>

拿最容易混的两种互换做一组对照。把波动率 20% 记作 20 个波动率点。交易甲每超过约定的 20 点一单位，收 1 万元，低一单位则付 1 万；交易乙对平方数结算，每一平方点付差 250 元，约定方差为 $20^2=400$ 平方点。两笔都取“收实现值，付约定值”的方向，名义额按 20 点附近的斜率配平。若实现 25 点，甲收 5 万，乙收 $(25^2-400)250=56{,}250$ 元；若实现 15 点，甲付 5 万，乙付 $(400-15^2)250=43{,}750$ 元。平方使同样幅度的上升和下降对乙的付款影响不对称。比较报价前，应先把合约的单位读清楚。

<a id="detail-13"></a>

### LO 13 · 为什么信用风险由正替代价值决定，还要估未来敞口？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Describe the credit risk exposure in a swap position.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=19">GARP 2027 Learning Objectives · PDF 第 19 页</a></p></details>

名义本金 100 百万元的互换在今天对银行价值 +3 百万元。假设同一法律上可执行的净额协议内另有一笔价值 −1.2，对方已缴可用现金抵押 1.0，则当前替代敞口为 $\max(3-1.2-1.0,0)=0.80$ 百万元。若此时违约且剩余无担保债权回收率 40%，在简化即时平仓下损失约 0.48 百万元。明天利率、汇率可能变化，追加抵押有时滞；预期敞口 EE 衡量未来某日正敞口的均值，PFE 常取其较高分位数，均需先说明净额集和保证金假设。两币种本金分时交收时，先付一方还可能在另一笔未到时损失已交付金额，这属于结算时序带来的另一项风险。

<!-- reread-fmp-start -->

若今天净市值恰为零，忽略抵押，某个未来日期可能以等概率变为 +4 或 −2 百万元。两个状态的正敞口为 4、0，该日 EE 为 2 百万元；若用离散分布的 95% 下分位定义 PFE，则为 4 百万元。未截断的平均市值只是 1 百万元。银行在对方违约时关心的是拿不回的应收，所以得先按净额集取正部，再在各情景之间平均。

<!-- reread-fmp-end -->

[本章专题来源与版本](../07_Sources/FMP.md#swap) · [新增算例复核](../08_Quality_Checks/Deep-FMP.md)

## 读后检验

把付方和收方各画一条时间线；先在每个币种内计算，再选报告币种。用两种方法估值后若不相等，优先检查币种方向、虚拟本金与下一次已确定的浮息。

[英文自测](../04_Practice/FMP-20.md) · [分主题来源与核验范围](../07_Sources/FMP.md)

<a id="objectives"></a>

## 英文 Learning Objectives

下列顺序号为本库自建。题目中的动词和范围可与[原件页码及完整映射](../00_Start_Here/Scope.md#fmp-20)逐项核对。

1. [基础讲解](#lo-01) · [精读 01](#detail-01) · Explain the mechanics of a plain vanilla interest rate swap and calculate its cash flows.

2. [基础讲解](#lo-02) · [精读 02](#detail-02) · Explain how a plain vanilla interest rate swap can be used to transform an asset or a liability and calculate the resulting cash flows.

3. [基础讲解](#lo-03) · [精读 03](#detail-03) · Explain the role of financial intermediaries in the swaps market.

4. [基础讲解](#lo-04) · [精读 04](#detail-04) · Describe the role of confirmation in a swap transaction.

5. [基础讲解](#lo-05) · [精读 05](#detail-05) · Describe the comparative advantage argument for the existence of interest rate swaps and evaluate some of the criticisms of this argument.

6. [基础讲解](#lo-06) · [精读 06](#detail-06) · Explain how the discount rates in a plain vanilla interest rate swap are calculated.

7. [基础讲解](#lo-07) · [精读 07](#detail-07) · Calculate the value of a plain vanilla interest rate swap based on two simultaneous bond positions.

8. [基础讲解](#lo-08) · [精读 08](#detail-08) · Calculate the value of a plain vanilla interest rate swap from a sequence of FRAs.

9. [基础讲解](#lo-09) · [精读 09](#detail-09) · Explain how a currency swap can be used to transform an asset or a liability and calculate the resulting cash flows.

10. [基础讲解](#lo-10) · [精读 10](#detail-10) · Calculate the value of a currency swap based on two simultaneous bond positions.

11. [基础讲解](#lo-11) · [精读 11](#detail-11) · Calculate the value of a currency swap based on a sequence of forward exchange rates.

12. [基础讲解](#lo-12) · [精读 12](#detail-12) · Identify and describe other types of swaps, including commodity, volatility, credit default, and exotic swaps.

13. [基础讲解](#lo-13) · [精读 13](#detail-13) · Describe the credit risk exposure in a swap position.

---

上一篇 [FMP-19 · Interest Rate Futures](../02_Core_Readings/FMP-19.md)　｜　**下一篇** [VRM-14 · Binomial Trees](../02_Core_Readings/VRM-14.md)
