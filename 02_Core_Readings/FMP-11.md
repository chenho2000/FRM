# FMP-11 · 商品远期中的仓储和库存价值

<a id="read-nav"></a>

**官方 Reading [FMP–11]** · Commodity Forwards and Futures · [英文 LO 与出处](#objectives)。分两次阅读时，第二次从[「用 lease rate 重建复制」](#lo-06)接起。

**读完可做**　把储存、收益与便利收益纳入持有成本，判断商品远期定价边界。

**建议先修**　[FMP-10 · Pricing Financial Forwards and Futures](../02_Core_Readings/FMP-10.md)

第 43 / 70 篇 · [总入口](../README.md) · [教学路线](../00_Start_Here/Route.md)

**分次精读**　[LO 01–03](#detail-01) · [LO 04–07](#detail-04) · [LO 08–11](#detail-08)。每组读完，可以从下一组接着读。

工厂下周停产和年底买贵是两种损失。即使远期允许年底买到铜，它今天也不能投入生产。商品库存的这项服务使简单的金融资产定价需要调整。

## 第一段 · 谁能复制一吨现货

<a id="lo-01"></a>
<a id="lo-02"></a>
<a id="lo-03"></a>

### 实物持有的成本与服务

商品可消耗、有品级、地点、季节、储运限制。Storage cost 是仓储保险等持有支出；convenience yield（便利收益率）是随时有库存、能防断供的隐含服务价值；lease rate 是把商品借出获得的租借收益。三者不可随意相加。Carry market 通常指远月价格体现把现货持有到未来的成本。农产品受收成、天气和库存周期影响，金属受工业需求及矿产供应影响，能源还受运输管线、仓容及季节影响。天气衍生品按温度等指数结算，天气本身不能储存，不能对其机械套用仓储套利。

<a id="lo-04"></a>
<a id="lo-05"></a>
<a id="lo-07"></a>
<a id="lo-08"></a>

### 上界怎样由一笔交易得到

现货 50 元/桶，储存一年所需费用今天一次付 2，年有效融资 5%，且现货可购可储、能按约交付。买货兼付仓储共借 52，一年债务 $52(1.05)=54.60$。若能卖远期 57，到期交货还款锁 2.40。因此无摩擦下 $F\le(S+U)/D$，$U$ 是到期前储存费用现值。无持货便利且能反向套利的投资型商品，关系成为等式。比例连续仓储率 $u$、便利收益率 $y$ 下常写 $F=Se^{(r+u-y)T}$；例如 $S=50,r=5\%,u=2\%,y=4\%,T=1$，得 $51.52$。便利收益越高，远期相对便宜。若无法借出现货或持有人需要实物，远期偏低未必可套利。

<a id="lo-06"></a>

### 用 lease rate 重建复制

若可借贷实物，租借按年连续比例 $\ell$ 以实物支付（已按合约处理仓储，不能再双计），今日买 $e^{-\ell T}$ 单位借出，届满收回 1 单位。借钱融资得到 $F=S e^{(r-\ell)T}$；$S=100,r=5\%,\ell=2\%,T=1$ 时 $F=103.05$。实际借贷费、仓储责任及便利权益由合同决定，教材中不同符号需先对齐。

## 第二段 · 期货曲线与市场预期

<a id="lo-09"></a>
<a id="lo-10"></a>

### 合约锁住交货价，未锁住未来现货的预测误差

买远期并持有一笔到期能付 $F$ 的无风险资产，可合成到期一单位商品；今日仅需 $DF$ 预付价值。若到期商品现金价值为 $S_T$，该合成持仓的物理概率预期增长由 $\mathbb E[S_T]/(DF)$ 决定。其所需风险补偿越高，其他条件相同，$F$ 可低于预期现货；单期有效模型下 $F=\mathbb E[S_T](1+r)/(1+k)$，$k$ 是该终值风险的必要回报。分散化模型下能被分散的 idiosyncratic risk 无独立风险溢价，共随市场波动的系统风险可获补偿。库存限制等会破坏简化模型。

<a id="lo-11"></a>

### 给 backwardation 指明比较对象

期货曲线语境比较今天的期货与今天的现货，$F>S_0$ 常称 contango，$F<S_0$ 常称 backwardation。风险溢价语境中的 normal backwardation 比较 $F$ 与预期未来现货，即 $F<\mathbb E[S_T]$；反向时有时称 normal contango。例如现货 50、远期 52、预期终价 55，可同时呈现向上的现货—远期价差以及 normal backwardation。题目若只给两个可观察价格，就不能判定预期溢价。[CME 对可观察曲线的用法](../07_Sources/FMP.md#commodity)

<a id="deep-dive"></a>

## 成本、库存服务与风险溢价

<a id="detail-01"></a>

### LO 01 · 为什么不能把一桶油当作一股股票储存？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Explain the key differences between commodities and financial assets.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=16">GARP 2027 Learning Objectives · PDF 第 16 页</a></p></details>

持有一桶油可能需要仓容、保险、运输与符合等级的交割地点，还有在断供时维持生产的价值。两桶同等级原油若分别在港口与内陆，管道拥塞时不能即时替代。同公司一股普通股的金融权利则通常可在同一市场互换，不需为股东库存支付物理仓储。建立商品远期前，必须明确买到的货是否能在交割日按地点、等级与数量满足合约。

<a id="beginner-01"></a>

一家工厂明天早晨必须在厂区拿到一吨原料。厂旁仓库现货报 102 元，另一港口报 100 元，运费 4 元，最快后天到。比较明早用料，后者既不能按时交货，运到后的总成本 104 元也高于 102 元。若两仓明天都能免费送到厂，100 元的货才真正能替代。这里的“持有实物的好处”是工厂可以开工，未必会收到一笔叫作好处的现金；而持有派息股票的人可能收到一笔真实的股息。列出仓库、品级、日期，再判断题中的两件资产能否相互复制。

<a id="detail-02"></a>

### LO 02 · 仓储成本、出借收入和便利收益怎样分账？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Define and apply commodity concepts such as storage costs, carry markets, lease rate, and convenience yield.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=16">GARP 2027 Learning Objectives · PDF 第 16 页</a></p></details>

仓储及保险是现金支出；租借实物可产生可约定的 lease income；保留库存避免停产所获得的是 convenience yield，通常没有一张同金额的现金票据。Carry market 中跨月价差能补偿部分或全部持货成本。若油厂把最后一桶借出，既不能继续享受应急库存服务，也可能失去按时开工能力。只有同一组实际可取得的利益才可一起写入模型；由观察到的曲线反解的净收益项不能再与相同经济利益重复相加。

<!-- reread-fmp-start -->

假设仓费一年 2 元，出借这一桶可收租金 3 元；留在厂里能在停货时避免价值 7 元的耽误，但未必发生停货。租金 3 元按合同可收，避免停产的利益取决于状态。若出借后不能立即召回，不能把 3 元租金和全部应急价值同时当作持有人的确定收入。

<!-- reread-fmp-end -->

<a id="detail-03"></a>

### LO 03 · 库存冲击在粮食、金属、能源和天气指数上如何不同？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Identify factors that impact prices on agricultural commodities, metals, energy, and weather derivatives.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=16">GARP 2027 Learning Objectives · PDF 第 16 页</a></p></details>

农业要区分播种、收获和可储期，干旱对一个作物年度的近月供应影响可能远大于下一季。工业金属还受矿山产能与工业需求周期影响；能源常受季节性负荷、管线、仓储及可交割油种约束。天气衍生品可按一段时间高于/低于基准温度的累计指数结算，其参与者常因天气改变销量而套保。天气指数不能买来装仓，故用历史天气、预测与风险补偿建模，不能照搬买货—储存—交货的套利推导。

<!-- reread-fmp-start -->

例如某电力公司用 cooling degree days（制冷度日）对冲夏季负荷。合同自定基准 18°C，三天日均温为 20、16、23°C，累计 $\max(20-18,0)+\max(16-18,0)+\max(23-18,0)=7$ 度日。若合约按超过 5 度日的部分每单位付 1,000 元，收款为 2,000 元。电力公司销售额随温度变化但不会与指数逐日精确同比，仍有基差。

<!-- reread-fmp-end -->

<a id="detail-04"></a>

### LO 04 · 远期公式中的正负号怎样从持货者角度推出？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Explain the formula for pricing commodity forwards.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=16">GARP 2027 Learning Objectives · PDF 第 16 页</a></p></details>

把仓储现金支出现值记为 $U$，收到的可转让现金收益现值记为 $I$，融资贴现为 $D$。若可完整复制交货、双向交易可行，持货净投入 $S+U-I$ 对应到期成本 $(S+U-I)/D$。比例连续率写成 $F=Se^{(r+u-y)T}$，$u$ 为仓储率、$y$ 为便利收益；该表达式可用来刻画隐含便利收益。后者并非总可货币化，等式能描述曲线，不保证低于该价格即可无风险做反向套利。

<!-- reread-fmp-start -->

若现货 100 元，一年后交付、折现因子 .95，需要今天另付仓费 3 元且不收其他收入，今天锁定交货的支出为 103，除以 .95 得 108.42 元。若反过来租用库存出售困难，实际报价低于 108.42 不一定能获利；报价高于可执行的全成本时，才可尝试买货交付的方向。

<!-- reread-fmp-end -->

<a id="detail-05"></a>

### LO 05 · 一个过高的可成交远期能带来多少现金套利？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Describe an arbitrage transaction in commodity forwards and calculate the potential arbitrage profit.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=16">GARP 2027 Learning Objectives · PDF 第 16 页</a></p></details>

一吨金属现货 200，仓费 6 于一年后交货时付，借款年有效 4%，可交货的远期买方愿付 220。今天借 200 买一吨，签空远期；到期交货收 220，还 208 及仓费 6，利润 6.00 元/吨。若合同采用不同等级还要付 8 元转换成本，策略从获利变亏损。比较时先问仓费何时支付；到期才付的 6 不再滚一遍利息。

<a id="beginner-05"></a>

题目问能否锁定利润，就对照“未来交货能收多少”和“今天先买货、仓储、归还借款共要付多少”。沿用 200 元现货及 4% 年有效利率，仓费若到期付，打平交割价 $K=200(1.04)+6=214$，签 220 元可锁每吨 6 元。若仓费改为今天预付，需借 206 元，到期须还 $206(1.04)=214.24$，同一报价只赚 5.76 元。两种合约仓费标价相同，第二份多花的 .24 元是提前垫付 6 元一年的利息；无需猜商品届时涨跌。

<a id="detail-06"></a>

### LO 06 · 实物利率以实物支付时如何定价？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Define the lease rate and explain how it determines the no-arbitrage values for commodity forwards and futures.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=16">GARP 2027 Learning Objectives · PDF 第 16 页</a></p></details>

假定可自由借贷金属，按年有效实物租借率 2% 出借，且储运责任已含在报价。为一年后取得恰好一吨，今天只需买 $1/1.02$ 吨出借。以 100 元/吨现货、现金年有效融资 5%，到期还款为 $100(1.05)/1.02=102.9412$，即复制的远期交割价。若租费按现金另付或实物难以借到，需按实际现金流重建。确定利率下期货报价可与该远期作同口径比较。

<a id="beginner-06"></a>

本题的 2% 是**实物计息**：出借 1 吨，到期收回 1.02 吨，与银行账户按元计息不同。为履行卖出远期交 1 吨的承诺，今天借现金买 $1/1.02=0.980392$ 吨，付约 98.0392 元；把金属借给使用者，一年后收回正好 1 吨；同时现金借款长到 $98.0392(1.05)\approx102.94$ 元。将收回的一吨交货，收到约 102.94 元即可还清融资。只把实物租借率改为零，则今天必须买足一吨，所需未来交割款升至 $100(1.05)=105$ 元。可赚到的实物收入降低了达到同一交割目标的成本。

<a id="detail-07"></a>

### LO 07 · 为什么消费型商品的无套利界限常只有一侧容易执行？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Describe the cost of carry model and determine the impact of storage costs and convenience yields on commodity forward prices and no-arbitrage bounds.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=16">GARP 2027 Learning Objectives · PDF 第 16 页</a></p></details>

当远期报价高于可交割现货的全融资、保险仓储和运输成本，买货再卖远期是可检验的上界。远期太低时反向交易需要借货卖空，或让现有持有人卖库存并锁远期回补；若库存能避免停产，该持有人会失去服务价值，无法无成本复制。例：$S=100,r=4\%,u=2\%,T=1$，$F=101$，从指数式反解 $y=.04+.02-\ln(101/100)=5.005\%$。这是隐含便利收益，并非当年从仓库实际收到的款项。

<!-- reread-fmp-start -->

保持现货 100、连续融资率 4% 与一年期限。假设年仓储率 2%、便利收益为零，理论成本约 $100e^{.06}=106.18$；若紧缺令隐含便利收益升至 5%，其他输入不变，该表达式给 $100e^{.01}=101.01$。短缺提高了立即持货的价值，远期相对现货的溢价因而收窄。

<!-- reread-fmp-end -->

<a id="detail-08"></a>

### LO 08 · 仓费分两次支付怎样转换为统一的远期成本？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Calculate the forward price of a commodity with storage costs.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=16">GARP 2027 Learning Objectives · PDF 第 16 页</a></p></details>

现货每吨 50，仓费今日 1 元、半年后 1 元，半年复利利率为每半年 2%，一年后交割。用终值路径最直接：今日买货和首笔仓费 $51(1.02)^2$，半年后支出另滚一期 $1(1.02)$，总成本 54.0804 元。也可先将仓费现值 $1+1/1.02$ 加到现货，再整体除以一年贴现因子，得到同值。无其他收益且双方可复制时为公允价；只能正向交易时作为上界参照。

<a id="beginner-08"></a>

画三个付款格：今天、半年末、一年末。题设在今天支付 50 元货款和 1 元仓费；它们占用资金两段半年，交割时须有 $51(1.02)(1.02)=53.0604$ 元才能还清。半年末另付 1 元，此款只占用后一段半年，因此再加 1.02 元。若人为把这两笔仓费都改到交割日才付，货价仍滚两期，仓费则一期利息也没有，打平价成了 $50(1.02)^2+2=54.02$ 元。相较原题的 54.0804 元，差额全由付款日期改变。

<a id="detail-09"></a>

### LO 09 · 一张远期和一笔存款怎样造出未来一吨商品的价值？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Explain how to create a synthetic commodity position and use it to explain the relationship between the forward price and the expected future spot price.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=16">GARP 2027 Learning Objectives · PDF 第 16 页</a></p></details>

买入平价远期，同时存入 $DF$，让存款到期恰付远期交割价。到期用款取货，现金价值 $S_T$；今天的组合成本为 $DF$。例：一年有效无风险率 5%，公允远期 105，今日成本 100；若真实概率下预计未来现货 110，预期持有回报为 10.0%。该预期比无风险利率高，并不保证每次实现 10%，因为 $S_T$ 本身未锁定。

<!-- reread-fmp-start -->

只看终点，一份资金备足的多头远期在 $S_T=90$ 的坏状态最终仍取得一吨，价值 90；今天投入 100 的该路径亏 10。若 $S_T=130$ 则赚 30。与实物库存相比，交割前没有可用于生产的那一吨。终点等值不表示持有期间享受相同服务，也不表示预测的 110 必然发生。

<!-- reread-fmp-end -->

<a id="detail-10"></a>

### LO 10 · 总波动高为什么不一定要求更高的远期风险补偿？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Explain the impact of systematic and nonsystematic risk on current futures prices and expected future spot prices.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=16">GARP 2027 Learning Objectives · PDF 第 16 页</a></p></details>

在能充分分散且按系统因子定价的模型里，预期收益的补偿取决于与市场或定价因子的共同变化。若某商品在经济低迷时恰好最稀缺，它可在投资者最需要时升值，所需预期回报可能较低。令持有合成到期商品的必要收益率为 $k$，则一期模型 $F=E[S_T](1+r)/(1+k)$。给 $E[S_T]=110,r=5\%$；$k=10\%$ 时 $F=105.00$，$k=0$ 时 $F=115.50$。单矿山罢工等可分散扰动仍会影响估计与保证金，却未必获得独立均衡溢价。

<!-- reread-fmp-start -->

推导时把合成持货的现值算两次。按投资人要求的风险收益率，现值为 $E[S_T]/(1+k)$；按今天锁定一吨的交割款，现值为 $F/(1+r)$。同一到期资产不能有两个现值，联立即得题中公式。$k>r$ 时，多头必须有补偿，所以 $F<E[S_T]$；若商品在坏经济状态更能支付，风险补偿可取反方向。

<!-- reread-fmp-end -->

<a id="detail-11"></a>

### LO 11 · 观察到曲线向下，能否断言存在 normal backwardation？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Define and interpret normal backwardation and contango.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=16">GARP 2027 Learning Objectives · PDF 第 16 页</a></p></details>

记录三列：今日现货、今日某到期合约报价、对该到期日未来现货的预期。设今日现货 90、期货 85、预期未来现货 80，近现货到该期货曲线向下（backwardation），但持有多头的预期到期价差 $80-85=-5$，不符合 $F<E[S_T]$ 的 normal backwardation。若期货高于今日现货则常称 contango；谈正向风险溢价时务必补出参照物。预期未来现货不能直接从只含现货与期货的报价屏读出。

<!-- reread-fmp-start -->

反向再举一例。现货 90、同到期的期货 95、预计到期现货 100。当前现货至期货的曲线向上，可称 contango；相对到期预期，$95<100$ 又满足 normal backwardation。文献若将 $F>E[S_T]$ 称 normal contango，所比较的是期望而非今天的现货，阅读时应先写清两边各是哪一天的量。

<!-- reread-fmp-end -->

[本章专题来源与版本](../07_Sources/FMP.md#commodity) · [新增算例复核](../08_Quality_Checks/Deep-FMP.md)

## 读后检验

把实物仓储费与“有货可用”的价值分别写在现金流和隐含服务两栏。说出买入现货卖远期、以及反方向交易各需要哪些条件。

[英文自测](../04_Practice/FMP-11.md) · [分主题来源与核验范围](../07_Sources/FMP.md)

<a id="objectives"></a>

## 英文 Learning Objectives

下列顺序号为本库自建。题目中的动词和范围可与[原件页码及完整映射](../00_Start_Here/Scope.md#fmp-11)逐项核对。

1. [基础讲解](#lo-01) · [精读 01](#detail-01) · Explain the key differences between commodities and financial assets.

2. [基础讲解](#lo-02) · [精读 02](#detail-02) · Define and apply commodity concepts such as storage costs, carry markets, lease rate, and convenience yield.

3. [基础讲解](#lo-03) · [精读 03](#detail-03) · Identify factors that impact prices on agricultural commodities, metals, energy, and weather derivatives.

4. [基础讲解](#lo-04) · [精读 04](#detail-04) · Explain the formula for pricing commodity forwards.

5. [基础讲解](#lo-05) · [精读 05](#detail-05) · Describe an arbitrage transaction in commodity forwards and calculate the potential arbitrage profit.

6. [基础讲解](#lo-06) · [精读 06](#detail-06) · Define the lease rate and explain how it determines the no-arbitrage values for commodity forwards and futures.

7. [基础讲解](#lo-07) · [精读 07](#detail-07) · Describe the cost of carry model and determine the impact of storage costs and convenience yields on commodity forward prices and no-arbitrage bounds.

8. [基础讲解](#lo-08) · [精读 08](#detail-08) · Calculate the forward price of a commodity with storage costs.

9. [基础讲解](#lo-09) · [精读 09](#detail-09) · Explain how to create a synthetic commodity position and use it to explain the relationship between the forward price and the expected future spot price.

10. [基础讲解](#lo-10) · [精读 10](#detail-10) · Explain the impact of systematic and nonsystematic risk on current futures prices and expected future spot prices.

11. [基础讲解](#lo-11) · [精读 11](#detail-11) · Define and interpret normal backwardation and contango.

---

上一篇 [FMP-10 · Pricing Financial Forwards and Futures](../02_Core_Readings/FMP-10.md)　｜　**下一篇** [FMP-12 · Options Markets](../02_Core_Readings/FMP-12.md)
