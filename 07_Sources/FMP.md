# Financial Markets and Products · 来源与查证范围

考试范围取自上传的 2027 FRM Learning Objectives（PDF 第 13–19 页，印刷第 12–18 页），并以 2027 FRM Study Guide（PDF 第 9–10 页）的 20 个章名交叉核对。下列公开材料用于查证各条所列的机制；各章算例为独立构造，数字及简化假设均以讲义题面为准。首轮所列资料访问日期为 **2026-12-03**，后续新增资料逐条注明。网页无明确版本时注明这一点。

<a id="basel"></a>

## 银行资本和保障安排

- BCBS，Basel Framework，RBC20.1 及脚注。2020-11-26 更新，所读版本 2023-01-01 生效。核查 CET1、Tier 1、总资本最低比率及留存缓冲，另参 RBC20 的账簿边界栏目。[Calculation of minimum risk-based capital requirements](https://www.bis.org/committees/bcbs/basel-framework/standard/rbc/20/inforce/2023-01-01/published/2020-11-26)
- FDIC，Deposit Insurance FAQs，在线版本。核查承保存款与银行倒闭的触发条件。讲义未指定读者辖区，美国制度用作具体例子。[Deposit Insurance FAQs](https://www.fdic.gov/resources/deposit-insurance/faq)

<a id="naic"></a>

## 保险

- NAIC，Risk-Based Capital，2026-06-30 更新。核查不同保险业务的风险资本与监管干预目的；本库未重建任何公司的法定资本模型。[Risk-Based Capital](https://content.naic.org/insurance-topics/risk-based-capital)
- NAIC，Glossary of Insurance Terms，在线词库，无单一版期。核查 combined ratio 的构成。各章已标明练习选用的费用分母。[Glossary of Insurance Terms](https://content.naic.org/glossary-insurance-terms?id=37)

<a id="fund"></a>

## 基金

- 美国 SEC，2025-04-29。核查公募基金按 NAV 申赎、ETF 按盘中市价买卖以及费用。封闭基金的折价算例为原创。[Characteristics of Mutual Funds and Exchange-Traded Funds](https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/characteristics-mutual-funds-exchange-traded-funds)
- 美国 SEC，Hedge Funds，在线投资者教育，无明确单一版期。核查杠杆、资格与流动性限制、high-water mark 和 hurdle。题设费用公式只适用于所给合同。[Hedge Funds](https://www.investor.gov/introduction-investing/investing-basics/investment-products/private-investment-funds/hedge-funds)

<a id="forward"></a>

## 远期、期货与交易保证金

- Andrew W. Lo，MIT Sloan，15.401 Finance Theory I，2008 秋季，Lectures 8–9。阅读含定义、逐日结算、远期现金流与复制定价的幻灯片。清算剩余风险另据 PFMI。[Forward and Futures Contracts](https://ocw.mit.edu/courses/15-401-finance-theory-i-fall-2008/a66f697aaeb23b8cfd2bda020172feb5_MIT15_401F08_lec08.pdf)
- CME Group，Margin: Know What's Needed，课程网页，未列稳定版期。核查初始与维持保证金和追加至初始水平的示例；各章设定的率仅为例题输入。[期货保证金课程](https://www.cmegroup.com/education/courses/introduction-to-futures/margin-know-what-is-needed)

<a id="pfmi"></a>

## 清算和净额

- CPSS-IOSCO（现 CPMI-IOSCO），Principles for Financial Market Infrastructures，2012 年 4 月标准；BIS 在线展示。核查信用、抵押品、保证金、流动性、违约处理等原则。具体 CCP 的担保顺序和客户保护以规则簿为准。[PFMI 原则及解释](https://www.bis.org/committees/cpmi/pfmi/overview)

<a id="basis"></a>

## 套保方向与基差

- CME Group，Learn about Basis: Grains，课程网页，未列稳定版期。核查当地现金价格与期货价格、交货地点差异及买卖套保的有效价格。本库在一般商品套保中取 $b=S-F$，国债交割净基差另调转换因子。[谷物基差课程](https://www.cmegroup.com/education/courses/introduction-to-agriculture/grains-oilseeds/learn-about-basis-grains)

<a id="fx"></a>

## 外汇

- Claudio Borio 等，BIS Quarterly Review，2016 年 9 月，框 A 及正文。核查 covered interest parity、报价方向、FX swap 和资金约束造成的 cross-currency basis。PPP 与 Fisher 等式在讲义中另列假设。[Covered interest parity lost](https://www.bis.org/publications/qr-201609/covered-interest-parity-lost-understanding-cross-currency-basis)

<a id="commodity"></a>

## 商品曲线

- CME Group，What is Contango and Backwardation，课程网页，未列稳定版期。核查与当下现货比较的曲线术语、便利收益及到期收敛。与未来预期现货比较的定义在 FMP-11 单独写明基准。[商品曲线课程](https://www.cmegroup.com/education/courses/introduction-to-ferrous-metals/what-is-contango-and-backwardation)

<a id="option"></a>

## 香草期权与组合

- Options Industry Council，LEAPS Pricing、Protective Put (Married Put)、Put/Call Parity，在线课程，未列稳定版期。核查影响价格的六个因素、保护性看跌组合及同标的期权的复制直觉。欧式有息有股息的等式与美式界限在讲义按现金流推导。[定价因素](https://www.optionseducation.org/optionsoverview/leaps-pricing) · [Protective Put](https://www.optionseducation.org/strategies/all-strategies/protective-put-married-put) · [Put/Call Parity](https://www.optionseducation.org/advancedconcepts/put-call-parity)

<a id="exotic"></a>

## 奇异期权

- Alfred Chong，University of Illinois at Urbana-Champaign，ASRM 410，2018 秋季，Chapter 6 Exotic Options，§§6.1–6.2 等。核查路径依赖、触发价与计款价、交换与择权条款。复杂产品以具体合同的监测和返还款条件为准。[Exotic Options](https://aimo.web.illinois.edu/Chapter_6.pdf)

<a id="rates"></a>

## 利率与固定收益数学

- Federal Reserve Bank of New York，Secured Overnight Financing Rate Data，持续更新的参考利率说明。阅读方法定义，未使用当日利率报价。[SOFR 定义](https://www.newyorkfed.org/markets/reference-rates/sofr)
- Andrew W. Lo，MIT Sloan，15.401 Finance Theory I，2008 秋季，Lectures 4–6。核查贴现、零息债、远期利率与利率敏感度；数值练习重新设定。[Fixed Income Securities](https://ocw.mit.edu/courses/15-401-finance-theory-i-fall-2008/df418b972d36cd53ae5c375b8af61e53_MIT15_401F08_lec04.pdf)

<a id="corporate"></a>

## 企业债

- FINRA，Bond Investing and Due Diligence，投资者教育文章，所读页面以题名定位。核查期限、担保、收益率、赎回和信用等合同特征。评级迁移、信用及回收的计算采用教学条件。[Bond Investing and Due Diligence](https://syndication.finra.org/content/bond-investing-and-due-diligence)

<a id="mbs"></a>

## 按揭、TBA 与预付

- James Vickery、Joshua Wright，Federal Reserve Bank of New York，Economic Policy Review，2013 年 5 月，尤其是 TBA 交易时间线与 dollar roll。核查六项标准参数、延后分配具体池及交易机理。[TBA Trading and Liquidity in the Agency MBS Market](https://www.newyorkfed.org/medialibrary/media/research/epr/2013/1212vick.pdf)
- FHFA，Examination Manual，Investment Portfolio Management Module，所读版本以 PDF 的 Prepayment Speeds、OAS 段定位。核查预付速度、利率波动与模型选择如何改变估值。[Investment Portfolio Management](https://www.fhfa.gov/media/33831)

<a id="treasury"></a>

## 国债期货

- CME Group，Calculating U.S. Treasury Futures Conversion Factors，含 2024 交割实例的说明页面；Understanding Treasury Futures，2026 版。核查 6% 基准、期限取整、交割发票、CTD 与 DV01 套保。讲义刻意选择整息票期的 CF 算例；实际结算须取该合约和交割月公布值。[转换因子说明](https://www.cmegroup.com/articles/2024/calculating-us-treasury-futures-conversion-factors.html) · [Understanding Treasury Futures](https://www.cmegroup.com/content/dam/cmegroup/markets/interest-rates/files/understanding-treasury-futures.pdf)

<a id="swap"></a>

## 互换

- Julian S. Alworth，BIS Economic Paper 35，1993-01-01，读摘要与结构说明。核查利率、跨币种 swap 的本金与交换现金流区别。报告中的历史浮息指标不能直接用作今天的合约基准。[The valuation of US Dollar interest rate swaps](https://www.bis.org/publications/valuation-us-dollar-interest-rate-swaps)
- BIS Quarterly Review，Beyond LIBOR: a primer on the new benchmark rates，2019 年 3 月，term rates 与 compounded-in-arrears 段落。核查回顾式复利隔夜与预设期限利率的区别。[Beyond LIBOR](https://www.bis.org/publications/beyond-libor-primer-new-benchmark-rates)

- Donald J. Smith，Boston University School of Management，*A Teaching Note on Pricing and Valuing Interest Rate Swaps Using LIBOR and OIS Discounting*，2012-06，访问于 2026-12-05。导论及 OIS discounting 部分用于核查平价固定率、双债法、逐期贴现和抵押条件。LIBOR 为该文的历史基准；本库合约使用题目给定的浮息及重设日。[大学讲义 PDF](https://www.bu.edu/susilo/files/2011/10/A-Teaching-Note-on-Pricing-and-Valuing-Interest-Rate-Swaps-with-LIBOR-and-OIS-Discounting-2.pdf)
- Basel Committee on Banking Supervision，*Basel Consolidated Guidelines* 模块 CRI40，§40.1、40.4，在线模块版，访问于 2026-12-05。用于区分未来敞口分位数、抵押品覆盖后的剩余风险及敞口和违约的相关性。FMP–20 的数字是教学设定。[Counterparty credit risk](https://www.bis.org/committees/bcbs/basel-consolidated-guidelines/module/cri/40)

[本区复习页](../03_Review_Handbooks/FMP.md) · [检查记录](../08_Quality_Checks/FMP.md)
