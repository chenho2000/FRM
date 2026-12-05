# FMP-13 · 不必先猜波动率也能检验期权价格

<a id="read-nav"></a>

**官方 Reading [FMP–13]** · Properties of Options · [英文 LO 与出处](#objectives)

**读完可做**　利用复制组合检验价格上下界和平价关系，判断提前行权条件。

**建议先修**　[FMP-12 · Options Markets](../02_Core_Readings/FMP-12.md)、[FMP-10 · Pricing Financial Forwards and Futures](../02_Core_Readings/FMP-10.md)

第 45 / 70 篇 · [总入口](../README.md) · [教学路线](../00_Start_Here/Route.md)

**分次精读**　[LO 01–04](#detail-01)。每组读完，可以从下一组接着读。

两组交易如果在每一种到期股价下都给出同样现金流，今天就应具有相同价值。先用[远期复制](FMP-10.md)回忆这个判别法，再处理提前行权带来的差异。

<a id="lo-01"></a>

### 六项输入的经济方向

其他条件不变，在常用无套利股票期权模型中，股价高有利于 call、低有利于 put；行权价高则相反。较高波动率放大买方受益的一端而损失有底，使普通 call、put 价值通常同升。无股息欧式模型中利率上升通常提高 call、降低 put；较高股息减少持有 call 对应的未来股价、通常利 put。延长美式同条款权利绝不会缩小可行权集合；欧式换到期日会改变可行权时点，不能一概判为升值。[OIC 输入及复制关系](../07_Sources/FMP.md#option)

<a id="lo-02"></a>

### 无套利边界先用一个数字检验

令 $D$ 为无风险贴现因子，$I$ 为到期前确定股息现值，预付远期 $A=S-I$（无股息时 $A=S$）。同一标的、到期和 $K$ 的欧式期权，在确定股息与无摩擦条件下：
$$\max(0,A-KD)\le c\le A,\qquad \max(0,KD-A)\le p\le KD.$$
例如 $S=100,K=100,D=0.96,I=2$，$A=98$，故 $2\le c\le98$，$0\le p\le96$；无股息时 call 下界升至 4、上界至 100。上界来自“整个标的的到期交付”或“全部执行款”至多值多少。美式还可立刻行权，故至少值内在价值和对应欧式价值；在非负利率、非负股息下，普通美式 call 上界 $S$，put 上界 $K$。

<a id="lo-03"></a>

### 用到期复制推出 put-call parity

长 call 配一笔届时支付 $K$ 的存款，无论 $S_T$ 如何，终值 $\max(S_T,K)$；长 put 配一单位预付标的亦如此。故 $c-p=A-KD=D(F-K)$。上例若 $c=9$ 则 $p=7$；无股息同例 $p=5$。若等式被可成交价违反，可买便宜组合、卖贵组合，并核查借贷与借券是否可执行。美式任一腿可能提早终止，改用界限。在非负利率、已知非负股息下 $S-I-K\le C-P\le S-KD$，上例为 $-2\le C-P\le4$；无股息股票置 $I=0$，下界为 0。不能由一个美式报价倒推出另一个唯一价格。

<a id="lo-04"></a>

### 提早行权买到的是什么

非负利率、无股息时，普通美式 call 提早执行会丧失剩余保护并提前付 $K$，通常不优于持有或卖出。离散股息除息前，提早执行才可能获得股息，要比较所得与放弃的时间价值及提前融资成本。深度实值美式 put 在高利率下可能值得提前执行，提早收取 $K$ 可生息，而继续持有的额外下跌空间有限。最终决策比较 immediate exercise 与 continuation value，不能只看实值程度。

<a id="deep-dive"></a>

## 从成对现金流推出期权价格限制

<a id="detail-01"></a>

### LO 01 · 六个输入分别改变哪一边的权利？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Identify the six factors that affect an option’s price.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=17">GARP 2027 Learning Objectives · PDF 第 17 页</a></p></details>

给定同一股票，$S$ 上升使买权更有利、卖权更不利；$K$ 上升正好相反。波动率上升扩大两端变动，而买方可舍弃不利一侧，普通欧式 call 与 put 在常用模型下均受益。提高无风险利率降低将来支付 $K$ 的现值，常使欧式 call 升、put 降；将处置前股息提高则使持有股票的好处上升、对无持股的 call 相对不利，put 通常受益。期限增加给予美式权利更多可执行日期；欧式换了唯一允许行权日，若股息或大额贴现效应显著，未必单调增加。每次只改变一个输入。

<!-- reread-fmp-start -->

暂设利率为零、执行价 100、用给定的风险中性等概率权重。终价必为 100 时，两项权利都付零；终价改为 80 或 120 且各半，两者的平均支付都为 10。平均终价仍是 100，但买方最差可放弃行权，支付的折角使有利尾部提高价值。这个比较保持其他价格输入及平均值不变。

<!-- reread-fmp-end -->

<a id="detail-02"></a>

### LO 02 · 如何用上下界排除一个看似便宜的报价？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Identify and calculate upper and lower bounds for option prices on non-dividend and dividend paying stocks.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=17">GARP 2027 Learning Objectives · PDF 第 17 页</a></p></details>

已知两期内确定股息现值 4、现货 72、$K=65,D=.94$。股票预付远期值为 $A=72-4=68$，$KD=61.10$。欧式 call 合法区间 $[\max(0,A-KD),A]=6.90$ 到 68；put 区间 $[\max(0,KD-A),KD]$ 为 0 到 61.10。若 call 仅 5，买 call 加存入 61.10 的成本低于预付获得股票的 68，到期拥有至少一股价值的支付。无股息时改用 $A=72$，call 下界升到 10.90。美式至少值可立即行权所得，并受相应资产或执行款上界约束；严格条件要检查利率、股息及可交易性。

<!-- reread-fmp-start -->

若同样 $A=68,D=.94$，改取 $K=80$，则 $KD=75.20$。持有一单位预付标的加 put 到期至少得 80，今日成本不得低于一张到期付 80 的无风险债。因此 put 至少值 $75.20-68=7.20$。若只卖 6，买入该组合并借入 75.20，今日净收 1.20，到期不论股票如何都够还债。若比较美式权利，股价非负、利率非负，普通 call 的宽上限为现股价 $S$，普通 put 的宽上限为 $K$；下限还须同时满足欧式价值下限与立即行权价值。确定、非负现金股息的现值 $I$ 只扣在欧式预付标的上，不能把 $S-I$ 当成所有美式 call 的上限。

<!-- reread-fmp-end -->

<a id="detail-03"></a>

### LO 03 · 欧式平价被违反时，如何决定买卖方向？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Explain put-call parity and apply it to the valuation of European and American stock options, with and without dividends, and express it in terms of forward prices.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=17">GARP 2027 Learning Objectives · PDF 第 17 页</a></p></details>

同执行价同到期，分别看两套组合：call 加到期面值 $K$ 的存款、put 加预付标的。两组合在每个到期状态的价值都等于 $\max(S_T,K)$，故 $c-p=A-KD=D(F-K)$。沿上例 $A=68,KD=61.10$，若 $p=3$，call 应为 9.90。若可卖 call 11，且借贷、卖空和股息均可锁，就卖贵的 call+存款（卖 call、借入 61.10），买便宜的 put+预付标的，今日净收 1.10，到期现金流抵消。美式因对手可中途行权，非负利率、已知非负现金股息（到期前股息现值为 $I$）、同到期同执行价并能复制交易时，可用 $S-I-K\le C-P\le S-KD$；无股息令 $I=0$。这不是等式估值条件。

<!-- reread-fmp-start -->

仍取 $S=72,I=4,K=65,D=.94$，若美式 put 市价为 3，在上述假设下，约束给出 $72-4-65=3\le C-P\le72-61.10=10.90$，故 $6\le C\le13.90$。这里只用了美式平价边界，其他上下限还可收紧区间。若给的是欧式 put，同参数能解得唯一的 call 9.90。原因是欧式两腿的现金流只需在同一个到期日逐状态配平。

<!-- reread-fmp-end -->

<a id="detail-04"></a>

### LO 04 · 提前行权的检验为何是“立刻所得”与“继续价值”之比？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Explain and assess potential rationales for using the early exercise features of American call and put options.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=17">GARP 2027 Learning Objectives · PDF 第 17 页</a></p></details>

深度实值的美式 put 立即行权可今天收取 $K$，利率高时提前收款更有价值，但会失去标的继续下跌带来的保护。对无股息普通美式 call、非负利率时，延期付款并保留只有利才执行的选择通常使提前执行不优；有离散股息时除息前行权能取得股息，可能翻转结论。数值树某节点内在价值 7、贴现后的继续价值 6.6，美式买方取 7，欧式未到执行日仍取 6.6。是否深度实值只是提示，决策用二者比较。

<a id="beginner-04"></a>

持有人有权按 50 元卖出一股。今天股票可按 43 元买到，因此马上行权的净价值是 $50-43=7$ 元：若已持股，就是放弃可在市场卖得的 43 元，换来合约支付的 50 元。现在只改继续持有的价值：若下一行权日各状态的价值折现回今天为 6.60 元，今日可行权的美式 put 会取 7 元；若折现后为 7.40 元，今天行权就会少 0.40 元，宜保留权利。两种题干都属实值，决定来自同一天的二选一。若市场上能按更高可成交价卖出期权，也应与行权一并比较。

[本章专题来源与版本](../07_Sources/FMP.md#option) · [新增算例复核](../08_Quality_Checks/Deep-FMP.md)

## 读后检验

将同一对 $c,p$ 的四个现金流写在两种股价区间，再问：股息发放前谁是真正股东？谁能在到期前改变现金流日期？

[英文自测](../04_Practice/FMP-13.md) · [分主题来源与核验范围](../07_Sources/FMP.md)

<a id="objectives"></a>

## 英文 Learning Objectives

下列顺序号为本库自建。题目中的动词和范围可与[原件页码及完整映射](../00_Start_Here/Scope.md#fmp-13)逐项核对。

1. [基础讲解](#lo-01) · [精读 01](#detail-01) · Identify the six factors that affect an option’s price.

2. [基础讲解](#lo-02) · [精读 02](#detail-02) · Identify and calculate upper and lower bounds for option prices on non-dividend and dividend paying stocks.

3. [基础讲解](#lo-03) · [精读 03](#detail-03) · Explain put-call parity and apply it to the valuation of European and American stock options, with and without dividends, and express it in terms of forward prices.

4. [基础讲解](#lo-04) · [精读 04](#detail-04) · Explain and assess potential rationales for using the early exercise features of American call and put options.

---

上一篇 [FMP-12 · Options Markets](../02_Core_Readings/FMP-12.md)　｜　**下一篇** [FMP-14 · Trading Strategies](../02_Core_Readings/FMP-14.md)
