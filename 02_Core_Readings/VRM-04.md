# VRM-04 · 一张评级标签能告诉贷款员什么？

<a id="read-nav"></a>

**官方 Reading [VRM–4]** · External and Internal Credit Ratings · [英文 LO 与出处](#objectives)。分两次阅读时，第二次从[「谁打分，评级多久动一次」](#lo-05)接起。

**读完可做**　将评级迁移、生存与违约概率联系起来，并判断内外评级的信息局限。

**建议先修**　[FRM-04 · Credit Risk Transfer Mechanisms](../02_Core_Readings/FRM-04.md)、[FMP-17 · Corporate Bonds](../02_Core_Readings/FMP-17.md)

第 64 / 70 篇 · [总入口](../README.md) · [教学路线](../00_Start_Here/Route.md)

**分次精读**　[LO 01–03](#detail-01) · [LO 04–06](#detail-04) · [LO 07–10](#detail-07)。每组读完，可以从下一组接着读。

企业申请三年期贷款。信贷员得到一份评级和一份违约统计表，必须把“相对可靠”变成审批、定价和贷后跟踪能使用的数据。[先修：风险与现金流](../01_Finance_Foundations/08.md)

<a id="lo-01"></a>

## 从公司事实到相对排序


Credit rating（信用评级）是对发行人履约能力或某项债务信用质量的意见。发行人评级与具体债项评级可因担保或受偿顺位而不同。以 S&P 式长期序列为例，从 AAA、AA、A、BBB 至 BB、B、CCC 等，前四大级通常属 investment grade（投资级）；Moody's 对应使用 Aaa、Aa、A、Baa 等。机构收集财务报表、行业与治理信息，分析现金流和负债，委员会决定等级并持续跟踪，必要时发布观察与升降级。等级主要表达顺序；统计上低等级通常违约更多，不能仅由字母推出某个固定 PD。

<a id="lo-02"></a>
<a id="lo-03"></a>
<a id="lo-04"></a>

## 一年生存、两年累计与损失金额


记违约时刻为 $\tau$，生存概率 $S(t)=P(\tau>t)$。第二年的 conditional PD 是活过第一年底者在第二年违约的概率；unconditional marginal PD 是今天看第二年内首次违约的概率，等于前者乘第一年生存率。累计 PD 为 $1-S(t)$。例：首年 PD 2%、次年条件 PD 3%，次年边际为 $.98\times.03=2.94\%$，两年累计 4.94%。

Hazard rate（瞬时违约强度）$\lambda(t)$ 是在尚存活条件下单位时间的违约速率。由 $dS(t)=-\lambda(t)S(t)dt$ 得 $S(t)=\exp[-\int_0^t\lambda(u)du]$。常数 $\lambda=.02$/年，两年累计为 $1-e^{-.04}=3.921\%$；第二年单独的无条件概率为 $e^{-.02}-e^{-.04}=1.941\%$。把年强度直接乘年数只是小概率近似。

Recovery rate（回收率）是违约时暴露中可收回的比例，$LGD=1-\mathrm{Recovery}$。若一年 $PD=2\%$，违约时敞口 $EAD=1,000,000$ 美元、回收率固定 40%，未折现预期信用损失 $EL=PD\times LGD\times EAD=12,000$ 美元。回收可能有延迟，估现值须统一折现；若 EAD、LGD 随违约状态变，应用条件期望。

<a id="lo-05"></a>
<a id="lo-06"></a>
<a id="lo-07"></a>

## 谁打分，评级多久动一次


Through-the-cycle (TTC) 尽量穿透短期景气，用较稳定的偿债能力评级；point-in-time (PIT) 把当前宏观条件纳入，预警较快，顺周期性更强。两者间差异在经济衰退中最明显。两家同等级公司不必有相同的当前违约概率。

External rating（外部评级）便于跨机构比较，有公开方法，但覆盖有限、更新有滞后。Internal rating（内部评级）可加入账户流水、抵押和贷款条款，便于贷后监控，需用一致定义、独立验证、观察违约做校准。替代做法包括财务比率统计评分、从资产价值低于债务门槛的结构模型推算、从债券或 CDS 反推。市场价格还含流动性与风险溢价，市场隐含 PD 和基于历史频率的 PD 要区分。

<a id="lo-08"></a>

## 怎么读一张迁移矩阵


行代表今天状态，列代表下一年状态。假设初始 A 类 100 家，年末 90 家 A、8 家 B、2 家违约 D；初始 B 类 50 家，5 家 A、40 家 B、5 家 D。逐行除以各自行初始人数，得到

|今／一年后|A|B|D|
|---|---:|---:|---:|
|A|.90|.08|.02|
|B|.10|.80|.10|
|D|0|0|1|

D 是吸收状态。若过程平稳且下一步只取决当前等级，矩阵平方求两年迁移。A 的两年累计违约为 $.90(.02)+.08(.10)+.02(1)=4.60\%$。迁移信息也可用来预测贷款价值因降级而下降，无需等到实际违约。样本中撤销评级的处理会改变分母，须记录。

<a id="lo-09"></a>
<a id="lo-10"></a>

## 当市场价格先于评级反应


突然降级若传递新坏消息，固定票息债券的信用利差通常变宽、价格下跌，CDS（违约保护合约）的保护费通常上涨；股价可能因企业盈利或杠杆信息而下跌。若市场早已预期，评级变动当日未必有反应。利率或流动性变化也会影响债价。金融危机前一些高度评级的结构化产品在抵押资产共同恶化时遭受大幅降级，说明模型输入相关性和发行人付费冲突值得独立复核。评级也不度量市场风险、流动性风险或实际成交价格。

<a id="deep-dive"></a>

## 深读一 · 把等级转换成违约和回收

<a id="detail-01"></a>

### LO 01 · 一个字母等级能支持什么推断？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Describe external rating scales, the rating process, and the link between ratings and default.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=21">GARP 2027 Learning Objectives · PDF 第 21 页</a></p></details>

评级通常先界定被评对象和币种，分析财务、行业、治理与可偿付资源，经评级委员会决定并持续监测。Issuer rating 指发行人整体，issue rating 还受该债务的抵押、顺位和条款影响；同一企业的两只债可以不同级。符号首先是风险次序，应在给定机构、观察年限与违约定义下查历史违约率，再转成估值输入。历史同级平均 PD 不能保证眼前一家企业在明年具有完全相同的概率。

设一家企业只发行一笔有优先抵押的债 A 与一笔无担保次级债 B。两笔都暴露于同一家企业的经营恶化；若企业违约，A 有优先求偿权，回收可能高于 B。用同一发行人等级直接推断 A、B 的损失金额相同，就漏掉了债项层面的受偿顺序。

<a id="detail-02"></a>

### LO 02 · 年初和发行日两个条件集有什么不同？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Define conditional and unconditional default probabilities and explain the distinction between the two.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=21">GARP 2027 Learning Objectives · PDF 第 21 页</a></p></details>

一张两年贷款，第 1 年违约率 6%；第 2 年只问**成功活过第 1 年**的借款人，条件违约率为 8%。从放款时看，第 2 年发生违约的概率为 $.94(.08)=7.52\%$；两年累计是 $1-.94(.92)=13.52\%$。两年率直接相加会把已违约客户再次暴露于次年风险。按年度算损失流也须指明用的是哪种概率。

<a id="beginner-02"></a>

用预计账户数做一张两年清单。最初发放 10,000 笔，第一年预计 600 笔违约，9,400 笔进入第二年。第二年预计新增 $9{,}400(.08)=752$ 笔违约。若站在第二年初，$752/9400=8\%$；若站在今天问最初那批债务第二年贡献多少新增坏账，则是 $752/10000=7.52\%$。假定每笔全部合同期内只会首次违约一次、违约时损失 1 万元，两年的预期新增损失分别为 600 万、752 万。

<a id="detail-03"></a>

### LO 03 · 如何用分段 hazard 求某一年的违约概率？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Define hazard rate and calculate the unconditional default probability of a credit asset using hazard rate.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=21">GARP 2027 Learning Objectives · PDF 第 21 页</a></p></details>

Hazard $\lambda(t)$ 是活到 $t$ 后极短时段的违约强度，单位为每年；生存函数 $S(t)=\exp[-\int_0^t\lambda(u)du]$。设首年强度 .03、次年 .08，则活过首年为 $e^{-.03}$，两年均生存为 $e^{-.11}$，第二年无条件违约率为二者之差 7.461%。条件于已活过首年则为 $1-e^{-.08}$。强度可以超过 1，因为它是瞬时年化速率；有限期概率始终不超过 1。

对很短的一段 $dt$，条件生存概率约为 $1-\lambda(t)dt$，因此 $S(t+dt)\approx S(t)[1-\lambda(t)dt]$；整理并积分得到正文的指数形式。第二年的**条件**违约率为 7.688%。站在发行日，只有先存活的债务进入第二年，故将此值乘 $e^{-.03}$ 得 7.461%。做第二年预期回收现金流时，须选和估值日一致的概率。

<a id="detail-04"></a>

### LO 04 · 同样的回收率为什么可能算出两种 EL？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Define recovery rate and calculate the expected loss from a loan.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=21">GARP 2027 Learning Objectives · PDF 第 21 页</a></p></details>

若一期末违约时敞口 EAD 为 300 万，违约时按面值即期收回 40%，一年 PD 为 3%，则期望未折现损失 $300(.03)(1-.40)=5.4$ 万。若这 120 万回收款要在违约后两年才收到，按年率 5% 折回违约日只值 $120/1.05^2=108.84$ 万，违约日经济损失与预期金额均会增大。合同回收、会计回收和经济回收必须对应同一计量日；违约时回收与敞口有关联时应估条件乘积。

在第二种合同下，违约日损失是 $300-120/1.05^2=191.16$ 万元。按同一假设，以违约日价值计量条件损失并以 3% 加权，年内未违约计零，可得 5.73 万元，较即期回收的 5.40 万更高。若要报告今天的现值，还要规定违约发生日，并把违约日价值继续折回今天。

<a id="detail-05"></a>

### LO 05 · 将周期波动装进评分还是装进资本？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Explain and compare the through-the-cycle and point-in-time ratings approaches.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=21">GARP 2027 Learning Objectives · PDF 第 21 页</a></p></details>

Point-in-time 评级试图反映当前或近期经济状态；同一企业在订单骤降时可能下调，适合近期预警或预测一年违约频率。Through-the-cycle 评价跨周期的偿债能力，暂时需求回落未必立即迁级，结构上丧失竞争力仍应反映。因此同一天相同字母可能代表不同估计期限和稳定程度。若用长期等级计算短期压力损失，应另外施加衰退条件，避免将历史平均违约率当作危机日 PD。

<a id="beginner-05"></a>

假设工厂过去信用稳定。甲情景是主要客户短暂停工，但长期订单有效，厂方手头现金只够三个月；要做下季授信监控时，PIT 会特别重视工资与借款的近期付款日。乙情景是同一客户永久取消采购，工厂又没有替代产品；即使厂方账上暂有现金，跨周期的持续偿债能力也变差，TTC 也应重新评估。判断时要先问冲击持续多久，再选评级用于哪项决定。

## 深读二 · 评级来源、迁移与市场反馈

<a id="detail-06"></a>

### LO 06 · 如果发行人没有公开评级，哪些信息可替代？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Describe alternative methods to credit ratings produced by rating agencies.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=21">GARP 2027 Learning Objectives · PDF 第 21 页</a></p></details>

对中小企业可以由财务比率与还款记录建评分卡，将预测分数映射到实际一年违约频率；有交易的大公司还可根据股权价值与波动估计资产跌破债务门槛的可能性，或从债券/CDS 价差反推市场定价。三种方法分别受样本选择、结构模型假设、流动性与风险溢价影响。两个来源不一致时，先对齐真实概率/定价概率、期限和回收率，再检查谁掌握了更新的信息。

对没有上市股票或 CDS 的街区商户，银行可从历史销售流水和逾期行为生成违约分数，先用相似客户验证并校准。上市发行人的 CDS 突然扩大时，隐含风险可能来自要求的风险补偿变高；若账户还款、杠杆与订单基本未变，内部历史频率评分可以暂时不动。两种指标回答的问题和可见信息不同。

<a id="detail-07"></a>

### LO 07 · 外部评级和内部评级能否直接放在同一列？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Compare external and internal ratings approaches.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=21">GARP 2027 Learning Objectives · PDF 第 21 页</a></p></details>

银行内部可观察流水、授信额度使用与抵押品，尤其适合没有公开债券的客户；外部机构有跨发行人与行业的比较尺度。内部模型可能受业务扩张激励及小样本影响，外部等级更新也可能滞后。可对照相同年份、地区、评级对象与违约定义建立映射，检查迁移和实际违约，再将偏离升级审查。把内部 1–10 分等距映射到外部字母，无法保证每一档有可比的经济风险。

当同一企业的公开报表尚未更新，开户银行却已看见经营账户连续两个月无法及时支付供应商，内部等级可能先调低。反过来，一家新进地区的银行只有少量内部违约样本，外部跨周期统计可帮助审核校准。验证时把分歧拆成信息日期、目标期限和模型误差三项，再决定是否调整授信额度。

<a id="detail-08"></a>

### LO 08 · 从客户数如何计算三年后还能收回本息的概率？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Describe, calculate, and interpret a rating transition matrix and explain its uses.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=21">GARP 2027 Learning Objectives · PDF 第 21 页</a></p></details>

某年度起初 200 笔 B 级，期末 20 笔 A、160 笔 B、20 笔违约，则 B 行为 $(.10,.80,.10)$。若 A 行为 $(.92,.06,.02)$，D 为吸收态，同一矩阵逐年适用且只依赖当期等级，B 出发两年累计违约率为 $.10(.02)+.80(.10)+.10(1)=18.2\%$；两年后等级分布为 (.172,.646,.182)，第三年累计违约率是 $.172(.02)+.646(.10)+.182=25.004\%$，三年未违约概率为 74.996%。第 2 年新违约率要从累计值扣除第一年的 .10。衰退期更换矩阵时按时间顺序乘不同矩阵。

对于发行日的 100 个同质账户，模型给出的 74.996% 是三年内未进入违约态的概率。若题目改问“到期究竟收到多少钱”，违约态也可能有部分回收，须另给回收金额和日期；未违约但已降级的债券在出售时也可能折价。矩阵本身给出状态权重，把它们乘各状态现金流才得到预期收款。

<a id="detail-09"></a>

### LO 09 · 三个市场都在给信用风险定价，为何反应有先后？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Describe the relationships between changes in credit ratings and changes in stock prices, bond prices, and credit default swap spreads.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=21">GARP 2027 Learning Objectives · PDF 第 21 页</a></p></details>

若评级公告意外揭示违约风险上升，在其他条件不变时债券折价、保护买方愿付 CDS spread 上升，普通股的剩余价值也可能下跌。市场若已先读到财报，变化会出现在公告前；降级日还可能触发受投资级限制的持有人卖出，使现券反应大于 CDS。股票也受杠杆、利率和增长期权影响，不宜把每次跌价都反译成固定幅度的评级下降。

<a id="beginner-09"></a>

假设一张面值 100 的固定息债在一年前发行，票息随后不会因降级自动调整。若今日首次公布坏消息，买方要求更高收益率，给相同付款流的报价会降低，已持有人遭遇市价损失；CDS 买方若今天才购买违约保护，可能要支付更高的年费。若坏消息上周已反映在债价和保护费中，今天正式降级仍会发生，却未必带来第二次同幅损失。股东最后受偿，还要判断未来盈利；仅凭债券跌 2 元，无法推出每股也应跌 2 元。

<a id="detail-10"></a>

### LO 10 · 买入高评级产品前还要挑战哪些假设？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Explain historical failures and potential challenges to the use of credit ratings in making investment decisions.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=21">GARP 2027 Learning Objectives · PDF 第 21 页</a></p></details>

分层产品的尾部可对贷款共同违约和回收率极为敏感。若以繁荣时期的低相关估计支持高等级，衰退时大量违约会一起穿透次级缓冲。再考虑发行人付费产生的利益冲突、资料来自同一发起人，以及等级以离散步骤而非连续方式调整。投资决策应给出独立损失情景、可变现价格与流动性需求；同一违约风险评级并没有承诺随时能按面值退出。

两笔等额贷款各自的违约率均为 5%。若两户独立，共同违约概率为 0.25%；若两户完全受同一工厂停产驱动且总是一起违约，则为 5%。在只有“两笔都坏”才让优先档受损的简化结构中，风险差异直接落在优先档，即使单笔违约率完全一样。

## 合上讲义后

给定“第三年违约率”，先问分母是最初的借款人还是第三年初尚存活者，再问评级是发行人级还是债项级。

[本章练习](../04_Practice/VRM-04.md) · [本区来源与核验边界](../07_Sources/VRM.md)

<a id="objectives"></a>

## 英文 Learning Objectives

下列顺序号为本库自建。题目中的动词和范围可与[原件页码及完整映射](../00_Start_Here/Scope.md#vrm-04)逐项核对。

1. [基础讲解](#lo-01) · [精读 01](#detail-01) · Describe external rating scales, the rating process, and the link between ratings and default.

2. [基础讲解](#lo-02) · [精读 02](#detail-02) · Define conditional and unconditional default probabilities and explain the distinction between the two.

3. [基础讲解](#lo-03) · [精读 03](#detail-03) · Define hazard rate and calculate the unconditional default probability of a credit asset using hazard rate.

4. [基础讲解](#lo-04) · [精读 04](#detail-04) · Define recovery rate and calculate the expected loss from a loan.

5. [基础讲解](#lo-05) · [精读 05](#detail-05) · Explain and compare the through-the-cycle and point-in-time ratings approaches.

6. [基础讲解](#lo-06) · [精读 06](#detail-06) · Describe alternative methods to credit ratings produced by rating agencies.

7. [基础讲解](#lo-07) · [精读 07](#detail-07) · Compare external and internal ratings approaches.

8. [基础讲解](#lo-08) · [精读 08](#detail-08) · Describe, calculate, and interpret a rating transition matrix and explain its uses.

9. [基础讲解](#lo-09) · [精读 09](#detail-09) · Describe the relationships between changes in credit ratings and changes in stock prices, bond prices, and credit default swap spreads.

10. [基础讲解](#lo-10) · [精读 10](#detail-10) · Explain historical failures and potential challenges to the use of credit ratings in making investment decisions.

---

上一篇 [VRM-03 · Measuring and Monitoring Volatility](../02_Core_Readings/VRM-03.md)　｜　**下一篇** [VRM-05 · Country Risk: Determinants, Measures, and Implications](../02_Core_Readings/VRM-05.md)
