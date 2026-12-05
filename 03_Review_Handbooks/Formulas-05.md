# 公式手册（五）· 固收及期权估值

读估值题先确定是“今天的价值”“输入改变后的价值”还是“两者之差”。本卷的 $D_i$ 为到日期 $T_i$ 的贴现因子，$t_i$ 为从估值日到该日期的年数。债券现金流按每百面值或整笔面值分别注明。[公式总入口](Formulas.md)

## 一串现金流、一条曲线、一个成交价

确定现金流的全价 $P_0=\sum_iCF_i D_i$。本金和最后一次息票须同时计入，未来某日确定款项 $P_T$ 的今日等价为 $D_TP_T$。若能用交易组合复制每个日期和状态的付款，令现金流矩阵 $A$ 的每列对应一项工具，行对应日期／状态，解 $Ax=b$ 后，目标价格为 $p^\top x$。各工具要有可比的信用、融资与交易条件。应计利息 $AI$ 已含在全价中，净报价 $P_{\rm clean}=P_0-AI$。[逐期复制与套利](../02_Core_Readings/VRM-09.md#lo-05) · [结算应计](../02_Core_Readings/VRM-09.md#lo-07)

|所需报价|从贴现因子求值|条件与误用|
|---|---|---|
|Spot rate|年有效 $s_T=D_T^{-1/T}-1$；连续复利 $s_{c,T}=-\ln D_T/T$；名义年率 $j$ 每年复利 $m$ 次时 $D_T=(1+j/m)^{-mT}$。|$T$ 按年换算，比较不同频率要保持终值相同。[利率与贴现](../02_Core_Readings/VRM-10.md#lo-03)|
|Forward rate|期间 $[T_1,T_2]$，年分数 $\delta$，简单远期率 $f=(D_1/D_2-1)/\delta$；连续口径 $f_c=\ln(D_1/D_2)/(T_2-T_1)$。|先标出起息、止息日；今日的期限结构固定了可锁定的融资关系。[远期率](../02_Core_Readings/VRM-10.md#lo-04)|
|Par coupon|起息日与估值日重合、各期末按 $\delta_i$ 付息且到期还本，$c=(1-D_n)/\sum_i\delta_iD_i$。|平价票息使债券全价等于面值。多个期限的现金流都参与。[两年平价债](../02_Core_Readings/VRM-10.md#lo-05)|
|YTM 与 Z-spread|单一 $y$ 满足 $P_0=\sum_iCF_i(1+y/m)^{-mt_i}$。连续基准零息率 $s_i$ 的静态利差 $z$ 满足 $P_0=\sum_iCF_i e^{-(s_i+z)t_i}$。|一个 $y$ 归纳整只债；一个 $z$ 平移整条基准曲线。有赎回、提前偿付时未来现金流也随路径变化。[逆算与例题](../02_Core_Readings/VRM-11.md#lo-04)|
|年金、永续|每期末收 $A$、有效期率 $i$、共 $n$ 期，$PV=A[1-(1+i)^{-n}]/i$。期初支付乘 $(1+i)$；永续在 $i>0$ 时为 $A/i$。|$i=0$ 时有限年金现值 $nA$。第一个付款日会决定要不要再贴现一期。[完整算例](../02_Core_Readings/VRM-11.md#lo-05)|

持有至 $H$ 日、期间收息 $C_i$、再投资终值倍数 $G_{i,H}$、期末除息全价 $P_H$，则 $R_{\rm gross}=[P_H+\sum_i C_iG_{i,H}]/P_0-1$。期初买入费用应计入分母，卖出费用从期末财富扣除。估 carry roll-down 时须先指定未来曲线基准：保持今天按剩余期限的曲线形状、令未来 spot 实现当前 forward、或保持该债 YTM，产生的滚降增值可以不同。逐次重估可将总损益分为 carry/roll-down、无风险利率变化及利差变化。[持有期回报](../02_Core_Readings/VRM-11.md#lo-01) · [三种滚降](../02_Core_Readings/VRM-11.md#lo-09)

## 利率变化一个基点，对哪笔头寸产生多少损益

固定现金流、以相同年化 YTM 折现，Macaulay duration $D_{\rm Mac}=\sum_i t_iPV(CF_i)/P_0$。若 YTM 为每年 $m$ 次复利的名义利率，$D_{\rm mod}=D_{\rm Mac}/(1+y/m)=-P_0^{-1}\partial P/\partial y$。凸性 $C=P_0^{-1}\partial^2P/\partial y^2$。近似式

$$\frac{\Delta P}{P_0}\approx-D_{\rm mod}\Delta y+\frac12 C(\Delta y)^2$$

中 $\Delta y$ 用绝对小数，50 bp 为 .005。把利率上升造成的损失记为正，则金额 $\mathrm{DV01}=P_0D_{\rm mod}\times10^{-4}$，单位为货币／bp。某工具的 DV01 若按每百面值给出，应先按实际面值换算。利率变化较大或现金流受利率影响时，需要重估。[解析久期、凸性与 DV01](../02_Core_Readings/FMP-16.md#lo-06)

给定同一估值模型下的上下平移价格 $P_+,P_-$ 和原价 $P_0$，$h$ 为小数利率的正冲击幅度，$D_{\rm eff}\approx(P_- -P_+)/(2P_0h)$，$C_{\rm eff}\approx(P_-+P_+-2P_0)/(P_0h^2)$。含权债每次重估须更新现金流。各债有效久期按市值权重加总，以不同工具同时匹配久期与凸性时要匹配金额 $PD$、$PC$。净市值接近零时直接加总金额敏感度。[双边冲击数值例](../02_Core_Readings/VRM-12.md#lo-05) · [组合对冲](../02_Core_Readings/VRM-12.md#lo-07)

对节点 $j$ 单独加 1 bp，规定相邻期限插值方式，$\mathrm{KR01}_j\approx P_0-P_{j,+1{\rm bp}}$；相应关键久期 $D_j=\mathrm{KR01}_j/(P_0\,10^{-4})$。令 $k$ 是各节点的组合 KR01，$\Delta y_{\rm bp}$ 是同一组节点以 bp 计的上行变化，则 $\Delta P\approx-k^\top\Delta y_{\rm bp}$；若节点变化协方差 $\Sigma_{\rm bp}$ 用 bp 平方／日计，金额日波动为 $\sqrt{k^\top\Sigma_{\rm bp}k}$。若避险工具矩阵 $H$ 每列是买一单位工具的 KR01，解 $Hn=-k$；负的 $n$ 是卖空。Forward bucket 01 改为只冲击指定远期区间；用与该区间相容的贴现重估并按同一公式换算久期。节点和远期桶的暴露向量不能直接互换。[节点与对冲系统](../02_Core_Readings/VRM-13.md#lo-04) · [非平行风险](../02_Core_Readings/VRM-13.md#lo-05) · [Forward bucket](../02_Core_Readings/VRM-13.md#lo-07)

## 从风险中性树走到 Black–Scholes–Merton

每步 $\Delta t$ 年，股票由 $S$ 变为 $Su$ 或 $Sd$，连续年化无风险率 $r$、股息率 $q$。在 $d<e^{(r-q)\Delta t}<u$ 时，风险中性概率和欧式节点价值为

$$p=\frac{e^{(r-q)\Delta t}-d}{u-d},\qquad V=e^{-r\Delta t}[pV_u+(1-p)V_d].$$

从末端 call 的 $(S_T-K)^+$ 或 put 的 $(K-S_T)^+$ 逐层向前倒推。美式在每个可行权节点取 $\max(\text{立即行权价值},V_{\rm continuation})$。无股息一步复制的持股数 $\Delta=(V_u-V_d)/[S(u-d)]$。CRR 树令 $u=e^{\sigma\sqrt{\Delta t}},d=1/u$；增加步数时随之缩小步长。期货树在确定利率下用 $p=(1-d)/(u-d)$；外汇可用外币利率作 $q$。离散现金股息要按除息日单列。[一期与两期树](../02_Core_Readings/VRM-14.md#lo-01) · [不同标的](../02_Core_Readings/VRM-14.md#lo-05)

设剩余期限 $\tau$ 年，$S,K$ 为货币／股，$\sigma$ 为年化对数收益波动率，$r,q$ 用连续年化。欧式、连续交易、无摩擦、常参数扩散模型下，$\Phi$ 为标准正态 CDF，

$$d_1=\frac{\ln(S/K)+(r-q+\sigma^2/2)\tau}{\sigma\sqrt{\tau}},\qquad d_2=d_1-\sigma\sqrt{\tau},$$

$$C=Se^{-q\tau}\Phi(d_1)-Ke^{-r\tau}\Phi(d_2),\qquad
P=Ke^{-r\tau}\Phi(-d_2)-Se^{-q\tau}\Phi(-d_1).$$

无股息取 $q=0$。以本币／外币报价时用本币率作 $r$，外币率作 $q$。期货期权的 Black 公式 $C=e^{-r\tau}[F\Phi(d_1)-K\Phi(d_2)]$，其中 $d_1=[\ln(F/K)+\sigma^2\tau/2]/(\sigma\sqrt{\tau})$，$d_2$ 同上。用 parity 复核 put。Implied volatility 反解使模型等于可成交价格的 $\sigma$，先核对欧式上下界；vega 很小时，报价细小偏差就能显著改变隐含波动率。历史波动率则来自实际对数总收益 $x_i$ 的样本标准差，恒定尺度、每日数据下常用 $s_x\sqrt{252}$ 年化。[模型价格与 IV](../02_Core_Readings/VRM-15.md#lo-05) · [外币、股息及期货](../02_Core_Readings/VRM-15.md#lo-07) · [历史波动](../02_Core_Readings/VRM-15.md#lo-02)

每张 warrant 可按 $K$ 认购一股新股。若现有 $n$ 股、共 $m$ 份权证，行权前的总权益包 $V_T$，每份到期支付等于 $\frac{n}{n+m}(V_T/n-K)^+$。以原股数平均的权益包价值及其波动率作输入，按相应模型定普通 call，再乘 $n/(n+m)$。发行后普通股价不含已单独交易的 warrant，要将权证价值一致加回总权益包；讨论对老股东的净成本时另计发行所得。[稀释的推导与金额](../02_Core_Readings/VRM-15.md#lo-08)

## Greeks：先统一报价单位，再解中性头寸

对上述欧式现货期权，$\phi$ 为标准正态密度，每股权利的

$$\Delta_C=e^{-q\tau}\Phi(d_1),\quad \Delta_P=e^{-q\tau}[\Phi(d_1)-1],\quad
\Gamma=\frac{e^{-q\tau}\phi(d_1)}{S\sigma\sqrt{\tau}},\quad
\nu=Se^{-q\tau}\phi(d_1)\sqrt{\tau}.$$

Delta 单位近似股／股权利，gamma 为股数敏感度每单位股价变化，vega $\nu$ 对 $\sigma$ 变动 1.00 的每股价格变化。波动率从 20% 改成 21% 时要乘 .01。$\mathrm{Rho}_C=K\tau e^{-r\tau}\Phi(d_2)$、$\mathrm{Rho}_P=-K\tau e^{-r\tau}\Phi(-d_2)$ 同样是对连续年率变动 1.00 的导数。$\Theta=\partial V/\partial t=-\partial V/\partial\tau$ 按日历时间流逝为正方向，年值转日值要明确天数基准。[Greeks 计算](../02_Core_Readings/VRM-16.md#lo-05)

小变动展开为 $\Delta V\approx\Delta\,\Delta S+\tfrac12\Gamma(\Delta S)^2+\Theta\Delta t+\nu\Delta\sigma+\mathrm{Rho}\,\Delta r$。同一合约的 BSM 关系 $\Theta+(r-q)S\Delta+\tfrac12\sigma^2S^2\Gamma=rV$ 及 $\nu=S^2\sigma\tau\Gamma$ 可做交叉核算。组合敏感度按“每股权利敏感度 × 每张股数 × 带符号张数”汇总。若已有组合 $(\Delta_P,\Gamma_P)$，工具期权每股权利 $(\Delta_H,\Gamma_H)$ 且 $\Gamma_H\ne0$，先取 $n_H=-\Gamma_P/\Gamma_H$ 股权利，再取 $n_S=-(\Delta_P+n_H\Delta_H)$ 股现货。股数与合约张数要按乘数转换；gamma-neutral 后通常仍有 vega 风险。[同时消去 delta 和 gamma](../02_Core_Readings/VRM-16.md#lo-06)

[返回公式总入口](Formulas.md) · [估值与风险模型来源](../07_Sources/VRM.md)
