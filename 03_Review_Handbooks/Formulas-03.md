# 公式手册（三）· Financial Markets and Products

一份报价可能是每股价格、每百面值的净价、年率或一手合约的点数。先写出收付方向、报价单位和交割日，再把单价乘数量。[公式总入口](Formulas.md)

## 机构怎样把合同现金流换成指标

|要算什么|公式、输入与检查方法|
|---|---|
|银行资本比率|资本比率 $=C/\mathrm{RWA}$。分子为题定层级的合格资本，分母为同币种的风险加权资产。杠杆率使用不同的暴露分母。内部经济资本需另选损失模型、置信水平和期间。[银行资本](../02_Core_Readings/FMP-01.md#lo-02)|
|按生命表定净保费|$l_x$ 为生存至 $x$ 岁的人数，首年条件死亡率 $q_x=1-l_{x+1}/l_x$。从投保时算第 $k$ 年死亡的概率为 $(l_{x+k-1}-l_{x+k})/l_x$。每年末身故给付 $B$，未来生存者每年初缴等额保费 $P$，令 $\sum_{k=1}^{n}BD_k(l_{x+k-1}-l_{x+k})/l_x=P\sum_{k=0}^{n-1}D_kl_{x+k}/l_x$。$D_0=1$。年度条件死亡率需先乘此前生存概率。费用、利润及风险附加另计。[完整保费计算](../02_Core_Readings/FMP-02.md#lo-02)|
|财险比率|Loss ratio 为赔款及规定的理赔费用除以已赚保费；expense ratio 常用承保费用除以签单保费。Combined ratio 为二者之和，operating ratio 再减投资收益比率。四个量无单位；先按题面认清每个分母，再讨论高于 100% 的含义。[承保与投资](../02_Core_Readings/FMP-02.md#lo-06)|
|基金净值与费用|$\mathrm{NAV}=(A-L)/n$，$A,L$ 是计价日的公允资产、负债，$n$ 是份额。无期间出资或赎回时，净回报 $=(\mathrm{NAV}_{1}+\text{每份分配})/\mathrm{NAV}_{0}-1$。若协议先扣管理费，设扣费后每份价值 $V$、业绩费比例 $a$、适用门槛 $B$，hard hurdle 超额计费可写 $a\max(V-B,0)$。先按协议结合期初净值、高水位和 hurdle 确定 $B$，区分 hard 与 soft hurdle。[净值](../02_Core_Readings/FMP-03.md#lo-01) · [费用瀑布](../02_Core_Readings/FMP-03.md#lo-05)|

## 保证金、净额与期货套保

买股票借入固定金额 $B$，持有 $Q$ 股，股价为 $S$。忽略应计利息和费用，账户权益率 $m=(QS-B)/(QS)$。达到维持线 $m_*$ 的临界价为 $S_*=B/[Q(1-m_*)]$。期货按日盯市，带符号手数 $n$（多头为正）、每手乘数 $M$、今日与昨日结算价 $F_t,F_{t-1}$ 给出变动收付 $nM(F_t-F_{t-1})$。初始保证金担保履约；比较浮亏与保证金时要先将报价换成账户货币。[融资买股](../02_Core_Readings/FMP-05.md#lo-05) · [按日结算](../02_Core_Readings/FMP-07.md#lo-06)

同一可执行净额集合内，合约从本方看价值为 $V_j$，可用担保品价值为 $C$，当前无抵押正敞口近似 $\max(\sum_jV_j-C,0)$。清算所对各成员汇总后的净收付总和为零。跨法律实体、币种、到期日或净额集合时须先确认可抵销范围。未来平仓的跳价风险另行计量。[双边与集中清算](../02_Core_Readings/FMP-06.md#lo-06)

设 basis 为 $b_t=S_t-F_t$。每吨现货用一吨相同标的期货套保，期末卖方有效收入或买方有效成本为 $F_0+b_1$。期末现货与平仓期货仍有差价，就有 basis risk。交叉套保时，设 $Q_S$ 为业务数量、$Q_F$ 为一手标的数量，最小化 $\operatorname{Var}(\Delta S-h\Delta F)$ 得

$$h^*=\frac{\operatorname{Cov}(\Delta S,\Delta F)}{\operatorname{Var}(\Delta F)}
=\rho\frac{\sigma_{\Delta S}}{\sigma_{\Delta F}},\qquad |n|=h^*Q_S/Q_F$$

上式手数大小按常见正相关情形写；若 $h^*<0$，使用带符号比率决定方向。出售现货者通常卖期货，采购者通常买期货。若以收益率估回归斜率，应以现货市值／每手期货名义价值换算手数。把期货视作预先折现的终日套保时可按题设贴现未来敞口，须区分这种现金流约定与价格变化回归。指数期货调整 beta 时，带符号手数 $n=(\beta_{\rm target}-\beta_P)V_P/(FM)$，负数为卖出。[基差](../02_Core_Readings/FMP-08.md#lo-03) · [最小方差与 tailing](../02_Core_Readings/FMP-08.md#lo-06) · [目标 beta](../02_Core_Readings/FMP-08.md#lo-07)

## 外汇与远期：从现金流复制出价格

- 始终令 $S$ 的单位为“本币／一单位外币”。外币升值率为 $S_1/S_0-1$；若改问本币对外币的升值率，则为 $S_0/S_1-1$。价差 $a-b$（ask 减 bid），相对中间价的价差为 $(a-b)/[(a+b)/2]$。倒报价时新的 bid、ask 分别为 $1/a,1/b$。[外汇买卖价](../02_Core_Readings/FMP-09.md#lo-02) · [升贬值](../02_Core_Readings/FMP-09.md#lo-07)
- 相对购买力平价在同期间通胀率 $\pi_d,\pi_f$ 下给 $S_1/S_0=(1+\pi_d)/(1+\pi_f)$；属于商品价格关系。可交易的利率平价从两个币种的贴现因子 $D_d,D_f$ 推出 $F=S D_f/D_d$，或在连续复利时 $F=Se^{(r_d-r_f)\tau}$。等式假定两条资金路径可以成交且曲线和抵押基础相容。远期溢价不直接给未来即期概率预测。[PPP 与 Fisher](../02_Core_Readings/FMP-09.md#lo-09) · [Covered interest parity](../02_Core_Readings/FMP-09.md#lo-11)
- 金融远期，$I$ 是交割前已知现金收入的现值，$D$ 为到期贴现因子，无套利交割价 $F_t=(S_t-I)/D$。若连续股息率为 $q$，则 $F_t=S_t e^{(r-q)\tau}$。旧合约买方约定交割价为 $K$，今日价值每单位 $v=D(F_t-K)$，到期为 $S_T-K$。交割价与合约现值有不同初始条件。资金利率随机时，逐日结算的 futures 与 forward 可能有价差。[现金持有复制](../02_Core_Readings/FMP-10.md#lo-03) · [旧合约价值](../02_Core_Readings/FMP-10.md#lo-06)
- 商品若需到期前支付仓储成本现值 $U$，允许买现货、储存、卖远期时 $F\le(S+U)/D$。便利收益率 $y$ 表示持有实物带来的服务，比例仓储率 $u$、融资率 $r$ 均连续年化时 $F=Se^{(r+u-y)\tau}$。能出借实物并按实物收取连续租借率 $\ell$ 时，按相应合约得 $F=Se^{(r-\ell)\tau}$。现金仓储、比例仓储与租借条款需避免重复计费。[商品持有成本](../02_Core_Readings/FMP-11.md#lo-05) · [Lease rate](../02_Core_Readings/FMP-11.md#lo-06)

## 期权支付、边界与策略

记 $x^+=\max(x,0)$，买 call 的每份到期支付 $C_T=(S_T-K)^+$，买 put 的 $P_T=(K-S_T)^+$。不计资金成本时利润为支付减初始权利金；若所有收支都换成到期币值，应减权利金的终值。做空期权取相反方向。保证金要求取决于具体合约。[支付与利润](../02_Core_Readings/FMP-12.md#lo-02)

设 $A$ 为一单位标的的预付远期价值，确定股息时等于 $S-I$，固定连续股息率时为 $Se^{-q\tau}$。欧式、同一标的和到期、同一执行价，有

$$c-p=A-KD,\qquad (A-KD)^+\le c\le A,\qquad(KD-A)^+\le p\le KD.$$

到期支付逐状态相同才可使用等式。美式提前行权会改变可比现金流。在非负利率、已知非负股息的经典股票模型中，$S-I-K\le C-P\le S-KD$。[上下界](../02_Core_Readings/FMP-13.md#lo-02) · [Put-call parity](../02_Core_Readings/FMP-13.md#lo-03)

把每腿的数量记为正买负卖，将到期支付相加。Covered call 到期为 $\min(S_T,K)$，protective put 为 $\max(S_T,K)$。Bull call spread 买低 $K_1$ 卖高 $K_2$，到期支付 $=(S_T-K_1)^+-(S_T-K_2)^+$，上限为 $K_2-K_1$。等距 butterfly 的三个同到期权重为 $1,-2,1$；long straddle 支付 $|S_T-K|$。若各腿日期不同，先到期时仍活着的腿需按当时价格估值。Cash-or-nothing digital call 若条件满足支付固定额 $B$，支付为 $B\mathbf1_{\{S_T>K\}}$；Asian 的均价型 call 用合约约定的平均价替代 $S_T$。Barrier 还必须检查观察日路径。[组合图形](../02_Core_Readings/FMP-14.md#lo-03) · [异型支付](../02_Core_Readings/FMP-15.md#lo-05)

## 从利率报价到按揭池与可交割国债

固定年化单利 $K$ 的 FRA 对收浮付固方，计息期 $[t_1,t_2]$、年分数 $\delta$、名义本金 $N$，期末等价净收 $N\delta(L-K)$。若按合同在期初结算，除以 $1+L\delta$。单曲线无基差下公平远期率 $F=[D(0,t_1)/D(0,t_2)-1]/\delta$。债券 bootstrap 用已知贴现项从全价中扣除，再除以尚未知期限的到期现金流求最后一个 $D$。[FRA 结算](../02_Core_Readings/FMP-16.md#lo-09) · [Bootstrap](../02_Core_Readings/FMP-16.md#lo-10)

固定月利率 $i$、初借本金 $B_0$、余 $n$ 月、每月末等额还款，无提前还款时，月供 $A=B_0i/[1-(1+i)^{-n}]$。第 $t$ 月利息 $iB_{t-1}$，计划还本 $A-iB_{t-1}$。若 $i=0$，月供为 $B_0/n$。贷款池用各贷款未偿本金权重 $w_j$ 求 $\mathrm{WAC}=\sum w_jc_j$、$\mathrm{WAM}=\sum w_jm_j$，分别为年票息率与剩余月数。单月提前还款率 $\mathrm{SMM}=\text{当月提前本金}/(\text{期初余额}-\text{当月计划还本})$；若全年按同一 SMM，$\mathrm{CPR}=1-(1-\mathrm{SMM})^{12}$。按路径模拟会受利率影响的现金流时，OAS 为使模拟折现均值等于市场全价的利差，随预付模型变化。[按揭分解](../02_Core_Readings/FMP-18.md#lo-02) · [池指标](../02_Core_Readings/FMP-18.md#lo-04) · [OAS](../02_Core_Readings/FMP-18.md#lo-09)

美国 T-bill 按面值 $N$ 和年贴现报价 $d$，余 $n_d$ 实际天数，$P=N(1-dn_d/360)$；实际投资收益的分母是购入价。附息国债应计 $AI=\text{本期息票}\times\text{本期已过天数}/\text{本期总天数}$，结算全价等于净价加应计。国债期货按每百面值，发票价 $F\times CF+AI_T$，$CF$ 为交易所转换因子。若已知最便宜可交割券与日期，$F_{\rm theo}=[(P_{\rm dirty}-I)/D-AI_T]/CF$；$I$ 是交割前息票现值。在同一交割日比较各券 $P_{\rm clean}-F\,CF$，净成本低者便宜；若比较今日持券至交割，须计入融资及利息。按 DV01 对冲，带符号手数 $n=-\mathrm{DV01}_P/\mathrm{DV01}_{\rm one\ contract}$，须统一货币、票面规模与基点口径。[票据与应计](../02_Core_Readings/FMP-19.md#lo-03) · [交割因子与报价](../02_Core_Readings/FMP-19.md#lo-04) · [对冲手数](../02_Core_Readings/FMP-19.md#lo-08)

若题目要求从现金流求转换因子，可先处理付息日、整期的简化情形。按每 1 元面值、半年付息、剩余 $n$ 个半年、年票息率 $c$，标准收益率名义年率 6% 半年复利时，$CF=(c/2)\sum_{j=1}^{n}1.03^{-j}+1.03^{-n}$。例如年票息 4%、整 10 年，$CF\approx0.8512$。交割月份与付息日不重合时，按合约的期限取整、应计调整及已公布的因子处理。[整期因子计算](../02_Core_Readings/FMP-19.md#lo-04)

## 互换的两种复核方法

收固定付浮动的普通利率 swap，每期净额 $N\delta_i(K-L_i)$。用每一期相容的远期利率 $F_i$ 预测浮动腿，得到 $V=N\sum_i D_i\delta_i(K-F_i)$；已定盘的浮息使用已知数值。平价固定率 $K^*=\sum_iD_i\delta_iF_i/\sum_iD_i\delta_i$。在单曲线、起始即重设、简单无息差条件下分子化为 $1-D_n$。另可在双方腿都加同一到期本金，得 $V=B_{\rm fix}-B_{\rm float}$；仅在相符的重设时点和基准条件下浮债恰好为面值。[双债与 FRA 相互验算](../02_Core_Readings/FMP-20.md#lo-07)

收外币、付本币的 currency swap，包含合同约定的本金交换。用各币种曲线求出两腿价值 $B_f,B_d$，折为本币 $V_d=S B_f-B_d$。或逐期以 $F_i$ 锁定汇兑，$V_d=\sum_iD_{d,i}(F_iCF_{f,i}-CF_{d,i})$。例中收 EUR 102 百万、付 USD 126 百万，复核的两条路线都给出负的美元价值。遇到实际多曲线、跨币种基差或抵押协议，要使用相容的报价与估值曲线。[双币示范](../02_Core_Readings/FMP-20.md#lo-11)

[下一卷 · 损失、信用与资本](Formulas-04.md) · [分主题依据](../07_Sources/FMP.md)
