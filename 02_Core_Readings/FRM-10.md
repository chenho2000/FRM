# FRM-10｜一笔住房贷款如何牵动整个融资市场

<a id="read-nav"></a>

**官方 Reading [FRM–10]** · Anatomy of the Great Financial Crisis of 2007-2009 · [英文 LO 与出处](#objectives)

**建议先修**　[FRM-04 · Credit Risk Transfer Mechanisms](../02_Core_Readings/FRM-04.md)、[FRM-09 · Learning from Financial Disasters](../02_Core_Readings/FRM-09.md)、[FMP-18 · Mortgages and Mortgage-Backed Securities](../02_Core_Readings/FMP-18.md)

第 70 / 70 篇 · [总入口](../README.md) · [教学路线](../00_Start_Here/Route.md)

**分次精读**　[LO 01–03](#detail-01) · [LO 04–06](#detail-04)。每组读完，可以从下一组接着读。

**相关讲义**　[信用风险转移](FRM-04.md)、[历史案例](FRM-09.md)。

**读完可做**　把住房贷款、证券化、短期融资和央行应对连成一条可解释的传导链。

<a id="lo-01"></a>

### 先画时间线，再解释中间环节

2000 年代中期，美国房价快速上涨，住房信贷扩张，投资者买入大量抵押贷款支持证券。房市转弱和次级贷款逾期上升后，市场开始重估证券，2007 年部分短期融资市场承压。2008 年 3 月 Bear Stearns 在官方支持下被收购；9 月 Lehman Brothers 申请破产、AIG 得到紧急支持，投资者对其他机构的资产和融资更加警惕。信贷收缩、资产价格下降与经济活动萎缩互相影响。美国经济衰退起止时间与全球金融危机的所有阶段并不完全一样，不能把某一个交易日当作全部危机的原因。[C03](../07_Sources/FRM.md#c03) · [C16](../07_Sources/FRM.md#c16)

<a id="lo-02"></a>

### 房价上涨为什么会影响贷款审核

若放贷者认为违约时卖房足以还款、借款者认为到期前可以再融资、投资人又按过去低违约率估计损失，三方会同时低估转折风险。贷款销售与证券化提供融资和手续费，也可能使筛选者不长期持有损失；宽松审核、可调整利率、脆弱的收入证明和高贷款价值比会恶化部分贷款质量。宽松融资与追逐收益促进需求，杠杆放大上升期回报。当全国房价下跌或再融资困难时，这些假设可能一起失效。多个地区贷款在同一经济周期集中违约，会削弱以历史相关性推算出的分散效果。[C03](../07_Sources/FRM.md#c03) · [C16](../07_Sources/FRM.md#c16)

<a id="lo-03"></a>

### 从 subprime 到 CDO

Subprime mortgage 是贷给信用状况相对薄弱借款人的住房贷款。贷款池产生本息，转入 mortgage-backed security（MBS，按揭支持证券）后按档位分配。部分 MBS 的中间档被新组合购入，再次分层为 collateralized debt obligation（CDO，抵押债务证券）。若不同原始池受相同住房市场支配，看似分散的夹层会一起亏损，CDO 的优先档也耗尽保护。Synthetic CDO 通过 CDS 引用资产信用表现，可在没有新增住房贷款时产生额外信用损益。信用保护卖方为大量相似参考资产担保会形成集中敞口；AIG 案例还展示了评级或市值变化带来的抵押品压力。[C03](../07_Sources/FRM.md#c03)

一个极小的瀑布例子有助于看出非线性。两个贷款池各 100，各由前 5 的次级资本吸收损失，接下来 5 为夹层。若两池损失均为 8，两个夹层各亏 3，持有两笔夹层的组合总本金 10、损失 6。若改成一池亏 16、另一池亏 0，总贷款损失仍为 16，但持有夹层组合仅亏 5。一旦再把夹层重新分档，联合违约分布的假设便左右新优先档的安全性。两种情景只是说明结构，不对应历史损失率。

<a id="lo-04"></a>

### 每种机构看到的是哪一段现金流

| 参与者 | 得到的回报与功能 | 容易忽略的环节 |
|---|---|---|
| Broker 按揭经纪 | 匹配借款人与放贷者，按业务获得费用 | 成交量激励与长期还款能力可能错配 |
| Lender / originator | 放款、收利息或转售获费 | 在售出前承担存货风险，售后也可能有回购义务 |
| Bank / securities dealer | 仓储、打包、分销、承销及资金融通 | 留存分层、向载体的授信及库存暴露于相同房市 |
| Rating agency | 按模型评估分层的信用状况 | 相关性、历史区间、发行人付费等可能影响判断；评级也无法直接衡量流动性 |
| 投资者、信用保护卖方与短期贷方 | 收取利差、保费或短期利息 | 可能共同依赖评级、同类抵押品和对交易对手的信心 |

同一家机构可能兼任多个角色。读结构图时在每一条边上写清「谁先给钱、谁承诺支持、谁到危机仍持有资产」，可解释风险为何集中回银行体系。[C03](../07_Sources/FRM.md#c03)

<a id="lo-05"></a>

### 抵押品仍有价值，现金为何不够

Repo（回购融资）通常用证券作保障以短期借钱。Haircut（折扣）为贷方预留缓冲，简化的可融资金额为抵押品市值乘以 $1-h$。市值 100 百万元、折扣 2% 时能借 98；压力下市值降至 90、折扣升至 10%，续借只能获得 $90(1-0.10)=81$ 百万元。原债 98 今天到期，资金缺口 17。抵押品的 10 百万元市值损失与 17 百万元现金缺口口径不同，不可相加作总损失。

Asset-backed commercial paper（ABCP，资产支持商业票据）等短债也需不断找到新买家。若大家同时卖资产补现金，价格下降会再压低融资能力；即使未持同一债券，其他持有人也因价格下跌和抵押折扣上升受到影响。这样的网络传导就是从个别违约走向 systemic risk（系统性风险）的一条路径。[C03](../07_Sources/FRM.md#c03) · [C12](../07_Sources/FRM.md#c12)

<a id="lo-06"></a>

### 政策工具分别解决什么问题

央行降低政策利率，影响广泛的借款条件；提供抵押贷款和专门流动性设施，帮助金融机构或市场跨越续借障碍。美联储的 Term Auction Facility 以拍卖方式向合格存款机构提供有抵押的定期资金，Primary Dealer Credit Facility 为一级交易商提供贷款渠道；央行间美元互换安排帮助其他央行向本地机构供应美元。随后大规模资产购买通过长期资产供求、期限与信用市场条件影响更长期利率。比较时标明对象、期限、抵押和目的。[C16](../07_Sources/FRM.md#c16) · [C17](../07_Sources/FRM.md#c17)

短期贷款可解决「今天能否付款」，永久性资产损失则可能要求减记、资本重组或处置。政府财政资本注入、存款保障和央行放贷有不同授权与损失承担方式。判断一项政策效果时，还需考虑抵押品质量、退出安排、市场信心与道德风险。

<a id="deep-dive"></a>

## 逐项精读

<a id="detail-01"></a>

### LO 01 · 为何从房价调整走到金融中介危机，中间要经历数个阶段？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Describe the historical background and summarize the major events of the 2007-2009 financial crisis.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=7">GARP 2027 Learning Objectives · PDF 第 7 页</a></p></details>

把危机放到三个观察时钟上。第一个时钟是家庭还款，住房涨价曾使部分借款人可以再融资，价格走弱、再融资困难后拖欠逐渐显露。第二个时钟是证券估值，一旦投资者调高未来拖欠及共同损失预期，即使今天大多数借款人仍继续还款，相关证券的现价也会下降。第三个时钟是短期融资，到期债券或回购协议必须立即续借，融资方可以因不确定性撤退，而无需等抵押贷款真正止付。

对应到时间线，2007 年的抵押信用疑虑和证券融资压力，2008 年 3 月 Bear Stearns 的流动性危机、9 月 Lehman 破产及 AIG 的严重融资压力，把关联资产、对手网络和短债滚动问题推至系统层面。经济下行又反馈到就业、收入和贷款偿付。描述历史时应分清较早的资产质量问题、危机急剧放大的融资事件、以及之后的实体经济反馈。[FCIC 与 Federal Reserve History](../07_Sources/FRM.md#c03)

<a id="beginner-01"></a>

用一个自编的缩小例子读这三只时钟。某张证券只有一年后的单笔回款。先假设投资者用 5% 的固定折现率，预期可收 105 元，所以今天愿付 $105/1.05=100$ 元；若预期回款改成 94.50 元，暂时固定同一折现率，其估值立即变为 $94.50/1.05=90$ 元。此时还没到期，也未必有人已经漏付。再只改融资安排：同样持有这张证券，一家完全用自有资金买入，另一家有 95 元短债明早到期。若不能续借，后者即使能按 90 元卖掉证券也仍缺 5 元。资产消息相同，到期债务不同，今天的跌价就可能只让其中一家被迫筹钱。这些数值用于区分传导顺序。

<a id="detail-02"></a>

### LO 02 · 为什么此前表现不错的贷款批次可能掩盖脆弱性？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Describe the build-up to the financial crisis and the factors that played an important role.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=7">GARP 2027 Learning Objectives · PDF 第 7 页</a></p></details>

设借款人买入价格 100 万的物业，付 5 万首付、借 95 万。忽略还本与交易成本，若房价涨至 110，贷款与价值比 $LTV=95/110=86.36\%$，出售或再融资有空间；若跌至 90，$LTV=105.56\%$，抵押物价值已低于贷款。负权益并不自动等于违约，还取决于收入、贷款条款、再融资渠道与违约代价。但当收入也受地区经济冲击时，坏状态的概率与违约损失程度会一起上升。

在涨价时期，仅看已实现损失可能高估授信质量：较弱借款人能通过出售或再融资退出，数据里未显现完整存续期压力。低首付、较松的核验、证券分销激励、依赖历史相关性的估值、短债支持长期资产和杠杆会共同放大这个效应。若一道题只给“房价下跌”，还要说明为何给定机构因这些先存条件而被迫卖资产。

<a id="beginner-02"></a>

借款人亏了多少、银行今天是否已经亏了，得分别看。旧贷款本金仍是 95 万，房价 90 万时，房主权益 $90-95=-5$ 万。若借款人仍能、也愿意用工资还本息，抵押物今天的价格并没有让银行自动少收当期现金。只改是否违约：若借款人违约，银行只能立即按 90 万净额处置房屋，且无其他可回收资金，本金损失为 $95-90=5$ 万，损失率用**违约时贷款本金**作分母，即 $5/95=5.26\%$。题干中的 LTV 约 105.56% 则用**房价**作分母，衡量抵押覆盖程度；两种百分比回答不同的问题。

<a id="detail-03"></a>

### LO 03 · 为什么加入更多住房证券，CDO 的尾部风险仍可能集中？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Explain the role of subprime mortgages and collateralized debt obligations (CDOs) in the crisis.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=7">GARP 2027 Learning Objectives · PDF 第 7 页</a></p></details>

构造两个地区的贷款池，每个池有一档金额 6 的夹层证券。设各夹层在本地区坏状态损失全部 6，坏状态概率均为 10%。买入两档组成总额 12，再发行一档先吸损 6 和一档后吸损 6。后吸损档只在两地区同时坏时发生损失。若地区独立，其损失概率 $0.1^2=1\%$、平均损失 $6(.01)=.06$；若由完全相同的住房因素驱动，损失概率为 10%、平均损失 .60，放大十倍。两项基础夹层的边际违约概率一项也没改。

这是关于联合状态的教学模型，不能把 1% 与 10% 作为历史违约率。经济上，原贷款本已按房价、就业和再融资条件筛选出较敏感的夹层；再打包得到很多名称，不一定增加真正独立的风险来源。若是 synthetic CDO，支付依据参考信用事件，新增合约还可在没有新增按揭资金的情况下复制同一批信用敞口。

再追踪先吸损档，避免误解为“提高相关性必然增加全池平均损失”。在独立情形，只要至少一地坏，首档就损失 6，概率 $1-.9^2=.19$，其 EL 为 1.14；加上后吸损档的 .06，合计 1.20 个金额单位。完全共同坏时，两档均以 .10 概率损失 6，各自 EL 都是 .60，合计仍为 1.20。线性加总使底层平均损失固定，但“两地一起坏”的尾部质量改变，损失在两档间重新分配。

<a id="detail-04"></a>

### LO 04 · 同一笔坏贷款，哪方先收了费用，哪方最终留着风险？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Compare the roles of different types of institutions in the financial crisis, including banks, financial intermediaries, mortgage brokers and lenders, and rating agencies.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=7">GARP 2027 Learning Objectives · PDF 第 7 页</a></p></details>

从借款人签约日追踪：经纪商获取客户和申请资料，发起机构选择是否核验并先垫出资金；投资银行或其他中介在打包前存货、设计分层、安排分销；评级机构以模型给证券信用意见；投资者与信用保护卖方承接不同终态的损失；短资提供方可以选择不续借。银行有时兼做发起、仓储、投资和流动性后盾。把每个机构都简单称为“分散风险者”会遗漏它实际承诺付款的时点。

做一个反事实：贷款按面值出售后，合约若要求资料不实就回购，则发起人已收到售价但仍有或有债务；若投行留存优先档，其面临的是对尾部共同违约的集中风险；若评级不变而融资方提高 haircut，流动性也会恶化。区分“谁有信息”“谁对发起决定有权”“谁能退出”“坏状态谁付钱”，比给各方贴善恶标签更能解释风险为何积聚。

<a id="beginner-04"></a>

客户需要贷款 100 万。经纪商帮忙找贷款并收服务费，发起人先交付 100 万，之后把贷款卖给投资者。设客户后来只还 80 万、没有其他回收或费用。若贷款无追索权出售且不存在回购等承诺，最终少收 20 万的是持有人；若转卖时约定发起人承担首 10 万损失，则发起人补 10 万、投资者还短 10 万。两种合同中经纪商和评级机构都可能提供过服务；在本例它们均未签署赔付保证，因而不能因参与交易就把损失平均分给它们。评级意见可能影响购入价格，真正的付款责任要沿合同逐笔追踪。

<a id="detail-05"></a>

### LO 05 · 如何在账本上看见 wholesale funding 造成的顺周期反馈？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Describe trends in the short-term wholesale funding markets that contributed to the financial crisis, including their impact on systemic risk.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=7">GARP 2027 Learning Objectives · PDF 第 7 页</a></p></details>

某证券起始市值 100、repo haircut 5%，可借 95，权益支持 5，初始资产/权益杠杆 20 倍。价格先跌至 98，尚未调整借款时权益仅 3；续借时若 haircut 提至 15%，仅能借 $98(1-.15)=83.3$，要先还 $95-83.3=11.7$。2 的价格损失和 11.7 的筹现需求描述不同对象；若把 11.7 也全记为亏损，账本会错。只有急售折价、额外融资成本等才会进一步减少权益。

若它与其他机构持相似资产，急售每压低一点成交价，旁人可抵押金额也下降。短期批发融资（包括 repo 和 ABCP）原本能低成本滚动支持长期资产；当许多融资方同时改变可接受抵押品和折扣，大家不能同时靠相同市场有序退出。系统性风险来自行为反馈，并非所有机构必须持有完全相同的最终借款人。

若没有新资金，只能出售同一抵押资产来减少所需借款，卖出 11.7 个金额单位的资产并不足够。沿用上例的金额单位，令 $x$ 为按当前估值售出的资产金额，假设销售全部用于还债、剩余资产可继续按八五折融资、没有急售折价。售后负债 $95-x$ 须不超过 $.85(98-x)$，解得 $x\ge78$。卖出 78 后，资产余 20、债务余 17，17 恰好等于剩余可融额。原因是每卖 1 单位虽能还债 1，也失去 0.85 单位抵押能力，实际只缓解 0.15 单位缺口。若有 11.7 单位外部现金直接还债，则无需卖掉这些资产。

<a id="detail-06"></a>

### LO 06 · 降息、最后贷款人、美元互换和资产购买分别处理什么缺口？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Describe responses made by central banks in response to the crisis.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=7">GARP 2027 Learning Objectives · PDF 第 7 页</a></p></details>

按受援者的资产负债表区分。政策降息改变经济中短期无风险资金的价格，但私人信用利差与折扣可以同时上升。央行向合格机构以抵押品提供定期资金，直接处理即将到期的续借压力；其效果取决于合格抵押品、期限和实际获取能力。央行间的美元流动性互换，让境外央行能在其辖区投放美元，针对的是负债币种与可得资金币种不匹配。较长期资产购买则通过需求、期限溢价和市场条件影响融资环境。[美联储危机信用项目](../07_Sources/FRM.md#c17)

用两个简化账本检验区别。A 有价值 110 的可回收资产和 100 债务，不过明天仅有 2 现金、到期要付 10，短期可用流动性可为其跨过 8 的缺口。B 的资产只值 85、债务 100，新增一笔 8 的抵押借款会同时增加 8 现金和 8 债务，净资产仍为 −15；短期流动性只能争取时间，资本损失最终还须处置。财政注资、担保、央行贷款与购券应分别说明风险承担者，不能统称为降息。

<a id="beginner-06"></a>

延续资产 85、债务 100 的例子，给银行同样的 8 个金额单位现金。若是新增贷款，资产升到 93、债务也升到 108，权益 $93-108=-15$；若投资者以现金认购 8 单位普通股，资产同样为 93，债务仍是 100，权益 $93-100=-7$。两者都能拿到现金付明早的账，但注资改善了吸收损失的缓冲，并且普通股没有同额到期还本义务。这个分类也解释了为何阅读危机时间线时，要分别标明提供资金的是央行、财政还是私人投资者，以及资产负债表上新增的是贷款还是资本。

## 合上讲义后

不用日期，先从房价下跌写到回购缺口，再从回购缺口写到其他银行为何也会受损。然后把时间线放回去，并指出央行流动性工具能在哪个环节缓和问题。

**依据与边界**　英文 LO 确定考试范围。下列公开资料支持对应概念或事实，例子与讲解为教学自编。[C03](../07_Sources/FRM.md#c03) · [C16](../07_Sources/FRM.md#c16) · [C17](../07_Sources/FRM.md#c17)

[练习](../04_Practice/FRM-10.md) · [解析](../05_Solutions/FRM-10.md) · [分区复习](../03_Review_Handbooks/FRM.md)

<a id="objectives"></a>

## 英文 Learning Objectives

下列顺序号为本库自建。题目中的动词和范围可与[原件页码及完整映射](../00_Start_Here/Scope.md#frm-10)逐项核对。

1. [基础讲解](#lo-01) · [精读 01](#detail-01) · Describe the historical background and summarize the major events of the 2007-2009 financial crisis.

2. [基础讲解](#lo-02) · [精读 02](#detail-02) · Describe the build-up to the financial crisis and the factors that played an important role.

3. [基础讲解](#lo-03) · [精读 03](#detail-03) · Explain the role of subprime mortgages and collateralized debt obligations (CDOs) in the crisis.

4. [基础讲解](#lo-04) · [精读 04](#detail-04) · Compare the roles of different types of institutions in the financial crisis, including banks, financial intermediaries, mortgage brokers and lenders, and rating agencies.

5. [基础讲解](#lo-05) · [精读 05](#detail-05) · Describe trends in the short-term wholesale funding markets that contributed to the financial crisis, including their impact on systemic risk.

6. [基础讲解](#lo-06) · [精读 06](#detail-06) · Describe responses made by central banks in response to the crisis.

---

上一篇 [FRM-09 · Learning from Financial Disasters](../02_Core_Readings/FRM-09.md)　｜　**下一篇** [四科复习与资料目录](../README.md#review)
