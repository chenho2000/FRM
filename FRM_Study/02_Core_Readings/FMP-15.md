# FMP-15 · 奇异期权的合同阅读法

<a id="read-nav"></a>

**官方 Reading [FMP–15]** · Exotic Options · [英文 LO 与出处](#objectives)。分两次阅读时，第二次从[「逐条把异型条款写成支付函数」](#lo-05)接起。

**读完可做**　读懂异型期权的支付条款，辨认观察路径、障碍、多个标的和静态复制的作用。

**建议先修**　[FMP-12 · Options Markets](../02_Core_Readings/FMP-12.md)、[FMP-14 · Trading Strategies](../02_Core_Readings/FMP-14.md)

第 47 / 70 篇 · [总入口](../README.md) · [教学路线](../00_Start_Here/Route.md)

**分次精读**　[LO 01–03](#detail-01) · [LO 04–07](#detail-04)。每组读完，可以从下一组接着读。

两个交易日里，股价可能先冲高再回到原地，也可能始终不动。只看终价的权利付得一样，设有触碰记录的权利则可能差很多。读条款时先标出观察日、触发事件、支付公式与行权人。

<a id="lo-01"></a>
<a id="lo-02"></a>
<a id="lo-03"></a>

### 定制与“零成本”

Plain vanilla call/put 的标的、执行价及行权日简单；exotic 改变观察路径、支付函数、标的组合或行权条件。企业想保护一个月平均采购价、只覆盖突破预算后的损失，均会需要定制。零初始成本可通过降低有利一侧、卖出别的权利或将保费融资实现。若产品今天值 3，搭配一笔今天借 3、一年后还 3.15 的融资，今天净额为零，但到期 payoff 减 3.15。合并后的经济风险和原权利不同，交易存在融资和信用条件。

<a id="lo-04"></a>

### 美式权利怎样变成非标准

连续可行权的 American 若改成只准季度末行权，即 Bermudan；也可设最初几个月不能行权的 lockout，或约定随时间变化的行权价。其他条件相同，缩小允许行权日期不会增加买方权利价值。

<a id="lo-05"></a>

### 逐条把异型条款写成支付函数

令 $S_T$ 为终价，$S_u$ 为中途价格，$1_E$ 表示条件 $E$ 成立取 1。不同产品可共享同一终价，却需要不同数据。
- **Gap、binary**。Gap call 的触发价 $H$ 与计款价 $K$ 不同，按约自动支付 $(S_T-K)1_{\{S_T>H\}}$，可为负。例如 $H=90,K=100,S_T=95$，付 −5。Cash-or-nothing binary 越过阈值只付固定额 $M$；asset-or-nothing 可交一单位标的。
- **Forward start、compound、chooser**。远期起始 call 在将来 $u$ 才按 $S_u$ 定执行价，例如 $(S_T-S_u)^+$。Compound 的标的是另一份期权，例如在 $u$ 可支付 $K_1$ 获得尚未到期的 call，届时权利值 $(c_u-K_1)^+$。Chooser 先买一份权利，至 $u$ 决定以后持有 call 或 put，选择当日价值 $\max(c_u,p_u)$。
- **Barrier、lookback、Asian**。敲入需触及障碍才生效；敲出触及则消失，需约定连续或离散监测及返还款。固定执行价 lookback call 按观察期最高价支付 $(\max S_t-K)^+$，浮动执行价 lookback call 按 $S_T-\min S_t$ 支付。Asian 平均价 call 以 $(\bar S-K)^+$ 支付；算术或几何平均和采样日期必须写明。
- **Exchange、basket**。Exchange option 可用一单位资产 2 换资产 1，到期 $(S_{1T}-S_{2T})^+$；basket call 为 $(\sum_i w_iS_{iT}-K)^+$。对篮子取正部不同于逐项取正部后求和，相关性因此改变价值。[伊利诺伊大学异型期权讲义](../07_Sources/FMP.md#exotic)

<a id="lo-06"></a>

### 行情波动本身也能成为标的

Volatility swap 长波动方收 $N_\sigma(\sigma_{\rm real}-K_\sigma)$；variance swap 长方收 $N_v(\sigma_{\rm real}^2-K_v)$。约定波动率使用小数并按年化计算，20% 对 25% 时，若波动 strike=0.20、方差 strike=0.04，则两者每单位名义的净额分别 0.05、0.0225；名义单位不同，不能直接比较这两个量的大小。方差对波动率的暴露呈凸性；若合同用“波动率点”，必须换算名义乘数。

<a id="lo-07"></a>

### 静态复制复制的是哪个事件

Static replication 在建仓时选择现金、香草期权等持仓，余期无需连续追随标的调整，目标是在所有相关状态匹配现金流。相同 $K,T$、无 rebate、同监测规则的一对 knock-in call 与 knock-out call，在每条路径恰有一个保留，故两者合成 vanilla call；于是持 vanilla、卖 knock-in 可复制 knock-out。再看一项无须障碍期权的近似。若要复制到期股价超过 $K$ 支付 1 元的 binary，可买一份执行价 $K$ 的 call、卖一份 $K+\varepsilon$ 的 call，再将两腿数量都乘以 $1/\varepsilon$。低于 $K$ 两腿均为零，高于 $K+\varepsilon$ 时价差恰付 1，仅在狭窄过渡带内线性增长。行权价越密集，过渡带越窄，所需名义头寸及交易成本却可能上升。离散行权价、监测规则不同、市场无法成交及模型误差均会留下风险。

<a id="deep-dive"></a>

## 把奇异合约条款翻译成可定价的信息

<a id="detail-01"></a>

### LO 01 · 同一终价能不能唯一决定支付？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Define and contrast exotic derivatives and plain vanilla derivatives.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=17">GARP 2027 Learning Objectives · PDF 第 17 页</a></p></details>

欧式 vanilla call 只需 $S_T,K$ 算 $(S_T-K)^+$；若合同规定“期间未下穿 90 才支付”，两条终价 110 的路径可给不同结果。需要保存监测频率、价格来源、假日处理和是否返还费用。另有只依终价但函数不连续的 binary，也属异型；所以 exotic 不等于一概路径依赖。先辨认触发条件，再写有效时的支付和终止后义务。

<a id="beginner-01"></a>

选相同执行价 100 元和相同终价 110 元。路径甲依次为 100、95、110，路径乙为 100、85、110；合约仅按这三个时点观察，触及或低于 90 即敲出，且没有返还款。普通 call 到期支付在两条路径上都是 $110-100=10$ 元。敲出型在甲付 10、在乙付零。若换成“终价超过 100 固定付 3 元”的现金二元期权，两条路径又都付 3 元。要区分异型条款修饰的是观察路径还是最终支付金额，写两行路径比只看产品名更直接。

<a id="detail-02"></a>

### LO 02 · 什么现实业务需求值得接受一份难以退出的合约？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Describe some of the reasons that drive the development of exotic derivative products.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=17">GARP 2027 Learning Objectives · PDF 第 17 页</a></p></details>

航空公司的采购是整月分批买油。普通月末 call 保护单一终价，月中高价已实际支付，导致保护与成本错配。按同一采样日历的 arithmetic Asian call 可更贴近平均采购价。客户也可能为减少初始保费而出售某些尾部权利，或需要跨资产交换和特定触发条件。定制好处是匹配；代价是报价来源少、模型校准困难、提前退出价差和对手依赖，必须把这几类成本放入选择。

<a id="beginner-02"></a>

一家航空公司分两天各买 1 桶油，两个采购价为 120、80 元。预算价是每桶 90，实际总成本 200 元，比预算 180 多 20 元。若买入名义 2 桶、执行价 90 的平均价看涨期权，两天算术均价为 100，支付 $2\max(100-90,0)=20$ 元；若买的是同样名义和执行价的期末价看涨期权，终价为 80，支付零。这个对照暂不计权利金。采购量若不相同，按交易量加权的实际采购均价还会与合约的等权均价产生偏差。

<a id="detail-03"></a>

### LO 03 · 零初始现金为什么不等于零经济成本？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Explain how any derivative can be converted into a zero-cost product.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=17">GARP 2027 Learning Objectives · PDF 第 17 页</a></p></details>

一张保护性 put 初值 2.5，搭配卖出一个同期限、价值恰为 2.5 的 call，构成零权利金 collar。持股者保留下行地板，同时交出了高于上端执行价的收益。若可按 4% 年有效利率借款，也可今天借 2.5 支付原权利金，一年后偿还 2.60，合成净支付是原支付减 2.60。任何融资或附加义务均有价格、抵押或信用条件，零初值说明收入与成本今天相抵。

<!-- reread-fmp-start -->

令 put 执行价 95、卖出的 call 执行价 110，到期股价 130。零权利金 collar 中 put 不执行，短 call 负担 20 元，持有的股票等效卖价被封在 110。若采用借 2.5 买 put 的方案，股票仍值 130，须还本息 2.60，净为 127.40。两种结构今天都可以没有净权利金支出，上涨情景的义务显著不同。

<!-- reread-fmp-end -->

<a id="detail-04"></a>

### LO 04 · 限制行权日期与改变执行价各影响哪一步？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Describe how standard American options can be transformed into nonstandard American options.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=17">GARP 2027 Learning Objectives · PDF 第 17 页</a></p></details>

在二叉树每个可行权节点取“立即支付”和“贴现继续价值”较大者。Bermudan 仅指定日期可行权；lockout 禁止最初一段期间执行；有的非标准合约令 $K$ 随日期变化。若今天可行权值 8、继续价值 7，普通 American 今日值 8，而今天仍在 lockout 则只能得 7。允许日期集合从小扩到大、其余条款保持时，买方价值不会下降；若扩日期的同时提高执行价则不能沿用此单调结论。

<a id="beginner-04"></a>

在股票 42 元的同一个观察日，一份执行价 50 元的卖权立即行权可以净收 $50-42=8$ 元。假定保持到下一允许日期的模型价值折现到今天为 7 元，普通美式今天取 8 元；若今天不在百慕大式卖权约定的行权日历上，只得继续持有，今天值 7 元。再给第二份合约新增今天的行权权利，但规定仅今天执行价为 48 元、未来条款完全相同，今天可选的是 6 和 7，故仍会等，到手的价值还是 7 元。允许操作与值得操作是两个判断。

<a id="detail-05"></a>

### LO 05 · 拿两条实际路径，怎样区分十种异型权利？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Identify and describe the characteristics and payoff structures of the following exotic options: gap, forward start, compound, chooser, barrier, binary, lookback, Asian, exchange, and basket options.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=17">GARP 2027 Learning Objectives · PDF 第 17 页</a></p></details>

设今日股价 100，中间观察 $S_u=85$，到期 $S_T=110$，只在这三个时点观察。**Gap** call 若触发价 105、结算执行价 103，触发后支付 7；**binary** 若相同触发但固定付 5，则只付 5。**Forward start** 若执行价取中间价则付 25；**compound** 在 $u$ 决定是否花 4 买内层 call，若当时内层市值为 7，外层当日行权净值 3；**chooser** 在 $u$ 选择后续 call 或 put，若二者当时价值 7、12，则选择 put，当日合约值 12，不以未来已知终价倒推决定。

**Barrier** 若是 90 down-and-out、无返还，跌到 85 即作废；**lookback** 浮动执行价 call 取 $110-\min(100,85,110)=25$；**Asian** 平均价 call、$K=100$，三次算术平均 98.33，支付 0。若改路径为 $100,105,110$，同终价下 barrier 可存续、lookback 变 10、Asian 支付 5。**Exchange** 若可用一份终价 95 的乙资产换一份终价 110 的甲资产，付 15；**basket** 以各半权重、$K=100$ 则付 2.50。观察日、权重和单位是输入的一部分。

<!-- reread-fmp-start -->

Gap 的触发价和结算执行价可以分开。若合约规定 $S_T>105$ 时**自动支付** $S_T-110$，取 $S_T=107$，则触发后是 −3 元。若文本另给持有人拒绝负支付的选择，结果才会截断为零。同样以 105 触发、触发后固定付 5 元的 cash-or-nothing binary 则支付 5 元。写对指示条件以后仍须检查触发后具体付什么。

<!-- reread-fmp-end -->

<a id="detail-06"></a>

### LO 06 · 波动从 20% 变到 30%，两种 swap 的支付为何不是同比例？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Describe and contrast volatility swaps and variance swaps.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=17">GARP 2027 Learning Objectives · PDF 第 17 页</a></p></details>

以小数年化，variance swap 长方收 $N_v(\sigma_{\rm real}^2-K_v)$，volatility swap 长方收 $N_\sigma(\sigma_{\rm real}-K_\sigma)$。取敲定方差 .04、波动 .20，各自名义数值均为 100,000，最终实际波动 .30，则支付分别 5,000 和 10,000 元。两者的名义单位不同，比较需先换同一初始敏感度。方差支付对波动率凸，公平波动交割水平通常不能由公平方差直接开平方获得，还要考虑不确定性和凸性。

<!-- reread-fmp-start -->

若希望在约定波动 .20 附近让两份合约对小幅 $\Delta\sigma$ 的金额反应相同，方差腿的一阶斜率是 $2(.20)N_v$，波动腿为 $N_\sigma$。取 $N_v=100000$、$N_\sigma=40000$。实现波动 .30 时分别付 5,000 和 4,000；实现 .10 时分别付 −3,000 和 −4,000。两边差额均为 1,000，来自 $N_v(\Delta\sigma)^2$，展示了相同初始斜率仍不能复制弯曲支付。

<!-- reread-fmp-end -->

<a id="detail-07"></a>

### LO 07 · 哪一种复制能在每条路径保持，哪一种只是近似？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Explain the basic premise of static option replication and how it can be applied to hedging exotic options.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=17">GARP 2027 Learning Objectives · PDF 第 17 页</a></p></details>

若同条款的 knock-in 与 knock-out 无 rebate 且触发互补，其支付逐路径合成 vanilla；这是可逐状态检查的精确关系。近似复制 binary 时，可买 $K=100$ call、卖 $K=101$ call，各一单位，组合在 $S_T\ge101$ 支付 1，在 $S_T\le100$ 支付 0，在 100.4 只付 0.4。相比“高于 100 就付 1”的目标，过渡带内存复制缺口。缩窄执行价间距并扩大头寸可缩窄缺口，但报价价差、可交易执行价和跳跃风险限制实际效果。

<a id="beginner-07"></a>

要复制一份“终价高于 100 即付 1 元”的权利，先以相同到期的普通 call 做实验。买 100 call、卖 100.20 call，若终价 101，两腿分别付 1 和 .80，净额只有 .20 元。因此要配五组价差，才把较高终价区的净额放大到 1 元。终价 99 时两腿都不执行，目标与复制均付零；终价 100.10 时，每组净付 .10，五组合计 .50 元，目标却已付 1 元，仍差 .50 元。静态指建仓后按这套固定数量持有；把区间再缩窄会使所需手数变大，现实买卖价差和交易成本也更重要。

[本章专题来源与版本](../07_Sources/FMP.md#exotic) · [新增算例复核](../08_Quality_Checks/Deep-FMP.md)

## 读后检验

给定两个终价相同的路径，选出会给不同 payoff 的三种合同；再写出它们分别需要保存的中间数据。

[英文自测](../04_Practice/FMP-15.md) · [分主题来源与核验范围](../07_Sources/FMP.md)

<a id="objectives"></a>

## 英文 Learning Objectives

下列顺序号为本库自建。题目中的动词和范围可与[原件页码及完整映射](../00_Start_Here/Scope.md#fmp-15)逐项核对。

1. [基础讲解](#lo-01) · [精读 01](#detail-01) · Define and contrast exotic derivatives and plain vanilla derivatives.

2. [基础讲解](#lo-02) · [精读 02](#detail-02) · Describe some of the reasons that drive the development of exotic derivative products.

3. [基础讲解](#lo-03) · [精读 03](#detail-03) · Explain how any derivative can be converted into a zero-cost product.

4. [基础讲解](#lo-04) · [精读 04](#detail-04) · Describe how standard American options can be transformed into nonstandard American options.

5. [基础讲解](#lo-05) · [精读 05](#detail-05) · Identify and describe the characteristics and payoff structures of the following exotic options: gap, forward start, compound, chooser, barrier, binary, lookback, Asian, exchange, and basket options.

6. [基础讲解](#lo-06) · [精读 06](#detail-06) · Describe and contrast volatility swaps and variance swaps.

7. [基础讲解](#lo-07) · [精读 07](#detail-07) · Explain the basic premise of static option replication and how it can be applied to hedging exotic options.

---

上一篇 [FMP-14 · Trading Strategies](../02_Core_Readings/FMP-14.md)　｜　**下一篇** [FMP-16 · Properties of Interest Rates](../02_Core_Readings/FMP-16.md)
