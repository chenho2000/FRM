# FRM-04｜一笔贷款卖掉以后，谁还在承担损失

<a id="read-nav"></a>

**官方 Reading [FRM–4]** · Credit Risk Transfer Mechanisms · [英文 LO 与出处](#objectives)

**建议先修**　[FMP-01 · Banks](../02_Core_Readings/FMP-01.md)、[B-07 · 四类衍生品的承诺](../01_Finance_Foundations/07.md)

第 15 / 70 篇 · [总入口](../README.md) · [教学路线](../00_Start_Here/Route.md)

**分次精读**　[LO 01–04](#detail-01)。每组读完，可以从下一组接着读。

**相关讲义**　[基础衍生品](../01_Finance_Foundations/07.md)、[风险分类](FRM-01.md)。

**读完可做**　从付款条件和损失顺序区分信用保障、担保与证券化，追踪风险最终流向。

<a id="lo-01"></a>

### 三种信用衍生结构怎样付款

银行担心一家企业违约，却希望继续服务客户。Credit default swap（CDS，信用违约互换）让保护买方按约付保费，保护卖方在合同定义的 credit event（信用事件）发生后提供约定补偿。参考实体、本金和交割方式要匹配。以现金交割为例，忽略应计保费，参考本金 1,000 万元、结算回收价格为面值的 35%，保护支付 $1{,}000(1-0.35)=650$ 万元。一般信用利差扩大可以改变 CDS 的市值，合约的信用事件给付仍取决于触发条款。

Total return swap（TRS，总收益互换）中，持有贷款的一方把参考资产的利息和价格升跌传给对手，收取约定融资腿。若参考资产跌价，收益接收方经济上承担跌幅；即使尚未违约也有敞口。因此 TRS 同时转移市场价值变化。Credit-linked note（CLN，信用挂钩票据）则让投资者先投入本金、换取息票，指定信用事件会削减到期本金；对保护买方是预先取得的资金来源，投资者还要识别发行人信用。另有 credit spread option（信用利差期权），按利差超过约定水平提供保护，可针对利差扩大；参考利差与持仓利差之间仍可能错配。

<a id="lo-02"></a>

### 减小风险有几条路径

贷款前的筛选与借款人 covenant（契约约束）降低违约或早期恶化未被发现的机会。Collateral（抵押品）提供额外回收，主要降低 loss given default（LGD，违约时损失比例）；抵押品需能合法执行、出售，且价值在压力下仍足够。Guarantee（保证）增加另一付款来源，保证人与借款人同受冲击时效果变弱。限额、分散客户或行业能减少集中损失；贷款出售、银团分销把部分敞口交给其他资金提供者。逐项判断处理的是违约概率、违约损失程度、敞口大小还是相关性。

<a id="lo-03"></a>

### 信用保护形成了怎样的网络

CDS 可以把贷款人的集中风险分散给有能力承担的投资者，也使同一参考债务可以被重复引用，形成额外的 synthetic exposure（通过合约建立的信用敞口）。危机中某些机构对结构化信用资产大量卖出保护；评级下调和市值恶化可在最终违约结算前触发 collateral call（追加抵押品）。买方原先依赖的保障于是依赖卖方能否迅速筹钱，风险从借款人转移到保护提供者与融资网络。危机后各地按市场及产品实施交易报告、标准化合约集中清算、某些未集中清算交易的保证金要求。Central counterparty（CCP，中央对手方）可多边净额结算并管理保证金，也把关键风险集中到清算体系，需关注会员违约与现金需求。

<a id="lo-04"></a>

### 从贷款池到有顺序的现金流

Securitization（证券化）把一组贷款现金流用于偿付发行给投资者的证券。发起人把贷款转让给 special purpose vehicle（SPV，专门持有资产和发行证券的实体），服务机构继续收款。现金分配 waterfall（瀑布顺序）规定优先级；信用损失通常由 equity tranche（最次级档）先吸收，再由 mezzanine（夹层）和 senior（优先档）承担。法律隔离、真实出售和服务安排决定持有人能否依约获得现金。

假定本金池 100、三档本金 5 / 15 / 80，忽略利息、费用、超额抵押与回收时间。贷款池终局损失 12：次级亏 5，夹层亏 7，优先亏 0；夹层本金损失率 $7/15=46.67\%$。损失到 25 时三档分别亏 5、15、5。分层改变损失分配，全池的损失总额仍须由某方承担；若资产高度相关，优先档也会开始受损。

Originate-to-hold（发放并持有）依靠持续筛选和监控，长期承受信用与资金压力。Originate-to-distribute（发放后分销）节约资产负债表容量、获得手续费，但可使发起人更注重签约量；待售贷款、留存次级档、回购承诺、对 SPV 的流动性支持和声誉责任都可能把风险带回。检验方式是追问「销售突然停止，谁为存货融资；借款人同时违约，谁先亏钱」。

<a id="deep-dive"></a>

## 逐项精读

<a id="detail-01"></a>

### LO 01 · 当信用利差扩大、发行人尚未违约时，哪种合约会付款？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Compare different types of credit derivatives, explain their applications, and describe their advantages.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=5">GARP 2027 Learning Objectives · PDF 第 5 页</a></p></details>

四笔交易参考同一企业。常规 CDS（credit default swap）的保护买方支付保费；企业利差扩大时保护的市值可能上升，最终保护结算仍按约定的 credit event（信用事件）触发。TRS 的总收益接收方承担参考债券的利息和价格变动，并支付融资腿。例如期初面值和市值均为 100，一期收息 3、期末市价 93，则参考腿回报是 $3+93-100=-4$。按净额、同日结算且融资腿应付 2 时，接收总收益的一方本期净付 6；即使发行人如期付息也会发生。

投资者买 CLN 时先把资金交给发行人，后续本金可能随参考信用事件减记；它与只交换或有付款的普通 CDS 有资金安排差异。若目标是对冲某日期的利差本身，可购买 spread option，须问清执行利差、观察日与现金结算规则。做题先写出本期实际付款、未来取决于什么、以及今日公允市值三个答案，尤其不能把 CDS 市值上升当作信用事件已经结算。

若债券从 100 跌到 93 的原因单纯是市场无风险利率上升，信用质量和合同约定的信用事件都没变，债券的 TRS 接收方仍承担价格损失。若原因是发行人利差走宽，已有 CDS 的保护买方可能出现正盯市价值，但这一天也可能没有保护腿现金赔付。只有约定的信用事件发生才按合同方式结算。先把题目问的量标成“今日价格”“期间支付”或“违约结算”，再去挑工具。

<a id="detail-02"></a>

### LO 02 · 抵押、保证、净额和出售分别在哪一步减少损失？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Explain different traditional approaches or mechanisms that firms can use to help mitigate credit risk.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=5">GARP 2027 Learning Objectives · PDF 第 5 页</a></p></details>

假定贷款 100 万，借款人违约后自身只能偿还 30 万。银行虽取得账面估值 80 万的抵押物，若强制出售扣成本净收 50 万，且两项回款来自不同资产，则总回收 80 万，剩余损失 20 万。若担保人承诺在借款人履约失败时补足这 20 万，还要核查保证范围、能否执行及担保人此时的偿付能力；若担保人与借款人靠同一行业生存，保证在最需要时反而最弱。

对已存在可依法执行的同一净额结算集合，银行对同一对手的正市值 12 和负市值 9 可按净应收 3 衡量当前信用敞口；不同法律实体、不同集合或交叉违约条款并不当然允许抵消。出售贷款或参加银团会转移部分头寸，但追索权、回购承诺或留存首损可能把风险带回来。实务题要区分降低违约发生概率、降低违约后的损失程度、和减少自身持有数量这三条路径。

换一种题干就不能把 30 和 50 相加。假设清算人先卖抵押物净得 50 万，报给银行的“全部可收回 70 万”已经包含它，剩余普通回收只有 20 万。银行在本金 100 万上的损失是 $100-(50+20)=30$ 万，不能把 70 万和 50 万都扣掉。读 collateral 或 guarantee 的金额时应先圈明它是估值、可变现净额，还是已纳入总回收的组成部分。

<a id="detail-03"></a>

### LO 03 · 为什么“人人都买了保护”的系统仍会发生信用危机？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Evaluate the role of credit derivatives in the 2007-2009 financial crisis and explain changes in the credit derivative market that occurred as a result of the crisis.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=5">GARP 2027 Learning Objectives · PDF 第 5 页</a></p></details>

按交易簿画图：甲银行买保护，乙卖给甲又从丙买同一风险。甲看不到丙未必是问题，直至所有保护都依赖少数卖方能在同一天补抵押。若丙降级、参考资产利差同时扩大，乙既需向甲履约，也未必能向丙及时收款。逐笔的买卖大致相抵，集团或系统在不同时点的现金收付却无法相互抵消。参考公司最终是否违约是另一项条件。

危机后，交易报告有助监管者看到集中度；标准化合约集中清算使多边净额和统一违约处置成为可能；非集中清算的适用合约也可能需要担保。三者分别解决透明度、对手替换/净额和担保问题。CCP 自己须管理保证金、违约基金和流动性，清算成员要能应付现金追缴。不能根据名义本金或某单一交易的净值断言系统的风险增减。[危机后改革与保证金依据](../07_Sources/FRM.md#s07)

<a id="beginner-03"></a>

设乙卖保护给甲，又向丙买入同一参考公司的保护。参考公司尚未违约，但保护价格已上升，乙按与甲的条款今天要补 6 万抵押。若丙也在今天给乙 6 万可立即转用的现金，乙这两笔净用现为零；只把丙的付款日改为明天，乙今天就要自己筹 6 万，即使明天能足额收回。保证金在这里是为保护交易对手而暂时交出的资金，与参考公司发生信用事件后支付的赔偿有不同触发条件。报告交易能让集中度更可见，中央对手方（CCP）集中清算和收保证金也仍然要求成员按规定时间备好现金。此金额只用于说明传导机制。

<a id="detail-04"></a>

### LO 04 · 银行法律上卖掉贷款后，还保留哪一段经济风险？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Explain the process of securitization, describe a special purpose vehicle (SPV), and assess the risk of different business models that banks can use for securitized products.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=5">GARP 2027 Learning Objectives · PDF 第 5 页</a></p></details>

贷款池 200 万出售给 SPV（专门持有资产并发行融资工具的实体），SPV 对应发行权益首损 10、夹层 20、优先档 170 万。按先损首损、再损夹层的简化损失顺序，池损失 18 时，首损全损 10，夹层损 8 即 40%，优先档当前损失为零。若池损失进一步升到 38，夹层其余 12 被耗尽，优先档也损 8。用累计损失的区间画图：夹层只承担 10 至 30 万之间的损失，所以其敏感性随池损失而变。

Originate-to-hold 的银行直接保留贷款和融资义务。Originate-to-distribute 的银行可在分销后回收资金、收取发起或服务费，但若保留上述 10 万的权益档且承诺为 SPV 在市场关闭时提供融资，它仍面对首损和或有现金需求。发起人若收入来自发放而损失大多出售，还可能放松审查。文件里的 true sale、破产隔离、留存档、流动性承诺和追索权要分别判断。[证券化术语与适用范围](../07_Sources/FRM.md#s06)

![贷款池损失超过 10 万时夹层开始承担损失，超过 30 万时优先档开始承担损失。](../00_Start_Here/Figures/credit-waterfall.png)

在横轴找到池损失，再沿竖向读取三条线。三笔损失相加应恰好等于池损失。

若问“夹层损失率”，分子取夹层实际承担的金额，分母取夹层自己的 20 万元本金。设全池累计损失为 $L$ 万元，先扣 10 万的首损，再限制夹层最多损失 20 万，得 $L_{\rm mezz}=\min(20,\max(L-10,0))$。在 $L=18$ 时，池损失率 $18/200=9\%$，而夹层损失率 $8/20=40\%$；在 $L=38$ 时夹层已损失 100%，池损失率仍只有 19%。同一笔底层损失在不同分母下代表不同投资人的结果。

## 合上讲义后

用一条箭头写出 CDS 保护费和赔付的相反方向。若希望连未违约时的债券价格风险也转出，应比较哪种结构？为什么 SPV 已合法分立后，银行仍可能需要筹款？

**依据与边界**　英文 LO 确定考试范围。下列公开资料支持对应概念或事实，例子与讲解为教学自编。[S05](../07_Sources/FRM.md#s05) · [S06](../07_Sources/FRM.md#s06) · [S07](../07_Sources/FRM.md#s07) · [S13](../07_Sources/FRM.md#s13) · [C03](../07_Sources/FRM.md#c03)

[练习](../04_Practice/FRM-04.md) · [解析](../05_Solutions/FRM-04.md) · [分区复习](../03_Review_Handbooks/FRM.md)

<a id="objectives"></a>

## 英文 Learning Objectives

下列顺序号为本库自建。题目中的动词和范围可与[原件页码及完整映射](../00_Start_Here/Scope.md#frm-04)逐项核对。

1. [基础讲解](#lo-01) · [精读 01](#detail-01) · Compare different types of credit derivatives, explain their applications, and describe their advantages.

2. [基础讲解](#lo-02) · [精读 02](#detail-02) · Explain different traditional approaches or mechanisms that firms can use to help mitigate credit risk.

3. [基础讲解](#lo-03) · [精读 03](#detail-03) · Evaluate the role of credit derivatives in the 2007-2009 financial crisis and explain changes in the credit derivative market that occurred as a result of the crisis.

4. [基础讲解](#lo-04) · [精读 04](#detail-04) · Explain the process of securitization, describe a special purpose vehicle (SPV), and assess the risk of different business models that banks can use for securitized products.

---

上一篇 [FRM-03 · The Governance of Risk Management](../02_Core_Readings/FRM-03.md)　｜　**下一篇** [FRM-07 · Principles for Effective Data Aggregation and Risk Reporting](../02_Core_Readings/FRM-07.md)
