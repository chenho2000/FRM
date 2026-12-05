# FRM-07｜同集团敞口为什么加不出来

<a id="read-nav"></a>

**官方 Reading [FRM–7]** · Principles for Effective Data Aggregation and Risk Reporting · [英文 LO 与出处](#objectives)

**建议先修**　[FRM-03 · The Governance of Risk Management](../02_Core_Readings/FRM-03.md)

第 16 / 70 篇 · [总入口](../README.md) · [教学路线](../00_Start_Here/Route.md)

**分次精读**　[LO 01–04](#detail-01)。每组读完，可以从下一组接着读。

**相关讲义**　[企业治理](FRM-03.md)、[风险与期限](FRM-01.md)。

**读完可做**　从原始数据重建一笔集团敞口，按 BCBS 239 诊断治理、聚合和报告问题。

<a id="lo-01"></a>

### 从危机会议倒推所需数据

周五下午，某企业集团被下调信用评级。董事会要在一小时内知道银行还能否继续放款。信贷系统显示贷款 80 万美元，交易系统显示某子公司的正市值 50 万欧元。若确认两家公司属同一集团、估值同日、该笔衍生品确有正敞口，汇率为 1.20 美元/欧元，示意性的未抵押毛敞口为 $80+50(1.20)=140$ 万美元。若交易系统不能映射子公司，报告可能只有 80 万，相对正确毛额低报 $(140-80)/140=42.86\%$。额度使用、业务定价、过度集中与应急行动都会改变。

Risk data aggregation（风险数据聚合）是为风险目的定义、采集、加工与汇总数据，生成能用于决策的风险信息。这 140 万描述同一口径的当前毛额。贷款余额与衍生品当前正市值可以用于此题；若问监管违约敞口，还需考虑未来潜在敞口等特定调整。能回到每笔合同，才知道两张看似冲突的表是否回答同一问题。

<a id="lo-02"></a>

### 从异常数字追到根因

常见障碍包括并购遗留系统的客户编码不同、不同部门以合同名义本金和净市值都称「敞口」、时区和估值日不一致、表格手工改数以及缺少历史映射。Missing、stale、duplicate 分别是缺失、陈旧和重复，需要不同措施。检查关键记录的唯一性、集团层级生效日期、系统对账差异、汇率源和时间戳；再区分「真为零」「数据缺失」「本次无法计算」。漏一笔集中贷款能使限额假绿；重复两条抵押品记录会虚报保障。只提高报表刷新频率会更快传播同一个错误。

<a id="lo-03"></a>

### 谁对数据质量负责

危机后 Basel Committee 发布 BCBS 239。它把风险数据问题视为治理问题。董事会监督方向与关键缺口，管理层对执行负责，业务/数据责任人维护定义、质量和整改，风险及独立验证职能能挑战计算，内审评价体系。重大并购、系统迁移或新产品上线时应评估聚合能力；外包系统仍须纳入标准和控制。制定可衡量的时间要求、准确性阈值、例外渠道、保密权限与灾备演练。面向国际银行的监管原则在其他机构也可用于学习，实际适用范围看监管要求。

<a id="lo-04"></a>

### 一条数字怎样安全地走到决策者面前

BCBS 239 的 14 条原则可按工作阶段记忆。第 1–2 条是治理、数据架构和 IT 基础；第 3–6 条要求聚合准确与完整性（accuracy and integrity）、覆盖完整（completeness）、及时（timeliness）、可适应临时查询（adaptability）；第 7–11 条要求报告准确、全面、清楚有用、频率恰当并分发给适当对象；第 12–14 条涉及主管机关审查、补救行动与跨境监管合作。两处「完整」分别回答「关键数据被正确保留了吗」与「所有重大敞口都在范围内吗」。

具体架构可为客户、合同、交易和货币维护统一主数据，记录从源系统到展示金额的 data lineage（数据沿袭，即转换步骤和口径的记录）。允许从集团总额下钻到交易，并与财务账对账。报告标出日期、币种、毛净口径、限额、压力情景、异常与责任人。危机需更快更新，若当天抵押品数据未齐，应披露已覆盖比例和可能影响，让授权者决定是否先采用保守上界。把个人数据或交易细节广发给无权限人员会造成新的控制问题。

<a id="deep-dive"></a>

## 逐项精读

<a id="detail-01"></a>

### LO 01 · 数据聚合改善的是哪一个贷款决定？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Explain the potential benefits of having effective risk data aggregation and reporting.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=6">GARP 2027 Learning Objectives · PDF 第 6 页</a></p></details>

总部给某集团无抵押敞口限额 150 万。巴黎分行报 90 万、纽约报 50 万，均为同日同币种的已用额度；客户现在要再借 20 万。若两家实际上属于相同最终母公司，新增后为 160，超过集团限额 10。若一个系统按交易对手法律实体、另一个按销售客户名汇总，就可能每家都显示有余额。完善集团归属后，仍需保留原始法律实体键：集团集中度可以相加，法律实体间是否能抵消须另行判定。

因此好的聚合产生两种可观察的收益：在新交易批准前发现超限；在传出降级消息的当日能迅速找出相关持仓，回到每笔合同核实币种、抵押和期限。若需求是明日现金，报表还要分到期日；只有“集团总共 140 万”无法告诉资金部如何付明天的款项。

<a id="beginner-01"></a>

将“限额”想成银行对这个客户集团愿意放在外面的最大金额。收到申请时，先从上限 150 万减去巴黎和纽约已经用掉的 $90+50=140$ 万，剩 10 万，故 20 万申请须缩小或升级。若把这笔申请的最终母公司改为另一个没有任何已用额度、同样获批 150 万上限的集团，而其他条件相同，那么仅就这条集中度限额，它尚有空间。客户信用仍须单独审查。这说明汇总数据改变的是银行能否识别「还剩多少可分给同一风险来源」，不能用集团名下的其他公司资产保证某一笔贷款会偿还。

<a id="detail-02"></a>

### LO 02 · 一张表为何可以加对，却把风险报错？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Explain challenges to the implementation of a strong risk data aggregation and reporting process and the potential impacts of using poor-quality data.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=6">GARP 2027 Learning Objectives · PDF 第 6 页</a></p></details>

系统 A 每晚取账面本金，系统 B 在盘中取衍生品市值；两者以“金额”同名传入仓库。若中途又把负市值转成绝对值，相同金额字段可能混了本金、市值、流入、流出四种对象。先确定指标定义、估值时点、币种和净额边界，再比较来源记录条数、金额控制总数和异常清单。仅从总数反推准确性会漏掉刚好相抵的两处错误。

例如两笔应收分别为 7 和 3，错误分配成 5 和 5 后全行仍合计 10，但对客户限额的影响不同。检查需要穿透到交易、实体和风险维度。若某台账未到，应把“缺失、上次更新时间和可能影响”一并送出；临时以零补空值会把不确定信息伪装成没有风险。[数据质量与原则](../07_Sources/FRM.md#s03)

<a id="beginner-02"></a>

让原例两户客户各有 6 万授信上限。记录正确时，客户甲 7 万超过了 1 万，客户乙 3 万尚有 3 万余量。若两户均被错记为 5 万，报表显示双方各剩 1 万，全行合计却一直是 10 万。只复核总额的财务人员看不见错误，下单前依赖客户限额的风控人员却会错误放行。要同时比对总额和“这笔金额究竟属于哪个客户”，两套检查拦截的错误不同。

<a id="detail-03"></a>

### LO 03 · 为什么数据所有者、系统所有者和复核者应分别明示？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Describe key governance principles related to risk data aggregation and risk reporting.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=6">GARP 2027 Learning Objectives · PDF 第 6 页</a></p></details>

董事会和高管需要明确对聚合能力的预期、投入及升级机制；业务数据所有者决定字段代表何种经济事实并负责纠正源头；技术部门维护版本、权限和恢复能力；独立人员核对定义、样本与报告能否重现。假定更改集团母公司映射的代码，控制应保留业务批准人与生效日，测试变更前后暴露，并能解释历史报表是否按当时或最新结构重述。

若错误由业务端录入，简单给 IT 下工单而无人决定正确分类，会不断生成技术上正确、经济上错误的报表。反过来，业务独自更改集团映射和批准自己的限额例外，也缺少独立控制。评估治理题时，应能为每个关键定义、每次变更和每项整改指定一名可追问的责任人。

若客户在 7 月并入另一集团，有两个合理问题。要复现 6 月董事会当时收到的报表，应使用 6 月生效的归属；要评估今天集团在旧业务上的集中度，应把尚存头寸按今天的结构汇总。前者用于事后问责，后者用于当期授信。在数据中保存业务生效日、处理日和变更责任人，才能同时给出两种答案并解释差异。

<a id="detail-04"></a>

### LO 04 · 什么样的架构能同时满足日常报告和突发问题？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Describe characteristics of effective data architecture, IT infrastructure, and risk-reporting practices.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=6">GARP 2027 Learning Objectives · PDF 第 6 页</a></p></details>

从结果逆推数据链。董事会希望知道压力时哪个国家和行业的一组客户占用了未来一周最多现金，需要同时保存交易 ID、法人、最终集团、地区、行业、币种、到期日、冲击情景与可动用抵押。只存每日集团净额的仓库无法事后恢复所有这些交叉维度。需有共同分类、标识、时间戳、数据血缘，以及检查重复和缺失的控制，方能快速切换视图。

报表面向的决策决定分辨率：董事会看集中度、越限、趋势和须批动作，执行团队则要能取得组成这一数字的合同明细。危机期间对波动快的敞口提高频率，同时明确暂估值的覆盖率、下一次修订时点和授权收件人。把所有原始交易无差别发给所有人，反而增加误读和保密风险。[BCBS 239](../07_Sources/FRM.md#s03)

假设交易截止后应收四个业务台的报表，已有三台报损 5 万元，最后一台未到。“已报台亏损合计 5 万”是已知事实，“全行只亏 5 万”还没有依据。若明天才有决策，可以等待补齐；若今天就须调配现金，可先报三台的金额、未到的是哪台、最大疑点及何时更新。台数覆盖 75% 也不代表风险金额覆盖 75%，应查缺失台的敞口规模。

## 合上讲义后

对一份突然下降的敞口报告，先设计一个检查缺失的办法，再设计一个检查真实风险是否下降的办法。解释为何更短的生成时间不能自动提高报告质量。

**依据与边界**　英文 LO 确定考试范围。下列公开资料支持对应概念或事实，例子与讲解为教学自编。[S03](../07_Sources/FRM.md#s03)

[练习](../04_Practice/FRM-07.md) · [解析](../05_Solutions/FRM-07.md) · [分区复习](../03_Review_Handbooks/FRM.md)

<a id="objectives"></a>

## 英文 Learning Objectives

下列顺序号为本库自建。题目中的动词和范围可与[原件页码及完整映射](../00_Start_Here/Scope.md#frm-07)逐项核对。

1. [基础讲解](#lo-01) · [精读 01](#detail-01) · Explain the potential benefits of having effective risk data aggregation and reporting.

2. [基础讲解](#lo-02) · [精读 02](#detail-02) · Explain challenges to the implementation of a strong risk data aggregation and reporting process and the potential impacts of using poor-quality data.

3. [基础讲解](#lo-03) · [精读 03](#detail-03) · Describe key governance principles related to risk data aggregation and risk reporting.

4. [基础讲解](#lo-04) · [精读 04](#detail-04) · Describe characteristics of effective data architecture, IT infrastructure, and risk-reporting practices.

---

上一篇 [FRM-04 · Credit Risk Transfer Mechanisms](../02_Core_Readings/FRM-04.md)　｜　**下一篇** [FRM-08 · Enterprise Risk Management and Future Trends](../02_Core_Readings/FRM-08.md)
