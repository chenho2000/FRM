# VRM-08 · 把“若坏事同时发生”写成可决策的报告

<a id="read-nav"></a>

**官方 Reading [VRM–8]** · Stress Testing · [英文 LO 与出处](#objectives)。分两次阅读时，第二次从[「正推与反推」](#lo-04)接起。

**读完可做**　构造可执行的压力与反向压力情景，并说明治理、审查及模型验证的责任。

**建议先修**　[VRM-01 · Measures of Financial Risk](../02_Core_Readings/VRM-01.md)、[FRM-08 · Enterprise Risk Management and Future Trends](../02_Core_Readings/FRM-08.md)、[VRM-07 · Operational Risk](../02_Core_Readings/VRM-07.md)

第 68 / 70 篇 · [总入口](../README.md) · [教学路线](../00_Start_Here/Route.md)

**分次精读**　[LO 01–04](#detail-01) · [LO 05–08](#detail-05)。每组读完，可以从下一组接着读。

银行持有商业地产贷款，又靠短期批发融资。风控想知道楼价下跌、租户失业和融资利差扩大同时发生后，股东资本及现金是否够用。[先修：市场尾部](VRM-01.md) · [信用损失](VRM-06.md)

<a id="lo-01"></a>
<a id="lo-02"></a>
<a id="lo-03"></a>

## 压一个场景与估一个分位数


Stress testing（压力测试）把严重且可信的条件写成一组联动路径，再重估损失、资本与现金。补足 VaR 只描述选定分布和持有期的局限。全行测试在统一日期和宏观路径下汇总各部门，协调同一房价变化对信用、抵押品、融资保证金的作用，扣除重复损失，检查反馈回路。各台账分别挑最坏损失后相加未必是可同时发生的场景。

Stressed VaR 和 stressed ES 仍是分位数与尾均值，但基于有代表性的压力历史期或相应压力校准。普通值常用当前或近期数据；应固定当下持仓、持有期、置信度和定价口径后比较。例如零均值线性组合的日金额波动从 1 万变为 3 万，正态 99% VaR 从 2.326 万到 6.979 万，ES 从 $\phi(z_{.99})/.01$ 万升至其三倍，即 7.996 万。压力历史样本可能短，旧危机与今天暴露未必匹配，ES 尤其受极少数尾部数据影响。单一“楼价跌三成”情景本身没有 99% 的含义。

<a id="lo-04"></a>
<a id="lo-05"></a>

## 正推与反推


设计先定目的、期限和资产负债表口径，再把历史事件或假设衰退转成房价、违约、利差、提款速度的路径。让经济假设相互一致，说明固定／动态资产负债表、资本行动与流动性回馈；在极端区间验证外推并做敏感度变动。Reverse stress test（反向压力测试）先给不可接受结果，再找足以触发它的组合。例：当前资本 12 百万、固定风险加权资产 100 百万，最低内部比率 8%，假设没有收入、税或资产变化，超过 4 百万净亏损即跌破内部门槛。设信贷损失 3 百万，所需额外交易亏损严格大于 1 百万。反推给出脆弱点，未给发生概率。

美联储的银行监管压力测试使用假设宏观压力路径预测资本表现，评估银行在持续履约和服务客户时的损失吸收能力，并将结果用于资本框架。这是情景检验，不能把监管假设当作宏观预测。

<a id="lo-06"></a>
<a id="lo-07"></a>
<a id="lo-08"></a>

## 谁负责提出异议


董事会确定目标、风险偏好和对结果的使用，质询是否遗漏战略性集中敞口；高级管理层落实资源、跨部门数据、方法与行动计划；独立验证检验模型适用性、数据、假设与敏感度；内部审计评估整个治理和控制是否按政策运作。编制模型的人对同一模型的自查不足以取代独立挑战。政策写明覆盖范围、审批、例外、升级、数据版本及复算要求。未来缓释动作要说明执行时间、市场承接能力和决策授权。

Basel 原则可按一次完整演练记忆：目标明确；治理清晰；结果真正参与经营；覆盖重大风险且压力足够重；匹配人员和资源；数据可靠、可汇总；模型和方法符合用途；定期受质询与复核；在组织内部及与相关外部方沟通结果。报告同时给出可采取的行动及执行限制。例如抵押品价格已跌时再假设能按原价快速变现，会使压力后的流动性看起来过好。

<a id="deep-dive"></a>

## 深读一 · 把场景映射到损失与现金

<a id="detail-01"></a>

### LO 01 · 已有回测表现不错的 VaR，为什么还要演练压力？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Describe the rationale for the use of stress testing as a risk management tool.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=22">GARP 2027 Learning Objectives · PDF 第 22 页</a></p></details>

回测回答模型过去低估尾部的频率；压力测试问的是“若本行最依赖的融资市场突然关闭，能撑过几天”。后者可以把历史上未同时出现的利差跳升、抵押品折扣扩大和提款纳入同一路径。将损失、现金缺口、首次越限时间及可行动作同时呈报，才能在事前调整仓位与备用流动性。把压力情景当最佳预测会掩盖其专门用于暴露弱点的目的。

例如今天可用现金 9 百万，市场关闭后每天须净付 3 百万且不能再借，到第三日末恰好用完，第四天将有付款缺口。即使账面尚有价值充足的长期资产，也要考察何时卖出、何时到账。压力测试据此可确定动用备用融资的日期，而仅把情况报告成“损失若干”无法回答执行时间。

<a id="detail-02"></a>

### LO 02 · 各部门单独的压力结果能直接相加吗？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Describe the relationship between stress testing and other risk measures, particularly in enterprise-wide stress testing.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=22">GARP 2027 Learning Objectives · PDF 第 22 页</a></p></details>

同一个衰退下，信用部门下调评级、交易部门计债价下跌、资金部门提高质押折扣。先用统一时点与宏观路径映射至各账簿，核对未实现价格损失与最终违约损失是否重复，再综合利润、资本和现金三条账。VaR 与 ES 衡量带概率的分布，压力测试能说明损失机制；二者可互相挑战。把各部门采用不同利率方向的最坏情景直接相加只给出一个未必自洽的上界。

同一抵押品价格从 100 降至 80，原有借款为 70，贷款人现只愿按抵押品价值的 75% 放款。允许借款降为 60，需偿还的 10 是现金需求；资产重估的 20 是价值损失。若将两项都记作资本损失 30，就把归还借款同时减少现金及负债的动作错记成额外费用。

<a id="detail-03"></a>

### LO 03 · 选压力窗口，对 VaR 与 ES 各改变了什么？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Describe stressed VaR and stressed ES, including their advantages and disadvantages, and compare the process of determining stressed VaR and ES to that of traditional VaR and ES.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=22">GARP 2027 Learning Objectives · PDF 第 22 页</a></p></details>

同一今日头寸，分别用常态样本和预定危机窗口的**联合**冲击重放或校准。假设各 20 个等权日，常态最坏和次坏为 7、4 万，压力期为 30、8 万，其余都小于相应次坏值。按左分位，95% VaR 由 4 变 8，最坏一个样本的 ES 由 7 变 30。stressed ES 比阈值更能反映最大亏损，但小窗口估计尤其不稳，且不同危机未必冲击同一产品。窗口的选取与复核应与组合的物质风险关联。

<a id="beginner-03"></a>

20 天里每个样本占 5%，所以升序的第 19 个已经累计覆盖 95%，第 20 个独自构成最差的 5%。若压力窗口中把那笔 30 万修订为 60 万而其余冲击不动，压力 VaR 仍是第 19 项的 8 万，压力 ES 则翻倍。这时最坏日恰等于 ES，来自一日等于全部尾部质量的特殊样本大小；若改为 100 个等权观测日，95% ES 一般需平均五个损失。

<a id="detail-04"></a>

### LO 04 · 场景参数为什么需要一个路径而非一个终点？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Explain key considerations and challenges related to developing stress testing scenarios and building stress testing models.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=22">GARP 2027 Learning Objectives · PDF 第 22 页</a></p></details>

银行若在第二周因抵押品折扣上升而资金耗尽，第三个月价格恢复也不能挽回缺口。建立“冲击 → 风险因子 → 合约现金流 → 资本/流动性”的时间链；指明存量表固定还是会缩减，哪些价格下跌会触发追保或客户提款。对难以观测的尾部敏感度给多个假设，检查宏观量之间矛盾、估值外推和管理动作能否在压力情境实际成交。

两条路径都从 100 出发，月末都回到 100；A 月中只跌到 96，B 一度跌到 70。若有条款要求价格低于 80 时补缴 12 万，只有 B 在月中触发这笔现金付款。仅比较月末估值可能判断两者都无损失，但备用资金不足会迫使交易在恢复前被平仓。

## 深读二 · 从失败门槛倒推并验证治理

<a id="detail-05"></a>

### LO 05 · 如何从失败门槛反推压力？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Describe reverse stress testing and describe an example of regulatory stress testing.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=22">GARP 2027 Learning Objectives · PDF 第 22 页</a></p></details>

若高质量流动资产可动用 18 百万，五日已承诺现金支出 10 百万，存款外流 $x$ 并伴随每 1 百万外流带来 .25 百万额外追保，模型下可用余量为 $18-10-1.25x$。严格发生短缺需 $x>8/1.25=6.4$ 百万。逆推得到可破坏计划的组合，之后再评估它是否可信。监管例包括美联储统一假设宏观压力路径并评价银行资本变化；银行自身仍需为独有风险设计情景，监管场景不代表对未来的概率预报。

<a id="beginner-05"></a>

正着各算一次可检查不等号。提款 6 百万会额外触发 $6(.25)=1.5$ 百万追保，五日后余款 $18-10-6-1.5=.5$ 百万；提款 7 百万时，余款为 $18-10-7-1.75=-.75$ 百万，尚缺 75 万。若恰好提款 6.4 百万，余额为零，支付刚好完成，却没有为第六天留缓冲。若银行规定“至少保留 1 百万余额”，失败条件应改为余款小于 1 百万，提款阈值降至 5.6 百万。

<a id="detail-06"></a>

### LO 06 · 同一个过于乐观的假设，谁提出、谁挑战、谁追责？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Describe the responsibilities of the board of directors, senior management, and the internal audit function in stress testing governance.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=22">GARP 2027 Learning Objectives · PDF 第 22 页</a></p></details>

假设资产负债管理团队称两周内可卖出全部长期债。高级管理层组织交易台检验深度、资金部门列现金到账日、风险部门质疑折价，并将无法执行的方案剔除。董事会监督目标和风险偏好，追问若缓释动作失败会怎样，并要求决策记录；内部审计独立检查整个制度和控制是否实际运行。内部审计不应被安排设计原模型后再以相同身份验证它。

<a id="beginner-06"></a>

开会时可以分两问。“在成交量只能维持平时一半的条件下，两周卖出是否可行？”是对具体出售模型和市场输入的挑战，独立验证者应查成交与折价数据。“上次已提出这个质疑，为何本次报告仍未告诉董事会？”问的是治理是否按程序运作，内部审计应检查会议记录、审批和升级轨迹。董事会据结果决定可承受的风险，高管再把决定落实为额度、人员与执行日期。

<a id="detail-07"></a>

### LO 07 · 政策、程序、验证与独立复核分别留下什么证据？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Describe the role of policies and procedures, validation, and independent review in stress testing governance.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=22">GARP 2027 Learning Objectives · PDF 第 22 页</a></p></details>

政策定义哪些风险必须覆盖、谁批准与升级；程序落实基准数据日、版本、重估顺序和责任分工。验证可以用极端输入、简单替代模型与历史事件检查输出是否符合经济逻辑。独立复核还要问为何挑这些场景、谁从较低损失结果中受益、争议怎样解决。一个所有公式都能完美复算的模型，如果完全漏掉融资渠道，依然会给董事会错误的行动依据。

以假定日出售 15% 债券库存为例，模型验证可将 15% 改为 5%，复算资金短缺日并对照压力期成交量。独立复核还应查是谁批准 15%、反对意见有没有升级、董事会何时看到替代结果。前者检验输出对假设是否稳健，后者检验不便于业务扩张的结论能否真正进入决策。

<a id="detail-08"></a>

### LO 08 · 怎样把 Basel 的九项原则落实到一次演练？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Describe the Basel stress testing principles for banks regarding the implementation of stress testing.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=22">GARP 2027 Learning Objectives · PDF 第 22 页</a></p></details>

筹备时明确目的、决策使用方式和治理归属；设计时证明已覆盖重大风险且压力足够，安排足量人员与技术；执行时确保数据质量、及时性和汇总能力，按用途选择模型；报告时安排独立挑战及定期复核，并在组织内外按职责沟通结果。这串行动涵盖目标、治理、实际使用、风险覆盖与严厉程度、资源、数据、方法、挑战与沟通九项。检验交付物是否真的改变限额或流动性预案，比只检查有无压力测试报告更能验证落地。[Basel RMA30](https://www.bis.org/committees/bcbs/basel-consolidated-guidelines/module/rma/30)

若报告只笼统写“有足够抵押品”，可要求列出资产的法律实体、是否已质押以及变现日，落实数据与汇总原则；让独立人员检验压力折扣与出售速度，落实方法挑战；最后记录哪一项融资限额因此调整及何人负责，落实结果使用。一份演练可以同时验证数项原则是否落实在实际工作中。

## 合上讲义后

从上述数据按“资本门槛 → 损失通道 → 管理动作”逆向复述。单一场景、压力期分位数和真实概率是三种不同的结果。

[本章练习](../04_Practice/VRM-08.md) · [本区来源与核验边界](../07_Sources/VRM.md)

<a id="objectives"></a>

## 英文 Learning Objectives

下列顺序号为本库自建。题目中的动词和范围可与[原件页码及完整映射](../00_Start_Here/Scope.md#vrm-08)逐项核对。

1. [基础讲解](#lo-01) · [精读 01](#detail-01) · Describe the rationale for the use of stress testing as a risk management tool.

2. [基础讲解](#lo-02) · [精读 02](#detail-02) · Describe the relationship between stress testing and other risk measures, particularly in enterprise-wide stress testing.

3. [基础讲解](#lo-03) · [精读 03](#detail-03) · Describe stressed VaR and stressed ES, including their advantages and disadvantages, and compare the process of determining stressed VaR and ES to that of traditional VaR and ES.

4. [基础讲解](#lo-04) · [精读 04](#detail-04) · Explain key considerations and challenges related to developing stress testing scenarios and building stress testing models.

5. [基础讲解](#lo-05) · [精读 05](#detail-05) · Describe reverse stress testing and describe an example of regulatory stress testing.

6. [基础讲解](#lo-06) · [精读 06](#detail-06) · Describe the responsibilities of the board of directors, senior management, and the internal audit function in stress testing governance.

7. [基础讲解](#lo-07) · [精读 07](#detail-07) · Describe the role of policies and procedures, validation, and independent review in stress testing governance.

8. [基础讲解](#lo-08) · [精读 08](#detail-08) · Describe the Basel stress testing principles for banks regarding the implementation of stress testing.

---

上一篇 [VRM-07 · Operational Risk](../02_Core_Readings/VRM-07.md)　｜　**下一篇** [FRM-09 · Learning from Financial Disasters](../02_Core_Readings/FRM-09.md)
