# Valuation and Risk Models · 来源记录

范围据上传的 2027 FRM Learning Objectives 印刷页 19–24（PDF 第 20–25 页）和 2027 FRM Study Guide 印刷页 10–11（PDF 第 11–12 页）。以下教学参考均于 **2026-12-03** 打开并阅读所列部分。所有例题、数据、案例中的假设头寸与中文讲解为自编。外部来源用来校对指定概念，不能用来推定 GARP 专有教材中的例题、章节文字或考试评分。

|适用章节|机构、标题、版本与实际核对位置|
|---|---|
|01|Artzner、Delbaen、Eber、Heath，*Mathematical Finance* 9(3)，1999-07，§2–3 的相容性公理及 VaR 次可加性反例。原文采用头寸价值方向，讲义转换为损失方向。[Coherent Measures of Risk](https://www.lexifi.com/pdf/Coherent%20Measures%20of%20Risk.pdf)|
|01–03|Jón Daníelsson，*Financial Risk Forecasting Notebook*，在线章未标独立出版日期，§23.5–23.7 的历史模拟、离散尾部权重、EWMA 和 Gaussian GARCH。原书按收益左尾排序，本文按损失右尾的广义逆定义 VaR；有限样本刚好落在边界时须注明次序统计量。[Implementing risk forecasts](https://www.financialriskforecasting.com/notebook/Risk/VaR.html)|
|04|美国 SEC Office of Investor Education and Advocacy 与 Office of Credit Ratings，2017-10-12，等级含义、局限、发行人及投资人付费利益冲突。[The ABCs of Credit Ratings](https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-bulletins/updated-8)|
|05|Scope Ratings，*Public Finance Sovereign Ratings*，历史方法版 2020-04-21，第 11–13 页银行与主权关联、附录第 31 页主权违约分类与案例。该方法版本已退役，仅用于历史分类与因果讨论。[Sovereign Rating Methodology](https://scopedocumentsstrorage.blob.core.windows.net/methodologies/Retired/2020/20200421%20Scope%2BRatings_Sovereign%2BRating%2BMethodology_Retired.pdf)|
|06|Basel Committee on Banking Supervision (BCBS)，2005-07-05，核对官方说明页对 PD、LGD、EAD 与资本模型输入的说明。讲义中 Vasicek 模型从正态门槛推导，未复刻包含监管校准项的资本公式。[An Explanatory Note on the Basel II IRB Risk Weight Functions](https://www.bis.org/publications/explanatory-note-basel-ii-irb-risk-weight-functions)|
|07|BCBS，Basel Framework，2019-12-15 版 OPE25.1–25.7，旧法八业务线与业务系数。[Historical Standardised Approach](https://www.bis.org/committees/bcbs/basel-framework/standard/ope/25/inforce/2019-12-15/published/2019-12-15)|
|07|BCBS，Basel Framework，页面列 2023-01-01 起适用版本，OPE10.1、OPE25.1–25.7，定义、BIC、ILM、ORC 与边际系数。该页面列有 2027-01-01 后续版，备考其他版本或应用于实际辖区时须重新核对。[Calculation of RWA for operational risk](https://www.bis.org/committees/bcbs/basel-framework/standard/ope?allChapters=true)|
|07|BCBS，2003-02，七种操作风险事件类型和例示。[Sound Practices for the Management and Supervision of Operational Risk](https://www.bis.org/publications/200302-guidelines-sound-practices-management-and-supervision-operational-risk.pdf)|
|08|BCBS，2018-10-17 指导文件及整编 RMA30，阅读原则 1–9，特别是重要风险、基准场景、独立挑战与沟通。[Stress testing principles](https://www.bis.org/publications/201810-guidelines-stress-testing-principles) · [RMA30](https://www.bis.org/committees/bcbs/basel-consolidated-guidelines/module/rma/30)|
|08|Federal Reserve Board，持续维护网页，正文 “Stress Tests” 与历史资本框架说明，未采用任何年份假设情景数字。[Stress Tests](https://www.federalreserve.gov/supervisionreg/stress-tests-capital-planning.htm)|
|09|美国财政部 Bureau of the Fiscal Service，TreasuryDirect 动态页面无独立发布日期，核对本金与息票拆分、单次零息支付及托管渠道。[STRIPS](https://www.treasurydirect.gov/marketable-securities/strips/)|
|09–12|OpenStax / Rice University，*Principles of Finance* §10.2，本次访问在线第一版路径，核对现金流时间线、年金、面值与 YTM 折现。[Bond Valuation](https://openstax.org/books/principles-finance/pages/10-2-bond-valuation)|
|13|Michael Fleming、Giang Nguyen，Federal Reserve Bank of New York Staff Report 624，2013-08，修订于 2018-08，§4.1 的期限间共变与水平、斜率、曲率因素。讲义中的 KR01 和 PCA 例用自设节点。[Price and Size Discovery in Financial Markets](https://www.newyorkfed.org/medialibrary/media/research/staff_reports/sr624.pdf#page=30)|
|14–16|Kerry Back（Rice）、Hong Liu（Washington University in St. Louis）、Mark Loewenstein（Maryland），*Pricing and Hedging Derivative Securities* 在线教学草稿，未标独立章发布日期。阅读 §4.1 的复制和单步风险中性定价、§9 的连续股息公式、Greeks 与离散对冲。利率为连续复利，vega 导数按 1.00 的波动率变动定义。[Binomial Trees](https://book.derivative-securities.org/Chapter_Trees.html) · [The Black-Scholes Formula](https://book.derivative-securities.org/Chapter_BlackScholes.html)|

## 哪些步骤可自行检验

信用矩阵按行归一，累计违约概率可另用生存概率相减。债券套利逐日期匹配现金流。Duration、convexity 和 KR01 对同一组重估值求有限差分。欧式期权可比较 put–call parity、复制成本或风险中性折现价。这些是原创推导和交叉检验；没有读取 GARP 书籍正文，因而 CreditMetrics 实施细节、Warrant 稀释口径、特定市场 day count 变体及监管版本，仍应按所用教材或合同核对。[数值复算](../08_Quality_Checks/VRM.md) · [本区摘要](../03_Review_Handbooks/VRM.md)
