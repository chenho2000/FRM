# FMP-05 · 交易场所、净额与抵押

<a id="read-nav"></a>

**官方 Reading [FMP–5]** · Exchanges and OTC Markets · [英文 LO 与出处](#objectives)。分两次阅读时，第二次从[「融资买股的保证金是账户权益」](#lo-05)接起。

**读完可做**　把一笔交易所或 OTC 合约沿清算、抵押和违约处置流程追踪到现金流。

**建议先修**　[B-02 · 金融机构与市场：一笔融资的两端](../01_Finance_Foundations/02.md)、[FMP-04 · Introduction to Derivatives](../02_Core_Readings/FMP-04.md)

第 37 / 70 篇 · [总入口](../README.md) · [教学路线](../00_Start_Here/Route.md)

**分次精读**　[LO 01–03](#detail-01) · [LO 04–06](#detail-04) · [LO 07–09](#detail-07)。每组读完，可以从下一组接着读。

每天收盘，交易员看见账户减少了 800 元。先问：这是市值损失、应转出的现金，还是追加到初始水平的金额？三者有时不同。

<a id="lo-01"></a>
<a id="lo-02"></a>
<a id="lo-03"></a>

### 交易成立之后谁欠谁

交易所提供标准合约、行情和撮合。清算机构可通过 novation（更替合约对手）介入，使双方各自面对中央对手方；确认、逐日估值、净额和保证金有助压低未担保敞口。Netting（净额结算）须在同一可执行协议范围内。例如违约时 A 对 B 两笔合约市值 +12 和 −9 百万元，可执行 close-out netting 后暴露为 $\max(12-9,0)=3$ 百万元；若缺乏法律效力，A 可能先全额履行负债而只就正市值申报债权。支付净额合并同期同币的日常收付，终止净额则在违约等终止事件后计算。[PFMI 原则](../07_Sources/FMP.md#pfmi)

<a id="lo-04"></a>

### 两种 margin 各弥补什么

Initial margin（IM）防备对手违约至平仓之间的潜在变动；variation margin（VM）结清或抵押已经发生的市值变动。两手多头，每手 100 单位、价格 100，若题设 IM=名义额 10%，入金 $2\times100\times100\times10\%=2000$ 元。结算价跌至 96，VM 为 $2\times100(96-100)=-800$ 元。若期货账户扣除损失后余额 1200，maintenance margin（维持额）1500，且规则要求补回 2000，追加 800。真实 IM 可基于情景模型和组合，亦可能因波动上调；VM 与 IM 的概念不能因两者数字偶合而混用。

<a id="lo-05"></a>

### 融资买股的保证金是账户权益

客户买 100 股，每股 40 元，出资 2000，向券商借 2000。忽略利息，价格 30 时市值 3000、权益 1000，权益率 33.33%。若维持率 25%，临界价解 $(100S-2000)/(100S)=0.25$ 得 $S=26.67$。若跌到 24，权益仅 400，需补现金 $0.25\times2400-400=200$ 才恢复维持率（补现金直接作担保、股票市值 2400）。券商若要求补回初始率，金额不同。这是客户与券商的融资关系。

<a id="lo-06"></a>
<a id="lo-07"></a>
<a id="lo-08"></a>
<a id="lo-09"></a>

### 定制合约的保障如何设计

标准期货在公开市场交易，信用缓释依托清算制度；两家企业也可按生产计划订制 OTC 合约，但报价透明度、可退出性及文件标准化程度可能较低。信用支持附件约定估值频率、转移门槛、最小转移额、合格抵押品和 haircut（折扣）。抵押品市价 10、折扣 5%，可认可 9.5；若它与对手信用同跌，保护效果更差。双边协议可同时收 VM 和 IM；逐日估值不等于所有交易均强制清算。SPV（特殊目的载体）可将衍生业务或担保资产隔离、限定追索并设触发机制；其保护仍取决于资产、法律隔离和资金安排。

<a id="deep-dive"></a>

## 成交之后，风险由哪些机制控制？

<a id="detail-01"></a>

### LO 01 · 交易所撮合之后，谁兑现买方的应收款？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Describe how exchanges can be used to alleviate counterparty risk.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=14">GARP 2027 Learning Objectives · PDF 第 14 页</a></p></details>

订单在交易场所成交后，由清算机制确认并计算应收应付。中央对手方若按规则承接交易，买方和卖方分别面向 CCP；资格、保证金、盯市和违约处置共同控制损失扩散。若买方原来欠卖方 10、已经划转 8，当前重置敞口在忽略未来波动时减少到 2，但交割、价格跳空和保证金卖不掉的风险仍在。撮合系统提高成交效率，真正改变法律对手关系的是清算安排。

<!-- beginner-fmp-start -->

<a id="beginner-01"></a>

中央对手方（central counterparty，CCP）把会员交易接成两边的合同。假设昨天乙已结清对甲不利于乙的 8 元变动，今天价格又使乙增加 2 元应付款。若乙此刻违约，已结清的 8 元无需再次筹措，先处理新的 2 元及后续平仓价格变化。若从未按日划款，则原累积的 10 元仍可能需要追偿。逐日划款减少累积欠款，快市跳空仍可产生新敞口。

<!-- beginner-fmp-end -->

<a id="detail-02"></a>

### LO 02 · 为什么从逐笔交换发展到净额和集中清算？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Explain the developments in clearing that reduce risk.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=14">GARP 2027 Learning Objectives · PDF 第 14 页</a></p></details>

两家交易商一天有几百笔同币种往来，逐笔结算占用大量日中流动性。双边支付净额合为一笔净收付；在可执行的 close-out netting 下，违约时又可终止并按重置价值合并结算。多方中央清算在规则涵盖的合约之间进一步压缩敞口，配合电子确认和抵押品调拨缩短失控窗口。若资金和证券分开交付，delivery versus payment（券款对付）把最终交券与付款联系，可减少已交券却收不到价款的本金风险。

<!-- reread-fmp-start -->

若 A 与 B 今天同币种互欠 8、6，普通付款日按有效约定只需净付 2。这属于 payment netting。若其中一份合约未来还会付三年，今天发生违约，则须估算尚未履行的合约成本并按终止条款汇总。把今天的 2 当作整个三年头寸违约敞口，会漏掉未来现金流的现值。

<!-- reread-fmp-end -->

<a id="detail-03"></a>

### LO 03 · 相同币种的数字能否直接相加？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Define netting and describe a netting process.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=14">GARP 2027 Learning Objectives · PDF 第 14 页</a></p></details>

A 对 B 的三份衍生品市值为 +10、−9、+3 百万。从 A 看，如果一份可执行主协议覆盖三笔，close-out 后总市值 +4；忽略抵押时当前信用敞口 4 百万。若 −9 对的是 B 的另一法律实体且没有跨实体净额，正值两笔的集合为 13，单独负值集合为 0 敞口，合计 13。Netting 的集合由对手、协议、产品、币种和法域决定，不能只按集团名称抵消。

<!-- beginner-fmp-start -->

<a id="beginner-03"></a>

为什么对负市值取零？若甲欠乙 9 百万，在对方今天违约的简单场景，甲没有一笔 9 百万的应收款可被拖欠；甲自己的付款义务另按契约处理。因此先在**法律上一组**内相加 $10-9+3=4$，再取正部。若 −9 另属法人，做法变为 $\max(10+3,0)+\max(-9,0)=13$。先逐交易取正部会漏掉有效净额，先跨所有集团公司相加则会虚构抵消权。

<!-- beginner-fmp-end -->

<a id="detail-04"></a>

### LO 04 · 初始保证金和每日追加分别从哪里取数？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Describe the implementation of a margining process, and calculate initial and variation margin requirements.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=14">GARP 2027 Learning Objectives · PDF 第 14 页</a></p></details>

假定规则按名义额 5% 收 initial margin（IM），维持门槛为名义额 4%，跌破后补回原 IM。买入 3 手、每手 50 单位、成交价 200，初始需 $3(50)(200)(.05)=1{,}500$ 元。次日结算价 196，每日 variation 为 $150(196-200)=-600$，划账后余额 900，低于题设固定门槛 1,200，须补 600 至 1,500。变动损益已记入账户；同一 600 不应再当作第二次交易亏损。实际风险模型型 IM 随波动、组合及规则变化。

<!-- reread-fmp-start -->

如果结算价仅从 200 降到 198，盯市仍要划走 $3(50)(2)=300$ 元，账户恰好剩 1,200。按题设“跌破”才追缴，此时没有新的补款通知。由此可见，今日变动损益由价格路径决定；追加至何种余额由保证金规则决定，两者能取不同金额。

<!-- reread-fmp-end -->

<a id="detail-05"></a>

### LO 05 · 借钱买股的维持保证金为什么在下跌时触发？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Describe the process of buying stock on margin without using CCP and calculate margin requirements.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=14">GARP 2027 Learning Objectives · PDF 第 14 页</a></p></details>

账户持有 $q$ 股，欠经纪商贷款 $B$，自有权益为 $qS-B$。若维持权益比率为 $m$，触发价满足 $(qS-B)/(qS)=m$，解得 $S=B/[q(1-m)]$。用 5,000 元自有及 5,000 元借款买 200 股，每股 50，初始权益比率 50%。若 $m=25\%$，触发价 33.33 元；价格 30 时权益只剩 1,000，占市值 16.67%。若规则仅需恢复到 25%、现金存入用于减少债务，补 500 元即可；若要恢复初始比例则另算。

<!-- reread-fmp-start -->

股价 30 时持仓值 6,000 元，借款 5,000，权益 1,000。现金偿债不会改变持仓市值，每投入 1 元权益增加 1 元，所以恢复 25% 只需 $6000(0.25)-1000=500$ 元；若经纪商要求恢复到 50%，则需 $6000(0.50)-1000=2000$ 元。同样的市价和贷款可产生两种追缴额，差别来自通知书要求恢复的比率。

<!-- reread-fmp-end -->

<a id="detail-06"></a>

### LO 06 · 一笔掉期可以在哪里谈判、在哪里结算？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Compare exchange-traded and OTC markets and describe their uses.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=14">GARP 2027 Learning Objectives · PDF 第 14 页</a></p></details>

将“交易场所”和“清算方式”分两栏。标准期货常在集中市场交易并经 CCP；定制化期限、币种和摊还计划的掉期可由企业与交易商 OTC 协商。符合条件的标准化 OTC 掉期可在成交后提交集中清算。因此“场外”不推出“没有保证金”，“场内”也不推出“条款恰好匹配企业风险”。选择时要在错配损失、报价深度、退出成本和信用管理能力之间取舍。

<!-- beginner-fmp-start -->

<a id="beginner-06"></a>

甲乙可以在电话里谈妥同一标准化掉期。情形一，成交后依条款向 CCP 提交并被接受，履约链按清算规则改变；情形二，双方保留原合约、按双边协议交换抵押品，甲仍直接面对乙。两笔都是场外成交。即使两种情形都收保证金，也不能只凭“交过钱”判断哪一笔是集中清算。

<!-- beginner-fmp-end -->

<a id="detail-07"></a>

### LO 07 · OTC 风险在授信限额之外还要查什么？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Identify risks associated with OTC markets and explain how these risks can be mitigated.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=14">GARP 2027 Learning Objectives · PDF 第 14 页</a></p></details>

重置风险取决于违约时合约对本方的正价值；付款已发出但对方未交付还会承担结算风险。文件歧义、转让须获同意、参考价格停止发布都会造成法律、流动性或操作问题。可用可执行的主协议、抵押安排、独立价格核对、同币种支付净额与应急流动性分别控制。若对手财务状况恶化时，合约对本方恰好升值，还要专门监控 wrong-way risk（违约与敞口同向恶化）。

<!-- reread-fmp-start -->

一笔外汇远期市值对银行为 +2 万，尚无任何现金交出。对手此刻违约，眼前主要是重新成交所需的 2 万。另一笔到期换汇若银行先交出价值 100 万的货币、对方付款尚未最终完成，则一度可能暴露已交出的整笔价值。前者着眼市值和抵押，后者还要管两腿交付的同步性。

<!-- reread-fmp-end -->

<a id="detail-08"></a>

### LO 08 · 抵押品面值是不是可以直接从敞口中减去？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Describe the role of collateralization in the OTC market and compare it to the margining system.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=15">GARP 2027 Learning Objectives · PDF 第 15 页</a></p></details>

市值对本方为 +12 百万，已收面值/市值均为 10 百万的债券，协议规定 haircut 5%。认可担保值仅 9.5，当前剩余敞口为 2.50 百万。CSA（信用支持附件）还可能规定门槛、最小转移额、合格品种和争议处理。OTC 双边依约划转抵押品；集中清算则按 CCP 规则对成员统一收取相应保证金。对手在价格大变后违约时，最后一次估值与平仓之间的缺口仍须覆盖。

<!-- reread-fmp-start -->

如果那笔债券在平仓前从 10 百万跌至 9 百万，原先的 5% 折扣只预留了 0.5 百万，仍可能不足。折扣是今天计算可认可抵押价值的安全边际；实际违约损失还取决于到时的合约市值、处置成交价和可追收金额。

<!-- reread-fmp-end -->

<a id="detail-09"></a>

### LO 09 · 用 SPV 当衍生品对手时，到底隔离了什么？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Explain the use of special purpose vehicles (SPVs) in the OTC derivatives market.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=15">GARP 2027 Learning Objectives · PDF 第 15 页</a></p></details>

安排人把特定资产、抵押品或担保装入独立法律实体 SPV，令其对衍生品义务提供约定资源，并尽量与母公司破产财产隔离。对手可因此获得更清楚的追索边界和特定资产保障。若抵押资产和应付款由同一风险因子驱动，压力时资产价值下跌、应付款上升，结构仍可能失败。阅读交易图时分别圈出法律债务人、可追索资产、担保人的承诺以及是否可向母公司追索。

<!-- beginner-fmp-start -->

<a id="beginner-09"></a>

特殊目的载体（special purpose vehicle，SPV）是一家专为某项交易设置的法律实体。假定它到期欠 10、可处置资产只值 7。若合同仅能追索该池、无其他支持，缺口为 3；若另有可执行且足额履约的母公司保证，则可就 3 向保证人求偿。是否设立 SPV 与是否另获信用支持是两个问题，判断要从具体债务人一路跟到实际可动用的财产。

<!-- beginner-fmp-end -->

[本章专题来源与版本](../07_Sources/FMP.md#pfmi) · [新增算例复核](../08_Quality_Checks/Deep-FMP.md)

## 读后检验

对每笔保证金写清时间、所有者和目标余额；对每笔净额写清法律对手是谁。若正负市值分属两家公司，不能因同属一个集团便直接相抵。

[英文自测](../04_Practice/FMP-05.md) · [分主题来源与核验范围](../07_Sources/FMP.md)

<a id="objectives"></a>

## 英文 Learning Objectives

下列顺序号为本库自建。题目中的动词和范围可与[原件页码及完整映射](../00_Start_Here/Scope.md#fmp-05)逐项核对。

1. [基础讲解](#lo-01) · [精读 01](#detail-01) · Describe how exchanges can be used to alleviate counterparty risk.

2. [基础讲解](#lo-02) · [精读 02](#detail-02) · Explain the developments in clearing that reduce risk.

3. [基础讲解](#lo-03) · [精读 03](#detail-03) · Define netting and describe a netting process.

4. [基础讲解](#lo-04) · [精读 04](#detail-04) · Describe the implementation of a margining process, and calculate initial and variation margin requirements.

5. [基础讲解](#lo-05) · [精读 05](#detail-05) · Describe the process of buying stock on margin without using CCP and calculate margin requirements.

6. [基础讲解](#lo-06) · [精读 06](#detail-06) · Compare exchange-traded and OTC markets and describe their uses.

7. [基础讲解](#lo-07) · [精读 07](#detail-07) · Identify risks associated with OTC markets and explain how these risks can be mitigated.

8. [基础讲解](#lo-08) · [精读 08](#detail-08) · Describe the role of collateralization in the OTC market and compare it to the margining system.

9. [基础讲解](#lo-09) · [精读 09](#detail-09) · Explain the use of special purpose vehicles (SPVs) in the OTC derivatives market.

---

上一篇 [FMP-04 · Introduction to Derivatives](../02_Core_Readings/FMP-04.md)　｜　**下一篇** [FMP-06 · Central Clearing](../02_Core_Readings/FMP-06.md)
