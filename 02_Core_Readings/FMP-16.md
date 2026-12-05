# FMP-16 · 由贴现因子串起债券、远期利率和利率敏感度

<a id="read-nav"></a>

**官方 Reading [FMP–16]** · Properties of Interest Rates · [英文 LO 与出处](#objectives)。分两次阅读时，第二次从[「无套利 forward rate」](#lo-08)接起。

**读完可做**　从折现因子串联债价、远期利率、FRA、久期与凸性，说明计息口径。

**建议先修**　[B-03 · 把现金流放回同一天](../01_Finance_Foundations/03.md)、[B-05 · 债券：从票息到价格](../01_Finance_Foundations/05.md)

第 48 / 70 篇 · [总入口](../README.md) · [教学路线](../00_Start_Here/Route.md)

**分次精读**　[LO 01–03](#detail-01) · [LO 04–07](#detail-04) · [LO 08–11](#detail-08)。每组读完，可以从下一组接着读。

债券规定了何时付多少，但没有规定这些未来的钱今天值多少。把每笔现金流折回今天，就能从同一张表得到价格、久期和远期利率。先回顾[计息约定](../01_Finance_Foundations/04.md)与[债券](../01_Finance_Foundations/05.md)。

## 第一段 · 利率的含义与债券价格

<a id="lo-01"></a>
<a id="lo-02"></a>

### “年利率”必须注明利息如何滚入本金

Treasury rate 源自国债价格；repo 是出售抵押证券并约定回购的融资交易，回购价差隐含利息；SOFR 汇总以美国国债担保的美元隔夜现金融资成本。所谓 risk-free rate 是定价时选定币种和期限下近似无违约风险的计价基准，期限、抵押及流动性不同会导致不同报价。[纽约联储 SOFR 定义](../07_Sources/FMP.md#rates)
本金 100，报价年率 6%，一年按年复利得 106.00，半年复利 $100(1+0.06/2)^2=106.09$，连续复利 $100e^{0.06}=106.18$。按 $m$ 次的名义年率 $j$，$T$ 年终值为 $P(1+j/m)^{mT}$；连续年率 $r_c=m\ln(1+j/m)$ 与原报价等效，不能把同一数值当作已等效的两种利率。

<a id="lo-03"></a>
<a id="lo-04"></a>

### 一条 yield 与一整条 spot curve

面值 100、年付息 5、余两年的债券，若年有效到期收益率 $y=4\%$，$P=5/1.04+105/1.04^2=101.8861$。若一年、两年 spot（零息）年有效利率各为 3%、4%，按各期真实贴现点得 $P=5/1.03+105/1.04^2=101.9328$。YTM 是能将全部约定现金流折现为市价的单一内部收益率；spot curve 给每个到期日的无息票贴现因子。含违约、赎回或其他选择权时须重新定义现金流及适当的贴现法。

<a id="lo-05"></a>
<a id="lo-06"></a>
<a id="lo-07"></a>

### 价格一阶、二阶变化是什么单位

沿相同单一收益率平移，$D_{\rm Mac}=\sum t\,PV(CF_t)/P$ 是现值加权时间，年付息下 $D_{\rm mod}=D_{\rm Mac}/(1+y)$，$D_{\$}=PD_{\rm mod}=-dP/dy$。上述单一 4% 例，现值加权得 Macaulay 1.9528 年、modified 1.8777、每 100 面值 dollar duration 191.3120（每收益率变动 1.00 的货币敏感度），故 DV01 约 0.01913。若每年付 $m$ 次、收益率为按 $m$ 次复利的名义年率，应除以 $1+y/m$。
凸性 $C=P^{-1}d^2P/dy^2$。年付息时 $C=\sum t(t+1)CF_t/(1+y)^{t+2}/P=5.3728$。收益率升 100 bp 即 $\Delta y=0.01$，$\Delta P\approx P[-D_{\rm mod}\Delta y+\tfrac12 C(\Delta y)^2]=-1.8857$；精确定价变为 100.0000，差 −1.8861。小变动用切线，大变动加曲率；曲线扭转、现金流随利率变化时，单一修正久期及固定现金流凸性均会失准。

## 第二段 · 用已知价格换算未知利率

<a id="lo-08"></a>

### 无套利 forward rate

一年 spot 为 3%，两年 4%，今起投两年与一年后按预锁一年利率 $f$ 续投应得相同终值，故 $1.03(1+f)=1.04^2$，解得 $f=5.0097\%$。通常 $\left(1+f_{a,b}\right)^{b-a}=D(0,a)/D(0,b)$（年有效）。远期利率来自价格，并不保证届时市场正好处于该水平。

<a id="lo-09"></a>

### FRA 的现金流在哪一天

Forward rate agreement 约定对名义本金 $N$ 的未来期间按固定率 $K$ 和参考浮动率 $L$ 交换利差；收浮付固方保护借款人。若 $N=100$ 万、计息段 $\delta=0.25$ 年、$K=5\%,L=6\%$，段末应收 $N\delta(L-K)=2500$。若按合同在段初以 $L$ 的单利贴回，当日应收 $2500/(1+0.06\times0.25)=2463.05$。远在重设前估值时，在给定曲线约定下，用远期利率代入段末差额并贴至估值日；不要再次把已经在段初结算的数字按段末折现。

<a id="lo-10"></a>
<a id="lo-11"></a>

### Bootstrap 与曲线形状

已知一年 spot 3%，两年期票息 5、面值 100 的债交易价 102。逐期解贴现因子：$D_1=1/1.03$，$D_2=(102-5D_1)/105$，故两年年有效 spot $D_2^{-1/2}-1=3.9640\%$。给定付息日、应计口径和同一信用基础才能拼接；缺少中间到期点要说明插值。
Pure expectations 以预期短率路径解释曲线，假定相关期限溢价可忽略；liquidity preference 允许投资者要求长期流动性或期限补偿；market segmentation 强调不同期限的独立供求，preferred habitat 允许投资者获足够补偿后跨期限。曲线上斜可能来自短率预期、溢价或供需，不可仅由斜率推出一个确定预测。[MIT 固定收益教材](../07_Sources/FMP.md#rates)

<a id="deep-dive"></a>

## 从一笔贴现扩展到整条利率曲线

<a id="detail-01"></a>

### LO 01 · 为什么同币种也会有不同利率？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Describe Treasury rates, Secured Overnight Financing Rate (SOFR), and repo rates, and explain what is meant by the “risk-free” rate.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=17">GARP 2027 Learning Objectives · PDF 第 17 页</a></p></details>

Treasury rate 来自政府国债的市场价，含其流动性、税务或稀缺性；repo rate 是出售证券并约定买回的抵押融资率，取决于担保品与期限。SOFR 衡量以美国国债为担保的美元隔夜市场融资成本，本身是隔夜观测；三个月现金流还需说明如何累积或投影。Risk-free rate 是估值模型中相应币种、期限与抵押框架下的基准。若美元隔夜融资 5%，不能把它当作已锁定的三年无风险年率。

<a id="beginner-01"></a>

先问要给谁的现金流定价。若今天支付资金、明天收回，单笔 repo（回购融资）可写成今天贷出现金、明天收回现金加利息，证券作担保；SOFR 则是从市场交易编制的美元隔夜参考利率。假设一张虚构的合同以连续两个日历日的实际 SOFR 按 ACT/360 逐日复利，首日年率 3.6%、次日 7.2%。100 万美元第一天赚 $1{,}000{,}000(0.036/360)=100$ 美元，第二天连本带息再赚 $1{,}000{,}100(0.072/360)=200.02$ 美元，两天共 300.02 美元。签约当天还不知道次日的 7.2%；若另有两天固定简单年率 3.6% 的融资，按同样日数只付 200 美元。货币相同、期限相同，浮动与已锁定的现金承诺也可能不同。

<a id="detail-02"></a>

### LO 02 · 同为 8% 报价，两年后的余额差在哪里？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Calculate the value of an investment using different compounding frequencies.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=17">GARP 2027 Learning Objectives · PDF 第 17 页</a></p></details>

本金 10,000，比较假设的 8% 名义年率：按年复利两年得 $10000(1.08)^2=11{,}664.00$，季度复利得 $10000(1+.08/4)^8=11{,}716.59$，连续复利得 $10000e^{.16}=11{,}735.11$ 元。数字 8% 相同而一年增长倍数不同。若要求“等效”而非“相同数值报价”，必须找满足 $(1+j/m)^m=e^r$ 的 $j$ 和 $r$，这时所有频次会给同一终值。

<!-- reread-fmp-start -->

若已知 8% 为年有效率，目标是求等效季度复利名义年率 $j$，就让四个季度相乘的增长因子等于 1.08，得 $j=4(1.08^{1/4}-1)=7.7706\%$。用该报价按季滚两年，同样 1 万元仍得 11,664 元；若直接把 8% 填入季度名义率，才会得到前面的 11,716.59 元。

<!-- reread-fmp-end -->

<a id="detail-03"></a>

### LO 03 · 半年付息怎样避免把票息金额或期限翻倍？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Calculate value of a bond based on coupon and yield.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=17">GARP 2027 Learning Objectives · PDF 第 17 页</a></p></details>

面值 1,000，年票息率 6%，共余 1.5 年、半年付息。年名义 YTM 4% 按半年复利，在付息日刚过估值。每期息票 30、每期贴现率 .02、共三期，末期付 1,030，$P=30/1.02+30/1.02^2+1030/1.02^3=1{,}028.84$ 元。若输入的是年有效 4%，半年贴现率应为 $\sqrt{1.04}-1$，不能除以 2。票息率高于同口径市场收益率，价格高于面值可作方向检查。

<a id="beginner-03"></a>

把同一债券当作三张有到期日的收款单。六个月、十二个月、十八个月后分别收 30、30、1,030 元。每份收款要除以什么？若今天存入 $x$ 元且半年要求回报 2%，经过 $k$ 个半年期将变为 $x(1.02)^k$；令它等于目标现金流，便得到今天的等价金额。三项约为 29.41、28.84、970.59 元，合计 1,028.84 元。只把市场要求的收益率提高到与年票息相同的 6%，半年折现率就是 3%，这组三笔合同现金仍原样支付，现值却正好降到 1,000 元。变的是购买这些钱时愿意出的价，发行人的承诺并未重写。

<a id="detail-04"></a>

### LO 04 · 用不同 spot 折现与用一个 YTM 折现为什么都能得市场价？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Calculate the theoretical price of a bond using spot rates.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=17">GARP 2027 Learning Objectives · PDF 第 17 页</a></p></details>

两年期面值 100、年末票息 6。一年与两年年有效 spot 各为 2%、5%，则 $P=6/1.02+106/1.05^2=102.0275$。Spot 定价相当于买对应日期的零息现金流，既定曲线可用来给许多债券定价。给定这一个价格再解 $6/(1+y)+106/(1+y)^2=P$，所得 $y$ 只是该债的统一等价折现率；改票息后即使 spot curve 不动，YTM 也可变。

<!-- reread-fmp-start -->

若同一发行人在同一天另发一张只在第二年付 100 的零息债，其价格就是 $100/1.05^2=90.7029$，两年年有效 YTM 必为 5%。原有付息债把一部分钱提早一年退给投资人，这部分只需按一年 2% 贴现。因此使用期限结构定价时两券共用曲线，各自把现金流压缩成的单一 YTM 却可不同。

<!-- reread-fmp-end -->

<a id="detail-05"></a>

### LO 05 · 如何从现金流权重推到 Macaulay、modified 和 dollar duration？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Calculate the Macaulay duration, modified duration, and dollar duration of a bond.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=17">GARP 2027 Learning Objectives · PDF 第 17 页</a></p></details>

用两年年末各付 5、105 的债、$y=5\%$，价格 100。两期现值为 4.7619 和 95.2381；Macaulay duration 是用这些现值占比加权的年数，$D_M=[1(5/1.05)+2(105/1.05^2)]/100=1.95238$ 年。对 $P=\sum CF_t(1+y)^{-t}$ 求导得到 $D_{\rm mod}=D_M/(1+y)=1.85941$；金额久期 $-dP/dy=PD_{\rm mod}$。每 100 面值的 DV01 约 0.01859 元/bp。久期只给局部斜率，利率上升时普通正现金流债价格下跌。

<!-- reread-fmp-start -->

依本例，面值 100 的债从当前价格出发，金额久期为 $100(1.85941)=185.941$ 元/单位收益率。它对应的是收益率**以小数增 1.00** 的导数尺度；实际涨 1 bp 只乘 .0001，因此价格约降 0.01859 元。持仓 100 万元面值时，份数为 $1000000/100=10000$，每基点约损失 185.94 元。若题目将 dollar duration 定义为“涨 100 bp 的美元变动”，就再换算为导数尺度的 .01 倍。

<!-- reread-fmp-end -->

<a id="detail-06"></a>

### LO 06 · 凸性能修补哪种近似误差，哪些做不到？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Evaluate the limitations of duration and explain how convexity addresses some of them.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=17">GARP 2027 Learning Objectives · PDF 第 17 页</a></p></details>

对同一条单一收益率曲线小幅平移，直线只保留一阶导数；普通正现金流债的价格曲线向上弯，升息时直线常高估跌幅，降息时低估涨幅。加二阶项用 $C=P^{-1}d^2P/dy^2$ 捕捉曲率。收益率曲线若仅长端升、短端降，不同期限现金流受不同冲击；一个标量凸性无法告诉哪一个节点负责。可赎回债现金流又取决于利率，应考虑重估后得到的有效久期、凸性及利率路径。

<!-- reread-fmp-start -->

设两券都给出 modified duration 4，平行上移 1% 时一阶估值都约跌 4%。若其凸性分别为 16、36，二阶修正是 +0.08% 和 +0.18%，可分辨相同久期的两条曲线。若两年收益率升而十年收益率降，先问各日期风险暴露；单一 $\Delta y$ 连冲击对象都定义不了，加入凸性也无法补回遗漏的期限分布。

<!-- reread-fmp-end -->

<a id="detail-07"></a>

### LO 07 · 用正负两个方向检验 Taylor 近似是否合理？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Calculate the change in a bond’s price given its duration, its convexity, and a change in interest rates.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=17">GARP 2027 Learning Objectives · PDF 第 17 页</a></p></details>

组合价格 100、modified duration 4、凸性 25，假设收益率平移且单位一致。升息 50 bp，$\Delta y=.005$，$\Delta P/P\approx-4(.005)+.5(25)(.005)^2=-1.96875\%$；降息 50 bp 时为 2.03125%。一阶项反号，正凸性项两个方向都增加价格。若把 50 直接代 $\Delta y$ 会错多个数量级；冲击较大宜用完整定价对照。

<!-- reread-fmp-start -->

在今日收益率 $y$ 附近，$P(y+\Delta y)\approx P+P'\Delta y+\tfrac12 P''(\Delta y)^2$。两边除以 $P$，用 $-P'/P=D_{\rm mod}$、$P''/P=C$，就得到上述比例公式。升息例的价格约为 $100(1-.0196875)=98.03125$。若初值改为 200、两项相对敏感度相同，则近似下降 3.9375 元；百分比冲击没有因为债券单位变大而改变。

<!-- reread-fmp-end -->

<a id="detail-08"></a>

### LO 08 · 三年 spot 能直接减去一年 spot 得到两年远期吗？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Calculate forward interest rates using a set of spot rates.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=18">GARP 2027 Learning Objectives · PDF 第 18 页</a></p></details>

复利增长因子才可相除。今天一年与三年年有效 spot 各 3%、5%，在无套利条件下，先投一年再滚后两年应等价于投足三年：$(1.03)(1+f_{1,3})^2=(1.05)^3$。后两年的年有效远期率为 6.0145%。若题目求后两年总增长率，则用 $1.05^3/1.03-1$，无需开平方。得到的是今日可复制的利率，不保证未来短率实现此值。

<a id="beginner-08"></a>

拿 100 元比两条路线。直接按 5% 锁三年，到期是 $100(1.05)^3=115.7625$ 元。另一条先投一年，得到 103 元，剩下两年必须把这 103 元变成同样的 115.7625 元。因此两年**合计**的必要增长是 $115.7625/103-1=12.3908\%$，折成年率才开二次方，得 6.0145%。若明年才按届时可得的 4% 投后两年，实际终值仅为 $103(1.04)^2=111.4048$ 元；今天无套利推得的远期率与不作锁定时未来可获得的利率有不同用途。

<a id="detail-09"></a>

### LO 09 · FRA 的钱在段初拿还是段末拿？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Calculate the value of the cash flows using a forward rate agreement (FRA).</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=18">GARP 2027 Learning Objectives · PDF 第 18 页</a></p></details>

借款人怕未来利率升，可签收浮付固 FRA。名义额 200 万、计息半年、固定 4%、重设时市场浮动 5%，段末净应收 $2000000(.5)(.05-.04)=10{,}000$。若合同在段初结算，用新浮息滚至段末应还原这笔差额，故收 9,756.10 元。远在重设前，在题设单曲线、段末结算口径下，用段末贴现因子乘 $N\delta(F-K)$ 估值；同一笔利差不能既按段初结清又按段末再收一次。

<!-- reread-fmp-start -->

段初现金相当于段末 10,000 元的现值，分母为 $1+.05(.5)=1.025$。再比较更早估值的另一情景：若当时隐含段利率只有 3.5%、固定率 4%，段末贴现因子 .96、名义和期限仍同上，则收浮付固的价值为 $.96(2000000)(.5)(.035-.04)=-4800$ 元。在重设前用隐含利率；重设后下一笔实际参考率已确定，不能沿用旧预测。

<!-- reread-fmp-end -->

<a id="detail-10"></a>

### LO 10 · 为什么 stripping 或 bootstrap 每步只剩一个未知数？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Calculate zero-coupon rates using the bootstrap method.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=18">GARP 2027 Learning Objectives · PDF 第 18 页</a></p></details>

一年期零息债价 96（面值 100），故 $D_1=.96$。两年期面值 100、年票息 4、全价 100，则当期价格中已知那一笔一年息票现值为 3.84，余下 96.16 对应两年末的 104，$D_2=(100-4(.96))/104=0.924615$；两年年有效 spot 为 $D_2^{-1/2}-1=3.9967\%$。再定三年债时可扣去前两期已知现值。若现金流日没有同币种、同信用基础的工具覆盖，插值或曲线拟合已经加入模型假设。

<a id="beginner-10"></a>

上一年零息债相当于“今天付 96、一年后收 100”的单笔凭证，故一年后的 1 元今天值 0.96 元。两年票息债的 100 元现价买到两项不同日期的付款：一年末 4 元、两年末 104 元。前一项单独值 3.84 元，买到后一项所花的钱因此为 $100-3.84=96.16$ 元。要问“两年末 **1 元** 今天值多少”，就用 96.16 除以 104；只除以 100 会漏掉最后一期的 4 元利息。验算时把 $4(0.96)+104(96.16/104)=100$ 元带回市价。若把折现因子 0.924615 直接读作利率，单位会错；它表示每一元未来金额的现值。

<a id="detail-11"></a>

### LO 11 · 同一条上斜曲线可以支持哪些不同叙述？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Compare and contrast the major theories of the term structure of interest rates.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=18">GARP 2027 Learning Objectives · PDF 第 18 页</a></p></details>

Pure expectations 用未来短率预期解释期限利差；liquidity preference 允许投资者为持长期资产要求期限补偿，预计短率不升也能出现正斜率。Market segmentation 强调不同期限的借贷供求、投资者未必跨期限；preferred habitat 则允许在补偿足够时离开偏好期限。若退休基金增加长期匹配需求，长债价可被推高、收益率下降，即使短率预期不动。在解释题中分别指出哪些是预期、风险补偿、制度或负债期限需求。

<!-- reread-fmp-start -->

设一年短率为 3%，市场对明年一年短率的预期同为 3%。纯预期的简化情景给两年年化约 3%；若投资者要求正的期限补偿，两年市场收益率却可报 3.5%。仅观察 3% 与 3.5% 的上倾曲线，不足以判断市场一定预测明年加息，还需要对期限风险补偿或投资者偏好的证据。

<!-- reread-fmp-end -->

[本章专题来源与版本](../07_Sources/FMP.md#rates) · [新增算例复核](../08_Quality_Checks/Deep-FMP.md)

## 读后检验

同一债券分别按单一 YTM 与逐期 spot 重算；把时间轴画上 FRA 的两种结算日，然后解释久期公式何处假设了现金流固定。

[英文自测](../04_Practice/FMP-16.md) · [分主题来源与核验范围](../07_Sources/FMP.md)

<a id="objectives"></a>

## 英文 Learning Objectives

下列顺序号为本库自建。题目中的动词和范围可与[原件页码及完整映射](../00_Start_Here/Scope.md#fmp-16)逐项核对。

1. [基础讲解](#lo-01) · [精读 01](#detail-01) · Describe Treasury rates, Secured Overnight Financing Rate (SOFR), and repo rates, and explain what is meant by the “risk-free” rate.

2. [基础讲解](#lo-02) · [精读 02](#detail-02) · Calculate the value of an investment using different compounding frequencies.

3. [基础讲解](#lo-03) · [精读 03](#detail-03) · Calculate value of a bond based on coupon and yield.

4. [基础讲解](#lo-04) · [精读 04](#detail-04) · Calculate the theoretical price of a bond using spot rates.

5. [基础讲解](#lo-05) · [精读 05](#detail-05) · Calculate the Macaulay duration, modified duration, and dollar duration of a bond.

6. [基础讲解](#lo-06) · [精读 06](#detail-06) · Evaluate the limitations of duration and explain how convexity addresses some of them.

7. [基础讲解](#lo-07) · [精读 07](#detail-07) · Calculate the change in a bond’s price given its duration, its convexity, and a change in interest rates.

8. [基础讲解](#lo-08) · [精读 08](#detail-08) · Calculate forward interest rates using a set of spot rates.

9. [基础讲解](#lo-09) · [精读 09](#detail-09) · Calculate the value of the cash flows using a forward rate agreement (FRA).

10. [基础讲解](#lo-10) · [精读 10](#detail-10) · Calculate zero-coupon rates using the bootstrap method.

11. [基础讲解](#lo-11) · [精读 11](#detail-11) · Compare and contrast the major theories of the term structure of interest rates.

---

上一篇 [FMP-15 · Exotic Options](../02_Core_Readings/FMP-15.md)　｜　**下一篇** [FMP-17 · Corporate Bonds](../02_Core_Readings/FMP-17.md)
