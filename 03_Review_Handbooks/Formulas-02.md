# 公式二 · Quantitative Analysis

## 从概率到样本

|要估计的量|公式与单位|使用条件与误区|
|---|---|---|
|条件概率、贝叶斯|$P(A\mid B)=P(A\cap B)/P(B)$。若 $H_j$ 互斥且完备，$P(H_j\mid B)=P(B\mid H_j)P(H_j)/\sum_i P(B\mid H_i)P(H_i)$。|分母概率正。报警后的违约率与违约者的报警率方向相反；低基准率可产生大量误报。[Bayes 例](../02_Core_Readings/QA-01.md#lo-07)|
|期望、方差、矩、分位数|离散 $E[g(X)]=\sum_xg(x)p(x)$，连续情形用密度积分。$\sigma^2=E[X^2]-\mu^2$，标准化三、四阶中心矩为 $E[(X-\mu)^k]/\sigma^k$。$Q(u)=\inf\{x:F(x)\ge u\}$。|概率质量与密度区分，连续变量某一点的密度不能视作点概率。超额峰度将四阶标准化矩减 3。[随机变量与矩](../02_Core_Readings/QA-02.md#lo-03)|
|常见分布与混合|Bernoulli$(p)$ 均值 $p$、方差 $p(1-p)$；独立同率 $n$ 次计数给 Binomial 的 $np,np(1-p)$。Poisson$(\lambda)$ 同区间均值与方差均为 $\lambda$，Exponential$(\lambda)$ 等待时间均值 $1/\lambda$。混合 $F(x)=\sum\pi_jF_j(x)$，$\mathrm{Var}(X)=\sum\pi_j[\sigma_j^2+(\mu_j-\mu)^2]$。|$\sum\pi_j=1$，混合是先抽状态。Poisson 强度需换到相应时间区间。独立标准正态的平方和为 $\chi^2$；标准正态除以独立卡方变量与其自由度之比的平方根给 $t$，独立卡方除以各自自由度后作比给 $F$。[分布、用途与混合](../02_Core_Readings/QA-03.md#lo-01)|
|双变量和线性变换|联合质量 $p_{ij}$，边际 $p_{i\cdot}=\sum_jp_{ij}$，条件 $p_{j\mid i}=p_{ij}/p_{i\cdot}$；$E[Y\mid X=x_i]=\sum_j y_jp_{j\mid i}$。$\mathrm{Cov}(aX+b,cY+d)=ac\,\mathrm{Cov}(X,Y)$。|$\rho=\mathrm{Cov}/(\sigma_X\sigma_Y)$ 无量纲，任一方标准差为零时未定义。iid 和的均值 $n\mu$、方差 $n\sigma^2$；有自相关要加跨期协方差。[联合与条件分布](../02_Core_Readings/QA-04.md#lo-02)|
|样本均值、矩与分位|$\bar x=\sum x_i/n$，$s^2=\sum(x_i-\bar x)^2/(n-1)$，$s_{xy}=\sum(x_i-\bar x)(y_i-\bar y)/(n-1)$。经验左分位 $x_{(\lceil nu\rceil)}$，$0<u\le1$。令 $m_k=\sum(x_i-\bar x)^k/n$，样本偏度可用 $m_3/m_2^{3/2}$，原始峰度 $m_4/m_2^2$。|样本分位也有插值约定；矩估计与有限样本无偏修正版需看题意。两变量均值向量的协方差在 iid 下为 $\Sigma/n$，构造线性组合时别漏协方差。[样本矩与 CLT](../02_Core_Readings/QA-05.md#lo-07)|
|均值估计、检验与区间|未知 $\sigma$ 时 $t=(\bar x-\mu_0)/(s/\sqrt n)$；双侧置信区间 $\bar x\pm t_{1-\alpha/2,n-1}s/\sqrt n$，单侧下界用 $t_{1-\alpha,n-1}$。对称双侧 $p=2[1-F(\lvert t\rvert)]$。|独立正态时精确 t 推断；大样本近似仍要评估依赖与厚尾。$p$ 是零假设下检验统计量至少同样极端的概率。独立两组差异的 Welch 标准误 $\sqrt{s_1^2/n_1+s_2^2/n_2}$；配对时先求逐对差。多重检验可用 Bonferroni 的 $\alpha/m$。[检验例](../02_Core_Readings/QA-06.md#lo-05)|

## 回归与时间序列

|要估计的量|公式与符号|使用条件与误区|
|---|---|---|
|OLS 与拟合度|含截距时 $\hat\beta_1=s_{xy}/s_x^2,\ \hat\beta_0=\bar y-\hat\beta_1\bar x$，多元 $\hat b=(X^\top X)^{-1}X^\top y$（满列秩）。$SST=SSR_{\mathrm{model}}+SSE_{\mathrm{res}}$，$R^2=1-SSE_{\mathrm{res}}/SST$。|简单含截距时相关系数 $r=\mathrm{sign}(\hat\beta_1)\sqrt{R^2}$。不同书可能把 SSR 用于残差，先写定义。含截距、$k$ 个斜率时调整 $R^2=1-(1-R^2)(n-1)/(n-k-1)$。[简单回归](../02_Core_Readings/QA-07.md#lo-08) · [多元分解](../02_Core_Readings/QA-08.md#lo-05)|
|单一与联合限制|系数检验 $t=(\hat b_j-b_{j,0})/SE(\hat b_j)$。$q$ 项独立线性限制的经典 $F=[(SSE_R-SSE_U)/q]/[SSE_U/(n-k-1)]$，R/U 分别为受限／非受限。|模型嵌套、同一数据、分母含截距与 $k$ 个斜率。经典精确分布有同方差正态等假设；异方差应采用稳健协方差的 Wald 等方法。单一系数置信区间不能代替联合检验。[联合限制](../02_Core_Readings/QA-08.md#lo-04)|
|诊断异常|辅助回归 Breusch–Pagan 的 $LM=nR^2_{\rm aux}$（大样本 $\chi^2$，自由度按所检限制）；帽矩阵 $H=X(X^\top X)^{-1}X^\top$，杠杆 $h_{ii}$；标准化残差 $e_i/(s\sqrt{1-h_{ii}})$。|高杠杆是解释变量取值异常，大残差是结果偏离；两者结合才可能显著影响拟合。稳健标准误修复推断而不自动修复内生性或错误函数形式。[回归诊断](../02_Core_Readings/QA-09.md#lo-07)|
|AR、MA、ARMA 与长期均值|$X_t=c+\phi X_{t-1}+\epsilon_t$，平稳 AR(1) 的 $\mu=c/(1-\phi)$、$E_tX_{t+h}=\mu+\phi^h(X_t-\mu)$。MA(1) 用 $X_t=\mu+\epsilon_t+\theta\epsilon_{t-1}$。一般 $\phi(L)X_t=c+\theta(L)\epsilon_t$，滞后算子 $LX_t=X_{t-1}$。|$\lvert\phi\rvert<1$；一般 AR 特征多项式 $1-\phi_1z-\cdots-\phi_pz^p$ 的根在单位圆外。MA 可逆性对 MA 多项式用相同根条件，须固定正负号约定。[平稳过程](../02_Core_Readings/QA-10.md#lo-04)|
|模型选择与残差自相关|$AIC=-2\ell+2k,\ BIC=-2\ell+k\ln n$，$\ell$ 为最大化对数似然，$k$ 为估计参数数。同口径取小。Box–Pierce $Q=n\sum_{j=1}^{m}\hat\rho_j^2$；Ljung–Box $Q^*=n(n+2)\sum_{j=1}^m\hat\rho_j^2/(n-j)$。|检验共同零自相关，不是检验独立。对白噪声观察序列常参照 $\chi^2_m$，合适拟合的 ARMA 残差常扣去 $p+q$ 个自由度，须有 $m>p+q$。[模型选择与 Q 检验](../02_Core_Readings/QA-10.md#lo-11)|
|趋势、季节与单位根|确定趋势预测 $\hat y_{t+h}=\hat a+\hat b(t+h)+\sum_s \hat\gamma_sD_{s,t+h}$。独立同方差线性回归的新观测预测区间用 $\hat y_*\pm t^*s\sqrt{1+x_*^\top(X^\top X)^{-1}x_*}$。随机游走加漂移为 $E_t y_{t+h}=y_t+h\mu$、预测误差方差 $h\sigma^2$（已知参数）。|均值置信区间去掉根号中的 1；残差自相关需改预测误差。ADF 在 $\Delta y_t$ 对 $y_{t-1}$、滞后差分等的回归中检验滞后水平均值回复系数为零，应取单位根专用临界值。[趋势预测例](../02_Core_Readings/QA-11.md#lo-07)|

## 风险数据、模拟与机器学习

|用途|公式及口径|易误用处与算例|
|---|---|---|
|正态性和依赖|$JB=n[S^2/6+(K-3)^2/24]$，$S$ 样本偏度、$K$ 原始峰度；正态、适当独立的大样本下近似 $\chi^2_2$。Spearman 是秩的 Pearson 相关；无并列时 $1-6\sum d_i^2/[n(n^2-1)]$。无并列的 Kendall $\tau=(C-D)/\binom n2$，$C,D$ 为同序／逆序对数。|已给 excess kurtosis 就勿再减 3。零 Pearson 相关不能排除非线性依赖；秩相同需用并列修正。[收益与相关](../02_Core_Readings/QA-12.md#lo-08)|
|Monte Carlo 与降方差|独立路径输出 $g_i$，$\hat\theta=\sum g_i/M$，标准误 $s_g/\sqrt M$。控制变量 $g^*=g-b(C-E[C])$、最优 $b=\mathrm{Cov}(g,C)/\mathrm{Var}(C)$；对称驱动可把 $Z$ 与 $-Z$ 的输出取平均。|对偶法按每对平均后的独立样本估误差；控制变量须知均值。Bootstrap 重抽需保留潜在序列依赖，不能创造样本外危机。[模拟算例](../02_Core_Readings/QA-13.md#lo-03)|
|标准化、分群与 PCA|按训练集均值与标准差标准化 $z=(x-\bar x)/s$；min–max $x'=(x-\min x)/(\max x-\min x)$。K-means 反复分配最近中心并更新组均值以减小 $\sum_i\lVert x_i-\mu_{g_i}\rVert^2$。PCA 按协方差或相关矩阵的特征向量投影。|分母为零的常量特征须另行处理；不得用测试集估尺度。欧氏距离受单位影响，PCA 降维可能丢失对预测重要的低方差方向。[学习方法](../02_Core_Readings/QA-14.md#lo-06)|
|决策与预测|Q-learning 更新 $Q(s,a)\leftarrow Q(s,a)+\eta[r+\gamma\max_{a'}Q(s',a')-Q(s,a)]$；终点无未来项，$\eta$ 学习率、$\gamma$ 折扣。Logit 概率 $p=1/[1+\exp(-x^\top b)]$。Ridge／LASSO 在给定损失上加 $\lambda\sum b_j^2$／$\lambda\sum\lvert b_j\rvert$。|混淆矩阵以业务定义阳性，precision $=TP/(TP+FP)$，recall $=TP/(TP+FN)$，specificity $=TN/(TN+FP)$，accuracy $=(TP+TN)/n$，$F_1=2TP/(2TP+FP+FN)$。分母为零时该比率无定义。稀少违约时单用 accuracy 会误导。[Q 更新](../02_Core_Readings/QA-14.md#lo-09) · [分类模型](../02_Core_Readings/QA-15.md#lo-09)|

[回公式手册](Formulas.md) · [各专题的公开依据](../07_Sources/QA.md)
