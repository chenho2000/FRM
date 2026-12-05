# FMP-02 · 保险与退休金怎样分配不确定性

<a id="read-nav"></a>

**官方 Reading [FMP–2]** · Insurance Companies and Pension Plans · [英文 LO 与出处](#objectives)。分两次阅读时，第二次从[「用分母辨认承保比率」](#lo-06)接起。

**读完可做**　从生存概率折现保险给付，读懂承保比率，并判断养老金计划的风险由谁承担。

**建议先修**　[B-02 · 金融机构与市场：一笔融资的两端](../01_Finance_Foundations/02.md)、[B-03 · 把现金流放回同一天](../01_Finance_Foundations/03.md)

第 11 / 70 篇 · [总入口](../README.md) · [教学路线](../00_Start_Here/Route.md)

**分次精读**　[LO 01–03](#detail-01) · [LO 04–06](#detail-04) · [LO 07–09](#detail-07)。每组读完，可以从下一组接着读。

保险人今天收取 premium（保费），未来按约定事件支付赔款。理解产品要先写清谁在什么时候还活着、何时能索赔，再折现。先回顾[现值](../01_Finance_Foundations/03.md)。

## 第一段 · 人的寿命如何成为现金流

<a id="lo-01"></a>
<a id="lo-03"></a>

### 保险人害怕哪一端的结果

Life insurer 的身故保险在死亡发生时给付，年金 annuity 在被保险人生存期间持续给付；健康险关注医疗费用和使用率，property-casualty（财产及责任保险）关注事故频率、赔款严重度及巨灾聚集。寿险死亡给付怕集中早逝，称 mortality risk；年金和养老金怕实际寿命长于预计，称 longevity risk。投保群体结构接近时，两类负债可部分对冲；再保险和寿命挂钩工具可转移剩余暴露，但基准人群不匹配仍有 basis risk。各类保险人还承担投资、流动性及准备金不足风险。

<a id="lo-02"></a>

### 把 mortality table 变成保费

$l_x$ 为活到整岁 $x$ 的人数，条件死亡率 $q_x=(l_x-l_{x+1})/l_x$。设 $l_{60}=10000,l_{61}=9900,l_{62}=9702$。两年期身故险保额 100,000 元，死亡当年末赔付，利率每年有效 5%。首年无条件死亡概率 1%，第二年为 $0.99\times0.02=1.98\%$。理赔现值 $100000(0.01/1.05+0.0198/1.05^2)=2748.30$ 元。若在签单及一年后生存时各缴同一净保费 $P$，等价原则给出 $P(1+0.99/1.05)=2748.30$，即每次约 1,414.57 元。净保费尚需加经营费用和风险附加才能作为报价。若赔付改为即时，折现时间也变了。

<a id="lo-04"></a>
<a id="lo-05"></a>

### 谁承担投资与寿命风险

Defined benefit（DB）计划按薪资、服务期等约定给付，发起方承担主要投资及寿命缺口；defined contribution（DC）约定缴款额，退休账户价值随投资表现变，参与者承担投资风险，自行提取时还承担活得更久的风险。Term life 只在约定期限内身故给付；whole life 提供终身保障并可累积现金价值；universal life 允许在合同限制内调整保费和保额；variable life 把部分账户表现与选定投资挂钩。比较合同要看保证项目、现金价值与退保条件。

## 第二段 · 承保能否养活自己

<a id="lo-06"></a>

### 用分母辨认承保比率

假设当年 earned premium（已赚保费）和 written premium（签单保费）恰均为 100，赔款及理赔费用 68，承保费用 35，净投资收益 8，同为百万元。loss ratio = $68/100=68\%$；expense ratio 按本例财险法定口径以签单保费为分母，为 35%；combined ratio = 103%，承保本身亏损；operating ratio 在此按 combined 减投资收益率 $8/100$，得 95%。把未到保障期的预收保费全算已赚会扭曲比较。报表费用分母、投资收益和保户红利口径须先对齐。

<a id="lo-07"></a>

### 投保前的信息与投保后的行为

高风险司机更愿购买固定费率全险是 adverse selection（逆向选择）；买全险后疏于防护是 moral hazard。前者用核保、分组定价或等待期，后者用免赔额、共同保险和理赔审核。提高免赔额也会改变投保者构成，不能从赔付下降直接推出事故变少。

<a id="lo-08"></a>
<a id="lo-09"></a>

### 资本和保障按谁的负债设计

寿险长期保证使资产信用、利率和再投资风险重要；财险面对巨灾、赔款准备金和再保险可收回额风险。美国风险资本监管按业务分别设公式和干预门槛；保单准备金衡量已承担义务，资本吸收超预期损失。保险失败后，各州保险保障协会按法定产品及限额保护符合资格的保单；美国银行存款保险由 FDIC 等制度依存款类别和资格实施。适用主体、筹资方式、触发程序和保障对象均需分开，切勿类推为所有投资都受保。[NAIC 保险资本与比率](../07_Sources/FMP.md#naic)

<a id="deep-dive"></a>

## 从保障义务推回保险定价

<a id="detail-01"></a>

### LO 01 · 哪一种随机事件决定保险人何时付钱？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Describe the key features of the various categories of insurance companies and identify the risks facing insurance companies.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=13">GARP 2027 Learning Objectives · PDF 第 13 页</a></p></details>

定期寿险对保障期内身故给付，终身年金按生存支付，健康险受发病率、医疗费用和使用行为影响，财险承保财产损坏及责任赔偿。即使保费均当天收到，赔款付款时点也不同。飓风会造成同一地区多单同时赔付，使个别保单分散假设失效；长期责任险则可能多年后才定损，暴露于通胀、司法解释和准备金误差。再保险可转移集中风险，又引入再保险人信用与合同除外责任。

<!-- reread-fmp-start -->

对比两家保费收入相同的机构。意外死亡率上升，会使以身故赔付为主的公司短期多付，使支付终身年金的公司未来少付。若冲击改为沿海飓风，则当地财产险损失可高度集中；即使机构有很多张保单，地理位置共同暴露也可能抵消数量分散的好处。

<!-- reread-fmp-end -->

<a id="detail-02"></a>

### LO 02 · 怎样把两年生命表变成等额年缴保费？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Describe the use of mortality tables and calculate the premium payments for a policy holder.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=13">GARP 2027 Learning Objectives · PDF 第 13 页</a></p></details>

年龄 $x$ 时存活，未来两年条件死亡率依次为 1%、2%。死亡于某年末领 10 万，保费 $P$ 在每年初仅由当时生存者缴纳，年有效利率 5%，忽略费用和利润。第一年末给付概率 .01；第二年末要先活过首年，给付概率 $.99(.02)$。精算等价要求 $P[1+.99/1.05]=100000[.01/1.05+.99(.02)/1.05^2]$，得年初每次保费 1,414.57 元。若改为今天单缴，直接取右端现值 2,748.30 元。第二期缴费和身故给付的顺序不同，不能用同一概率权重。

<!-- reread-fmp-start -->

生命表也可能只给生存人数 $l_x$。假设年初有 10,000 人，下一年初 9,900 人，再下一年初 9,702 人。第一年有 100 人身故；第二年身故的 198 人占第二年初人群的 2%，占最初人群的 1.98%。给付腿用后者作为从今天出发的概率，保费腿第二笔则用 99%。这解释了为什么不同腿的概率不能照抄。

<!-- reread-fmp-end -->

<a id="detail-03"></a>

### LO 03 · 死亡率上升究竟对谁有利？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Differentiate between mortality risk and longevity risk and describe how to hedge these risks.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=13">GARP 2027 Learning Objectives · PDF 第 13 页</a></p></details>

Mortality risk 指过早或过多死亡使身故给付加重；longevity risk 指生存时间超过假定使年金支出延长。同一寿险商配售两类合同具有自然对冲：死亡率上升时年金负债下降、身故负债上升。只有被保人群、年龄、期限和金额的敏感度匹配时才有实质抵消。亦可将一部分死亡风险分保，或用与生存指数挂钩的合约转移长寿风险；指数与实际客户人群的差异构成 basis risk。

<!-- beginner-fmp-start -->

<a id="beginner-03"></a>

从保险人角度设下一年多 10 人生存。原预计本年应付的 10 笔身故保险金不再在本年支付，但年金若每名生存者领 2 万元，则本年多付 20 万元。前一笔可能只是推迟，后一笔随以后生存年数继续发生。只有先核对年龄、付款日与金额，才知道两组现金流能抵多少，不能仅比较“各有一万张保单”。

<!-- beginner-fmp-end -->

<a id="detail-04"></a>

### LO 04 · 退休金缺口由雇主还是职工承担？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Describe defined benefit plans and defined contribution plans and explain the differences between them.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=14">GARP 2027 Learning Objectives · PDF 第 14 页</a></p></details>

Defined benefit（DB）常把给付写为工龄、工资和计提率的函数。若计提率每年 1.5%、工龄 30 年、基准工资 8 万，退休后的约定年给付为 36,000 元；资产缩水会加大计划发起人的资金缺口。Defined contribution（DC）先约定缴款，退休账户取决于缴款与投资路径，市场和领取期间支出风险更多由职工承担。若 DC 后来用账户余额购买终身年金，则部分长寿风险在购买日转给保险人。

<!-- beginner-fmp-start -->

<a id="beginner-04"></a>

假设某退休账户今天有 100 万，随后投资损失 10 万。若是缴款确定型 DC（defined contribution），没有附加保证时，个人账户变 90 万；若是给付确定型 DB（defined benefit），假设约定退休金的现值仍为 100 万、暂不计折现变化，资产变成 90 万，对应 10 万资金缺口。此时合同承诺本身尚未因亏损减少，发起人可能要按计划规则追加资金。

<!-- beginner-fmp-end -->

<a id="detail-05"></a>

### LO 05 · 相同身故保额的保单为什么有不同的保费和风险承担？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Compare the various types of life insurance policies.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=14">GARP 2027 Learning Objectives · PDF 第 14 页</a></p></details>

Term life 只保障约定期间的死亡，期满仍生存通常没有现金价值；whole life 强调终身保障、准备金与现金价值。Universal life 常可在合约条件内调整保费或保额，账户还需支付保障成本；variable life 将与投资联结的部分收益风险移向保户。另有 endowment 在保障期身故或生存至约定日期时给付。比较时沿“死亡、长期生存、提前退保”三个分支检查支付，另看保证、退保费用和失效条件；同一标签下不同合同也可有不同下限。

<!-- reread-fmp-start -->

例如为子女 15 年后的教育支出筹划。相同身故保额下，家长第 8 年身故，15 年定期寿险与约定两全险都可能赔付；家长满 15 年仍生存，纯定期寿险到期通常无款，而两全险依约支付生存金。若第 8 年主动退保，则要查合同的现金价值表和退保费用，不能把未来身故保额当成今天能取出的金额。

<!-- reread-fmp-end -->

<a id="detail-06"></a>

### LO 06 · 已赚、签单保费不同，为什么不能拿两个金额直接相减？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Calculate and interpret loss ratio, expense ratio, combined ratio, and operating ratio for a property-casualty insurance company.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=14">GARP 2027 Learning Objectives · PDF 第 14 页</a></p></details>

本期已赚保费 90、签单保费 100、已发生赔款含理赔费用 63、承保费用 28、净投资收入 4.5，单位均百万。采用本题约定，loss ratio 分母取已赚保费，$63/90=70\%$；expense ratio 分母取签单保费，$28/100=28\%$；combined ratio 为 98%，扣投资收益率 $4.5/90=5\%$ 得 operating ratio 93%。前者度量承保表现、后者加入投资贡献。分母不同时，不能把净经营比率直接乘一个保费金额当作经审计的利润。

<!-- reread-fmp-start -->

可以让投资收益保持 4.5、承保费用保持 28，仅将赔款改为 66.6 百万。每 100 元已赚保费，赔款升为 74 元；加上每 100 元签单保费产生的 28 元费用，combined ratio 升到 102%。依本题口径再减 5 个百分点，operating ratio 为 97%。这时承保指标已越过 100% 分界，投资收入却能使综合经营指标仍低于 100%。

<!-- reread-fmp-end -->

<a id="detail-07"></a>

### LO 07 · 哪些措施针对投保前的信息，哪些针对投保后的行为？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Describe moral hazard and adverse selection risks facing insurance companies, provide examples of each, and describe how to overcome these risks.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=14">GARP 2027 Learning Objectives · PDF 第 14 页</a></p></details>

等待投保者自选风险等级，可能吸引自知风险偏高的人，发生在确定合同之前，称 adverse selection。核保资料、风险分档定价和等待期帮助改善信息。车主投保后减少防盗投入，使损失概率或金额改变，称 moral hazard。免赔额、共保比例、损失核查使投保人继续承担边际成本。若用高免赔额筛选低风险人，还可能同时影响两条渠道，应从该题的信息和行动时间判断。

<!-- beginner-fmp-start -->

<a id="beginner-07"></a>

车主在签保单前就习惯把车停在高盗窃区，保险人不能观察且按统一费率报价。即使车主投保后完全不改变行动，这一高风险人群仍可能更愿购买，属于逆向选择。若地点相同、车主原会装防盗锁，投保后因全额赔付而放弃装锁，则是道德风险。免赔额让车主保留一部分额外损失，核保问卷则帮助保险人在签约前识别原有差异。

<!-- beginner-fmp-end -->

<a id="detail-08"></a>

### LO 08 · 需要资本时，哪些风险超出了保费预算和准备金？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Evaluate the capital requirements for life insurance and property-casualty insurance companies.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=14">GARP 2027 Learning Objectives · PDF 第 14 页</a></p></details>

寿险要检验长期保证利率、资产信用恶化、现金退保与长寿改善；财险则需检验巨灾相关、超额赔款、准备金发展和再保险回收失败。设财险公司准备金 100、资本 20，最终赔款比准备金高 15；忽略其他项，资本降至 5。准备金覆盖既有责任的估计，资本吸收估计之外的偏离。长久期负债遇到利率下降时的资产负债错配也可能侵蚀寿险资本，即使本年死亡人数恰如预期。

<!-- reread-fmp-start -->

寿险公司的资产现值 110、负债现值 100，净资产 10。降息后若资产升至 116，而长期保证给付的现值升至 112，净资产变成 4。两侧资产和负债都上涨，资本仍减少 6。短尾财险若负债很快支付，相同降息情景下的负债敏感度可能小得多，但巨灾集中仍会要求资本。

<!-- reread-fmp-end -->

<a id="detail-09"></a>

### LO 09 · 银行和保险公司失败时，客户分别对谁拥有什么权利？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Compare the guaranty system and the regulatory requirements for insurance companies with those for banks.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=14">GARP 2027 Learning Objectives · PDF 第 14 页</a></p></details>

对存款人，负债为可依存款条款提取的金额；对保户，给付取决于保单约定事件或未来时间。监管因而分别强调银行的资本与流动性、保险人的准备金及偿付能力。美国例中，存款保险机构与州级保险保障协会的触发、保护范围、筹资安排和限额各异。判断题先确认客户身份、法律产品和触发事件：保户购买的市场联结投资若市价跌了，与保险公司破产后的受保护给付是不同损失。具体适用以合同和辖区规则为准。

<!-- beginner-fmp-start -->

<a id="beginner-09"></a>

设同一个人通过同一家银行买了两件产品。一笔是银行存款，另一笔是由保险公司承保、银行代销的保单。银行失败时，先查存款对谁构成债权、是否符合存款保障条件；保单则先查具名的承保公司有无履约能力。购买渠道相同并没有改变法律债务人。若只是保单投资账户随市场跌价，则还要看保单现金价值保证，不能单靠存款保险推断可获赔。

<!-- beginner-fmp-end -->

[本章专题来源与版本](../07_Sources/FMP.md#naic) · [新增算例复核](../08_Quality_Checks/Deep-FMP.md)

## 读后检验

为保费等式的每项标出生存条件和日期。若寿命延长，说明定期寿险和终身年金的给付方向；若投资收益上升，指出它会改变哪个经营比率。

[英文自测](../04_Practice/FMP-02.md) · [分主题来源与核验范围](../07_Sources/FMP.md)

<a id="objectives"></a>

## 英文 Learning Objectives

下列顺序号为本库自建。题目中的动词和范围可与[原件页码及完整映射](../00_Start_Here/Scope.md#fmp-02)逐项核对。

1. [基础讲解](#lo-01) · [精读 01](#detail-01) · Describe the key features of the various categories of insurance companies and identify the risks facing insurance companies.

2. [基础讲解](#lo-02) · [精读 02](#detail-02) · Describe the use of mortality tables and calculate the premium payments for a policy holder.

3. [基础讲解](#lo-03) · [精读 03](#detail-03) · Differentiate between mortality risk and longevity risk and describe how to hedge these risks.

4. [基础讲解](#lo-04) · [精读 04](#detail-04) · Describe defined benefit plans and defined contribution plans and explain the differences between them.

5. [基础讲解](#lo-05) · [精读 05](#detail-05) · Compare the various types of life insurance policies.

6. [基础讲解](#lo-06) · [精读 06](#detail-06) · Calculate and interpret loss ratio, expense ratio, combined ratio, and operating ratio for a property-casualty insurance company.

7. [基础讲解](#lo-07) · [精读 07](#detail-07) · Describe moral hazard and adverse selection risks facing insurance companies, provide examples of each, and describe how to overcome these risks.

8. [基础讲解](#lo-08) · [精读 08](#detail-08) · Evaluate the capital requirements for life insurance and property-casualty insurance companies.

9. [基础讲解](#lo-09) · [精读 09](#detail-09) · Compare the guaranty system and the regulatory requirements for insurance companies with those for banks.

---

上一篇 [FMP-01 · Banks](../02_Core_Readings/FMP-01.md)　｜　**下一篇** [FMP-03 · Fund Management](../02_Core_Readings/FMP-03.md)
