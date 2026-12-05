# FRM-06｜怎样对冲不止一个风险因子

<a id="read-nav"></a>

**官方 Reading [FRM–6]** · The Arbitrage Pricing Theory and Multifactor Models of Risk and Return · [英文 LO 与出处](#objectives)

**建议先修**　[FRM-05 · Modern Portfolio Theory (MPT) and the Capital Asset Pricing Model (CAPM)](../02_Core_Readings/FRM-05.md)、[QA-08 · Regression with Multiple Explanatory Variables](../02_Core_Readings/QA-08.md)

第 35 / 70 篇 · [总入口](../README.md) · [教学路线](../00_Start_Here/Route.md)

**分次精读**　[LO 01–02](#detail-01) · [LO 03–05](#detail-03)。每组读完，可以从下一组接着读。

**相关讲义**　[市场 beta 与 CAPM](FRM-05.md)、[多元回归](QA-08.md)。

**读完可做**　从预期因子溢价估计回报，并用两个可交易工具同时消去两个因子敞口。

<a id="lo-01"></a>

### 从同样风险不应长期有两种价格出发

某经理发现两个充分分散的组合对市场和利率意外冲击的敏感度几乎相同，预期回报却相差很大。若可低成本买卖和做空，又能消除剩余个体风险，买入预期回报高的一组、卖出另一组，会在几乎无共同风险且少占初始资金的条件下获得正预期收益。Arbitrage Pricing Theory（APT，套利定价理论）据此约束预期收益：不同资产对共同风险的补偿必须近似线性一致。单笔有风险的价差交易仍可能亏损；无套利推理针对可构建的分散组合。

APT 假设有共同因子驱动收益、足够多资产能分散个体冲击、市场竞争使套利难以长期存在。CAPM 从均值方差选择和市场出清推出唯一的市场 beta；APT 容许多个定价因子，也未替研究者指定其身份。历史上预测能力强的变量未必就是获补偿的共同风险。

<a id="lo-02"></a>

### 先把因子冲击、载荷和溢价分开

写一个 realized-return model（已实现回报模型）：
$$R_i=E(R_i)+b_{i1}f_1+b_{i2}f_2+\epsilon_i.$$
这里 $f_k$ 表示本期因子相对于预期的意外变动，均值取零；$b_{ik}$ 是 factor loading / factor beta（对该因子的敏感度）；$\epsilon_i$ 是未被共同因子解释的个体冲击。若利率因子按「上升 1 个百分点」编码，$b$ 的单位就应是每 1 个百分点利率冲击引发的收益变化。用历史回归估载荷，要注意频率、样本期、因子相关导致误差、载荷随时间变化，以及用来对冲的工具是否可交易。

<a id="lo-03"></a>

### 单因子与多因子回报预算

对定价关系，令 $\lambda_k$ 为每单位因子暴露的预期溢价。若所有因子以可比收益口径表示，$E(R_i)=r_f+\sum_k b_{ik}\lambda_k$。例：一年无风险率 2%、市场溢价 5%、市场载荷 1.2，则单因子预测 $2\%+1.2(5\%)=8\%$。加入信用因子，预期溢价 2%、载荷 $-0.4$，预测变为 $8\%-0.4(2\%)=7.2\%$。负载荷可在该因子不利时提供保护。若某月信用意外变动 $+3\%$，对该资产当月意外回报的该项贡献是 $-1.2\%$；不能将这个一次性冲击塞进年预期溢价的位置。

<a id="lo-04"></a>

### 用联立方程找出头寸

以 100 万元市值为一个持仓单位，原组合一个单位的两个因子金额敞口为 $(1.2,0.6)$，单位都是每单位因子收益变化所对应的百万货币金额系数。工具 A 每单位名义敞口为 $(1,0.2)$，B 为 $(0.5,1)$。令 $x,y$ 为加到原组合上的工具单位数，正数买、负数卖。令净敞口为零：
$$1.2+x+0.5y=0,\qquad 0.6+0.2x+y=0.$$
代入 $x=-1.2-0.5y$，得 $0.36+0.9y=0$，所以 $y=-0.4,x=-1$。卖出 A 的 100 万元单位、卖出 B 的 40 万元单位，两因子净敞口均为零；卖空产生的现金按题设另行管理，若需预算中性可配置无因子敞口的现金资产。若两工具的载荷向量成比例，矩阵奇异，就不能对任意两种独立暴露同时精确匹配。剩余风险还包括个体波动、非线性、滑点和载荷估错，实际需定期重估。

<a id="lo-05"></a>

### Fama–French 三因子怎样读

经典股票 three-factor model 用市场超额回报、SMB（small minus big，小市值组合收益减大市值组合收益）、HML（high minus low，高账面市值比的价值组收益减低账面市值比的成长组收益）。SMB、HML 是构造出的组合收益差，单位为回报率。以超额收益回归可得截距 $\alpha$，以及对三组因子的载荷：
$$R_i-r_f=\alpha+b_M(R_M-r_f)+b_S SMB+b_H HML+\epsilon_i.$$
若年期 $r_f=2\%$，三项预期溢价分别为 5%、2%、3%，载荷为 1.1、0.4、$-0.3$，假定预期残差和截距均为零，预期总回报 $2+1.1(5)+0.4(2)-0.3(3)=7.4\%$。正 $b_S$ 表示更像小盘组合；负 $b_H$ 表示在该因子定义下更像成长股。它描述收益共变，不能单凭符号证明经理真的买了哪些股票。

<a id="deep-dive"></a>

## 逐项精读

<a id="detail-01"></a>

### LO 01 · APT 的套利论证需要怎样的组合？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Explain the Arbitrage Pricing Theory (APT), describe its assumptions, and compare the APT to the CAPM.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=6">GARP 2027 Learning Objectives · PDF 第 6 页</a></p></details>

设两个已经充分分散的组合有相同的两个因子载荷，但模型预期回报分别为 7% 和 8%。买入后者、卖空前者相同初始市值，初始净投资和主要因子敞口相抵，留下 1 个百分点的预期差。若特有风险可通过许多小头寸分散、融资卖空摩擦可忽略，这样的价差难以在竞争中长期存在，于是期望回报近似等于无风险率加各载荷乘因子溢价之和。两只个股即使载荷相同，也可能有很大特有损失；它们的收益差不是保证无风险的利润。

CAPM 还把定价因子具体识别为市场超额回报，由均值—方差选择和市场清算导出。APT 从收益的少数共同因子结构与无套利出发，不单靠理论告诉你究竟要用通胀意外、期限利差还是其他因子。模型中加入更高解释度的变量，也不保证该变量的风险在横截面上有溢价。

再给预期收益较高的组合一个不能分散的残余事件：买高卖低形成的组合在两个等概率状态分别赚 3 万与亏 1 万，初始净投资为零，预期赚 1 万，但有一半概率亏钱。只有在交易可行且所有状态均无损、至少一态有正收益时才是严格套利。APT 以充分分散使残余风险缩小；发现样本中的正超额收益还需检验是否遗漏共同因子和成交成本。

<a id="detail-02"></a>

### LO 02 · 区分“冲击、载荷、溢价”后做一次风险归因

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Describe the inputs, including factor betas, to a multifactor model and explain the challenges of using multifactor models in hedging.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=6">GARP 2027 Learning Objectives · PDF 第 6 页</a></p></details>

将实际回报写成 $R=E[R]+b_1u_1+b_2u_2+\epsilon$，$u$ 表示未预料的因子变化，$\epsilon$ 是未被因子解释的个体部分。若用百分点计，同期利差信号意外上升 0.4 个百分点、利差载荷为 −2，因子对此期回报的贡献为 −0.8 个百分点。若模型中的利率改用 bp 表示，40 bp 对应的每 bp 系数应缩小为原值的百分之一。尺度改变时，经济敞口应不变。

预计承担该因子的回报补偿用因子溢价 $\lambda$ 表示；当期冲击已经发生，即便很大，也不能直接拿它填未来的 $\lambda$。选择套保工具还需它对因子的敏感度够稳定，能在坏状态成交，并且新增的其他载荷也能测量。若两个可交易工具的载荷几乎相同，微小估计误差就能让求得的对冲头寸剧烈摆动。

例如需要抵消的二因子暴露是 $(1,0)$ 万元/单位冲击，工具 A、B 每手暴露分别为 $(1,1)$ 和 $(1,1.01)$。设 $x,y$ 为带符号手数，要求 $1+x+y=0,\ x+1.01y=0$，解出卖 101 手 A、买 100 手 B。若 B 第二项真实暴露是 1.00，第二项套保后还剩 $-101+100=-1$。小小的载荷误差作用在大手数上，模型中“恰好对冲”就可能伴随很高的交易和融资成本。

<a id="detail-03"></a>

### LO 03 · 单因子与多因子估值会怎样得出不同要求？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Calculate the expected return of an asset using a single-factor and a multifactor model.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=6">GARP 2027 Learning Objectives · PDF 第 6 页</a></p></details>

假设无风险年率 2%，市场年溢价 5%，某资产市场载荷 0.8。单因子模型给 $2\%+.8(5\%)=6\%$。现有额外因子，溢价为 1.5%、载荷为 −0.6，并假定在这个多因子例子中市场载荷与市场溢价维持上述值。重新代入得到 $6\%-.6(1.5\%)=5.1\%$。负载荷所带来的 0.9 个百分点折减只因它在这个有正溢价的方向上提供了对冲。

实际从单因子重新拟合多因子时，若两因子相关，原市场载荷通常也会变，不能在旧输出上机械“加一行”。还需辨认输入是总市场回报还是已扣无风险的市场溢价。遗漏截距或对无风险率扣两次，都会让组合融资成本的解释错位。

用复制组合来选式：以无风险投资为起点，再叠加若干个初始净投入为零、每单位只暴露于一个因子的头寸。一个单位第 $j$ 因子交易的预期超额回报是 $\lambda_j$，持有 $b_j$ 单位提供 $b_j\lambda_j$。在这个定价模型下，加上现金的时间价值才得到资产总预期回报 $r_f+\sum_j b_j\lambda_j$。因此题中写“超额回报”时先保留求和部分，只有问“总回报”时才加 2%。

<a id="detail-04"></a>

### LO 04 · 两个工具的手数是怎样由两个方程决定的？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Explain how to construct a portfolio to hedge exposure to multiple factors.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=6">GARP 2027 Learning Objectives · PDF 第 6 页</a></p></details>

原交易簿的两个因子金额暴露为 $(90,45)$ 万元/单位冲击。工具 A 每个交易单位为 $(10,5)$，工具 B 为 $(2,-5)$。设增持的带符号数量为 $x,y$，需满足 $90+10x+2y=0$、$45+5x-5y=0$。第二式给 $x=y-9$；代第一式得 $12y=0$，故 $y=0,x=-9$。直觉上，虽然存在两个风险因子，原头寸的暴露比例正好与 A 相同，一个工具就够。

若第二项原暴露变为 57，则第二式给 $x=y-11.4$，代第一式得 $y=2,x=-9.4$。反代检查：$90-94+4=0$、$57-47-10=0$。实际只许整数手时，取 $x=-9,y=2$ 残余 $(4,2)$，须判断是否在限额内；另需承担交易成本与工具的特有风险。不能因第一列已归零而默认第二列也归零。

<a id="beginner-04"></a>

这里的“金额暴露”是一种斜率。原交易簿第一项 90，表示仅因子一向上变 1 个规定单位时，损益近似增加 90 万；工具 A 每买 1 手只增加 10 万，所以 $x$ 手的增量是 $10x$。要防两类冲击各自变化，必须让每一列原损益与工具损益的合计都为零。这就是两条方程的来源。以第二种题设、实际做空 9 手 A、做多 2 手 B 为例，剩余斜率为第一因子 $90-90+4=4$、第二因子 $57-45-10=2$。若次日第一因子跌一个单位、第二因子涨半个单位，在一阶近似下净损益 $4(-1)+2(.5)=-3$ 万元。小数手解回答连续调仓的理论目标，整数手的残余才是交易后真正需要监测的部分。

<a id="detail-05"></a>

### LO 05 · Fama–French 的多空因子代表了什么？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Describe and apply the Fama-French three-factor model in estimating asset returns.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=6">GARP 2027 Learning Objectives · PDF 第 6 页</a></p></details>

在美国三因子常用构造中，市场因子为市场回报减无风险率；SMB（small minus big）是小市值组合相对大市值组合的回报差；HML（high minus low）是高账面市值比组合相对低比率组合的回报差。HML 的 high 指 book-to-market 较高，不能从公司股价绝对金额高低判断。给定六个分类组合后，SMB 从三类小盘收益的平均减三类大盘平均；HML 从两个高账面市值比收益的平均减两个低比率平均。[因子组合构造](../07_Sources/FRM.md#s10)

以小盘价值/中性/成长同期间收益 6%、4%、2%，大盘对应 4%、3%、1% 为教学输入。SMB 为 $4\%-8\%/3=1.3333\%$，HML 为 $(6+4)/2-(2+1)/2=3.5$ 个百分点。若市场超额回报 2%、无风险回报 0.3%，经理估得载荷 $(1,.5,-.2)$，取截距和残差为零，模型拟合总回报为 $.3+2+.5(1.3333)-.2(3.5)=2.2667\%$（式中以百分点相加）。这是已实现因子回报的归因；做前瞻估计必须换成相应持有期的预期因子溢价。

如果问题改问“下一年预期收益”，保持载荷 $(1,.5,-.2)$，分别给预期年溢价 5%、2%、3% 和无风险年率 2%，再假设预期截距及残差为零，则 $E[R]=2\%+1(5\%)+.5(2\%)-.2(3\%)=7.4\%$。这里负 HML 载荷削减 0.6 个百分点。使用上一段某一期真实 SMB 或 HML 来预测，会额外假设过去的单次实现刚好等于未来平均溢价。

## 合上讲义后

给出两个问题的不同答案：「本月哪个因子超预期」与「多承担一单位风险长期要求多少回报」。再不看书重做两因子对冲，变动任一工具的第二项载荷，判断原方案还能否抵消风险。

**依据与边界**　英文 LO 确定考试范围。下列公开资料支持对应概念或事实，例子与讲解为教学自编。[S08](../07_Sources/FRM.md#s08) · [S10](../07_Sources/FRM.md#s10)

[练习](../04_Practice/FRM-06.md) · [解析](../05_Solutions/FRM-06.md) · [分区复习](../03_Review_Handbooks/FRM.md)

<a id="objectives"></a>

## 英文 Learning Objectives

下列顺序号为本库自建。题目中的动词和范围可与[原件页码及完整映射](../00_Start_Here/Scope.md#frm-06)逐项核对。

1. [基础讲解](#lo-01) · [精读 01](#detail-01) · Explain the Arbitrage Pricing Theory (APT), describe its assumptions, and compare the APT to the CAPM.

2. [基础讲解](#lo-02) · [精读 02](#detail-02) · Describe the inputs, including factor betas, to a multifactor model and explain the challenges of using multifactor models in hedging.

3. [基础讲解](#lo-03) · [精读 03](#detail-03) · Calculate the expected return of an asset using a single-factor and a multifactor model.

4. [基础讲解](#lo-04) · [精读 04](#detail-04) · Explain how to construct a portfolio to hedge exposure to multiple factors.

5. [基础讲解](#lo-05) · [精读 05](#detail-05) · Describe and apply the Fama-French three-factor model in estimating asset returns.

---

上一篇 [FRM-05 · Modern Portfolio Theory (MPT) and the Capital Asset Pricing Model (CAPM)](../02_Core_Readings/FRM-05.md)　｜　**下一篇** [FMP-04 · Introduction to Derivatives](../02_Core_Readings/FMP-04.md)
