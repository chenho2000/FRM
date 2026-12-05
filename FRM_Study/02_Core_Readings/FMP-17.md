# FMP-17 · 企业债的合同保护和实际回报

<a id="read-nav"></a>

**官方 Reading [FMP–17]** · Corporate Bonds · [英文 LO 与出处](#objectives)。分两次阅读时，第二次从[「提前退出的权利归谁」](#lo-07)接起。

**读完可做**　从债券合同判断信用顺位、嵌入期权与偿付来源，解释收益率差异。

**建议先修**　[FMP-16 · Properties of Interest Rates](../02_Core_Readings/FMP-16.md)、[FRM-04 · Credit Risk Transfer Mechanisms](../02_Core_Readings/FRM-04.md)

第 49 / 70 篇 · [总入口](../README.md) · [教学路线](../00_Start_Here/Route.md)

**分次精读**　[LO 01–03](#detail-01) · [LO 04–06](#detail-04) · [LO 07–09](#detail-07)。每组读完，可以从下一组接着读。

两张债都承诺一年后付 105，但一家可能违约，另一家可提前赎回。比较报价前先看契约和债权顺位；[收益率](FMP-16.md)只是一种把承诺现金流与现价相连的摘要。

<a id="lo-01"></a>
<a id="lo-02"></a>
<a id="lo-06"></a>

### 买家到底取得什么权利

许多企业债由交易商在 OTC 报价，买卖差价、交易规模和流动性影响可成交价。合同现金流固定时，要求收益率上升会压低现价。Indenture（债券契约）规定发行人、期限、票息或浮息基准、偿付顺位、担保资产、约束条款及违约处置。Trustee（受托人）按契约代表债权人监督承诺、在违约后执行权利；它不承诺替发行人付息。同一发行人的 secured、senior unsecured、subordinated 债在清算时可能有不同回收率。[FINRA 企业债尽调说明](../07_Sources/FMP.md#corporate)

<a id="lo-03"></a>
<a id="lo-04"></a>
<a id="lo-05"></a>

### 高收益、利差和事件风险

High yield 通常指低于投资级的债务。发行人可包括原本投资级后被降级的 fallen angel、杠杆收购后的公司、处于早期增长阶段的高风险企业。Deferred coupon 延后付息，payment-in-kind 用新增债务付息，step-up coupon 随条件或期限提高；它们可暂缓现金压力，却会增加后续义务。Default risk 是未能按约付款等信用事件；credit spread risk 是信用利差变化导致市值波动，即便一直如期付款也会亏损。并购、举债分红、诉讼、灾难或监管决定属 event risk，可突然削弱资产保护、改变资本结构。

<a id="lo-07"></a>

### 提前退出的权利归谁

Callable bond 赋予发行人按条款赎回的权利，利率下降时对债权人的上涨空间不利；puttable bond 允许债权人按条件要求偿还。Sinking fund 要求定期偿债或赎回一部分；open-market repurchase 或 tender offer 由发行人在市场回购或向持有人发出收购。可转换债还可按约换股，退出后的风险形态改变。

<a id="lo-08"></a>
<a id="lo-09"></a>

### 违约频率不能直接替代回报

Recovery rate 为违约后收回价值相对约定基数（常取面值）的比例。某期初有 10 只、总面额 100 百万元，其中一只面额 20 违约；按只数的 issue default rate 为 10%，按面额的 dollar default rate 为 20%。若回收额 8，该笔回收率为 40%，损失率 60%。须固定观察期、分母、计量时点和回收定义。
一年期债买价 98，95% 概率按期得本金加息 105，5% 概率违约只得 40。期望期末收 $0.95(105)+0.05(40)=101.75$，期望持有期收益率 $101.75/98-1=3.8265\%$；承诺收益率 $105/98-1=7.1429\%$。中途出售时应计入已收利息、再投资收入及期末市价变化；期末市价同时受基准利率、信用利差及流动性影响。

<a id="deep-dive"></a>

## 读企业债先认受偿现金流

<a id="detail-01"></a>

### LO 01 · 为什么没有违约，信用债仍可以在一天内跌价？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Describe features of bond trading and explain the behavior of bond yield.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=18">GARP 2027 Learning Objectives · PDF 第 18 页</a></p></details>

企业债一般由交易商报价并通过场外交易，个券发行规模、交易频率、库存和买卖方向影响可成交 bid/ask。一只到期现金流相同的债，若基准国债曲线上移、信用利差扩大或买盘流动性恶化，市场所需收益率可上升，令价格下跌。屏幕估值与大额急售的成交价未必一样。分析收益率变动应先用同币种、相近期限的参照曲线拆出基准与利差，再考虑 embedded option 和成交时点。

<!-- reread-fmp-start -->

同一固定现金流债，初始基准收益率 3%、利差 2%，简化总收益率 5%。某日基准升 30 bp 而利差收窄 60 bp，总收益率变为 4.70%，债价可能上升。若只看国债利率向上就判断企业债一定亏损，会遗漏另一项定价变化。实际非平行曲线须逐期贴现。

<!-- reread-fmp-end -->

<a id="detail-02"></a>

### LO 02 · 债券条款和 trustee 在违约前后各发挥什么作用？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Describe a bond indenture and explain the role of the corporate trustee in a bond indenture.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=18">GARP 2027 Learning Objectives · PDF 第 18 页</a></p></details>

Indenture 是发行人与受托人之间载明债权人权利的合同，规定现金流、违约事件、担保与约束（如限制资产处置）。Corporate trustee 依约代表持有人处理通知、核查约定文件，并可在违约后按合同条件代表持有人采取行动。它的存在可降低众多债权人协调成本；不能从“有 trustee”推出本息由 trustee 保证。若发行人违约前合法新增优先债，原债回收可能下降，要看限制举债和担保条款。

<a id="beginner-02"></a>

两组债券的本金和息票相同，发行人都计划出售一座工厂。甲的 indenture 明确要求这类资产处置须事先得到约定同意；乙的合同允许出售且不附这一条件。对于甲，持有人可要求 trustee（代债权人履行契约约定职责的受托人）核对是否取得同意，并按契约处理可能的违反；对乙，仅凭卖厂本身不能援引这项限制。若发行人后来资金不足，即便两组都有受托人，这个角色也不会自动让受托人用自己的钱补息。判断时分开找合同里“谁必须付款”和“谁代表持有人依约行动”两句话。

<a id="detail-03"></a>

### LO 03 · 高收益债给出的高票息，不一定是现在收到的现金？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Define high-yield bonds and describe types of high-yield bond issuers and some of the payment features unique to high-yield bonds.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=18">GARP 2027 Learning Objectives · PDF 第 18 页</a></p></details>

High-yield 常指低于投资级的债务。发行者可能是被降级的 fallen angel、扩张早期缺稳定盈利的公司，或高杠杆收购主体。PIK（payment-in-kind）把应付利息加入本金；若本金 100、PIK 年率 8%，两年不付现，本金变 116.64，现金收款仍为零，违约前的风险金额反而上升。Deferred coupon 把现金利息推迟，step-up coupon 在约定日期或条件后加息。承诺 YTM 高不代表预期或实际回报一定高。

<a id="beginner-03"></a>

拿 100 元面值、年息 8%、两年到期的两只债来做生活化的检验。若正常履约，现金付息债第一年给你 8 元，第二年给 108 元；PIK（以增加债权代替付现）债第一年给你零现金，把合同余额改成 108 元，第二年付 $108(1.08)=116.64$ 元。第一年你要拿钱交租，只有前者已经把 8 元交到你手里。若把前者的 8 元另以同样的 8% 再投一年，则到期总财富也是 $108+8(1.08)=116.64$ 元；两者中间的可用现金和承担风险的主体仍可能不同。比较时要交代是否无违约以及是否真的能按题设利率再投资。

<a id="detail-04"></a>

### LO 04 · 应如何分开衡量 default risk 和 spread risk？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Differentiate between credit default risk and credit spread risk.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=18">GARP 2027 Learning Objectives · PDF 第 18 页</a></p></details>

持有人若发行人未按约清偿，可能发生事件损失；即使发行人持续付息，市场要求的信用、流动性等溢价上升也会造成 mark-to-market 损失。例：价 100 的债，spread duration 约 4，基准曲线不动，利差从 150 到 200 bp，局部估算跌幅约 $-4(.005)=-2.0\%$。压力测试若另设违约回收损失，须明确情景是否互斥或属前后阶段，不能把同一信用恶化重复加总。

<!-- reread-fmp-start -->

在原例中价格 100 先因利差重估跌至约 98。若另一独立情景为立即违约且只收面值的 40%，则从原始 100 看损失 60。若要写同一路径先标价到 98、再违约到 40，第二段损失应为 58，两段相加仍为 60。把 2 与由原始价格算出的 60 再相加会重复归因。

<!-- reread-fmp-end -->

<a id="detail-05"></a>

### LO 05 · 什么事件能在没有逐季盈利恶化时突然移动信用利差？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Describe event risk and explain what may cause it to manifest in corporate bonds.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=18">GARP 2027 Learning Objectives · PDF 第 18 页</a></p></details>

以新增高杠杆债收购公司、资产出售后将现金分给股东、法规改变或事故引来大额责任，都可能短时间削弱老债的偿付缓冲。若购入企业后的新发债以优质资产抵押，老无担保债的违约概率和违约时回收都可能恶化。Change-of-control put、约束新增留置权等合同条款可改变债权人的反应。分析时分别检查“是否增加负债”“是否减少可追索资产”“是否有按约退出权”。

<a id="beginner-05"></a>

假设某公司只有一笔无担保债 100 万；清算时可用于偿债的资产原值 120 万，忽略费用和其他权利。若没有额外事件，足以还清 100 万。若公司清算前曾依法向股东额外付出 40 万现金，假设这笔钱无从追回，且其他条件一样，可分资产只余 80 万，老债少收 20 万。合同票息和债券面值都没有改变，债权人对坏状态下回收的看法却会改变。读到 event risk（某一事件引起的信用风险变化）时，除了问“会不会更容易违约”，也要追踪“同样发生违约时，哪部分资产还留给债权人”。

<a id="detail-06"></a>

### LO 06 · 同一发行人的两只债为什么有不同回收率和久期？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Describe different characteristics of bonds such as issuer, maturity, interest rate, and collateral.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=18">GARP 2027 Learning Objectives · PDF 第 18 页</a></p></details>

比较发行主体（母公司还是项目公司）、担保品和优先级，再看期限、固定/浮动利率、计息币种、摊还、提前赎回及转换权。子公司债权人通常先对该子公司资产求偿，母公司无担保债未必可同等追索。到期更长不必然令利率敏感度更高，浮息重设、分期还本与期权均可缩短或改变有效现金流。只用评级标签来比较会遗漏结构、流动性与期权风险。

<!-- reread-fmp-start -->

同一公司发三年债 A 固定付 4%，B 每季按参考率加点重设。基准率意外上升时，A 原票息不变，B 下一期票息可随重设上调；但如果两者都无担保，两者仍可能因公司信用恶化一起下跌。若只将 B 改成优质资产抵押，主要改变违约受偿与风险溢价，不会把下一次重设日提前。

<!-- reread-fmp-end -->

<a id="detail-07"></a>

### LO 07 · 谁可以提前终止一笔企业债，付多少钱？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Describe the mechanisms by which corporate bonds can be retired before maturity.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=18">GARP 2027 Learning Objectives · PDF 第 18 页</a></p></details>

发行人若有 call 条款，可在保护期后按赎回价提前还本；利率下降时更愿赎旧发新，投资者承担再投资风险。Sinking fund 依规则定期注销部分本金或购回债，减轻末次还本但改变现金流日期；公开市场回购按市价，tender offer 则提出约定价格向持有人要约收回。债券含 put 时持有人在允许日期可要求发行人回购。判断谁拥有选择权、价款如何算、是否必须执行，再讨论它对收益率的影响。

<a id="beginner-07"></a>

公司准备花每百元面值 102 元提前收债。若债券有 call 条款、已到可赎回日且程序满足，发行人行使权利，持有人须按条款交回债券。若只发起每百面值 102 元的自愿 tender offer，持有人可拒绝，未接受的债券照原约定继续。金额相同，区分工具要看谁有最后决定权。另看 sinking fund：若合同约定每年注销 1,000 万本金中的 10%，则按此处“以原始本金为基数”的题设，当年应注销 100 万；条款约束的是总量，是否轮到某张债券取决于约定选取方式。

<a id="detail-08"></a>

### LO 08 · 一家大发行人倒下，为什么会得到两种违约率？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Define recovery rate and default rate, and differentiate between an issue default rate and a dollar default rate.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=18">GARP 2027 Learning Objectives · PDF 第 18 页</a></p></details>

固定一年、同一债券样本，10 只债中 1 只违约，按只数的 issue default rate 为 10%。若这只债本金 50 百万，其余合计 150 百万，按本金加权的 dollar default rate 为 25%。若最终每百面值收回 35，recovery rate 为 35%、LGD 为 65%，该债本金损失 32.50 百万。评级报告还可能按发行人数、事件口径、回收估值日与贴现方式统计，比较前必须对齐。

<a id="beginner-08"></a>

从全池本金 200 百万元开始往下拆：先取其中违约的 50，再取该 50 中收不回来的 65%，所以损失为 $200(50/200)(1-.35)=32.5$ 百万元，占全池本金 16.25%。若误把按只数得到的 10% 代入，会估成 $200(.10)(.65)=13$ 百万元，原因是本例这只违约债的规模大于平均规模。只把 10 只的面值改为均等、保持仍有 1 只违约，按只数与按本金的违约率才会同时为 10%。回收率的分母又只含已经违约的那一笔。

<a id="detail-09"></a>

### LO 09 · 买一只信用债，怎样把承诺收益变成概率加权的回报？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Evaluate the expected return from a bond investment and identify the components of the bond’s expected return.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=18">GARP 2027 Learning Objectives · PDF 第 18 页</a></p></details>

一年债价格 98，正常到期本息 105；若违约只收 40（含全部可回收金额），真实违约概率 4%。正常收益 $105/98-1$，违约收益 $40/98-1$；期望总回报为 $[.96(105)+.04(40)]/98-1=4.490\%$，低于承诺 YTM 7.143%。持有期早于到期还涉及利率、利差与卖价变动，中间票息涉及再投资。信用风险溢价补偿不确定性，不能把利差全部当作对未来违约损失的无偏估计。

<!-- reread-fmp-start -->

可从另一方向计算。若每次都收 105，承诺收益为 $(105-98)/98=7.143\%$。但违约分支少收 $105-40=65$，概率加权后的平均短付为 $.04(65)=2.6$ 元。每投资 98 元的平均终值降至 102.4，预期赚 4.4 元即约 4.49%。回报差按投入价格 98 归一化，所以不能只把 4% 违约概率直接从承诺 YTM 减掉。

<!-- reread-fmp-end -->

[本章专题来源与版本](../07_Sources/FMP.md#corporate) · [新增算例复核](../08_Quality_Checks/Deep-FMP.md)

## 读后检验

解释为什么按期付款仍可能产生季度亏损；给一只次级债的预期回报时，注明违约概率、回收基数和投资时限。

[英文自测](../04_Practice/FMP-17.md) · [分主题来源与核验范围](../07_Sources/FMP.md)

<a id="objectives"></a>

## 英文 Learning Objectives

下列顺序号为本库自建。题目中的动词和范围可与[原件页码及完整映射](../00_Start_Here/Scope.md#fmp-17)逐项核对。

1. [基础讲解](#lo-01) · [精读 01](#detail-01) · Describe features of bond trading and explain the behavior of bond yield.

2. [基础讲解](#lo-02) · [精读 02](#detail-02) · Describe a bond indenture and explain the role of the corporate trustee in a bond indenture.

3. [基础讲解](#lo-03) · [精读 03](#detail-03) · Define high-yield bonds and describe types of high-yield bond issuers and some of the payment features unique to high-yield bonds.

4. [基础讲解](#lo-04) · [精读 04](#detail-04) · Differentiate between credit default risk and credit spread risk.

5. [基础讲解](#lo-05) · [精读 05](#detail-05) · Describe event risk and explain what may cause it to manifest in corporate bonds.

6. [基础讲解](#lo-06) · [精读 06](#detail-06) · Describe different characteristics of bonds such as issuer, maturity, interest rate, and collateral.

7. [基础讲解](#lo-07) · [精读 07](#detail-07) · Describe the mechanisms by which corporate bonds can be retired before maturity.

8. [基础讲解](#lo-08) · [精读 08](#detail-08) · Define recovery rate and default rate, and differentiate between an issue default rate and a dollar default rate.

9. [基础讲解](#lo-09) · [精读 09](#detail-09) · Evaluate the expected return from a bond investment and identify the components of the bond’s expected return.

---

上一篇 [FMP-16 · Properties of Interest Rates](../02_Core_Readings/FMP-16.md)　｜　**下一篇** [FMP-18 · Mortgages and Mortgage-Backed Securities](../02_Core_Readings/FMP-18.md)
