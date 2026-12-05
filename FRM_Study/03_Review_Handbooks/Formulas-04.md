# 公式手册（四）· 损失、信用与资本

本卷以损失 $L=-\mathrm{P\&L}$ 为正方向，金额按同一报告币种。每个分位数都应注明持有期和置信度 $c$。若题目从损益左尾出发，先核对符号和离散分位约定。[公式总入口](Formulas.md)

## 同一个交易簿的分位数与尾均值

$$Q_L(c)=\inf\{\ell:P(L\le\ell)\ge c\},\qquad
\mathrm{VaR}_c=Q_L(c),\qquad
\mathrm{ES}_c=\frac{1}{1-c}\int_c^1Q_L(u)\,du.$$

若损失连续、分位处无概率质量，ES 可写作最坏 $1-c$ 尾部的条件均值。离散时先从最大损失向回填满 $1-c$ 的概率质量，边界情形只取所需的一部分。等权样本升序排序，经验左分位在第 $\lceil nc\rceil$ 位。例如最坏 2% 损失 100、次坏 4% 损失 10、其余损失 0，95% VaR 为 10，95% ES 为 $[.02(100)+.03(10)]/.05=46$。若只取严格超过 10 的日子，便把 2% 当成了 5%。[定义与边界](../02_Core_Readings/VRM-01.md#lo-04) · [历史模拟分位](../02_Core_Readings/VRM-02.md#lo-02)

若单期金额损益 $\Delta V$ 为正态，均值 $\mu_V$、标准差 $\sigma_V$，令 $z_c=\Phi^{-1}(c)$，$\phi,\Phi$ 分别为标准正态密度、分布函数，则

$$\mathrm{VaR}_c=-\mu_V+z_c\sigma_V,\qquad
\mathrm{ES}_c=-\mu_V+\sigma_V\frac{\phi(z_c)}{1-c}.$$

线性因子损益 $\Delta V=b^\top R$ 时，$\mu_V=b^\top E[R]$，$\sigma_V^2=b^\top\Sigma_R b$；$b$ 为对单位小数因子回报的**金额**敏感度。若直接输入价格变动，应相应改用持股数或价格导数。期权先乘带符号合约数、乘数、delta、标的价格，得到收益率因子敞口。跳跃或 gamma 风险较大时，应按情景全面重估。压力期波动和相关性替换后可计算 stressed VaR/ES。单个指定冲击通常只给情景损益。[Delta-normal 示例](../02_Core_Readings/VRM-02.md#lo-04) · [压力参数](../02_Core_Readings/VRM-08.md#lo-03)

## 波动不是常数时怎样累计持有期风险

设 $\epsilon_t$ 为第 $t$ 日净去条件均值的收益，$h_t$ 为该日事前条件方差，单位为日收益平方。

|方法|更新与条件|
|---|---|
|EWMA|$h_{t+1}=\lambda h_t+(1-\lambda)\epsilon_t^2$，$0<\lambda<1$。对同日两个因子，将平方项改为 $\epsilon_{i,t}\epsilon_{j,t}$ 更新协方差，再除以更新后的两标准差得到相关。$\lambda$ 上升表示新冲击权重下降。[方差更新](../02_Core_Readings/VRM-03.md#lo-05) · [协方差](../02_Core_Readings/VRM-03.md#lo-09)|
|GARCH(1,1)|$h_{t+1}=\omega+\alpha\epsilon_t^2+\beta h_t$。在 $\omega>0,\alpha,\beta\ge0,\alpha+\beta<1$ 且标准化创新有单位条件方差时，长期方差 $\bar h=\omega/(1-\alpha-\beta)$。$E_t[h_{t+k}]=\bar h+(\alpha+\beta)^{k-1}(h_{t+1}-\bar h)$。先预测方差，再开平方。[长期锚与参数](../02_Core_Readings/VRM-03.md#lo-06)|
|多日组合|若未来各日创新条件不相关，累计收益预测方差为 $\sum_{k=1}^{H}E_t[h_{t+k}]$。日方差恒定时才简化为 $Hh$。若均值动态或创新相关，累计方差还须计跨期协方差。正态 VaR 的平方根时间换算另需分布及持仓假设。[两日计算](../02_Core_Readings/VRM-03.md#lo-07)|

## 一笔贷款从生存率到损失金额

记第 $j$ 年条件违约率 $p_j=P(\text{年内违约}\mid\text{年初仍存活})$。生存率 $S_j=\prod_{k=1}^{j}(1-p_k)$，累计 PD 为 $1-S_j$，第 $j$ 年无条件边际 PD 为 $S_{j-1}p_j$。若瞬时强度 $\lambda(t)$ 已定，$S(t)=\exp[-\int_0^t\lambda(u)du]$；强度单位为每年，概率无单位。若年迁移矩阵 $M$ 齐次且满足 Markov 假设，$M^k$ 给 $k$ 年迁移；违约为吸收状态时相应列给累计违约率。[条件与累计 PD](../02_Core_Readings/VRM-04.md#lo-03) · [矩阵算例](../02_Core_Readings/VRM-04.md#lo-08)

违约时损失率 $\mathrm{LGD}=1-\mathrm{Recovery}$，暴露额 $\mathrm{EAD}$ 的单位为货币。设期内违约事件为 $D$，则 $E[L]=P(D) E[\mathrm{LGD}\cdot\mathrm{EAD}\mid D]$；在固定 LGD 与 EAD 下化为 $ap$，其中 $a=\mathrm{LGD}\cdot\mathrm{EAD}$，$p=P(D)$。$n$ 笔同质且独立的贷款，此时损失均值 $nap$，标准差 $a\sqrt{np(1-p)}$。有违约相关就要加协方差项。衍生品敞口还取决于违约时的正净替代成本、抵押品及错向风险。[贷款池计算](../02_Core_Readings/VRM-06.md#lo-05) · [衍生品暴露](../02_Core_Readings/VRM-06.md#lo-10)

主权债利差可按 $(y_{\rm sovereign}-y_{\rm ref})\times10{,}000$ 报 bp，两种收益率用小数，并保持币种、期限、计息基础可比。综合国别评分 $s=\sum_iw_i s_i$，需先统一高低分方向与尺度。市场利差含流动性和风险溢价，不能直接代作实际违约频率。[综合指标](../02_Core_Readings/VRM-05.md#lo-02) · [主权利差](../02_Core_Readings/VRM-05.md#lo-06)

## 尾部资本、迁移风险与风险贡献

简化经济资本 $\mathrm{EC}_c=Q_L(c)-E[L]$ 要求 EL 已单独计提且两者期间相同。“Unexpected loss”在不同题里也可指 $\sigma_L$，要读题辨识。单因子 Vasicek 模型令每户潜在资产因子 $A_i=\sqrt{\rho}\,Y+\sqrt{1-\rho}\,\epsilon_i$，$Y,\epsilon_i$ 独立标准正态，低于 $\Phi^{-1}(p)$ 即违约。大量细小同质敞口，在坏状态 $Y=-z_c$ 下的条件违约率和资本近似为

$$p_c=\Phi\!\left(\frac{\Phi^{-1}(p)+\sqrt{\rho}\,z_c}{\sqrt{1-\rho}}\right),\qquad
\mathrm{EC}_c\approx\mathrm{EAD}_{\rm total}\,\mathrm{LGD}\,(p_c-p).$$

这里的 $\rho$ 是潜变量相关，$p$ 是平时的边际违约概率。集中度高时，单户特有风险尚未分散；上述近似也没有加入监管期限和类别校准。CreditMetrics 的做法则先按每个等级的利差重估终值 $V_j$，$E[V]=\sum_jp_jV_j$，再从整个价值分布求损失分位，降级也会贡献损失。[Vasicek 算例](../02_Core_Readings/VRM-06.md#lo-07) · [信用迁移估值](../02_Core_Readings/VRM-06.md#lo-08)

若风险度量 $R(w)$ 对持仓权重 $w$ 一次齐次且可微，则 $\mathrm{RC}_i=w_i\partial R/\partial w_i$，各贡献之和为 $R$。若风险是金额标准差、$L_i$ 已含该头寸全部数量，则 $\mathrm{RC}_i=\operatorname{Cov}(L_i,L_P)/\sigma_P$；不能再乘一次权重。对冲贡献可为负。[Euler 分配](../02_Core_Readings/VRM-06.md#lo-09)

## 操作损失与压力门槛

年度损失可写作 $L=\sum_{j=1}^{N}X_j$，$N$ 为年度频数、$X_j$ 为单次损失。若 $N$ 与 iid 严重度独立且相关矩存在，$E[L]=E[N]E[X]$、$\operatorname{Var}(L)=E[N]\operatorname{Var}(X)+\operatorname{Var}(N)(E[X])^2$。尾部幂律模型 $P(X>x\mid X>u)\approx(u/x)^\alpha$ 限于阈值 $x\ge u$，无条件超越概率还须乘 $P(X>u)$。[频率与严重度](../02_Core_Readings/VRM-07.md#lo-04) · [幂律例](../02_Core_Readings/VRM-07.md#lo-09)

历史 BIA 资本为 $0.15$ 乘最近三年中**正**年度 gross income 的平均；改用改革后标准化法时，操作风险资本为 $\mathrm{ORC}=\mathrm{BIC}\times\mathrm{ILM}$，其中 BIC 是业务指标的资本部分、ILM 是内部损失乘数。参数和辖区选择按适用版本。反向压力题若固定 RWA 为 $A$，起始资本 $C_0$、内部要求 $k$，无其他现金流及资本补充，则损失 $L>C_0-kA$ 会令资本比率跌破要求；达到等号时恰好触线。若风险权重、分母或盈利也受压力，须沿情景更新。[历史与改革口径](../02_Core_Readings/VRM-07.md#lo-03) · [逆推资本门槛](../02_Core_Readings/VRM-08.md#lo-05)

[下一卷 · 固收及期权估值](Formulas-05.md) · [本区来源](../07_Sources/VRM.md)
