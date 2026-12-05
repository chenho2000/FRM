# VRM-06 · 一百笔贷款要留多少资本？

<a id="read-nav"></a>

**官方 Reading [VRM–6]** · Measuring Credit Risk · [英文 LO 与出处](#objectives)。分两次阅读时，第二次从[「评级尚未违约，为什么也损失资本」](#lo-08)接起。

**读完可做**　从单笔 EL 推到组合资本，用共同因子、信用迁移及 Euler 分摊解释尾部损失。

**建议先修**　[VRM-04 · External and Internal Credit Ratings](../02_Core_Readings/VRM-04.md)、[VRM-01 · Measures of Financial Risk](../02_Core_Readings/VRM-01.md)、[QA-04 · Multivariate Random Variables](../02_Core_Readings/QA-04.md)

第 66 / 70 篇 · [总入口](../README.md) · [教学路线](../00_Start_Here/Route.md)

**分次精读**　[LO 01–03](#detail-01) · [LO 04–07](#detail-04) · [LO 08–11](#detail-08)。每组读完，可以从下一组接着读。

银行已在贷款定价和准备金中考虑平均坏账。股东关心的是极坏年份还会多损失多少。先区分单笔预期损失、组合波动，以及用作偿付能力门槛的尾部分位数。[先修：违约与回收](VRM-04.md) · [分位数](VRM-01.md)

<a id="lo-01"></a>
<a id="lo-02"></a>
<a id="lo-03"></a>
<a id="lo-04"></a>
<a id="lo-05"></a>

## 从一笔贷款到一个贷款池


Economic capital（经济资本）是机构按自身模型、期限和置信度估计的吸收非预期损失的资本，常取 $EC_c=\mathrm{VaR}_c(L)-E[L]$，前提是均值损失另有覆盖。Regulatory capital（监管资本）由适用规则给出资本定义、风险权重及最低要求。两者可因风险范围、相关性和目标不同而异。信用语境的 unexpected loss (UL) 有时指损失标准差，有时指超过 EL 的尾部资本额，须按题目约定，不能以一个标准差充当 99.9% 资本。

设 100 笔相同的一年期贷款，每笔 $EAD=100,000$ 美元、固定 $LGD=60\%$，违约概率 $p=.02$。单笔违约损失 $a=60,000$，期望 $ap=1,200$。若违约独立同分布，违约笔数 $D\sim\mathrm{Binomial}(100,.02)$，池损失 $L=aD$。均值 $anp=120,000$ 美元，标准差 $a\sqrt{np(1-p)}=84,000$ 美元。共同经济冲击常使违约正相关，即使每对关联不大，也有大量协方差项，组合坏年违约率波动不会像独立模型那样迅速降到零。期望仍可线性相加。

<a id="lo-06"></a>
<a id="lo-07"></a>

## 从共同因子到坏年份违约率


Gaussian copula（高斯联结函数）通过相关正态潜变量连接各借款人的边际违约分布。令 $A_i=\sqrt{\rho}Y+\sqrt{1-\rho}\epsilon_i$，$Y,\epsilon_i$ 独立标准正态，若 $A_i<\Phi^{-1}(p)$ 则违约。这里 $\rho$ 是资产潜变量相关，通常不等于违约指示变量的相关。给定宏观因子 $Y=y$，只剩各自独立冲击，条件 PD 为 $\Phi((\Phi^{-1}(p)-\sqrt{\rho}y)/\sqrt{1-\rho})$。

Vasicek 单因子模型在大量细小且同质敞口下，把条件 PD 当成组合违约率。坏的 $1-c$ 尾端有 $y=-\Phi^{-1}(c)$。取 $p=.02,\rho=.15,c=.999$，坏年违约率为
$$p_c=\Phi\!\left(\frac{\Phi^{-1}(.02)+\sqrt{.15}\Phi^{-1}(.999)}{\sqrt{.85}}\right)=17.633\%.$$
若总 EAD 为 1,000 万美元，固定 LGD 为 .6，简化经济资本为 $10^7(.6)(p_c-.02)=937,974$ 美元。这个渐近计算演示概念；集中于少数借款人、回收率在衰退下恶化时，应另外建模。实务监管公式还可能有类别调整和期限项。

<a id="lo-08"></a>

## 评级尚未违约，为什么也损失资本


CreditMetrics（信用迁移估值法）首先按当前评级给每笔债务设下一年迁移概率，再用对应终态等级的远期折现曲线重估剩余现金流，违约时用回收价值；用相关潜变量联合生成终态等级，聚合估值分布并从均值与不利分位提取资本。假设明年末有三种价值 103、95、40，概率 .90、.08、.02。明年期望值 $=.9(103)+.08(95)+.02(40)=101.10$。遇到第二种即发生相对损失，无需实际拖欠。若在同一估值时点取最坏 1% 价值分位为 40，则资本差为 61.10 个价格单位。

<a id="lo-09"></a>

## 边际风险如何分摊给客户


若风险函数 $R(w)$ 对头寸 $w_i$ 可微且一次齐次，Euler 定理给出 $\sum_i w_i\partial R/\partial w_i=R$。取 $R=\sigma_p$，用金额损失分量 $L_i$ 时，第 $i$ 笔贡献 $RC_i=\mathrm{Cov}(L_i,L_p)/\sigma_p$。设两笔的损失标准差为 3、4 万，协方差为零；组合 $\sqrt{9+16}=5$ 万，贡献为 $9/5=1.8$ 万与 $16/5=3.2$ 万。把二者各自标准差简单相加会超过组合风险。风险贡献取决于与全组合联动，可为负，离散 VaR 不一定可微。

<a id="lo-10"></a>
<a id="lo-11"></a>

## 为什么衍生品特别难


普通贷款未偿本金通常可观测；衍生品未来可能由资产变负债，违约时只有正的净替代成本构成敞口，还要考虑净额结算、抵押品和保证金间隔。Wrong-way risk（错向风险）指对手方越易出事，正敞口也越大。估算信用资本还受低违约样本、状态迁移不稳、回收与系统因子相关、抵押处置折价和行业集中影响。验证 PD 的排序能力和数值校准是两项不同工作。

<a id="deep-dive"></a>

## 深读一 · 从单户平均坏账到组合尾部

<a id="detail-01"></a>

### LO 01 · 同一贷款池为什么有经济资本和监管资本两种答案？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Explain the distinctions between economic capital and regulatory capital and describe how economic capital is derived.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=22">GARP 2027 Learning Objectives · PDF 第 22 页</a></p></details>

先选期限、损失定义与目标偿付置信度。若内部模型估一年平均损失 2 百万、99.9% 损失分位 15 百万，且平均损失已由定价或拨备吸收，内部经济资本为 $15-2=13$ 百万。若比较不同期限、税前/税后或未扣拨备的报表，应重建口径。监管资本按适用规则、风险权重和最低要求确定；经济资本偏低并不会解除监管约束，反之制度上的最低要求也未必足以覆盖自身集中风险。

<a id="beginner-01"></a>

给这 15 百万元坏年损失安排两层吸收能力。先用已备的 2 百万元承担定价中预期的损失，剩余 13 百万元才由内部资本缓冲吸收，因此用减法。若题设另规定这项业务映射出的监管资本下限为 10 百万元，已备的 2 加内部预算 13 可以覆盖模型阈值，同时内部预算超过题定下限。反过来，若内部模型只有 8 而规则仍要求 10，管理层就要同时检查这两个约束。资本门槛和拨备能否计入监管资本，应按题目的监管定义核对。

<a id="detail-02"></a>

### LO 02 · 放贷户数趋于无穷时，坏账率还会波动吗？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Describe the degree of dependence typically observed among the loan defaults in a bank’s loan portfolio, and explain the implications for the portfolio’s default rate.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=22">GARP 2027 Learning Objectives · PDF 第 22 页</a></p></details>

令每户违约指示的方差为 $p(1-p)$，任意两户的违约指示相关均为 $c$。等额组合平均违约率的方差为 $p(1-p)[1/n+(n-1)c/n]$，来自单户方差与全部交叉项。若 $c=0$，户数翻倍降低方差；若同地区或行业使 $c>0$，大量贷款仍留下共同经济冲击。这里是二元违约指示的相关，不能直接把它换成 Vasicek 中潜在资产收益的相关参数。

同为 100 笔贷款、每户 $p=.02$。若独立，组合违约率的标准差为 $\sqrt{.02(.98)/100}=1.40$ 个百分点；若二元违约指示相关 $c=.05$，改为 3.41 个百分点。两者的平均违约率仍为 2%。正相关把更多概率移到“许多户同年违约”和“很少户违约”的年份，扩大资本预算的不确定性。

<a id="detail-03"></a>

### LO 03 · EL 的三个输入在什么时点衡量？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Define and calculate expected loss (EL).</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=22">GARP 2027 Learning Objectives · PDF 第 22 页</a></p></details>

年初贷款本金 100 万；违约前还可能从承诺额度再提 20 万。若违约时平均敞口 120 万，条件损失率 45%，一年违约率 2.5%，且该条件下 EAD 与 LGD 可按给定常数处理，$EL=120(.45)(.025)=1.35$ 万。严格表达为 $P(D)E[EAD\cdot LGD\mid D]$。衰退既推动提额又压低抵押回收时，两个条件均值相乘也会漏掉正协方差。贴现与观察期须与所报 EL 一致。

从分布推导：违约状态损失 $120(.45)=54$ 万元，不违约状态的信用损失按零处理。于是 $E[L]=.025(54)+.975(0)=1.35$ 万元。这个金额用于评估长期平均损失和贷款定价；本年度在上述二点模型里实际损失只会是 0 或 54 万，1.35 万并非违约发生时应收回的款项。

<a id="detail-04"></a>

### LO 04 · UL 的两种定义怎样从同一张表读出？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Define and explain unexpected loss (UL).</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=22">GARP 2027 Learning Objectives · PDF 第 22 页</a></p></details>

一年损失仅有 0 或 100 万，后者概率 2%。期望损失 2 万；标准差口径的 UL 为 $100\sqrt{.02(.98)}=14$ 万。若资本报告改用“99% 分位损失减 EL”，VaR 为 100 万，差额达 98 万。二者都描述均值之外的风险，前者衡量全分布离散，后者瞄准特定置信度。看到“UL”先查教材或题目是否已规定标准差、分位差或资本口径。

<a id="beginner-04"></a>

若把一年看作一次抽样，先超出均值多少？没有违约时损失为 0，比平均少 2 万；违约损失 100 万，比平均多 98 万。按可能性加权的平方偏差是 $.98(0-2)^2+.02(100-2)^2=196$ 万元平方，开方得 14 万。准备 14 万缓冲并加上已提的 2 万，仅覆盖 16 万；一旦遇到 100 万损失仍有巨大缺口。99% 资本要处理的是包括部分违约场景在内的损失阈值，所以需另留 98 万元。

<a id="detail-05"></a>

### LO 05 · 二项组合的平均、标准差和分位是否可互换？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Estimate the mean and standard deviation of credit losses assuming a binomial distribution.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=22">GARP 2027 Learning Objectives · PDF 第 22 页</a></p></details>

80 户贷款独立、同一 PD=.05，每户违约净亏 3 万。违约数 $K\sim Bin(80,.05)$，贷款池损失 $3K$ 的期望 12 万、标准差 $3\sqrt{80(.05)(.95)}=5.848$ 万。计算 95% 分位要找最小 $k$ 满足 $P(K\le k)\ge .95$。这里 $P(K\le6)=0.8947$、$P(K\le7)=0.9534$，所以分位为 21 万。直接用标准正态线性换算会忽略离散台阶。

将违约数写成 $K=\sum I_i$，每户的 $I_i$ 在违约时取 1。因为 $I_i^2=I_i$，一户有 $E[I_i]=p$、$\operatorname{Var}(I_i)=p(1-p)$。80 户独立时交叉协方差为零，故 $E[K]=4$ 笔、$\operatorname{Var}(K)=3.8$ 笔平方。金额损失 $3K$ 乘 3 万后，均值乘 3、方差乘 $3^2$，所以 5.848 万是损失围绕均值的波动尺度，并非要预留的 95% 资本。

## 深读二 · 相关、迁移、资本分解与输入风险

<a id="detail-06"></a>

### LO 06 · Copula 怎样把指定 PD 变成同一情景下的违约名单？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Describe the Gaussian copula model and its application.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=22">GARP 2027 Learning Objectives · PDF 第 22 页</a></p></details>

取相关标准正态向量 $Z$，做变换 $U_i=\Phi(Z_i)$ 后，各 $U_i$ 的边际均匀。对边际违约率 $p_i$，设 $U_i<p_i$ 即违约；由此每户仍有指定 PD，共同出险概率由相关结构决定。例如两户 PD 各 2%，若独立则同年共同出险概率 .04%；潜在变量完全同向时共同出险概率可至 2%。Gaussian copula 的相关是潜在连续变量的参数，不能只从稀少的共同违约样本稳定识别，极尾依赖也需另做检验。

<a id="beginner-06"></a>

实际建清单时，一次模拟给每个借款人抽一个 $U$，它可理解为 0 到 1 间的风险排序。门槛取 .02，若本年抽到 $U_A=.014,U_B=.033$，则 A 违约，B 未违约；若同时抽到 .014 和 .006，两户都坏。对 10,000 个模拟年份，独立抽样时共同出险的期望年数为 $10000(.02)^2=4$；把两户的潜在抽数设得完全相同，期望为 $10000(.02)=200$ 年。单户预期违约年数仍各为 200，区别是两笔大损失会否挤在同年。

<a id="detail-07"></a>

### LO 07 · 将市场共同因子推到坏年份，怎样得到资本？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Describe and apply the Vasicek model to estimate default rate and credit risk capital for a bank.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=22">GARP 2027 Learning Objectives · PDF 第 22 页</a></p></details>

同质、充分分散贷款池、固定 EAD 与 LGD，写潜在资产回报 $A_i=\sqrt\rho\,Y+\sqrt{1-\rho}\epsilon_i$，低于 $\Phi^{-1}(p)$ 即违约。在 $Y=-\Phi^{-1}(c)$ 时，条件违约率为 $\Phi[(\Phi^{-1}(p)+\sqrt\rho\,\Phi^{-1}(c))/\sqrt{1-\rho}]$。设 $p=.01,\rho=.20,c=.99$，坏年份违约率 7.525%；EAD 共 5,000 万、LGD=.5，资本为 $5{,}000(.5)(p_c-.01)=163.13$ 万。浓集组合仍有个别大户风险，不能直接当作无限细分。

推导时先固定 $Y=y$，从 $A_i<\Phi^{-1}(p)$ 解出 $\epsilon_i<[\Phi^{-1}(p)-\sqrt\rho\,y]/\sqrt{1-\rho}$，再对剩下的独立标准正态变量取分布函数。越坏的宏观状态 $y$ 越负，违约门槛越容易穿越。本例最差 1% 宏观分界时点，池损失约为 188.13 万元；平常的平均损失为 25 万。两项相减才得到 163.13 万元的额外吸收能力。

<a id="detail-08"></a>

### LO 08 · 评级迁移如何造成无违约损失？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Describe the CreditMetrics model and explain how it is applied in estimating economic capital.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=22">GARP 2027 Learning Objectives · PDF 第 22 页</a></p></details>

CreditMetrics 先给每户终期评级概率，每种存活评级用相应期限信用曲线重估现金流；违约时用回收价值。设一年后升级、维持、降级、违约的价值为 104、100、85、40 万，概率 .10、.75、.13、.02。均值为 97.25 万。相对均值的经济资本按选定置信度找价值的低尾；即使未违约，降级至 85 仍造成明显下跌。多户组合要共同模拟等级，分别取单户坏分位再加总会丢失联合结构。

若题目规定“以给定期限的预期价值为基准”，则 95% 损失分位对应价值低端的降级情景：违约只有 2%，连同降级累计 15%，于是资本为 $97.25-85=12.25$ 万元。99% 损失分位落入违约情景，资本变为 $97.25-40=57.25$ 万元。两次数字的跳变来自评级状态离散；期间若已付票息，须在同一评价日把票息一并计入各终态价值。

<a id="detail-09"></a>

### LO 09 · 怎样把分散化的好处从总风险分回每笔贷款？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Describe and apply Euler’s theorem to determine the contribution of a loan to the overall risk of a portfolio.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=22">GARP 2027 Learning Objectives · PDF 第 22 页</a></p></details>

若风险函数 $\rho(w)$ 对仓位一次齐次且可微，Euler 分解给 $RC_i=w_i\partial\rho/\partial w_i$，各 $RC_i$ 相加恢复总风险。采用标准差口径，设两笔贷款损失独立，各自的金额标准差为 3、4 万元，组合为 5 万。A 的分量为 $\mathrm{Cov}(L_A,L_A+L_B)/5=9/5=1.8$ 万，B 为 $16/5=3.2$ 万。不要按各自单独波动 3、4 相加。离散 VaR 冲过台阶时导数不一定存在，这种精确微分分配需调整。

将 A、B 现有头寸暂乘比例 $a,b$。独立时风险为 $\sigma(a,b)=\sqrt{9a^2+16b^2}$ 万元，故 $\partial\sigma/\partial a=9a/\sigma$。此处求导时分母取以万元度量的组合标准差。在当前 $a=b=1$，把 A 增持当前数量的 1%，组合风险一阶增加约 $.01(1.8)=.018$ 万元；1.8 万是分回 A 全部现有头寸的风险份额。若两笔相关，还要把交叉项放回平方根求导。

<a id="detail-10"></a>

### LO 10 · 衍生品在违约时到底欠谁的钱？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Explain why it is more difficult to calculate credit risk capital for derivatives than for loans.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=22">GARP 2027 Learning Objectives · PDF 第 22 页</a></p></details>

一笔无担保普通贷款通常以正敞口开始；互换初始价值接近零，但违约日可能成为应收或应付。要沿市场路径模拟违约时刻的正替代成本，按法律可执行的净额集合加总，扣除可实现抵押品，并纳入违约至完成平仓的价格变动。若对手信用恶化恰随本方正敞口上升，产生 wrong-way risk。仅用今日零市值估损或将每笔负市值跨不同对手相抵，都会低估或错配资本。

设同一借款人的普通未摊还贷款在考察日违约时，约定无抵押风险敞口为 10 万元。再看同借款人的一笔无抵押互换，到该日若市场上行，银行的替代价值为 +12 万，若下行则为 −8 万，两种状态先设为等概率。正敞口分别是 12 与 0，平均为 6 万。若借款人又更容易在市场上行时违约，违约样本中的平均敞口就可能高于 6 万；此时直接用无条件平均敞口乘平均违约率会漏掉关联。资本还取决于组合损失尾部，无法凭这两个金额直接读出。

<a id="beginner-10"></a>

沿用上、下行等可能的 12 万或零的正敞口。若两种市场状态下的违约概率分别是 10% 和 2%，违约时损失率都为 50%，银行应逐状态加权得 $EL=.5(.10)(12)(.5)+.5(.02)(0)(.5)=0.30$ 万元。若把无条件的平均正敞口 6 万与平均违约率 6% 直接相乘，再乘 50%，仅得 0.18 万元。违约时的平均正敞口实际为 $[.5(.10)(12)]/.06=10$ 万元，因为违约更常在有大额应收的情况发生。同一客户一笔固定 10 万元的贷款无需为本金另模拟市场路径。

<a id="detail-11"></a>

### LO 11 · 模型输入都能填满表格，为什么仍可能失准？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Describe challenges to quantifying credit risk.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=22">GARP 2027 Learning Objectives · PDF 第 22 页</a></p></details>

可用违约观测少，长违约周期里企业进出样本；“违约”、回收时点和回收费用随数据集定义变化。危机中提款、违约和抵押品价格又由同一冲击驱动。先审查标签、删失、状态关联和大户集中，再分别调整 PD、LGD、EAD 与相关参数做敏感性分析。对未来经济资本，应同时报告区间、情景以及模型未覆盖的风险，避免把一个精确到元的输出当作输入已被精确估计。

只看已经违约的两种等可能情形。轻微衰退时 EAD 100 万、LGD 20%；重度衰退时 EAD 200 万、LGD 60%。按情景先乘后平均，条件平均损失为 $(20+120)/2=70$ 万元；把平均 EAD 150 万与平均 LGD 40% 相乘只得 60 万元。若违约率为 2%，EL 分别为 1.40 和 1.20 万元，差额来自坏情景中两项输入同时上升。

## 合上讲义后

先做“违约与否”的小分布，再求金额均值，再选标准差或分位数。只有充分细分的同质池，才能把坏年条件 PD 直接当成组合违约率。

[本章练习](../04_Practice/VRM-06.md) · [本区来源与核验边界](../07_Sources/VRM.md)

<a id="objectives"></a>

## 英文 Learning Objectives

下列顺序号为本库自建。题目中的动词和范围可与[原件页码及完整映射](../00_Start_Here/Scope.md#vrm-06)逐项核对。

1. [基础讲解](#lo-01) · [精读 01](#detail-01) · Explain the distinctions between economic capital and regulatory capital and describe how economic capital is derived.

2. [基础讲解](#lo-02) · [精读 02](#detail-02) · Describe the degree of dependence typically observed among the loan defaults in a bank’s loan portfolio, and explain the implications for the portfolio’s default rate.

3. [基础讲解](#lo-03) · [精读 03](#detail-03) · Define and calculate expected loss (EL).

4. [基础讲解](#lo-04) · [精读 04](#detail-04) · Define and explain unexpected loss (UL).

5. [基础讲解](#lo-05) · [精读 05](#detail-05) · Estimate the mean and standard deviation of credit losses assuming a binomial distribution.

6. [基础讲解](#lo-06) · [精读 06](#detail-06) · Describe the Gaussian copula model and its application.

7. [基础讲解](#lo-07) · [精读 07](#detail-07) · Describe and apply the Vasicek model to estimate default rate and credit risk capital for a bank.

8. [基础讲解](#lo-08) · [精读 08](#detail-08) · Describe the CreditMetrics model and explain how it is applied in estimating economic capital.

9. [基础讲解](#lo-09) · [精读 09](#detail-09) · Describe and apply Euler’s theorem to determine the contribution of a loan to the overall risk of a portfolio.

10. [基础讲解](#lo-10) · [精读 10](#detail-10) · Explain why it is more difficult to calculate credit risk capital for derivatives than for loans.

11. [基础讲解](#lo-11) · [精读 11](#detail-11) · Describe challenges to quantifying credit risk.

---

上一篇 [VRM-05 · Country Risk: Determinants, Measures, and Implications](../02_Core_Readings/VRM-05.md)　｜　**下一篇** [VRM-07 · Operational Risk](../02_Core_Readings/VRM-07.md)
