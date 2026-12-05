# VRM-14 · 用一棵二叉树为提前行权定价

<a id="read-nav"></a>

**官方 Reading [VRM–14]** · Binomial Trees · [英文 LO 与出处](#objectives)

**读完可做**　在无套利树上倒推欧式和美式期权，并根据下一步状态计算 delta。

**建议先修**　[FMP-13 · Properties of Options](../02_Core_Readings/FMP-13.md)、[VRM-09 · Pricing Conventions, Discounting, and Arbitrage](../02_Core_Readings/VRM-09.md)

第 58 / 70 篇 · [总入口](../README.md) · [教学路线](../00_Start_Here/Route.md)

**分次精读**　[LO 01–02](#detail-01) · [LO 03–05](#detail-03)。每组读完，可以从下一组接着读。

客户想买一项在两年内可按 100 元卖出股票的权利。到期结果容易列出，难处是在每个中间节点决定继续持有还是立即执行。[先修：远期与期权](../01_Finance_Foundations/07.md) · [折现与复制](VRM-09.md)

<a id="lo-01"></a>
<a id="lo-04"></a>

## 从两种未来状态复制一张期权


设无股息股价 $S_0=100$，每年可乘 $u=1.2$ 或 $d=.8$，每期无风险增长倍数 $R=1.05$，执行价 $K=100$。$d<R<u$ 保证无套利。Risk-neutral probability（风险中性上行权重）$p=(R-d)/(u-d)=.625$，来自令股价的贴现期望等于今天价格；不代表真实上涨频率。若上、下状态期权值为 $V_u,V_d$，复制组合持股数为 $\Delta=(V_u-V_d)/(Su-Sd)$，余额借贷使两个状态都匹配。其现值为
$$V_{\rm cont}=\{pV_u+(1-p)V_d\}/R.$$

**一步树**　call 到期为 20 或 0，期初值 $=.625(20)/1.05=11.9048$，delta 为 $(20-0)/(120-80)=.5$ 股。持有半股并借入 $40/1.05$ 即可复制，在两个状态分别剩下 20、0。Put 到期为 0 或 20，价值 $=.375(20)/1.05=7.1429$，delta 为 −.5。两者期初立即行权价值均为零，故美式与欧式一步结果相同。以上均为每股权利的价格。

**两步树**　顺次乘两次，终点股票为 144、96、64。Call 末端为 44、0、0，第一年上节点 continuation 为 $44(.625)/1.05=26.1905$，下节点为零，再折现得到欧式 call 15.5896。美式 call 在上节点比较立即行权 20、下节点比较 0，均不优于继续持有，两步价值一致。Put 末端为 0、4、36，上节点 continuation 为 $4(.375)/1.05=1.4286$，下节点为 $[.625(4)+.375(36)]/1.05=15.2381$。欧式再折现得 6.2925。美式下节点可立即取 $100-80=20$，故把该节点改为 20 再倒推，期初得 7.9932。不能在根节点才比较一次。两步美式 put 的初始 delta 也随早行权变化，为 $(1.4286-20)/40=-0.4643$。

![两步卖权树中的股票价格、欧式和美式期权节点价值。](../00_Start_Here/Figures/put-tree.png)

从右往左读。第一年末股价为 80 时，欧式持有人必须等待，美式持有人可立即取 20 元。这个节点的选择使今天的美式卖权贵约 1.70 元。

<a id="lo-02"></a>
<a id="lo-03"></a>

## 时间步、波动率与收敛


在 Cox–Ross–Rubinstein 树中 $u=e^{\sigma\sqrt{\Delta t}},d=1/u$，$\sigma$ 是年化波动率、$\Delta t$ 按年。这样让一个小步的对数价格变动量级与扩散的 $\sigma\sqrt{\Delta t}$ 一致，利率决定风险中性漂移。上面教学树直接给定 $u,d$，无须强迫两者互为倒数。固定到期年数 $T$，增大步数 $n$ 要同时令 $\Delta t=T/n$、调整 $u,d,R$。在模型假设相容时欧式值趋于连续时间值，美式也逐步细化可行权日期；执行价与格点对齐可导致奇偶步振荡，增加一步未必单调改善。

<a id="lo-05"></a>

## 股息、指数、外币与期货如何上树


对于连续股息率 $q$ 的股票或指数，风险中性净价格增长变为 $e^{(r-q)\Delta t}$，$p=[e^{(r-q)\Delta t}-d]/(u-d)$，仍以本币无风险 $e^{-r\Delta t}$ 折现。外币可以赚其本币利率，故本币计价时 $q=r_f$。以期货价格为标的、利率确定时风险中性期货价格为鞅，$p=(1-d)/(u-d)$。例：$u=1.2,d=.8$，期货 $F=100$，一年期执行价 100 的期货 call 在期末得 20 或 0，$p=.5,R=1.05$，期权现值为 9.5238。标的是未付初始价的期货，期权本身仍有权利金。

若股息为已知固定现金，应在除息时从股票节点扣除预定现金，按合同检查除息前的提前行权；普通乘法树可能不再重组。可用扣去已知股息现值的预付远期作为树的状态并在各节点加回剩余股息现值，但要说明相应波动设定，离散股息不能无条件当作固定连续 $q$。

<a id="deep-dive"></a>

## 深读一 · 倒推决策、波动与步数

<a id="detail-01"></a>

### LO 01 · 两步树上何时需要执行美式 put？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Calculate the value of an American and a European call or put option using a one-step and two-step binomial model.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=24">GARP 2027 Learning Objectives · PDF 第 24 页</a></p></details>

设 $S_0=100,K=100$，每步上涨乘 1.2、下降乘 .8，每步无风险增长 1.05，无股息。风险中性上涨概率 $p=(1.05-.8)/(1.2-.8)=.625$。一步树的 call 节点支付 (20,0)，put (0,20)；今日价格分别为 11.9048、7.1429，初始行权价值均为零，所以美欧相同。两步树末端股价 (144,96,64)，put 支付 (0,4,36)。一期后股价 120 时继续值 $.375(4)/1.05$，股价 80 时继续值 $[.625(4)+.375(36)]/1.05=15.2381$，但立即可得 20。欧式两步 put 只能继续，初价 6.2925；美式在下节点执行，初价 7.9932。同一树 call 只在双上涨支付 44，两步价值 $44(.625)^2/1.05^2=15.5896$；无股息且利率非负，美式 call 同价。

因为无股息股票和复制组合都可交易，风险中性权重须让股票折现期望回到 100，即 $[120p+80(1-p)]/1.05=100$，故 $p=.625$。这两个模型的美式与欧式 put 仅在第一步下跌时多出 $20-15.2381$。把这笔有条件的额外收益按下跌权重和时间折回今天，约为 $.375(20-15.2381)/1.05=1.7007$ 元，即 7.9932 与 6.2925 的差。它量出合同里提前出售股票的权利值多少。

<a id="detail-02"></a>

### LO 02 · CRR 树如何令每一步带来正确量级的波动？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Describe how volatility is captured in the binomial model.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=24">GARP 2027 Learning Objectives · PDF 第 24 页</a></p></details>

期限 $T$ 年分 $n$ 步，$\Delta t=T/n$；取 $u=e^{\sigma\sqrt{\Delta t}},d=1/u$。若年波动 30%、一步为季度，$u=e^{.15}=1.1618$，$d=0.8607$。步长减半时对数跳幅乘 $1/\sqrt2$，这样多步方差才随总时间比例增长。风险中性概率由无套利漂移另定；换一个真实世界上涨概率来“调波动”会同时破坏复制价格。务必有 $d<e^{(r-q)\Delta t}<u$。

<a id="beginner-02"></a>

股票起点 100 时，一个季度的上、下节点约为 116.18 和 86.07。若改用月步长，单步对数跳幅为 $.30\sqrt{1/12}\approx0.08660$，上节点约 109.05。步子短，单次跳动也应变小。从波动尺度看，四个季度各给 $.30^2/4$ 的单步方差目标，十二个月各给 $.30^2/12$，两者全年目标相同；实际 CRR 风险中性单步方差还含概率因子，随步长变细逼近这个目标。若缩短步长仍用季度跳幅，会人为放大年波动。

<a id="detail-03"></a>

### LO 03 · 增加步数时如何检验收敛，而不只观察一个价格？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Describe how the value calculated using a binomial model converges as time periods are added.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=24">GARP 2027 Learning Objectives · PDF 第 24 页</a></p></details>

固定 $T,r,q,\sigma,S,K$，每次重算 $\Delta t,u,d,p$。若只增加原树的层数而不缩小步长，实际延长了合约期限。普通欧式期权在适当构造下价格趋近连续时间 BSM；行权价可能恰落节点上或节点之间，奇数和偶数步价格可交替接近，误差不必单调下降。可分别查看两条序列与相邻步数平均，并在美式问题中检查执行边界是否稳定。

用无息无股息的欧式平值 call，$S=K=100,T=1,\sigma=.20$。在 CRR 树上逐层折现或按二项终点权重求和，10、11 步价格约为 7.7692、8.1472；50、51 步约为 7.9258、8.0044；连续 BSM 价为 7.9656。50 步在目标下方，51 步在上方。若把 10 步到 11 步的上涨误认为模型价格会单向上升，下一次换到偶数步就会误判。

## 深读二 · 复制与不同标的的现金收益

<a id="detail-04"></a>

### LO 04 · 树上的 delta 为什么是股数？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Define and calculate delta of a stock option.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=24">GARP 2027 Learning Objectives · PDF 第 24 页</a></p></details>

一步复制要求在两个状态都有 $\Delta S_u+B(1+r)=V_u$、$\Delta S_d+B(1+r)=V_d$。相减消掉固定债腿，得 $\Delta=(V_u-V_d)/(S_u-S_d)$。上例一步 put 给 $(0-20)/(120-80)=-.5$ 股/份，融资腿为存款 $(20+.5\cdot80)/1.05=57.1429$。今天 −.5 股加存款值为一步 put 价格。多步时到达下一节点后用该点的后一层价值重算 hedge；美式若已行权则权利终止。

<a id="beginner-04"></a>

空半股可以理解为今天卖出借来的半股，未来需按当时股价买回来偿还。另存 57.1429 元，按 5% 计息，期末约有 60 元。若股价涨至 120，购回半股花 60，剩零；若跌至 80，购回花 40，剩 20。两种状态恰好等于 $K=100$ 的 put 支付。建仓净成本为 $57.1429-0.5(100)=7.1429$ 元。这项交易复制的是一份多头 put；交易台若要对冲已经持有的 put，所加头寸方向应相反。

<a id="detail-05"></a>

### LO 05 · 股息、指数、外币和期货共享哪一个定价步骤？

<details class="objective-original"><summary>对照英文学习目标</summary><p lang="en">Explain how the binomial model can be altered to price options on stocks with dividends, stock indices, currencies, and futures.</p><p><a href="../07_Sources/Originals/frm27-lobs.pdf#page=24">GARP 2027 Learning Objectives · PDF 第 24 页</a></p></details>

对连续收益率 $q$ 的股票或指数，价格树仍用波动定上下跳幅，风险中性概率改为 $(e^{(r-q)\Delta t}-d)/(u-d)$，折现仍按 $r$。外汇若 $S$ 是本币/外币，外币存款赚 $r_f$，用 $q=r_f$。固定利率下的期货报价在相应风险中性框架下无漂移，以 $(1-d)/(u-d)$ 配概率并折现期权支付。已知固定金额的离散股息在除息时扣**金额**，直接套连续比例收益会改变树；可能需不重组树或与股息建模一致的修正。

取 $S=K=100,u=1.2,d=.8$，一年无风险增长 1.05，期权到期付 20 或 0。无股息时 $p=.625$，现值 11.9048 元；若股票支付连续股息且 $e^{q}=1.02$，股票价格的风险中性增长为 $1.05/1.02$，$p=(1.05/1.02-.8)/.4$，call 现值为 10.9244 元。若 100 是期货报价，则同样终点支付用 $p=.5$，现值 9.5238。按本币估算外汇期权，可把该例的 1.02 看作外币存款的增长倍数。

## 合上讲义后

先列终点支付，再逐格倒推，最后检查是否允许在该格行权。若复制组合上、下状态不能同时匹配，应先检查 delta 与借贷符号。

[本章练习](../04_Practice/VRM-14.md) · [本区来源与核验边界](../07_Sources/VRM.md)

<a id="objectives"></a>

## 英文 Learning Objectives

下列顺序号为本库自建。题目中的动词和范围可与[原件页码及完整映射](../00_Start_Here/Scope.md#vrm-14)逐项核对。

1. [基础讲解](#lo-01) · [精读 01](#detail-01) · Calculate the value of an American and a European call or put option using a one-step and two-step binomial model.

2. [基础讲解](#lo-02) · [精读 02](#detail-02) · Describe how volatility is captured in the binomial model.

3. [基础讲解](#lo-03) · [精读 03](#detail-03) · Describe how the value calculated using a binomial model converges as time periods are added.

4. [基础讲解](#lo-04) · [精读 04](#detail-04) · Define and calculate delta of a stock option.

5. [基础讲解](#lo-05) · [精读 05](#detail-05) · Explain how the binomial model can be altered to price options on stocks with dividends, stock indices, currencies, and futures.

---

上一篇 [FMP-20 · Swaps](../02_Core_Readings/FMP-20.md)　｜　**下一篇** [VRM-15 · The Black-Scholes-Merton Model](../02_Core_Readings/VRM-15.md)
