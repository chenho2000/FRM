# FMP-01 · 银行怎样承受损失

<a id="read-nav"></a>

**官方 Reading [FMP–1]** · Banks · [英文 LO 与出处](#objectives)。分两次阅读时，第二次从[「承销合同决定卖不掉时谁买单」](#lo-05)接起。

**读完可做**　沿一家银行的资产负债表识别融资与信用敞口，区分资本、存款保险和承销义务。

**建议先修**　[B-01 · 谁欠谁的钱：现金流与资产负债表](../01_Finance_Foundations/01.md)、[B-02 · 金融机构与市场：一笔融资的两端](../01_Finance_Foundations/02.md)、[B-08 · 把不确定性写成损失分布](../01_Finance_Foundations/08.md)

第 10 / 70 篇 · [总入口](../README.md) · [教学路线](../00_Start_Here/Route.md)

**分次精读**　[LO 01–04](#detail-01) · [LO 05–08](#detail-05)。每组读完，可以从下一组接着读。

社区银行用可随时提取的存款发放十年期企业贷款。先画出[资产负债表](../01_Finance_Foundations/01.md)，再问两件事：即使贷款最终能收回，银行今天有钱还存款吗？即使今天付得出，资产还能覆盖全部负债吗？

## 第一段 · 从一笔贷款到资本

<a id="lo-01"></a>

### 一家银行可能因何受损

贷款收不回是 credit risk（信用风险）；固定利率贷款的市值会随利率上升下跌，短期存款利率上升还会挤压净利息收入。外币及交易头寸受汇率、价格影响，属于 market risk。提款潮迫使银行折价出售贷款，暴露 funding liquidity risk（筹资困难）和 market liquidity risk（卖出需让价）。错账、欺诈或支付中断是 operational risk。同一事件可以沿这几条路径相互放大。

<a id="lo-02"></a>
<a id="lo-03"></a>

### 内部资本与监管资本分别回答什么

假设贷款一年期损失均值为 2 百万元，内部模型给出的 99.9% 损失分位数为 12 百万元。以均值已通过定价或准备金覆盖为前提，economic capital（经济资本）为 $12-2=10$ 百万元，用于承受所设置信度下的意外损失。期限、置信度、相关性和模型都会改变答案。Regulatory capital 要按监管认定的合格资本和风险暴露计算，可用于跨机构比较和设定监管底线；它也可能高于内部估计。
Basel I 以粗分风险权重约束资本；Basel II 以最低要求、监管审查、市场纪律三支柱改善风险敏感度；Basel III 提高资本质量、引入缓冲和独立于风险权重的杠杆约束，并增加流动性标准。例如普通股一级资本 9、风险加权资产 100（同单位）给出 CET1 比率 9%；换成资产总额便换了指标。以 RBC20.1 的国际基准为例，CET1、Tier 1、总资本三层最低要求分别为 RWA 的 4.5%、6%、8%；另有 2.5% CET1 资本留存缓冲，部分银行还有其他缓冲。三层资本互相嵌套，不能把三个最低数相加。资本吸收损失，流动资产支持付款，两者应分别检查。监管适用日和缓冲取决于辖区及机构。[BCBS 框架说明](../07_Sources/FMP.md#basel)

<a id="lo-04"></a>

### 存款保险如何改变激励

保险使受保存款人在银行失败时仍可依法获得偿付，降低其抢先提款的动机，也降低其监督银行资产质量或要求更高利率的意愿。股东享有成功时的上行、失败时受有限责任保护，可能选择更冒险的贷款。这种保障改变事后行为称为 moral hazard。按风险收费、资本约束和审查可部分纠正这种激励。

## 第二段 · 银行在谁的账户上做生意

<a id="lo-05"></a>

### 承销合同决定卖不掉时谁买单

Private placement 面向特定投资者协商发行；public offering 面向公众发行。前两者描述对象。Best efforts 下承销商尽力代销，剩余融资缺口由发行人承担；firm commitment 下承销商按议定价格买下证券再转售，滞销或跌价损失由承销商承担。Dutch auction 让投资者报量报价，将出价从高到低累加到发行量；单一清算价的例子中，最后获配的边际报价决定获配者的价格。

<a id="lo-06"></a>

### 信息和收入如何产生利益冲突

贷款部门知道客户现金短缺；投行若帮它发债还贷，风险可能转嫁给债券买家。研究部门又可能为争取承销业务而给出乐观意见。用信息隔离、研究薪酬独立、受限证券名单、独立定价审核及利益披露应对。只做信息隔离仍不足以解决奖金驱动的推销。

<a id="lo-07"></a>
<a id="lo-08"></a>

### 持有待收款与发放后出售

Banking book 以传统贷款、存款和银行账簿利率风险为主；trading book 的头寸服务交易、做市或对冲交易账簿，强调可交易性、估值与限额。监管账簿边界受指定规则约束，不能单凭本季损益随意转簿。Originate-to-distribute 指银行发放贷款后打包出售给投资者。回收现金可继续放贷、分散风险；只赚发放费可能削弱审核，且出售前有库存风险，出售后仍可能因回购保证、留存次级档或声誉压力承担损失。

<a id="deep-dive"></a>

## 从资产负债表推到融资决策

<a id="detail-01"></a>

### LO 01 · 同一个坏消息怎样穿过银行的三张报表？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Identify the major risks faced by banks and explain how these risks can arise.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=13">GARP 2027 Learning Objectives · PDF 第 13 页</a></p></details>

企业贷款的客户延迟还款会降低资产的预计可收回价值（credit risk）。与之同时，存款人要求提款，银行须折价出售流动性差的证券，分别产生 funding liquidity risk 和 market liquidity risk。若证券是固定利率，市场利率上涨已先压低其经济价值；若付款指令记录错误，另有 operational risk。做分类题可以按先后列出“外部冲击 → 哪项合同或系统受影响 → 是收入、估值还是到账时间改变”。同一事件允许多个风险标签，最先耗尽现金的渠道尤其重要。

<!-- reread-fmp-start -->

假设账上现金 3，明天须付 8，下月才收回贷款 10，单位都是百万元。贷款足额还款时仍有明天的 5 百万元现金缺口。若贷款只还 2，则另有 8 百万元信用损失。借入 5 百万元可补前一个时点的缺口，同时增加等额负债，对后一个损失无修复作用。

<!-- reread-fmp-end -->

<a id="detail-02"></a>

### LO 02 · 谁决定需要多少资本，资本又用来做什么？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Compare the characteristics and applications of economic capital and regulatory capital.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=13">GARP 2027 Learning Objectives · PDF 第 13 页</a></p></details>

Regulatory capital 采用适用监管定义核算合格资本和风险暴露，回答银行能否满足最低要求及缓冲。Economic capital 由银行按自身损失分布、持有期和目标信用稳健性估算，服务于风险预算和业务定价。若某笔贷款占监管风险资本 8 万、内部经济资本 12 万，年风险调整后净收入 1.2 万，按两种资本求回报分别为 $1.2/8=15.0\%$ 与 $1.2/12=10.0\%$。先声明使用者与分母；资本是承担损失的资金来源，准备金则针对已估计损失。

<!-- reread-fmp-start -->

用金额理解分母。若该组合一年损失的 99.9% 分位数为 14 万，已通过定价或准备金覆盖均值 2 万，内部按尾部分位数减均值配置 12 万。监管资本按适用权重、比率及其他规定另算。若均损尚未覆盖，把 14 减到 12 会遗漏本应有人承担的 2 万。

<!-- reread-fmp-end -->

<a id="detail-03"></a>

### LO 03 · Basel 框架的演变解决了哪些不同的问题？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Summarize the Basel committee regulations for regulatory capital and their motivations.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=13">GARP 2027 Learning Objectives · PDF 第 13 页</a></p></details>

Basel I 给跨国银行一套以风险加权资产衡量资本的共同尺度，粗粒度类别可能把风险不同的资产归在一起。Basel II 将信用、市场与操作风险计量放入最低资本要求，并配以监管审查和市场披露这两根支柱。危机暴露出资本质量、过度杠杆和短期批发融资的薄弱处，Basel III 提高损失吸收质量，加入资本缓冲、非风险加权杠杆约束和流动性指标。若银行降低模型估算的风险权重却持续扩大总资产，风险资本比率和杠杆率可能给出不同信号。实际适用的过渡期与监管裁量须看辖区和日期。

<!-- reread-fmp-start -->

用简化资产负债表看两类约束。一级资本 8、风险加权资产（RWA）80、杠杆暴露计量值 160，各为亿元，两个比率分别为 10% 和 5%。如果低权重业务扩大，RWA 恰好不变而暴露计量值升至 200，前一比率仍是 10%，后一比率降至 4%。这是指标灵敏度的比较；判断实际是否合规还须给出机构适用门槛。

<!-- reread-fmp-end -->

<a id="detail-04"></a>

### LO 04 · 存款保障为什么会改变存款人对银行风险的反应？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Explain how deposit insurance gives rise to a moral hazard problem.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=13">GARP 2027 Learning Objectives · PDF 第 13 页</a></p></details>

设两家银行付同样利息，但一家把资金贷给高度相关的房地产开发商。在保障额度和条件内，存款人预期即使银行失败也可收回，要求提高利率补偿风险的动力降低。股东则保留高回报情形的剩余收益，部分极端损失可能落到保险基金。这是事前激励改变导致的 moral hazard；优点是减少挤兑造成的外部性。风险差别保费、资本要求和审慎检查可提高冒险的私人成本。题目若给的是证券账户的股票价格损失，先确认是否属于受保存款。

<!-- beginner-fmp-start -->

<a id="beginner-04"></a>

假设一家银行在获保之前就偏爱高风险贷款，保险机构因没看清贷款池而报了过低保费，这一问题来自签约时的信息差。若原本稳健的银行在获保之后才改投高风险项目，原因是存款人受保护、股东仍分享上行，这才展示保障如何改变行为。判断时把投保日画在时间线上，问“是原有风险未披露，还是之后的决策变了”。

<!-- beginner-fmp-end -->

<a id="detail-05"></a>

### LO 05 · 同一笔发行在三种承销与配售方式下由谁承担滞销风险？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Describe investment banking financing arrangements, including private placement, public offering, best efforts, firm commitment, and Dutch auction approaches.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=13">GARP 2027 Learning Objectives · PDF 第 13 页</a></p></details>

Private placement 面向选定投资者协商条款，public offering 面向公众发行。公开发行仍可选两种责任安排：firm commitment 下银行先买入再分销，卖不掉的份额进银行库存；best efforts 下银行代理销售，发行人承担筹资不足。Dutch auction（荷兰式统一价示例）中拟发 100 股，投标 60 股报 12 元、50 股报 11 元、40 股报 10 元。按价从高到低累计，在 11 元档达到 100 股，获配前 60 股及该档 40 股，若约定统一成交价则每股 11 元。边际档分配与定价方式以发行规则为准。

<!-- beginner-fmp-start -->

<a id="beginner-05"></a>

把发行与拍卖分两步理解。公司想发 100 股，每股目标筹 10 元，最终只有 70 股找到买家。若是尽力代销且按 10 元成交，忽略费用，公司只收到 700 元；若承销商先以 10 元包销全部，公司已收到 1,000 元，剩下 30 股在承销商账上。改用荷兰拍卖只改变如何从投标中定价、分配，谁须先垫足 1,000 仍由承销合同决定。

<!-- beginner-fmp-end -->

<a id="detail-06"></a>

### LO 06 · 一个部门掌握的客户信息为何可能损害另一个部门的客户？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Describe the potential conflicts of interest among commercial banking, securities services, and investment banking divisions of a bank, and recommend solutions to these conflict of interest problems.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=13">GARP 2027 Learning Objectives · PDF 第 13 页</a></p></details>

商业贷款部门知道借款人现金紧张，承销团队却正向公众出售它的新债；集团希望新债融资先偿还自己的贷款。冲突的核心是能决定披露或销售的人，同时受益于风险转手。可以让独立信用委员会审查关联敞口，禁止未经授权共享非公开资料，对研究报告与销售激励分设审批，并将残余利益关系披露给受影响者。证券服务中的托管资产须与自营业务分清所有权和指令来源。将部门更名并不改变报酬与决策权的联系。

<!-- reread-fmp-start -->

同一客户又委托证券服务台买入大额债券。若交易员提前把未公开订单告诉自营台，自营台先买入会推高客户成交成本。订单权限隔离、留痕时间戳和事后逐笔比价检验这一冲突；只在承销说明书里披露本行是客户的贷款人，并不能阻止订单被抢先利用。

<!-- reread-fmp-end -->

<a id="detail-07"></a>

### LO 07 · 同一种债券为什么会出现在不同账簿？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Describe the distinctions between the banking book and the trading book of a bank.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=13">GARP 2027 Learning Objectives · PDF 第 13 页</a></p></details>

交易台为短期转售、做市或套保交易头寸持券，需要持续盯市和管理市场风险；银行为持有收息而买入、纳入资产负债管理的同种债券，主要监控信用质量和银行账簿利率风险。两者都可能因利率或信用变化受损，book 是对持有目的和监管边界的分类。市场不利时临时改列通常受严格限制。题目若只给“公司债”，信息不足，还要查实际使用、管理方式及适用规则。

<!-- beginner-fmp-start -->

<a id="beginner-07"></a>

甲银行买债，为等待客户询价后转售；乙银行买同一只债，希望用票息匹配未来存款利息。若今天报价从 100 跌到 97，甲的交易台要立刻看库存限额及卖价；乙也有经济价值损失，还要检查原定未来息票能否继续收回。监管账簿的分类、会计报表的列报方法和经济风险是三个判断，不能由“今天没有卖”单独推出都无需计量。

<!-- beginner-fmp-end -->

<a id="detail-08"></a>

### LO 08 · 贷款卖出后，哪些风险仍可能回到放贷银行？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Explain the originate-to-distribute banking model and discuss its benefits and drawbacks.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=13">GARP 2027 Learning Objectives · PDF 第 13 页</a></p></details>

Originate-to-distribute 中，银行获客、审贷、放款，将贷款出售或证券化以回笼资金，再收取服务费。分散持有者和释放资金能增加放贷能力。可是审批人按放款数量领奖金，最终投资者难以观察承销质量，逆向激励会削弱筛选。出售前有 warehouse（待出售库存）价格与融资风险；出售后仍可能保留次级档、回购义务、服务垫款及声誉支持。检查资产法律移转、合同追索权与实际保留的现金流，三者不总一致。

<!-- reread-fmp-start -->

设面值 100 万的贷款池按结构出售，银行仍持有最先吸收损失的 5 万。若累计损失为 3 万，银行承担全部 3 万；若损失为 8 万，银行先损 5 万，其他持有人再损 3 万。若同样面值彻底出售且没有担保、追索或留存，银行就没有这笔后续合同损失。两种交易都可能在放款后很快回笼现金。

<!-- reread-fmp-end -->

[本章专题来源与版本](../07_Sources/FMP.md#basel) · [新增算例复核](../08_Quality_Checks/Deep-FMP.md)

## 读后检验

从存款人、股东、债券买家三个角度，分别说出一次风险转移带来的激励；再用账面净资产尚正却无法及时提款的例子区分偿付能力与流动性。

[英文自测](../04_Practice/FMP-01.md) · [分主题来源与核验范围](../07_Sources/FMP.md)

<a id="objectives"></a>

## 英文 Learning Objectives

下列顺序号为本库自建。题目中的动词和范围可与[原件页码及完整映射](../00_Start_Here/Scope.md#fmp-01)逐项核对。

1. [基础讲解](#lo-01) · [精读 01](#detail-01) · Identify the major risks faced by banks and explain how these risks can arise.

2. [基础讲解](#lo-02) · [精读 02](#detail-02) · Compare the characteristics and applications of economic capital and regulatory capital.

3. [基础讲解](#lo-03) · [精读 03](#detail-03) · Summarize the Basel committee regulations for regulatory capital and their motivations.

4. [基础讲解](#lo-04) · [精读 04](#detail-04) · Explain how deposit insurance gives rise to a moral hazard problem.

5. [基础讲解](#lo-05) · [精读 05](#detail-05) · Describe investment banking financing arrangements, including private placement, public offering, best efforts, firm commitment, and Dutch auction approaches.

6. [基础讲解](#lo-06) · [精读 06](#detail-06) · Describe the potential conflicts of interest among commercial banking, securities services, and investment banking divisions of a bank, and recommend solutions to these conflict of interest problems.

7. [基础讲解](#lo-07) · [精读 07](#detail-07) · Describe the distinctions between the banking book and the trading book of a bank.

8. [基础讲解](#lo-08) · [精读 08](#detail-08) · Explain the originate-to-distribute banking model and discuss its benefits and drawbacks.

---

上一篇 [FRM-01 · The Building Blocks of Risk Management](../02_Core_Readings/FRM-01.md)　｜　**下一篇** [FMP-02 · Insurance Companies and Pension Plans](../02_Core_Readings/FMP-02.md)
