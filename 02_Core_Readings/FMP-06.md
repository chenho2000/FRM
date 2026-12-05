# FMP-06 · 中央清算如何改变违约的传播

<a id="read-nav"></a>

**官方 Reading [FMP–6]** · Central Clearing · [英文 LO 与出处](#objectives)。分两次阅读时，第二次从[「两条保证金时间线」](#lo-05)接起。

**读完可做**　用净额结算、初始保证金和变动保证金解释 CCP 怎样改变各方损失。

**建议先修**　[FMP-05 · Exchanges and OTC Markets](../02_Core_Readings/FMP-05.md)

第 38 / 70 篇 · [总入口](../README.md) · [教学路线](../00_Start_Here/Route.md)

**分次精读**　[LO 01–03](#detail-01) · [LO 04–06](#detail-04) · [LO 07–09](#detail-07)。每组读完，可以从下一组接着读。

A 欠 B 10，B 欠 C 10，C 又欠 A 10。如果有一方先倒下，三个“经济上互相抵消”的金额并不会自动消失。先理解[净额与抵押](FMP-05.md)。

<a id="lo-01"></a>
<a id="lo-02"></a>
<a id="lo-06"></a>

### 一圈合约怎样集中清算

CCP（central counterparty，中央对手方）接收符合条件的交易，成为每个卖方的买方和每个买方的卖方，计算净义务、收取保证金并处理违约。上例均同币、同期、同一合格净额集合且无其他交易。双边三对关系内各有单向 10，合计应付 30；若三笔经同一 CCP 多边净额，三家净义务均为零。此例解释净额空间。若部分产品移入另一 CCP 而原来能跨产品双边净额，拆散组合反而可能提高抵押需求。

<a id="lo-03"></a>
<a id="lo-04"></a>
<a id="lo-07"></a>

### 谁从集中清算受益，风险又落到哪里

标准化 OTC 产品集中清算可减少关系网、标准化估值、提高风险可见性和违约处置协调性。金融危机后 G20 改革推动适合的标准化产品清算、交易报告，并对未集中清算产品强化抵押等约束；具体强制范围须查辖区。共同追保若碰上市场下跌，会令多家成员同时筹资。清算机构集中持仓后成为系统重要节点，管理不善可把原本分散的损失传播给更多成员。

<a id="lo-05"></a>

### 两条保证金时间线

VM 处理当前市值变动，IM 保护违约后至有序平仓的价格变化。CCP 按其风险模型向会员收取，会员再向客户收取，可加成；双边 OTC 按规则及合同决定适用范围、隔离、抵押品与门槛。假设对会员当前应收 6，收到 VM 6 后当前未抵押敞口为零；若其夜间违约、次日价格再变 4，仍需 IM 等资源。相关资产突然同步下跌会使过去看似充分的保证金不足。[PFMI 原则 4、6、7](../07_Sources/FMP.md#pfmi)

<a id="lo-08"></a>
<a id="lo-09"></a>

### 谁填补违约缺口

default waterfall（违约损失分担顺序）通常先使用违约会员的 IM 与其违约基金份额，再按具体规则使用 CCP 自有资源、共同违约基金及应急安排。CCP 面对会员信用、市场跳跃、抵押品贬值、流动性、托管、模型与操作风险。会员可能为其他会员违约共同出资、承受追加款和流动性压力；间接客户还面对清算经纪商风险、资产隔离及违约后头寸能否转移。精确受偿次序和客户保护依规则簿与当地法律。

<a id="deep-dive"></a>

## 重画违约时的付款关系

<a id="detail-01"></a>

### LO 01 · CCP 介入后为什么每个成员会出现新的交易对手？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Describe characteristics and mechanics of a central counterparty (CCP).</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=15">GARP 2027 Learning Objectives · PDF 第 15 页</a></p></details>

通过 novation（更替），原甲乙合约被规则规定的两条腿取代：CCP 对甲为卖方、对乙为买方；某些制度采用 open offer，通过规则在成交时直接产生两腿。正常履约时 CCP 买卖名义量匹配，仍要管理成员违约后的重置成本。其防线是成员准入、风险计量、担保与预先商定的平仓/拍卖机制。日常为零的净方向敞口并不能消除单一成员突然退出后的市场风险。

<!-- reread-fmp-start -->

若乙在交割前违约，甲已由 novation 接入 CCP，其与乙的旧合同已被替换，甲按 CCP 规则寻求履约。若第三方仅提供报价匹配与交易确认、从未承接合同，则甲仍须向乙追索。观察有无合同当事人的更替，比观察交易屏幕上有几个报价更能判断是否中央清算。

<!-- reread-fmp-end -->

<a id="detail-02"></a>

### LO 02 · 双边与中央清算，责任如何落到同一个例子上？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Describe the role of CCPs and distinguish between bilateral and centralized clearing.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=15">GARP 2027 Learning Objectives · PDF 第 15 页</a></p></details>

A 从 B 买入远期。双边未集中清算时，A 对 B 的应收取决于 B 的偿付和双方协议。若合约交中央清算，直接成员 A 面对 CCP，由 CCP 按规则调用违约资源；若 A 是客户，则通常通过清算会员接入，与会员之间仍有独立法律及操作安排。比较题先区分客户和直接成员，随后写违约通知、补担保、移仓或平仓将由谁实行。

<!-- beginner-fmp-start -->

<a id="beginner-02"></a>

设甲是直接清算会员，丙是通过甲开户的企业客户，两者都买入同一种掉期。对甲的自营仓位，清算所按会员规则向甲收付；对丙的仓位，丙首先要依客户协议向甲提供担保或收款。若甲出险，丙把头寸转给另一家会员，通常还需账户可识别、担保品可依法移交、接收会员同意。丙在账上有盈利，并不等于它随时能直接向 CCP 柜台提取款项。

<!-- beginner-fmp-end -->

<a id="detail-03"></a>

### LO 03 · 原本可以净额的交易分开清算会怎样？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Describe advantages and disadvantages of central clearing of OTC derivatives.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=15">GARP 2027 Learning Objectives · PDF 第 15 页</a></p></details>

中央清算能把符合条件的标准化产品纳入多边净额，统一估值及抵押标准，利于监控总敞口。但如果一家交易商与同一对手有场外掉期 +10、非清算期权 −9，原本在同一有效集合内仅净应收 1；拆进 CCP 和双边集合后，两个集合不能跨抵，正敞口和担保资金占用可能扩大。只有合约范围一致并考虑原双边抵消，才可判断清算对某个参与者究竟节约多少资本或现金。

<!-- beginner-fmp-start -->

<a id="beginner-03"></a>

若对同一对手的一份掉期值 +10，期权值 −9，银行的总经济市值始终为 +1。留在同一可执行集合时只需替换净资产 1；若掉期清算给 CCP、期权仍与原对手双边结算，银行对 CCP 有 10 的正值，对原对手有 9 的负值。出现甲方违约时，不能拿欠乙方的 9 抵甲方欠款。总市值没变，逐对手的正敞口合计却可由 1 变为 10。

<!-- beginner-fmp-end -->

<a id="detail-04"></a>

### LO 04 · 为什么政策常把标准化、报告、清算与抵押放在一起？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Explain regulatory initiatives for the OTC derivatives market and their impact on central clearing.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=15">GARP 2027 Learning Objectives · PDF 第 15 页</a></p></details>

监管推动合适的标准化 OTC 衍生品通过 CCP 清算，以降低分散双边关系的透明度问题和对手风险；交易资料报告帮助识别集中度，未集中清算合约的保证金与资本要求则管理剩余风险。能否强制清算取决于产品资格、交易者类型、司法辖区及例外。若一个流动性极差的定制衍生品无法可靠定价或拍卖，即使放进 CCP，也没有自动产生平仓能力。考试情景应解释政策目的与操作前提。

<!-- beginner-fmp-start -->

<a id="beginner-04"></a>

一笔定制掉期成交后，交易资料库收到交易时间、名义额等资料。假如交易商随后违约，资料库不会因为记录过合约就接手付款。把同一合约改为符合准入规则且经 CCP 承接，才会改变合同的履约链和保证金流程。政策题分别问“监管者能看见吗”“谁承担履约”“失约后仓位能否拍卖”，各有不同答案。

<!-- beginner-fmp-end -->

<a id="detail-05"></a>

### LO 05 · 为什么今天 VM 已清，明天仍须有 IM？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Compare margin requirements in centrally cleared and bilateral markets and explain how margin can mitigate risk.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=15">GARP 2027 Learning Objectives · PDF 第 15 页</a></p></details>

Variation margin（VM）跟随今天的市值变动，initial margin（IM）覆盖从最后一次收款到违约方仓位可被平掉期间的潜在变动。假设会员在已付清 VM 后违约，平仓期再亏 7 百万，违约会员 IM 有 5，尚有 2 百万需要按 CCP 规则向后续资源求偿。双边协议可有门槛、隔离与不同的抵押转移规则，受适用监管约束。IM 是缓冲金额；它既不是无条件赔付上限，也不须等到违约后才收取。

<!-- beginner-fmp-start -->

<a id="beginner-05"></a>

设昨日市值为 0、今日变为会员亏 4，变动保证金（variation margin，VM）先结清已产生的 4。若会员随后违约，最后交易平仓时又亏 7，才动用已预存的初始保证金（initial margin，IM）5，简化后尚差 2。若把 4 和 7 都再从 IM 扣一次，会把已支付的 4 重复计数。反过来，昨天按期付完 VM 也不能保证明天平仓没有损失。

<!-- beginner-fmp-end -->

<a id="detail-06"></a>

### LO 06 · 多边净额节省的是哪一类现金？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Compare netting in bilateral markets vs centrally cleared markets.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=15">GARP 2027 Learning Objectives · PDF 第 15 页</a></p></details>

三成员 A 应付 B 8、B 应付 C 8、C 应付 A 6，均为同一结算日和币种。在允许同一清算集合多边净额时 A 净付 2，B 净 0，C 净收 2；三笔双边毛支付合计 22，最终净付款仅 2。此例说明同日支付规模的减少，不等于法定资本或 IM 也缩小为毛额的同一比例。多 CCP、不同币种和不同到期日可能保留分割的支付需求。

<!-- beginner-fmp-start -->

<a id="beginner-06"></a>

按“该成员收款为正”列账：A 收 C 的 6、付 B 的 8，净额 −2；B 收 A 的 8 并付 C 的 8，净额 0；C 收 B 的 8、付 A 的 6，净额 +2。三个净额之和恰好为 0，是检验方向的方法。若其中 6 明天才到期，则今天不能直接抵 8；账面上两天加总一样，不表示今天的筹资需求也一样。

<!-- beginner-fmp-end -->

<a id="detail-07"></a>

### LO 07 · 中央清算为什么能降低传染又放大同步缺钱？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Assess the impact of central clearing on the broader financial markets.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=15">GARP 2027 Learning Objectives · PDF 第 15 页</a></p></details>

违约处置与多边净额减少成员逐个猜测谁会违约的需要，但许多成员同时面对全国或全球一个核心节点。冲击使 VM 同时从亏损方流向盈利方，若 IM 也因波动上升而增加，市场对合格抵押品的即时需求可能激增。压力测试应同时问“最终谁承受经济损失”和“早上十点前谁有现金交担保”。前一个问题净额为零，后一个问题仍可造成急售。

<!-- reread-fmp-start -->

例如两名交易方的方向损益合计为零，但亏方今天上午要划出 6 亿，手头合格现金只有 4 亿，另一项赎回款下午才入账。它必须先筹 2 亿，可能短时卖债。即使中央清算把最终违约损失降下来了，集中追保仍可能同时引发卖压；两种结论可同时成立。

<!-- reread-fmp-end -->

<a id="detail-08"></a>

### LO 08 · CCP 自身最怕哪些风险相互发生？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Identify and explain the types of risks faced by CCPs.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=15">GARP 2027 Learning Objectives · PDF 第 15 页</a></p></details>

违约成员的 IM 和出资不足形成信用损失；平仓前价格继续恶化带来市场风险；即使最终足额追偿，今日还需向盈利会员付款，形成流动性风险。抵押品折价、托管人失败、系统故障、规则不可执行也会放大事件。有效的压力测试应考虑最大成员及关联方同时出险、担保品与敞口同跌、市场拍卖深度骤降。分别列损失吸收资源和立即可用的资金来源，不重复计算同一笔担保。

<!-- reread-fmp-start -->

假设在收款会员的付款截止时尚未收到另一会员应交的 4 百万。若下午全额到账，CCP 曾需要 4 百万临时资金，最终信用损失可为零；若违约且抵押品最终仅回收 3 百万，才留下 1 百万元缺口。压力测试同时需要时间表及最终回收额。

<!-- reread-fmp-end -->

<a id="detail-09"></a>

### LO 09 · 成员与客户在同一场违约中分别损失什么？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Identify and distinguish between the risks to clearing members and to non-members.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=15">GARP 2027 Learning Objectives · PDF 第 15 页</a></p></details>

清算会员须交 IM、可能缴违约基金并在规则下承担可评估的额外出资，还要管理所代理客户的欠款。非会员客户一般无法直接参与 CCP 决策与拍卖，会暴露于经纪会员失效、担保品隔离不充分或仓位无法及时移转等风险。会员倒闭也不等于客户自动损失全部 IM，须看客户财产隔离、可移植性与接收会员意愿。排查责任可顺着“客户 → 会员 → CCP”逐边读合同。

<!-- beginner-fmp-start -->

<a id="beginner-09"></a>

若非会员客户先违约，经纪清算会员仍要面对 CCP 的缴款截止时间，再按客户协议处置担保品。若违约的是清算会员，CCP 会依会员违约规则处理其仓位；其他守约会员也可能依条款承担共同违约基金损失。客户能否保全自己的仓位，取决于隔离和移仓安排，“客户从未违约”本身不足以决定结果。

<!-- beginner-fmp-end -->

[本章专题来源与版本](../07_Sources/FMP.md#pfmi) · [新增算例复核](../08_Quality_Checks/Deep-FMP.md)

## 读后检验

复述 A→B→C→A 的三个数字，再把其中一笔移出清算范围重画。解释为什么名义本金仍很大、净信用敞口却可能很小。

[英文自测](../04_Practice/FMP-06.md) · [分主题来源与核验范围](../07_Sources/FMP.md)

<a id="objectives"></a>

## 英文 Learning Objectives

下列顺序号为本库自建。题目中的动词和范围可与[原件页码及完整映射](../00_Start_Here/Scope.md#fmp-06)逐项核对。

1. [基础讲解](#lo-01) · [精读 01](#detail-01) · Describe characteristics and mechanics of a central counterparty (CCP).

2. [基础讲解](#lo-02) · [精读 02](#detail-02) · Describe the role of CCPs and distinguish between bilateral and centralized clearing.

3. [基础讲解](#lo-03) · [精读 03](#detail-03) · Describe advantages and disadvantages of central clearing of OTC derivatives.

4. [基础讲解](#lo-04) · [精读 04](#detail-04) · Explain regulatory initiatives for the OTC derivatives market and their impact on central clearing.

5. [基础讲解](#lo-05) · [精读 05](#detail-05) · Compare margin requirements in centrally cleared and bilateral markets and explain how margin can mitigate risk.

6. [基础讲解](#lo-06) · [精读 06](#detail-06) · Compare netting in bilateral markets vs centrally cleared markets.

7. [基础讲解](#lo-07) · [精读 07](#detail-07) · Assess the impact of central clearing on the broader financial markets.

8. [基础讲解](#lo-08) · [精读 08](#detail-08) · Identify and explain the types of risks faced by CCPs.

9. [基础讲解](#lo-09) · [精读 09](#detail-09) · Identify and distinguish between the risks to clearing members and to non-members.

---

上一篇 [FMP-05 · Exchanges and OTC Markets](../02_Core_Readings/FMP-05.md)　｜　**下一篇** [FMP-07 · Futures Markets](../02_Core_Readings/FMP-07.md)
