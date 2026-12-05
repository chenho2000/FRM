# FRM-05｜从分散投资到 CAPM，再到基金业绩评价

<a id="read-nav"></a>

**官方 Reading [FRM–5]** · Modern Portfolio Theory (MPT) and the Capital Asset Pricing Model (CAPM) · [英文 LO 与出处](#objectives)。分两次阅读时，第二次从[「两条直线的坐标不同」](#lo-04)接起。

**建议先修**　[QA-04 · Multivariate Random Variables](../02_Core_Readings/QA-04.md)、[QA-07 · Linear Regression](../02_Core_Readings/QA-07.md)、[B-06 · 仓位、到期支付与损益](../01_Finance_Foundations/06.md)

第 34 / 70 篇 · [总入口](../README.md) · [教学路线](../00_Start_Here/Route.md)

**分次精读**　[LO 01–03](#detail-01) · [LO 04–07](#detail-04)。每组读完，可以从下一组接着读。

**相关讲义**　[风险与统计](../01_Finance_Foundations/08.md)、[协方差与组合](QA-04.md)、[回报口径](QA-12.md)。

**读完可做**　找出组合中得到定价的风险，计算 beta，并按投资任务选择六种绩效指标。

本章可分两次。先完成「配置与定价」，再完成「业绩评价」。全章收益率按同一持有期、同一币种、含分配的 simple return 计量；输入百分比先换成小数。

## 一次阅读 · 配置与定价

<a id="lo-01"></a>

### 两项资产各自很危险，放在一起会怎样

养老金经理在两个有风险的基金间配置，权重 $w$、$1-w$。组合期望收益是权重加总，方差需计入共同波动：
$$
E(R_p)=w\mu_A+(1-w)\mu_B,\qquad
\sigma_p^2=w^2\sigma_A^2+(1-w)^2\sigma_B^2+2w(1-w)\rho\sigma_A\sigma_B.
$$
若各投一半、两者预期收益率分别为 6%、10%，波动率为 10%、20%，相关系数为 0.25，则预期收益 8%，方差 $0.0025+0.0100+0.0025=0.015$，波动率 12.25%。Modern Portfolio Theory（MPT，现代投资组合理论）据此为每个目标收益寻找方差最低的权重。画在横轴波动率、纵轴期望收益的图上，全球最小方差组合以上、同风险收益最高的边界是 Markowitz efficient frontier（有效前沿）。同一波动率下的低收益点会被支配。相关性较低有助分散；权重约束和估计误差会改变实际可行边界。

<a id="lo-02"></a>

### 为什么市场补偿与协方差有关

加入收益率为 $r_f$ 的无风险资产，在相同条件下自由借贷，投资人会挑选从无风险点出发、斜率最大的切点风险组合。若所有人面对同样的机会集合与预期，大家持有同一个切点组合；把个人需求加总，市场出清要求它等于按市值加权的市场组合 $M$。持有一小份资产时，它改变市场组合风险的程度取决于与 $M$ 的协方差。

形式上，令 $\mu$ 为各资产收益均值向量，$\Sigma$ 为协方差矩阵，$w_M$ 为切点权重，最优条件为 $\mu-r_f\mathbf1=k\Sigma w_M$。左乘 $w_M^\top$ 得 $E(R_M)-r_f=k\sigma_M^2$，代回第 $i$ 行可得
$$E(R_i)=r_f+\frac{\operatorname{Cov}(R_i,R_M)}{\operatorname{Var}(R_M)}[E(R_M)-r_f]=r_f+\beta_i[E(R_M)-r_f].$$
单项资产的特有冲击可在大组合中相互抵消，均衡下所获市场风险溢价由它对市场组合波动的贡献决定。

<a id="lo-03"></a>

### 使用模型前读清环境

CAPM（资本资产定价模型）的上述推演采用单期、投资者按均值和方差选择、相同预期、资产可分割并可交易、无税费和交易摩擦、可按同一无风险利率借贷等理想化设定。均值方差偏好可直接假定，或在正态收益等条件下得到支持。现实中广义市场组合难以观测，使用股票指数作 proxy（替代变量）会改变 beta 与异常收益。CAPM 的预期回报关系容许单期实际回报远离预测。

<a id="lo-04"></a>

### 两条直线的坐标不同

Capital market line（CML，资本市场线）以总波动率 $\sigma_p$ 为横轴，表示无风险资产与市场组合构成的有效组合：$E(R_p)=r_f+[E(R_M)-r_f]\sigma_p/\sigma_M$，适用于市场风险组合非负持仓的有效射线。Security market line（SML，证券市场线）横轴是 beta，CAPM 均衡下适用于个别资产及组合。某股票总波动率很高却和市场弱相关，可能落在 SML 上、又在 CML 下方，两者并无矛盾。遇题先看横轴和资产集合。

<a id="lo-05"></a>

### 求资本成本前先取得市场溢价

设年无风险率 2.5%，预期市场收益 8.5%，资产 beta 为 1.2。市场风险溢价为 $8.5\%-2.5\%=6\%$，所求必要期望收益率 $2.5\%+1.2(6\%)=9.7\%$。市场收益中已经含无风险部分，不能将整个 8.5% 再乘 beta。对负 beta 资产，若溢价为正，CAPM 允许必要收益低于无风险率，因为它可在市场不利时提供保护。

<a id="lo-06"></a>

### 从单项资产到组合 beta

给定年收益协方差 $0.027$、市场年方差 $0.0225$，则 $\beta_i=0.027/0.0225=1.2$，无单位。它也是以市场超额收益解释资产超额收益的总体线性斜率，表示市场额外变动 1 个百分点时，资产中随市场变动的部分约为 1.2 个百分点；个别时期仍有残差。组合内 60% 投这项资产、40% 投 beta 为 0.5 的资产，由协方差线性得 $\beta_p=0.6(1.2)+0.4(0.5)=0.92$。杠杆和空头要保留带符号权重。

## 二次阅读 · 评价谁实现了投资任务

<a id="lo-07"></a>

### 六个指标分别问什么

设基金长期同频年算术均值 $R_p=10\%$、波动率 $\sigma_p=15\%$、$\beta_p=1.2$，无风险率固定为 2.5%，同期市场均值 8.5%。另有委托基准 $R_b=8\%$、主动回报标准差 4%。目标回报 $T=4\%$，相对该目标的 downside deviation 为 7.5%。以下是对一组已估计统计量的示范，实际应用应统一样本期。

| 指标 | 计算与结果 | 对投资人的含义 |
|---|---|---|
| Sharpe ratio | $(R_p-r_f)/\sigma_p=0.075/0.15=0.50$ | 每单位总波动的超额回报，适合评价整体持仓；若无风险率波动，用差额回报标准差 |
| Treynor ratio | $(R_p-r_f)/\beta_p=0.075/1.2=0.0625$ | 每单位市场 beta 带来 6.25% 超额回报，适合已分散组合 |
| Jensen's alpha | $R_p-[r_f+\beta_p(R_M-r_f)]=10\%-9.7\%=0.30\%$ | 相对 CAPM 要求多出的年回报；结论依赖 beta 和市场代理 |
| Tracking error（TE） | $\mathrm{SD}(R_p-R_b)=4\%$ | 跟踪误差衡量相对委托基准的波动 |
| Information ratio（IR） | $(R_p-R_b)/TE=0.02/0.04=0.50$ | 每单位主动风险带来的平均主动回报 |
| Sortino ratio | $(R_p-T)/DD_T=0.06/0.075=0.80$ | 每单位目标下行偏离带来的超目标回报 |

如何从原始观测算分母？三个等长时期的主动收益为 $-2\%,0\%,2\%$，样本均值为零，样本 $TE=\sqrt{[(−0.02)^2+0+0.02^2]/(3-1)}=2\%$。另取三个等权状态，基金收益为 $-2\%,4\%,10\%$，目标 $T=4\%$。定义 $DD_T=\sqrt{E[\min(R_p-T,0)^2]}$，故 $DD_T=\sqrt{0.06^2/3}=3.46\%$，分母使用全部状态，不限于跌破目标的状态。各来源可能使用相对于不同目标的分子或不同下行偏差估计法，题中应写明。

比较两位经理前，先确定是配置整只基金、添加到已分散组合，还是评估主动偏离某基准。beta 接近零时 Treynor 会失稳，TE 为零时 IR 无法按通常比率使用；各项指标使用负分子时，按比值机械排名也可能误导。

<a id="deep-dive"></a>

## 逐项精读

<a id="detail-01"></a>

### LO 01 · 用同样两只资产，怎样找出有效前沿上不能被支配的组合？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Explain Modern Portfolio Theory and interpret the Markowitz efficient frontier.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=5">GARP 2027 Learning Objectives · PDF 第 5 页</a></p></details>

先从有约束的两资产算例开始。A、B 年预期回报分别 4%、10%，年波动为 10%、20%，相关为零，满仓、不许卖空。令 $w$ 为投 A 的资金比例，组合方差为 $.01w^2+.04(1-w)^2$。对 $w$ 求导得 $.02w-.08(1-w)=0$，故最小方差点 $w=.8$，预期回报 $5.2\%$、波动 $\sqrt{.008}=8.94\%$。只持 A 的波动为 10% 且期望只有 4%，在本可行集中被该最小方差组合支配。

取 $w=.6$ 与 $w=1$，两者方差都为 .01，前者期望收益是 6.4%。在以标准差为横轴、预期回报为纵轴的图上，同一波动选较高预期回报，向右上延伸的一支是 efficient frontier。这个计算依赖对未来均值与协方差的估计。加入卖空限制、交易费用或监管约束，可行集会变；用实现收益挑事后最赚钱组合，不能检验事前有效性。

![两资产组合的风险收益曲线，包含最小方差点和相同波动率下的两个选择。](../00_Start_Here/Figures/portfolio-frontier.png)

在 10% 波动率处沿竖线比较两个点。A 占 60% 时的预期回报为 6.4%，全部持有 A 时为 4%。

如果题目先给目标收益 7%，未知数就由“怎样最小化方差”变为“哪些权重达到这个目标”。有 $0.04w+0.10(1-w)=0.07$，解得各投 50%，随后用同一方差式算波动率为 $\sqrt{0.5^2(0.1^2+0.2^2)}=11.18\%$。这比 8.94% 的最小波动率高，但后者预期只赚 5.2%。决策前要先确认 7% 是硬性目标，还是投资经理从图上读到的一个候选结果。

<a id="detail-02"></a>

### LO 02 · CAPM 里的市场风险溢价，如何从边际贡献推出来？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Interpret the derivation and components of the CAPM.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=5">GARP 2027 Learning Objectives · PDF 第 5 页</a></p></details>

令 $M$ 为市场组合。借入一小单位无风险资金增加资产 $i$ 的持仓，组合新增预期超额收益为 $E[R_i]-r_f$；把 $\varepsilon$ 单位加到原市场头寸时，增量方差为 $2\varepsilon\operatorname{Cov}(R_i,R_M)+\varepsilon^2\sigma_i^2$。当 $\varepsilon$ 很小，首要代价是其与市场的协方差。若可无摩擦调整，切点处各资产每单位边际风险贡献的预期补偿必须一致，否则可以微调权重提高组合效率。

写成 $E[R_i]-r_f=\lambda\operatorname{Cov}(R_i,R_M)$。将 $i=M$ 代入校准 $\lambda=(E[R_M]-r_f)/\operatorname{Var}(R_M)$；回代就得到 $\beta_i=\operatorname{Cov}(R_i,R_M)/\operatorname{Var}(R_M)$。若一项资产总波动很大但独立于市场，边际协方差为零；在这些模型假设下它没有市场风险溢价。这个推导以期望回报做比较，没有声称任一期实际回报都落在线上。[MIT · CAPM 与 APT](../07_Sources/FRM.md#s08)

把推导用于报价。若年市场方差 .0225、资产与市场的年收益协方差 .018（两者都以小数收益平方计），则 $\beta_i=.018/.0225=.8$。无风险年率 2%、预期市场年收益 7%，风险溢价为 5%，资产必要年回报为 $.02+.8(.07-.02)=.06$。其中 2 个百分点是等待一年的补偿，4 个百分点是模型赋予共同市场风险的补偿。资产特有风险可以加大其总波动，而保持这两个输入及必要回报不变。

<a id="detail-03"></a>

### LO 03 · 逐一放松 CAPM 的假设，会失去哪一步？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Describe the assumptions underlying the CAPM.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=5">GARP 2027 Learning Objectives · PDF 第 5 页</a></p></details>

在单期、同一投资期限下，所有人按均值与方差选择投资，并对同样的机会集与输入有共同看法。于是他们能找到同一风险资产切点组合。可按同一无风险率借贷，才能由这个切点往左存款、往右加杠杆；市场中所有人合计持仓必须等于市场供应，才把共同的切点识别为市场组合。忽略税、费用、卖空等交易摩擦并允许充分分割头寸，使边际调整可以实现。对非正态收益，均值—方差偏好本身也是强假设。

典型反例是零售投资者只能以 8% 借款，而国库券贷出利率是 3%。沿切点继续向右加杠杆时，资金成本已经改变，同一条直线无法描述这个投资者的所有组合。又如员工已把大部分人力资本系在雇主身上，公开股票指数可能遗漏重要风险。现实中的估计偏离可能源于约束、代理市场或输入误差，应说明是哪一环失效。

<a id="beginner-03"></a>

把“每个人以同一无风险率借贷”的假设代进资金账。投资者自有 100 元，再借 50 元，把共 150 元投入同一市场组合，设它的一年预期收益为 9%，忽略费用。期末市场组合的预期金额是 $150(1.09)=163.50$ 元。按 3% 借款要还 51.50 元，预期权益剩 112 元，自有资金预期回报 12%；若只能按 8% 借款，要还 54 元，同一项投资的预期权益只剩 109.50 元，回报 9.5%。两项算例的市场头寸完全相同，差别来自借款条件。这里算的是平均结果，真实市场下跌时仍须按约还本息。

<a id="detail-04"></a>

### LO 04 · 左边的横轴写错了，会怎样误用 CML 和 SML？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Interpret and compare the capital market line and the security market line.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=5">GARP 2027 Learning Objectives · PDF 第 5 页</a></p></details>

设无风险率 2%、市场收益 8%、市场波动 15%。持有一半国库券和一半市场组合时，波动为 7.5%、beta 为 0.5、预期回报 5%。从 CML（资本市场线）算 $2\%+[(8\%-2\%)/15\%](7.5\%)=5\%$；从 SML（证券市场线）算 $2\%+.5(8\%-2\%)=5\%$。巧合的答案来自这个特殊组合既在有效配置线上，又服从系统风险定价关系。

另一项资产也有 beta 0.5，却因企业特有风险而有 20% 总波动。若用 CML 斜率乘 20%，会误得 10%；SML 的均衡预期仍为 5%。CML 横轴是总标准差，适用于无风险资产与市场切点的有效组合；SML 横轴是 beta，对单项资产与组合都表述其模型要求的期望回报。不能把偏离 CML 的单项股票直接判为定价错误。

<a id="beginner-04"></a>

为什么一半国库券的组合会落在 CML 上？令 $w$ 为投市场组合的资金比例，其余投无风险资产，持有期相同且 $0\le w\le1$。无风险部分的收益已锁定，所以组合标准差为 $w\sigma_M$；组合超过无风险资产的预期收益为 $w(E[R_M]-r_f)$。消去 $w$ 就得到“超额回报除以市场波动，再乘组合波动”的式子。代回 $w=.5$，100 元中只有 50 元随市场动，预期一年赚 $50(2\%)+50(8\%)=5$ 元。若改买一只与市场联动程度相同、但有独立经营风险的股票，它未必位于这条直线上；要问市场风险应获多少补偿，应沿 SML 使用 beta。

<a id="detail-05"></a>

### LO 05 · 从机会成本到估值：为什么负 beta 也可以有正价格？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Apply the CAPM in calculating the expected return on an asset.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=5">GARP 2027 Learning Objectives · PDF 第 5 页</a></p></details>

假设同期限无风险率 3%，市场预期回报 8%，一家保险型资产 beta 为 −0.4。市场风险溢价是 $8\%-3\%=5\%$，该资产的必要收益 $3\%-.4(5\%)=1\%$。负号表示它往往在市场不利状态提供支付，投资者可能愿意牺牲部分平均收益来持有它。若一年后按同口径估计的预期现金流为 101 元，单期模型与适当 beta 给出的现价为 $101/1.01=100$ 元。若错把整个市场回报 8% 乘 beta，则会低估必要回报。

这是给定风险类别的前瞻机会成本。将公司股票的股权 beta 直接用于风险不同的项目或债务现金流，会使用错误的折现率；把某一年已经实现的市场回报代入只能作事后比较，不能自动视为长期市场溢价估计。

<a id="beginner-05"></a>

若题目给的是一年后的**预期**总回款 101 元，可先从单期回报定义写起：$E[R]=E[C_1]/P_0-1$，所以今天的价格 $P_0=E[C_1]/(1+E[R])$。前文负 beta 资产的必要回报为 1%，代入得 100 元。只把 beta 改成 +0.4，给定相同的 101 元预期回款及同一市场溢价，必要回报成为 $3\%+.4(8\%-3\%)=5\%$，现价约 $101/1.05=96.19$ 元。当支付更容易落在市场也表现好的状态，投资者要求较高补偿，因而今天出价较低。两者**预期**回款相同，实际可能支付的状态不同；若两者都保证支付 101 元，就与这组非零 beta 的假设不一致。

<a id="detail-06"></a>

### LO 06 · 从三种状态估一个 beta，再看杠杆如何改变它

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Interpret beta and calculate the beta of a single asset or portfolio.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=5">GARP 2027 Learning Objectives · PDF 第 5 页</a></p></details>

设三种等可能年度状态，市场收益为 −10%、0%、10%，资产为 −12%、3%、18%。市场均值 0、资产均值 3%。以百分点为刻度，协方差为 $[(-10)(-15)+0+10(15)]/3=100$，市场方差为 $(100+0+100)/3=66.6667$，所以 $\beta=1.5$。两者按同一频率、同一分母求矩，百分比或小数形式的比值相同。若分子按总体分母、分母却按样本分母，就会平白改变 beta。

有 100 万本钱再借 20 万，以 120 万买入此资产。无风险借款 beta 取零，按权益市值计权，组合 beta 为 $1.2(1.5)-.2(0)=1.8$。若拿 120 万总资产作分母，只会得到资产组合自身的 1.5，回答的是另一个问题。实际样本中 beta 是有抽样误差的斜率，短窗口、制度变化或基准变更都可能使旧估计不再适用。

为什么协方差要除以市场方差？设单因子回归 $R_i=a+bR_M+e$，选 $b$ 使剩余的 $e$ 与市场不相关。两边与 $R_M$ 取协方差，常数项为零，得到 $\operatorname{Cov}(R_i,R_M)=b\operatorname{Var}(R_M)$。这个例子的 1.5 表示市场回报上移 1 个百分点时，拟合资产回报随之上移 1.5 个百分点。回归截距和个体冲击仍会决定实际回报；一般情况下无法由“市场跌 1%”直接断言资产必跌 1.5%。

<a id="detail-07"></a>

### LO 07 · 同一组原始收益怎样算出六种评价，结论为何分叉？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Calculate, compare, and interpret the following performance measures: the Sharpe performance index, the Treynor performance index, the Jensen performance index, the tracking error, information ratio, and Sortino ratio.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=5">GARP 2027 Learning Objectives · PDF 第 5 页</a></p></details>

以下四个等概率状态是**同一持有期的总体**。市场回报依次为 −4%、0%、4%、8%，经理回报为 −4%、4%、4%、12%；同期间无风险率 1%、委托基准就取市场，最低目标回报 2%。先用百分点列出四个差额，避免混用 % 和小数。市场、经理的均值为 2%、4%；市场方差 20 平方百分点，经理方差 32，协方差 24，因此 $\beta=1.2$。经理比现金平均多赚 3%，总波动 $\sqrt{32}=5.657$ 个百分点。

| 要回答的问题 | 逐步计算 | 读数 |
|---|---|---|
| 整笔配置每单位总风险获得多少超额收益？ | Sharpe $=(4-1)/\sqrt{32}$ | 0.5303 |
| 与一单位市场 beta 相比呢？ | Treynor $=(.04-.01)/1.2$ | 每单位 beta 对应同期间收益 2.50% |
| 超过 CAPM 要求的平均收益是多少？ | Jensen $\alpha=4\%-[1\%+1.2(2\%-1\%)]$ | 1.80 个百分点 |
| 相对委托基准的主动风险多少？ | 主动收益为 0、4、0、4 个百分点；其均值为 2，围绕 2 的总体标准差为 2 | TE = 2 个百分点 |
| 一单位主动风险换取多少主动收益？ | IR $=2/2$ | 1.00 |
| 若只惩罚未达目标的部分呢？ | 目标以下差额为 −6、0、0、0 个百分点，全部四个状态作分母，$DD=\sqrt{36/4}=3$；Sortino $=(4-2)/3$ | 0.6667 |

这里 Jensen 以 CAPM 匹配市场风险，IR 用实际委托基准，二者分子不同。若把这四行当作历史样本并用 $n-1$ 估波动，Sharpe 和 IR 的数值会变化；若 Sortino 的分母只平均负观察，得到的是条件下行幅度，也不是表中使用的全状态 downside deviation。作答时写出给定的口径及投资人究竟关心哪种风险。[绩效比率依据](../07_Sources/FRM.md#s09)

若养老金把委托基准换为“原市场基准每期回报再加 1 个百分点”的业绩门槛，经理和市场的四种收益都不变。相对新基准的主动回报是 −1、3、−1、3 个百分点，均值 1，总体标准差仍为 2，所以 IR 从 1.00 降为 0.50。Sharpe 仍比较无风险收益，Treynor 与 Jensen 仍基于同一市场 beta；三者不因更换这条委托门槛而变。在解答中说明哪一个基准被更换，可以避免把所有指标一起重算。

## 合上讲义后

闭卷重画 CML 与 SML 的坐标；说出个股 beta 的单位。基金收益超过同类基金时，还需要哪些输入才能判断它的 Jensen's alpha、IR 和 Sortino？

**依据与边界**　英文 LO 确定考试范围。下列公开资料支持对应概念或事实，例子与讲解为教学自编。[S08](../07_Sources/FRM.md#s08) · [S09](../07_Sources/FRM.md#s09)

[练习](../04_Practice/FRM-05.md) · [解析](../05_Solutions/FRM-05.md) · [分区复习](../03_Review_Handbooks/FRM.md)

<a id="objectives"></a>

## 英文 Learning Objectives

下列顺序号为本库自建。题目中的动词和范围可与[原件页码及完整映射](../00_Start_Here/Scope.md#frm-05)逐项核对。

1. [基础讲解](#lo-01) · [精读 01](#detail-01) · Explain Modern Portfolio Theory and interpret the Markowitz efficient frontier.

2. [基础讲解](#lo-02) · [精读 02](#detail-02) · Interpret the derivation and components of the CAPM.

3. [基础讲解](#lo-03) · [精读 03](#detail-03) · Describe the assumptions underlying the CAPM.

4. [基础讲解](#lo-04) · [精读 04](#detail-04) · Interpret and compare the capital market line and the security market line.

5. [基础讲解](#lo-05) · [精读 05](#detail-05) · Apply the CAPM in calculating the expected return on an asset.

6. [基础讲解](#lo-06) · [精读 06](#detail-06) · Interpret beta and calculate the beta of a single asset or portfolio.

7. [基础讲解](#lo-07) · [精读 07](#detail-07) · Calculate, compare, and interpret the following performance measures: the Sharpe performance index, the Treynor performance index, the Jensen performance index, the tracking error, information ratio, and Sortino ratio.

---

上一篇 [QA-15 · Machine Learning and Prediction](../02_Core_Readings/QA-15.md)　｜　**下一篇** [FRM-06 · The Arbitrage Pricing Theory and Multifactor Models of Risk and Return](../02_Core_Readings/FRM-06.md)
