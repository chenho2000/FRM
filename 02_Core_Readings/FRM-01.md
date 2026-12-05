# FRM-01｜一家放贷银行究竟承担什么风险

<a id="read-nav"></a>

**官方 Reading [FRM–1]** · The Building Blocks of Risk Management · [英文 LO 与出处](#objectives)

**建议先修**　[B-08 · 把不确定性写成损失分布](../01_Finance_Foundations/08.md)

第 9 / 70 篇 · [总入口](../README.md) · [教学路线](../00_Start_Here/Route.md)

**分次精读**　[LO 01–03](#detail-01) · [LO 04–06](#detail-04)。每组读完，可以从下一组接着读。

**相关讲义**　[现金流与资产负债](../01_Finance_Foundations/01.md)、[风险与统计](../01_Finance_Foundations/08.md)。

**读完可做**　从现金流识别风险，选取测量办法，把平均损失和超出预算的波动分开。

<a id="lo-01"></a>

### 风险是相对于哪个目标的偏离

银行今天付给企业 100 万元，约定一年后收回 105 万元。合同金额可以写得非常清楚，一年后的实际到账仍然不确定。Risk（风险）描述不确定性怎样影响目标。关心到期能收多少钱、下月是否有现金支付存款、今天把贷款转卖能收多少钱，会得到三个不同的问题。

Risk taking（承担风险）发生在银行批准贷款时。它用当期资金交换有不确定性的未来收入。Risk management（风险管理）是识别风险、决定准备承受哪些风险、度量和监控、必要时调整的连续过程。主动留下一笔已审查、额度适当且定价合理的贷款，本身可以是风险管理决策。

<a id="lo-02"></a>

### 把问题转换成合适的测量方法

若审批人问「利率立即上升 1 个百分点，贷款公允价值变化多少」，可以重估或用 sensitivity（敏感度，即给定因子变化时的价值变化）近似。若问「在给定期限和模型下，通常最坏到什么程度」，用 loss distribution（损失分布）求 VaR，即指定置信水平的损失分位数。例如 99% 一日 VaR 的信息停在该分位；更糟情形的平均损失可用 ES（最坏尾部的平均）研究。短数据窗口容易漏掉制度变化。

缺少罕见事故数据时，请业务人员逐步走查放款和付款流程，记录每个控制可能失效的方式，按影响与可能性排序。这种 qualitative assessment（定性评估）能揭示低频事件，也受主观打分影响。把「经济衰退＋客户同时提款」作为 scenario（情景）重算现金缺口；情景不自带发生概率。最后由 ERM（全企业风险管理）把贷款、资金、交易等部门采用的期限、币种和共同客户统一，再向管理层展示哪些业务必须一起决策。

<a id="lo-03"></a>

### 平均应预留多少，实际可能偏离多少

令一年期 loss 为 $L$，损失取正，金额单位为万元。把合同利息与违约损失分开，只看本金。100 万元本金违约概率 $p=2\%$，一旦违约损失本金 60%，其余状态损失零。于是 $P(L=60)=0.02$，$P(L=0)=0.98$。Expected loss（平均损失）$EL=E[L]=1.20$ 万元，定价和准备应考虑它；单笔贷款实际只能损失 0 或 60。

若用损失标准差定义 unexpected loss（非预期损失的波动尺度），则 $\sigma_L=\sqrt{0.02(60-1.2)^2+0.98(0-1.2)^2}=8.40$ 万元。另一种问题是「资本要覆盖到指定分位时，需要在预期损失之外多留多少」。按左连续反分布定义 $q_\alpha=\inf\{l:P(L\le l)\ge\alpha\}$，本例 $q_{0.99}=60$，分位数减均值为 $58.80$ 万元。写答案前先认清题目采用标准差、实际偏差还是尾部分位口径。EL 也不等于会计准则下任一具体拨备数字。

<a id="lo-04"></a>

### 为什么收费更高仍可能没有赚到风险补偿

贷款多收利差能为借款人违约、资金占用和流动性不足提供补偿；能否抵补取决于真实损失及成本。预期报酬较高仍容许实际报酬很低。若客户经理今天按放款量拿奖金，而坏账明年由总部承担，他可能降低信用审查标准。让奖金递延、按全周期损失和资本占用复核，能把他的衡量期限拉近银行的期限；独立审批还可减少利益冲突。

<a id="lo-05"></a>

### 同一笔贷款有几种损失来源

| Risk class | 触发事件 | 对银行的影响 |
|---|---|---|
| Credit risk 信用风险 | 企业不还款或信用恶化 | 回收减少，或未违约前贷款市值已跌 |
| Market risk 市场风险 | 市场利率上涨，银行持有固定利率贷款 | 原约定现金流的折现价值下降 |
| Funding liquidity risk 融资流动性风险 | 存款被提走、到期融资不能续作 | 账上仍有贷款，今天却付不出现金 |
| Market liquidity risk 市场流动性风险 | 急售时缺少足够买家 | 成交价低于正常可实现价格 |
| Operational risk 操作风险 | 人员、流程、系统或外部事件造成错误付款 | 直接损失、停业或赔偿 |
| Legal / reputational / strategic risk 法律、声誉与战略风险 | 抵押无效、信任流失、市场选择失误 | 追偿失败、客户外流、长期回报受损 |

单一事件常有多个后果。若系统错记抵押品导致贷款回收率被高估，应先识别流程缺陷，再追踪它怎样改变已报告的信用敞口。

<a id="lo-06"></a>

### 加总前检查共同因子和计量口径

两部门的一日损失标准差分别为 3、4 万元。若损失相关系数为 $\rho$，组合标准差由协方差展开得 $\sqrt{3^2+4^2+2\rho(3)(4)}$。独立时为 5 万元，完全正相关时为 7 万元；零相关已足以得到 5，独立是更强的条件。危机中，房价下跌会同时增加抵押贷款违约、降低抵押回收、触发融资折扣。一条风险清单或正常时期的相关系数无法单独还原这条链。汇总之前统一币种、期限、估值时点和客户实体，检查遗漏与重复计数。

<a id="deep-dive"></a>

## 逐项精读

<a id="detail-01"></a>

### LO 01 · 同一项头寸对两个人意味着同样的风险吗？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Explain the concept of risk and compare risk management with risk taking.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=4">GARP 2027 Learning Objectives · PDF 第 4 页</a></p></details>

航空公司明年需买燃油，炼厂明年要卖燃油。两家都面对同一油价随机变量，但航空公司的目标是把采购成本控制在预算内，炼厂的目标是维持销售收入，最不希望发生的价格方向恰好相反。描述 risk（风险）要给出目标、暴露、持有期和不利状态。仅说“油价会波动”，还没有说明谁的哪项结果会受损。

自愿接下这项不确定性以获取收入，就是 risk taking。管理者可以决定承担它，同时为库存设数量上限、在价格上涨情景里测现金缺口、约定由谁在超限后调仓，这些是 risk management。反过来，买入用于套保的期货虽会让期货账户的损益更不稳定，企业的净采购成本却可能更稳定。风险管理的分析单位应与经营目标一致。

<a id="beginner-01"></a>

设每桶现价为 70 元，一家公司一个月后确定要买 100 桶。它以 70 元做多同到期的 100 桶期货；做多是承诺承担涨跌，每涨 1 元便收到 100 元的期货盈利。本例设到期现货价等于期货价，忽略每日结算的利息和费用。到期涨至 80 元，采购付 $100(80)=8{,}000$ 元，期货收 $100(80-70)=1{,}000$ 元，净支出 7,000 元；跌至 60 元，则采购付 6,000 元，期货亏 1,000 元，净支出仍是 7,000 元。换成一家根本不需要买油的公司，做同一笔期货只会新增正负 1,000 元的损益。判断一笔交易是否在管理风险，先翻开签约前的业务账，找出它要抵消的那笔现金流。

<a id="detail-02"></a>

### LO 02 · 该先计算分位数、做压力测试，还是访谈运营人员？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Evaluate, compare, and apply tools and procedures used to measure and manage risk, including quantitative measures, qualitative risk assessment techniques, and enterprise risk management.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=4">GARP 2027 Learning Objectives · PDF 第 4 页</a></p></details>

考虑三件事：交易台每天有大量可估值债券；机房从未同时失去两条通信链路；同一场暴雨会同时影响分支机构和抵押物。第一件适合用历史或模型分布算持有期损失分位，同时检查市场状态变更。第二件的零次历史事故不代表概率为零，可访谈运营人员、画业务依赖、测试恢复时间，再估计中断期间最紧迫的支付。第三件需要企业层面把各部门置于同一场景，核对同一天的现金偿付与损失承担。

比较工具应问“这个结果能让我作哪项决定”。若明早 10 点要支付 800 万，拿到 99% 的一年损失分位仍缺明早可用现金；流动性到期表和当日压力流出更能回答。定性评估易受主观判断影响，需记证据来源和分歧；模型分位则受数据和边界假设约束。两种结果都应能改变下单、备款、限额或上报中的一项行动。

两项损失在风险热图里都被标成“高”。交易台的损失每天有可比报价，适合反复回测分位数；一个新支付系统的中断只演练过一次，演练仍可发现“备用线路和主线路依赖同一机房”。把这两格热图都换成金额、或把主观等级相乘，会凭空制造精度。在后者应先做独立切换测试并记录能恢复哪一笔付款，再决定是否需要概率模型。

<a id="detail-03"></a>

### LO 03 · 为什么平均计提后，某一年仍可能损失惨重？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Differentiate between expected loss and unexpected loss and provide examples of each.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=4">GARP 2027 Learning Objectives · PDF 第 4 页</a></p></details>

设一年内一笔贷款在 99% 的状态不亏，1% 的状态损失 50 万元。正损失口径下 $EL=0.99(0)+0.01(50)=0.50$ 万元。这是概率加权金额，没有任何一个状态实际损失 0.50 万。若把 unexpected loss 作为损失标准差，则 $\sigma_L=50\sqrt{.01(.99)}=4.9749$ 万元；若题目将经济资本定义为 99.5% 损失分位减 EL，则为 $50-0.50=49.50$ 万元。两次给出不同数字，分别回答波动尺度和特定置信水平的缓冲问题。

为什么要看分位口径？在同一个例子中，按左分位定义，99% VaR 恰为 0，因为 $P(L\le0)=.99$。直接把阈值减平均数会得到负数，说明此置信水平对稀有的单笔违约并不适合作正资本要求。应当回到题设检查置信水平、损失分布形状和资本定义，不能看到 UL 就机械套一个数字。

把题目中的“有无违约”写成指示量 $D$，违约取 1，否则为 0，损失 $L=50D$ 万元。因为 $D^2=D$，有 $E[L^2]=50^2(0.01)=25$ 万元平方。扣掉均值的平方得 $\operatorname{Var}(L)=25-0.50^2=24.75$ 万元平方，开根号才回到可与资本比较的金额。比较 4.97 万与 49.50 万前先问：前者衡量围绕平均损失的波动，后者回答这笔离散头寸在指定分位下还需要多少缓冲。

<a id="detail-04"></a>

### LO 04 · 高利差究竟补偿了谁的风险？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Interpret the relationship between risk and reward and explain how conflicts of interest can impact risk management.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=4">GARP 2027 Learning Objectives · PDF 第 4 页</a></p></details>

银行按 7% 放贷、按 3% 融资，贷款本金 100 万，期限一年。先作简化：违约在年末确认，单独给定包括所有信用现金流影响的平均损失 2.5 万、运营成本 0.7 万。以约定利息计算的净息差 4 万，经这两项调整后只剩 0.8 万；若业务占用 12 万经济资本，预期资本回报约为 $0.8/12=6.67\%$。客户付的较高利息要先承担平均损失、运营及融资成本，才能判断剩余报酬能否补偿风险资本。忽略资本费用时也还不能直接称其为经济利润。

奖金若只按签约当日贷款面值支付，销售人员当日获得好处，未来信用损失留给公司。可以将部分奖金与后续回收表现挂钩，并由独立授信人员核查还款来源。即便销售人员判断完全理性，其个人最优选择也可能与公司目标不同；这个结论来自支付安排，不需要假设其故意隐瞒事实。

若董事会要求这 12 万元风险资本至少赚 8%，一年门槛为 $12(0.08)=0.96$ 万。账面预期净收入仍是 0.80 万，扣除资本机会成本后经济利润为 $0.80-0.96=-0.16$ 万。故“有正的预期收入”和“值得占用这一笔稀缺资本”可以给出不同决策；两者使用同一年的流量比较。

<a id="detail-05"></a>

### LO 05 · 一笔外币贷款可能同时打开哪些损失渠道？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Describe and differentiate between the key classes of risks, explain how each type of risk can arise, and assess the potential impact of each type of risk on an organization.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=4">GARP 2027 Learning Objectives · PDF 第 4 页</a></p></details>

以本币记账的银行持有外币贷款。外币贬值，即使客户准时偿还，折成本币的回收额也会减少，这是 market risk；客户经营恶化导致违约概率上升，是 credit risk。紧急出售价低于正常市价体现 market liquidity risk；质押折扣提高、今天凑不足现金体现 funding liquidity risk。贷款利息录错导致错收、系统未及时发送支付指令，归入 operational risk。担保条文在当地不可执行涉及法律风险，失去客户信任后存款外流则是声誉渠道；分类体系可能把法律风险归入操作风险，应以题设分类口径答题。

练习分辨“起因、路径、最终计量”。若因错误录入外汇头寸而蒙受汇率变动损失，可以用操作事件追踪根因，同时在市场损益里计量重估。若企业汇总同一次实际损失，两类报告的总额不能简单叠加，否则重复计入。分类为管理和分工服务，计量需回到同一笔现金流。

<a id="beginner-05"></a>

银行持有一笔可正常收回 100 万元的债券，今天要付客户 90 万元。若时间充裕可按 100 万卖出，今天找买家却只能卖 92 万，**卖得掉但要让价 8 万**，体现市场流动性风险。改成今天可按正常价格估值、银行计划继续持有，但出借人最多只准拿它借 85 万，且无其它现金，**到点还缺 $90-85=5$ 万**，体现融资流动性风险。第二个数字是要筹的钱；只有为筹钱发生急售折价等成本时，才会转化为额外的经济损失。两种困境可以连在一起发生。

<a id="detail-06"></a>

### LO 06 · 相关性怎样改变集团级判断？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Explain how risk factors can interact with each other and describe challenges in aggregating risk exposures.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=4">GARP 2027 Learning Objectives · PDF 第 4 页</a></p></details>

两业务同日损益的标准差各为 6 万、8 万，正头寸且协方差存在。组合损益方差由 $(X+Y)^2$ 中的交叉乘积给出，$\sigma^2=36+64+96\rho$ 万元平方。平常相关为 −0.5 时组合标准差为 $\sqrt{52}=7.21$ 万；压力期若变为 +0.5，标准差变为 $\sqrt{148}=12.17$ 万。单项风险未变，组合风险已经改写。报价币种、估值时点、是否含现金分配和时间跨度必须先统一，这一步比代入相关系数更早。

再看授信与收担保品。交易对手的还款能力和其交来的抵押物都依赖同一商品价格。坏行情来时，客户更容易违约，同时担保价值下降，形成 wrong-way risk（不利状态下敞口或损失程度同向放大）。普通历史相关矩阵描述平均的线性共变，在这种条件损失问题上还要重估共同坏状态下的实际现金回收。

<a id="beginner-06"></a>

财务部的问题是“两个交易台加在一起，一天的金额损益通常波动多大”。每台的损益都是带正负号的随机金额；中心化后总偏差是两台偏差相加。先把它平方再求平均，就得到 $\sigma_X^2+\sigma_Y^2+2\operatorname{Cov}(X,Y)$；又因协方差等于相关系数乘两个标准差，交叉项是 $2(6)(8)\rho=96\rho$ **万元平方**。只改两台同时亏钱的程度：完全同向时开方得 14 万，零相关时开方得 10 万，完全反向时只剩 2 万。14 万隐含严格同向，10 万则容许部分盈亏对消；它们都不是说明天最多亏多少。

## 合上讲义后

用自己的话写下贷款部门与资金部门对同一资产的担忧。再解释为什么 1.20、8.40 和 58.80 万元都可能出现在风险会议上，以及哪一个数能直接表示平均本金损失。

**依据与边界**　英文 LO 确定考试范围。下列公开资料支持对应概念或事实，例子与讲解为教学自编。[S01](../07_Sources/FRM.md#s01) · [S02](../07_Sources/FRM.md#s02) · [S03](../07_Sources/FRM.md#s03)

[练习](../04_Practice/FRM-01.md) · [解析](../05_Solutions/FRM-01.md) · [分区复习](../03_Review_Handbooks/FRM.md)

<a id="objectives"></a>

## 英文 Learning Objectives

下列顺序号为本库自建。题目中的动词和范围可与[原件页码及完整映射](../00_Start_Here/Scope.md#frm-01)逐项核对。

1. [基础讲解](#lo-01) · [精读 01](#detail-01) · Explain the concept of risk and compare risk management with risk taking.

2. [基础讲解](#lo-02) · [精读 02](#detail-02) · Evaluate, compare, and apply tools and procedures used to measure and manage risk, including quantitative measures, qualitative risk assessment techniques, and enterprise risk management.

3. [基础讲解](#lo-03) · [精读 03](#detail-03) · Differentiate between expected loss and unexpected loss and provide examples of each.

4. [基础讲解](#lo-04) · [精读 04](#detail-04) · Interpret the relationship between risk and reward and explain how conflicts of interest can impact risk management.

5. [基础讲解](#lo-05) · [精读 05](#detail-05) · Describe and differentiate between the key classes of risks, explain how each type of risk can arise, and assess the potential impact of each type of risk on an organization.

6. [基础讲解](#lo-06) · [精读 06](#detail-06) · Explain how risk factors can interact with each other and describe challenges in aggregating risk exposures.

---

上一篇 [B-08 · 把不确定性写成损失分布](../01_Finance_Foundations/08.md)　｜　**下一篇** [FMP-01 · Banks](../02_Core_Readings/FMP-01.md)
