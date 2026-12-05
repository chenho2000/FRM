# VRM-07 · 支付系统出错，损失该记在哪里？

<a id="read-nav"></a>

**官方 Reading [VRM–7]** · Operational Risk · [英文 LO 与出处](#objectives)。分两次阅读时，第二次从[「少有大额损失时怎样判断尾部」](#lo-04)接起。

**读完可做**　把操作事件分解为频率和严重度，区分历史监管计量与标准化方法。

**建议先修**　[FRM-08 · Enterprise Risk Management and Future Trends](../02_Core_Readings/FRM-08.md)、[QA-13 · Simulation and Bootstrapping](../02_Core_Readings/QA-13.md)

第 67 / 70 篇 · [总入口](../README.md) · [教学路线](../00_Start_Here/Route.md)

**分次精读**　[LO 01–03](#detail-01) · [LO 04–06](#detail-04) · [LO 07–10](#detail-07)。每组读完，可以从下一组接着读。

一家银行的支付指令重复执行。汇率未动、借款人也正常还款，银行仍需赔偿。Operational risk（操作风险）来自人员、流程、系统失效或外部事件；Basel 定义含法律风险，排除战略和声誉风险本身。先追踪触发事件，再分开记录直接损失、后续声誉效应及可追回金额。[先修：基本风险](../01_Finance_Foundations/08.md)

<a id="lo-01"></a>

## 以损失事件为单位分类


七类常见事件可用一间分行的故事记住：员工窜改账目属 internal fraud；外部冒领属 external fraud；员工工伤或歧视诉讼属 employment practices and workplace safety；不适当销售给客户属 clients, products and business practices；洪水毁坏机房属 damage to physical assets；服务中断属 business disruption and system failures；重复付款、漏记抵押品属 execution, delivery and process management。一次事件有上游原因和多重后果，建库要用统一事件 ID 防止重复计损。

<a id="lo-02"></a>
<a id="lo-03"></a>

## 从收入代理到标准化资本


历史 basic indicator approach (BIA) 以最近三年为窗，将正年度 gross income 的均值乘 15%，不把非正年份计入分母。旧 standardized approach (TSA) 将业务分八条线，用各自收入乘规定系数，年度汇总后按规则取三年平均。Advanced measurement approach (AMA) 允许经批准的内部模型利用内部／外部损失、情景及控制环境，能反映具体风险，也使银行间结果难以比较。例：历史 BIA 下三年收入 10、−2、14 百万，资本 $=.15(10+14)/2=1.80$ 百万。

改革后的标准化法（题目也称 standardized measurement approach）按利息、服务和金融活动构造 Business Indicator，再按规模分段边际系数计算 Business Indicator Component (BIC)，以 Internal Loss Multiplier (ILM) 调整历史损失经验，$ORC=BIC\times ILM$。若 BIC 为 12 百万且适用 ILM=1.2，ORC 为 14.4 百万。规则允许一定辖区裁量，先看适用文本和题设。统一口径改善可比性，降低模型复杂度，但历史经验和收入仍不能完整捕捉新系统风险。旧法只在相应历史背景下使用。

<a id="lo-04"></a>
<a id="lo-05"></a>
<a id="lo-06"></a>

## 少有大额损失时怎样判断尾部


用 frequency（年度事件次数）和 severity（每次金额）构造 $L=\sum_{i=1}^{N}X_i$。例如抽 $N\sim\mathrm{Poisson}(2)$，再为每次事件抽非负严重度，假设独立且单次均值 3 万，则年度均值为 6 万。每条 Monte Carlo 路径模拟一个年度；若某路径抽到三次损失 1、4、9 万，年总额 14 万。重复很多年度、排序取分位数，极端分位对样本量和尾部假设敏感。次数与严重度可能随共同控制失效一起上升，独立性需单独检验。

报告门槛删去小额事件、迟报、大案丢失、保险净额与毛额混用、不同银行规模及控制环境都改变估计。严重但没有先例的事件可组织业务、IT、法务共同构造“关键供应商中断若干日”的情景，列中断频率、受影响支付笔数、单位赔偿、恢复费用及区间，用历史与外部同类事件挑战。专家共识也会锚定，须跟踪实际事件更新。

<a id="lo-07"></a>
<a id="lo-08"></a>

## 控制是怎样改变损失的


RCSA（风险与控制自评）逐流程标出固有风险、已有控制及残余风险。KRI（关键风险指标）观察双重授权缺失率、对账异常未结天数等先行信号，设置阈值、负责人及升级措施。若差错与加班同步增加，要查交易量这个共同原因；抽查审批轨迹、对比修复前后同类业务量、培训后测试复核流程，才更能支持因果解释。资本可按业务规模、历史损失或风险边际贡献分摊；规模易解释但可能奖惩不准，自报损失单项考核会诱导漏报。资本分摊、赔偿与内部控制整改各有用途。

<a id="lo-09"></a>
<a id="lo-10"></a>

## 厚尾外推与保险


若超过阈值 $u$ 的尾部近似 power law（幂律），$P(X>x\mid X>u)=(u/x)^\alpha$。$\alpha=2$ 时，超过 $2u$ 的条件概率为 1/4。把这 25% 当作所有事件的概率会漏乘 $P(X>u)$。阈值选错或尾样本很少会严重扭曲极端资本。购买操作风险保险后可能少投控制，这是 moral hazard（投保后改变行为）；高风险机构更积极投保，是 adverse selection（签约前信息不对称）。免赔额、共保、承保调查和除外条款分别处理不同问题，赔付上限和延迟仍留残余风险。

<a id="deep-dive"></a>

## 深读一 · 事件分类、资本和年度损失

<a id="detail-01"></a>

### LO 01 · 同样是一天少了 100 万，事件类别怎么判？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Describe the different categories of operational risk and explain how each type of risk can arise.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=22">GARP 2027 Learning Objectives · PDF 第 22 页</a></p></details>

按**损失起因**分类。员工绕过授权取款属内部欺诈；外部盗用客户身份属外部欺诈；劳动安全事故属雇佣与工作场所；不当销售引发赔偿属客户、产品与业务实践；洪水毁坏分行属实物资产损坏；结算系统中断属业务中断与系统故障；录错结算账号则属执行、交付与流程管理。若系统故障导致交易无法平仓，市场变动虽放大损失，根源仍需追查系统；定义边界后避免在多个资本库重复记录。

<a id="beginner-01"></a>

出纳故意改收款账号与员工无意重复导入付款文件，都可能让同样 100 万离开银行。前一种要调查权限滥用、利益流向，后一种要查重复指令能否被系统拦截；若实际是外部人冒用客户身份，则还应追查身份验证。假设后来追回 70 万，可分开记一次 100 万毛损失与 70 万追回，最后算净损失 30 万。若用各部门的 100 万报损相加，或把曾追回的 70 万也当成另一笔损失，会扭曲事件频率及严重度。

<a id="detail-02"></a>

### LO 02 · 三种历史资本法的风险敏感度为何不同？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Compare the basic indicator approach, the standardized approach, and the advanced measurement approach for calculating operational risk regulatory capital.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=22">GARP 2027 Learning Objectives · PDF 第 22 页</a></p></details>

旧 BIA 用正年度总收入作规模代理，若过去三年为 8、0、12 百万，正值均值为 10，乘 15% 得 1.5 百万。旧 TSA 把业务分线，各用相应系数乘收入，按适用的年度聚合规则处理负值；相同总收入也可能因业务结构不同而产生不同资本。AMA 允许经认可的内部方法，整合内部和外部损失、情景和控制环境；相同业务的模型假设不同又造成跨行比较困难。这三种是历史对照，须先看题目指定的框架版本。

为隔离业务结构差异，作一份三年均相同、只有两条业务线有正收入的历史题。每年线 A 收入 8 百万、题定系数 12%，线 B 收入 2 百万、系数 18%，则年度合计 $8(.12)+2(.18)=1.32$ 百万，三年平均仍为 1.32。相同正收入合计 10 百万时，BIA 给 1.50 百万。旧 TSA 在这个例子里对两条线的风险权重作了区分；收入低并不能单独证明操作控制更强。

<a id="detail-03"></a>

### LO 03 · 商业指标跨过分档门槛，较高系数对哪一段生效？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Describe the standardized measurement approach and explain the reasons for its introduction by the Basel Committee.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=22">GARP 2027 Learning Objectives · PDF 第 22 页</a></p></details>

改革后的标准化方法将利息、服务、金融活动折为 Business Indicator (BI)，经**分段边际系数**得 BIC，再结合适用的内部损失乘数 ILM。举例用欧元十亿作单位，BI=1.2，首个 1 按 12%，其后 .2 按 15%，BIC=$1(.12)+.2(.15)=.15$ 十亿。题设 ILM=1.1 时 ORC=.165 十亿。给全部 1.2 一次乘 15% 会在门槛上制造跳变。改革追求可比性并引入损失经验，仍需核对所用年份与辖区对 ILM 的裁量。[Basel OPE25](https://www.bis.org/committees/bcbs/basel-framework/standard/ope?allChapters=true)

<a id="beginner-03"></a>

先看接近门槛的最后一小笔。按题设，BI 从 1.00 增至 1.01 十亿欧元，即新增加 1,000 万欧元业务指标；原来的第一档 BIC 保持 1.2 亿欧元，新增 BIC 为 $1000(.15)=150$ 万欧元。保持 ILM 为 1.1，则新增资本要求是 165 万欧元。把较高系数用于全部存量会把跨线前的旧业务也重复调高。BIC 是按业务规模估的基础量，ILM 才是把题定的损失经验带入最终资本的乘数。

<a id="detail-04"></a>

### LO 04 · 频率和严重度各自模拟后怎样形成年度损失？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Explain how a loss distribution is derived from an appropriate loss frequency distribution and loss severity distribution using Monte Carlo simulation.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=22">GARP 2027 Learning Objectives · PDF 第 22 页</a></p></details>

设一年事件数 $N\sim Poisson(2)$，每次损失 $X$ 取 1 万或 5 万，概率分别 .75 和 .25。一次模拟先抽 $N$，再独立抽 $N$ 个 $X$ 相加；若 $N=0$，本年总损失固定为零。重复很多年取年损失分位。解析校验在独立同分布、频率与严重度相互独立时 $E[L]=E[N]E[X]=4$ 万，$\mathrm{Var}(L)=2E[X^2]=14$ 万元平方。若系统事故同时推高事件频率与单笔严重度，必须模拟共同状态。

在 $N=n$ 已知时，$E[L\mid N=n]=nE[X]$，$\operatorname{Var}(L\mid N=n)=n\operatorname{Var}(X)$。全方差给 $E[N]\operatorname{Var}(X)+\operatorname{Var}(N)E[X]^2$。本例 $E[X]=2$ 万、$E[X^2]=7$ 万元平方，单次方差 3；Poisson 次数的均值与方差均为 2，年度方差于是为 $2(3)+2(2^2)=14$。若只加第一项就等于漏掉“这一年比平常多出险几次”的风险。

## 深读二 · 样本、控制、分配与保险

<a id="detail-05"></a>

### LO 05 · 报损门槛和重复记录怎样同时扭曲数据？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Describe the common data issues that can introduce inaccuracies and biases in the estimation of loss frequency and severity distributions.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=22">GARP 2027 Learning Objectives · PDF 第 22 页</a></p></details>

仅登记超过 1 万的事件，会使次数偏低，登记样本的平均单笔损失偏高；用这两项直接推知全行年度分布没有可靠的抵消关系。一个网络事故若按各笔客户赔付重复登记，又可能人为提高频率、压低合并严重度。核对事件发生与入账日期、通胀与汇率、合并口径、保险追偿和收集门槛；外部大额案件还常有选择性报道。定义不一致应先建立对照或建截断模型。

假设三笔真实损失为 0.2、0.4、2.4 万，完整台账的次数是 3，均额 1.0 万，总额 3.0 万；只登记超过 1 万的事件后，次数变成 1、均额变成 2.4 万、总额 2.4 万。输入看似只漏小案，若再拿这个严重度样本拟合全分布，就会把被筛选的“大案条件分布”错用于所有事件。

<a id="detail-06"></a>

### LO 06 · 历史上没发生过，怎样给重大事故估损？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Describe how to use scenario analysis in instances when data are scarce.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=22">GARP 2027 Learning Objectives · PDF 第 22 页</a></p></details>

以双数据中心同时受区域停电影响为例，先界定触发条件与控制失效组合，由业务人员估算停机小时、每小时未完成交易、客户赔付和恢复成本，再由独立团队质疑冗余切换速度。分别给损失区间和发生频率区间，附上外部同类事件或演练证据，记录极端分支。情景若已被历史库包含，挑战后再决定是否合并，以免同一损失出现两次。专家共识也可能共有盲区，需保留分歧和后续验证计划。

假设演练显示停机 6 小时、每小时 40 笔业务受阻，每笔平均补偿 200 元，另有一次性恢复费 3 万元，则单次损失约为 $6(40)(200)+30000=78{,}000$ 元。若停机延长而恢复费仍只付一次，应只增加随小时变化的部分。这个金额是给定事故已发生时的严重度，年度风险还需要独立评估发生频率。

<a id="detail-07"></a>

### LO 07 · 如何判断 KRI 的上升是不是事故的原因？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Describe how to identify causal relationships and how to use Risk and Control Self-Assessment (RCSA), Key Risk Indicators (KRIs), and education to understand and manage operational risks.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=22">GARP 2027 Learning Objectives · PDF 第 22 页</a></p></details>

先沿流程标出“人员不足 → 未复核操作 → 错付”的可检验链条。RCSA 由业务识别固有风险、关键控制及剩余风险；KRI 可用“未按时复核笔数 / 应复核笔数”，避免业务增长本身抬高分子。将该比率与随后错误率、流程变更和独立样本复核配对观察；同时上升也可能来自共同的业务高峰。设置门槛、升级责任人、培训与整改期限，再复测培训后的控制有效性。

<a id="beginner-07"></a>

一个月交易 1,000 笔、10 笔未及时复核；次月交易 2,000 笔、20 笔未复核。绝对数翻倍，需要更多处置资源，但未及时复核率都为 1%，单凭这两行数据不能断言培训失效。若同类交易量仍为 2,000 笔而培训后降到 6 笔，KRI 降为 0.30%。再抽查流程和随后错付，排除简单业务占比上升等原因，才有证据判断控制改善。

<a id="detail-08"></a>

### LO 08 · 如何分摊资本而不鼓励业务线隐瞒事故？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Describe the allocation of operational risk capital to business units.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=22">GARP 2027 Learning Objectives · PDF 第 22 页</a></p></details>

若集团需分配 20 百万内部资本，按交易量分摊简明，却不识别控制质量；纯按已报损失分摊则可能奖励少报。将集团模型中的规模、严重度与共同事件的边际贡献 分配到业务线，另用独立验证的控制缺陷调节；如按已确定权重 60% 和 40% 分配，则为 12 和 8 百万，两者必须与总额对账。风险所有者、共享基础设施及重复记账的处理要公开，监督数据完整性。

假设 20 百万资本中各业务独有风险分别分到 10 和 6，另有支付平台共同风险 4。若共同部分按交易量 3:1 划分，合计变成 13 和 7 百万。将同一平台的 4 百万在每条线都全额入账会报出 14 和 10，多出 4 百万。分配前须先明确需要分摊的是同一集团模型给出的总额。

<a id="detail-09"></a>

### LO 09 · 厚尾幂律怎样用于超额损失估计？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Explain how to use the power law to measure operational risk.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=22">GARP 2027 Learning Objectives · PDF 第 22 页</a></p></details>

仅在阈值 $u$ 以上拟合 $P(X>x\mid X>u)=(u/x)^\alpha$。若单笔超过 1 百万元的比例 2%，$\alpha=1.5$，单笔超过 4 百万元的无条件概率为 $.02(1/4)^{1.5}=0.25\%$。这是**单笔**概率，换年度最大损失还要接频率模型。若 $\alpha\le2$，理想 Pareto 尾的方差不存在；少数巨大案例会主导估计。应比较不同阈值下结果，不宜把指数当作普适常数。

若为比较而固定一年正好有 100 次互相独立的事件，则至少有一笔超过 4 百万的概率为 $1-(1-.0025)^{100}=22.14\%$。这是**全年最大一笔**超过阈值的概率；全年累计损失超过 4 百万还可以由多笔较小事件组成。若全年次数随机，先对给定次数计算，再按次数分布平均。

<a id="detail-10"></a>

### LO 10 · 承保前和承保后的激励问题，分别如何控制？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Explain how the moral hazard and adverse selection problems faced by insurance companies relate to insurance against operational risk.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=22">GARP 2027 Learning Objectives · PDF 第 22 页</a></p></details>

保险人无法充分观察防火或系统控制能力时，高风险机构更愿按统一保费投保，形成 adverse selection。核保、检查控制和经验费率用于改善事前信息。投保后机构可能减少防护支出或把可避免费用转成赔款，属于 moral hazard；免赔额、共保和持续控制条款可维持激励。将风险转给保险公司会增加保单除外条款、争议和赔付时滞，资本和现金计划仍应考虑自留部分。

<a id="beginner-10"></a>

两家银行每次事故都损失 100 万元。一家事故概率为 1%，另一家为 5%，保险公司暂时分不出，统一收 3 万元、赔付全额且不计费用。期望赔付为 1 万与 5 万，较高风险的银行在同一价格下更有购买动力，这发生在签约前。另设某家已投保银行可以选是否花钱维持双重授权；若免赔额为 20 万，发生事故时前 20 万仍由自己承担，会比全额赔付时更有保持控制的动力。这是同一家银行签约后的行为变化。

## 合上讲义后

从付款错误举例，分别说明事件种类、损失金额口径、次数、严重度、控制与资本代理指标，检验这些词是否回答相同的问题。

[本章练习](../04_Practice/VRM-07.md) · [本区来源与核验边界](../07_Sources/VRM.md)

<a id="objectives"></a>

## 英文 Learning Objectives

下列顺序号为本库自建。题目中的动词和范围可与[原件页码及完整映射](../00_Start_Here/Scope.md#vrm-07)逐项核对。

1. [基础讲解](#lo-01) · [精读 01](#detail-01) · Describe the different categories of operational risk and explain how each type of risk can arise.

2. [基础讲解](#lo-02) · [精读 02](#detail-02) · Compare the basic indicator approach, the standardized approach, and the advanced measurement approach for calculating operational risk regulatory capital.

3. [基础讲解](#lo-03) · [精读 03](#detail-03) · Describe the standardized measurement approach and explain the reasons for its introduction by the Basel Committee.

4. [基础讲解](#lo-04) · [精读 04](#detail-04) · Explain how a loss distribution is derived from an appropriate loss frequency distribution and loss severity distribution using Monte Carlo simulation.

5. [基础讲解](#lo-05) · [精读 05](#detail-05) · Describe the common data issues that can introduce inaccuracies and biases in the estimation of loss frequency and severity distributions.

6. [基础讲解](#lo-06) · [精读 06](#detail-06) · Describe how to use scenario analysis in instances when data are scarce.

7. [基础讲解](#lo-07) · [精读 07](#detail-07) · Describe how to identify causal relationships and how to use Risk and Control Self-Assessment (RCSA), Key Risk Indicators (KRIs), and education to understand and manage operational risks.

8. [基础讲解](#lo-08) · [精读 08](#detail-08) · Describe the allocation of operational risk capital to business units.

9. [基础讲解](#lo-09) · [精读 09](#detail-09) · Explain how to use the power law to measure operational risk.

10. [基础讲解](#lo-10) · [精读 10](#detail-10) · Explain how the moral hazard and adverse selection problems faced by insurance companies relate to insurance against operational risk.

---

上一篇 [VRM-06 · Measuring Credit Risk](../02_Core_Readings/VRM-06.md)　｜　**下一篇** [VRM-08 · Stress Testing](../02_Core_Readings/VRM-08.md)
