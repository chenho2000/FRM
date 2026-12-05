# 公式一 · 现金流、收益与投资组合

## 把现金放到同一天

|场景|计算与符号|条件与易误用处|
|---|---|---|
|资产负债表|$A=L+E$；所有者权益 $E=A-L$，财务杠杆的一种口径为 $A/E$。单位均为同一时点货币。|权益是剩余索取权；账面资产与市场资产若混用，杠杆失去可比性。[资产、负债与权益](../01_Finance_Foundations/01.md)|
|单笔计息|本金 $P$、简单年率 $r$、计息年分数 $\delta$，$FV=P(1+r\delta)$。名义年率 $j$、每年复利 $m$ 次、期限 $T$ 年时 $FV=P(1+j/m)^{mT}$；连续年率 $r_c$ 时 $FV=Pe^{r_cT}$。|一年有效利率 $i_\mathrm{eff}=(1+j/m)^m-1=e^{r_c}-1$。比较不同报价时保持终值因子相同。跨不规则日期按合同 day count。[计息例](../02_Core_Readings/VRM-10.md#lo-01)|
|多笔现值|$PV=\sum_iCF_iD(0,t_i)$。普通等额期末年金 $A[1-(1+i)^{-n}]/i$，永续 $A/i$。|$i$ 为每个支付期有效利率，$n$ 为期数，要求永续 $i>0$。期初年金整体提前一期，现值再乘 $(1+i)$。[年金推导与例](../02_Core_Readings/VRM-11.md#lo-05)|
|单期与多期收益|无期中分配 $R=(P_1-P_0)/P_0$；期末现金分配 $D$ 时分子加 $D$。$r_{\log}=\ln(1+R)$；多期 $1+R_{\rm total}=\prod(1+R_t)$，$r_{\log,\rm total}=\sum r_{\log,t}$。|证券拆股、派息或中途追加资金须先处理。以 $n$ 个等长期间计算的几何平均单期回报为 $(\prod(1+R_t))^{1/n}-1$。同一时点的组合多资产通常按 simple return 加权。[收益率转换](../02_Core_Readings/QA-12.md#lo-01)|
|持有期实际收益|将期间收入按实际利率滚到期末，$R_H=(P_H+\sum_i CF_iG_{i,H}-P_0)/P_0$，$G_{i,H}$ 为该笔现金的实际累积倍数。|含票息时避免把收息前卖价、已收息票同时计入。净收益用含买费的成本与扣卖费的回款；多期收益先注明期限后再年化。[债券实际收益](../02_Core_Readings/VRM-11.md#lo-01)|

## 从总波动到风险调整后收益

设 $w_i$ 是期初市值权重，$\mu_i$ 为同持有期的预期收益，$\Sigma$ 为该期收益协方差矩阵，$R_m$ 大盘、$r_f$ 无风险、$R_b$ 约定基准。除特别注明外，均用相同时间单位、币种的总收益。

|场景|计算与符号|条件与易误用处|
|---|---|---|
|组合风险收益|$E[R_p]=w^\top\mu$，$\sigma_p^2=w^\top\Sigma w$。两资产额外有交叉项 $2w_1w_2\rho_{12}\sigma_1\sigma_2$。|将风险按标准差加权只在特定完全同向条件下成立。先算方差，末步取根。[两资产与有效前沿](../02_Core_Readings/FRM-05.md#lo-01)|
|Beta 与 CAPM|$\beta_i=\mathrm{Cov}(R_i,R_m)/\mathrm{Var}(R_m)$，$\beta_p=\sum w_i\beta_i$。$E[R_i]=r_f+\beta_i(E[R_m]-r_f)$。|Beta 无量纲，估计依赖市场代理、窗口及频率。CAPM 用系统性风险给均衡期望收益定价；$\sigma_i$ 不能代替 beta。[计算 beta、期望收益](../02_Core_Readings/FRM-05.md#lo-06)|
|Sharpe 与 Treynor|$Sh=\overline{R_p-r_f}/s(R_p-r_f)$；固定 $r_f$ 时分母等于 $s(R_p)$。$Tr=\overline{R_p-r_f}/\beta_p$。|Sharpe 每单位总波动，Treynor 每单位市场 beta，使用于充分分散组合更有意义。负或近零 beta 时 Treynor 排名尤其不稳。[绩效例题](../02_Core_Readings/FRM-05.md#lo-07)|
|Jensen、Tracking error、IR|$\alpha_J=\bar R_p-[r_f+\beta_p(\bar R_m-r_f)]$（固定 $r_f$）；$TE=s(R_p-R_b)$；$IR=\overline{R_p-R_b}/TE$。|Alpha 是回报率，TE 是主动回报的标准差，IR 是单位主动风险的平均主动回报；同一基金相对不同基准可能不同。[同一基金的六种评价](../02_Core_Readings/FRM-05.md#lo-07)|
|Sortino|目标回报 $T$，$DD_T=\sqrt{\frac1n\sum_{i=1}^n[\min(R_i-T,0)]^2}$；$So=(\bar R-T)/DD_T$。|此处所有时期都进分母 $n$，良好时期的下行偏差为零。若供应商用低于阈值的期数作分母，结果会不同。目标和回报必须同频率。[Sortino 示例](../02_Core_Readings/FRM-05.md#lo-07)|
|多因子与套利定价|$E[R_i]=r_f+\sum_j\beta_{ij}\lambda_j$，$\lambda_j$ 是每单位风险暴露的价格。时间序列形式 $R_i-r_f=\alpha_i+\sum_j\beta_{ij}f_j+\epsilon_i$；Fama–French 三因子用市场超额、SMB、HML。|因子**实现值**用于解释当期收益，预期因子溢价用于估计预期收益；统计因子并非必然有风险溢价。对冲时解 $b_\mathrm{old}+\sum h_j b_j=0$，单位、因子维数及工具独立性要匹配。[多因子配置与对冲](../02_Core_Readings/FRM-06.md#lo-03)|

[回公式手册](Formulas.md) · [入门来源](../07_Sources/Basics.md) · [组合与绩效来源](../07_Sources/FRM.md)
