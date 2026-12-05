# Valuation and Risk Models · 深读算例核验

覆盖按原有官方英文目标计数。每条有独立“LO 编号 · 具体问题”小节。下表在写入讲义时由 Python 对标出的数量从输入重新运算，按正文精度输出。百分率栏依公式是否乘 100 显示，金额与风险持有期见对应小节。

N、Z、phi 分别为标准正态 CDF、分位、密度。bsm 的参数依次为现价、行权价、连续利率、股息率、波动、年期、是否 put；risky 是 Vasicek 坏年份的条件违约率，bcdf 为二项 CDF。

| 教学位置 | 可复核表达式 | 讲义所用结果 |
|---|---|---:|
| [VRM-01 · 01](../02_Core_Readings/VRM-01.md#detail-01) | `100*sqrt((.5*.05)**2+(.5*.15)**2+2*.5**2*.05*.15*.2)` | 8.37 |
| [VRM-01 · 02](../02_Core_Readings/VRM-01.md#detail-02) | `200*(1-N(3))` | 0.27 |
| [VRM-01 · 04](../02_Core_Readings/VRM-01.md#detail-04) | `(.01*80+.04*20)/.05` | 32 |
| [VRM-01 · 04](../02_Core_Readings/VRM-01.md#detail-04) | `(.01*200+.04*20)/.05` | 56 |
| [VRM-01 · 06](../02_Core_Readings/VRM-01.md#detail-06) | `100*.97**2` | 94.09 |
| [VRM-01 · 06](../02_Core_Readings/VRM-01.md#detail-06) | `100*(1-.97**2)` | 5.91 |
| [VRM-02 · 03](../02_Core_Readings/VRM-02.md#detail-03) | `Z(.99)*48` | 111.66 |
| [VRM-02 · 04](../02_Core_Readings/VRM-02.md#detail-04) | `Z(.99)*sqrt(7)` | 6.155 |
| [VRM-02 · 07](../02_Core_Readings/VRM-02.md#detail-07) | `sqrt(19)` | 4.359 |
| [VRM-03 · 02](../02_Core_Readings/VRM-03.md#detail-02) | `3*(.9*.01**4+.1*.03**4)/(.9*.01**2+.1*.03**2)**2` | 8.33 |
| [VRM-03 · 03](../02_Core_Readings/VRM-03.md#detail-03) | `100*sqrt(.8*.03**2+.2*.01**2)` | 2.72 |
| [VRM-03 · 05](../02_Core_Readings/VRM-03.md#detail-05) | `100*sqrt(.94*.012**2+.06*.03**2)` | 1.376 |
| [VRM-03 · 06](../02_Core_Readings/VRM-03.md#detail-06) | `.000002+.08*.04**2+.9*.0001` | 0.000220 |
| [VRM-03 · 06](../02_Core_Readings/VRM-03.md#detail-06) | `100*sqrt(.000002+.08*.04**2+.9*.0001)` | 1.483 |
| [VRM-03 · 07](../02_Core_Readings/VRM-03.md#detail-07) | `.000002+.98*.00022` | 0.0002176 |
| [VRM-03 · 07](../02_Core_Readings/VRM-03.md#detail-07) | `1e6*Z(.99)*sqrt(.00022+.000002+.98*.00022)` | 48,665 |
| [VRM-03 · 09](../02_Core_Readings/VRM-03.md#detail-09) | `.000042/sqrt(.00013*.00018)` | 0.275 |
| [VRM-04 · 02](../02_Core_Readings/VRM-04.md#detail-02) | `100*.94*.08` | 7.52 |
| [VRM-04 · 02](../02_Core_Readings/VRM-04.md#detail-02) | `100*(1-.94*.92)` | 13.52 |
| [VRM-04 · 03](../02_Core_Readings/VRM-04.md#detail-03) | `100*(exp(-.03)-exp(-.11))` | 7.461 |
| [VRM-04 · 04](../02_Core_Readings/VRM-04.md#detail-04) | `120/1.05**2` | 108.84 |
| [VRM-04 · 08](../02_Core_Readings/VRM-04.md#detail-08) | `100*(.1*.02+.8*.1+.1)` | 18.2 |
| [VRM-06 · 05](../02_Core_Readings/VRM-06.md#detail-05) | `3*sqrt(80*.05*.95)` | 5.848 |
| [VRM-06 · 05](../02_Core_Readings/VRM-06.md#detail-05) | `bcdf(80,.05,6)` | 0.8947 |
| [VRM-06 · 05](../02_Core_Readings/VRM-06.md#detail-05) | `bcdf(80,.05,7)` | 0.9534 |
| [VRM-06 · 07](../02_Core_Readings/VRM-06.md#detail-07) | `100*risky(.01,.2,.99)` | 7.525 |
| [VRM-06 · 07](../02_Core_Readings/VRM-06.md#detail-07) | `5000*.5*(risky(.01,.2,.99)-.01)` | 163.13 |
| [VRM-06 · 08](../02_Core_Readings/VRM-06.md#detail-08) | `.1*104+.75*100+.13*85+.02*40` | 97.25 |
| [VRM-07 · 09](../02_Core_Readings/VRM-07.md#detail-09) | `100*.02*(1/4)**1.5` | 0.25 |
| [VRM-09 · 01](../02_Core_Readings/VRM-09.md#detail-01) | `97/.9` | 107.78 |
| [VRM-09 · 03](../02_Core_Readings/VRM-09.md#detail-03) | `.06*97+1.06*92` | 103.34 |
| [VRM-09 · 03](../02_Core_Readings/VRM-09.md#detail-03) | `105-(.06*97+1.06*92)` | 1.66 |
| [VRM-09 · 05](../02_Core_Readings/VRM-09.md#detail-05) | `(3-4*106/104)/102` | -0.010558 |
| [VRM-09 · 05](../02_Core_Readings/VRM-09.md#detail-05) | `99*(3-4*106/104)/102+96*106/104` | 96.8009 |
| [VRM-09 · 07](../02_Core_Readings/VRM-09.md#detail-07) | `100000*.06*31/360` | 516.67 |
| [VRM-09 · 07](../02_Core_Readings/VRM-09.md#detail-07) | `100000*.06*31/365` | 509.59 |
| [VRM-10 · 01](../02_Core_Readings/VRM-10.md#detail-01) | `100/1.06**3` | 83.9619 |
| [VRM-10 · 01](../02_Core_Readings/VRM-10.md#detail-01) | `100/1.005**36` | 83.5645 |
| [VRM-10 · 02](../02_Core_Readings/VRM-10.md#detail-02) | `1.02**-4` | 0.923845 |
| [VRM-10 · 03](../02_Core_Readings/VRM-10.md#detail-03) | `100*(.985/.965-1)/.5` | 4.1451 |
| [VRM-10 · 04](../02_Core_Readings/VRM-10.md#detail-04) | `100*(1-.93)/(.5*(.98+.955+.93))` | 4.8866 |
| [VRM-10 · 06](../02_Core_Readings/VRM-10.md#detail-06) | `8/1.04+108/1.04**2` | 107.54 |
| [VRM-10 · 06](../02_Core_Readings/VRM-10.md#detail-06) | `108/1.04` | 103.85 |
| [VRM-10 · 08](../02_Core_Readings/VRM-10.md#detail-08) | `100*(.98*.03+.95*.05)/(.98+.95)` | 3.9845 |
| [VRM-11 · 01](../02_Core_Readings/VRM-11.md#detail-01) | `100*(106.03/102-1)` | 3.951 |
| [VRM-11 · 01](../02_Core_Readings/VRM-11.md#detail-01) | `100*((106.03-.2)/102.1-1)` | 3.653 |
| [VRM-11 · 03](../02_Core_Readings/VRM-11.md#detail-03) | `3/1.04+103/1.04**2` | 98.1139 |
| [VRM-11 · 04](../02_Core_Readings/VRM-11.md#detail-04) | `100*((5+sqrt(25+4*95*105))/190-1)` | 7.7960 |
| [VRM-11 · 05](../02_Core_Readings/VRM-11.md#detail-05) | `10*(1-1.05**-4)/.05` | 35.460 |
| [VRM-11 · 07](../02_Core_Readings/VRM-11.md#detail-07) | `100*(1/sqrt(.9)-1)` | 5.409 |
| [VRM-11 · 07](../02_Core_Readings/VRM-11.md#detail-07) | `100*((10+sqrt(100+4*108.8*110))/(2*108.8)-1)` | 5.251 |
| [VRM-11 · 09](../02_Core_Readings/VRM-11.md#detail-09) | `100/1.06**2` | 89.000 |
| [VRM-11 · 09](../02_Core_Readings/VRM-11.md#detail-09) | `100/1.03-100/1.06**2` | 8.088 |
| [VRM-11 · 09](../02_Core_Readings/VRM-11.md#detail-09) | `100/(1.06**2/1.03)-100/1.06**2` | 2.670 |
| [VRM-12 · 03](../02_Core_Readings/VRM-12.md#detail-03) | `12000/560` | 21.4286 |
| [VRM-12 · 09](../02_Core_Readings/VRM-12.md#detail-09) | `100*.5*(53.5-44)*.02**2` | 0.190 |
| [VRM-13 · 04](../02_Core_Readings/VRM-13.md#detail-04) | `-440/28` | -15.714 |
| [VRM-13 · 04](../02_Core_Readings/VRM-13.md#detail-04) | `-100+6*440/28` | -5.714 |
| [VRM-13 · 05](../02_Core_Readings/VRM-13.md#detail-05) | `sqrt(92500)` | 304.14 |
| [VRM-14 · 01](../02_Core_Readings/VRM-14.md#detail-01) | `.625*20/1.05` | 11.9048 |
| [VRM-14 · 01](../02_Core_Readings/VRM-14.md#detail-01) | `.375*20/1.05` | 7.1429 |
| [VRM-14 · 01](../02_Core_Readings/VRM-14.md#detail-01) | `(.625*4+.375*36)/1.05` | 15.2381 |
| [VRM-14 · 01](../02_Core_Readings/VRM-14.md#detail-01) | `(.625*(.375*4/1.05)+.375*((.625*4+.375*36)/1.05))/1.05` | 6.2925 |
| [VRM-14 · 01](../02_Core_Readings/VRM-14.md#detail-01) | `(.625*(.375*4/1.05)+.375*20)/1.05` | 7.9932 |
| [VRM-14 · 01](../02_Core_Readings/VRM-14.md#detail-01) | `44*.625**2/1.05**2` | 15.5896 |
| [VRM-14 · 02](../02_Core_Readings/VRM-14.md#detail-02) | `exp(.15)` | 1.1618 |
| [VRM-14 · 02](../02_Core_Readings/VRM-14.md#detail-02) | `exp(-.15)` | 0.8607 |
| [VRM-14 · 04](../02_Core_Readings/VRM-14.md#detail-04) | `60/1.05` | 57.1429 |
| [VRM-15 · 01](../02_Core_Readings/VRM-15.md#detail-01) | `100*(exp(.08)-1)` | 8.329 |
| [VRM-15 · 02](../02_Core_Readings/VRM-15.md#detail-02) | `100*sqrt(2)*log(1.05)` | 6.900 |
| [VRM-15 · 02](../02_Core_Readings/VRM-15.md#detail-02) | `100*sqrt(504)*log(1.05)` | 109.53 |
| [VRM-15 · 04](../02_Core_Readings/VRM-15.md#detail-04) | `bsm(100,100,0,0,.4,1)` | 15.8519 |
| [VRM-15 · 05](../02_Core_Readings/VRM-15.md#detail-05) | `bsm(100,100,0,0,.3,1)` | 11.9235 |
| [VRM-15 · 05](../02_Core_Readings/VRM-15.md#detail-05) | `bsm(100,100,0,0,.5,1)` | 19.7413 |
| [VRM-15 · 07](../02_Core_Readings/VRM-15.md#detail-07) | `bsm(100,100,.04,.01,.2,1)` | 9.3197 |
| [VRM-15 · 07](../02_Core_Readings/VRM-15.md#detail-07) | `bsm(1,1,.04,.01,.2,1)` | 0.09320 |
| [VRM-15 · 07](../02_Core_Readings/VRM-15.md#detail-07) | `100*exp(-.04)*(N(.1)-N(-.1))` | 7.6532 |
| [VRM-15 · 08](../02_Core_Readings/VRM-15.md#detail-08) | `.8*bsm(100,100,0,0,.4,1)` | 12.6816 |
| [VRM-15 · 08](../02_Core_Readings/VRM-15.md#detail-08) | `200000*.8*bsm(100,100,0,0,.4,1)` | 2,536,311 |
| [VRM-15 · 08](../02_Core_Readings/VRM-15.md#detail-08) | `.25*.8*bsm(100,100,0,0,.4,1)` | 3.1704 |
| [VRM-16 · 03](../02_Core_Readings/VRM-16.md#detail-03) | `exp(-.03)*N(.1)` | 0.52387 |
| [VRM-16 · 03](../02_Core_Readings/VRM-16.md#detail-03) | `exp(-.03)*(N(.1)-1)` | -0.44657 |
| [VRM-16 · 05](../02_Core_Readings/VRM-16.md#detail-05) | `exp(-.03)*phi(.1)/20` | 0.019261 |
| [VRM-16 · 05](../02_Core_Readings/VRM-16.md#detail-05) | `100*exp(-.03)*phi(.1)` | 38.5221 |
| [VRM-16 · 05](../02_Core_Readings/VRM-16.md#detail-05) | `exp(-.03)*phi(.1)` | 0.3852 |



## 条件复核

离散尾部以概率质量分配，概率区间使用先活到区间开端的生存条件。利率、收益、贴现和 DV01 依题中报价单位处理。期权例给出行权式、股息形式、合约乘数及交易方向，树上先比较继续持有价值与立即行权价值。情境数值是教学设定；政策与模型的来源见[分区记录](../07_Sources/VRM.md)。

本次补充查阅（2026-12-04）：Basel Committee《Stress testing principles》（2018）官方发布页及《Basel III: Finalising post-crisis reforms》（2017）发布页用于区分指导原则与历史资本改革；美国财政部 TreasuryDirect《STRIPS》核对拆分与合并机制；Back、Liu、Loewenstein 在线教学稿第 9 章核对 BSM 中股息与 Greek 的口径。[Basel 原则](https://www.bis.org/publications/201810-guidelines-stress-testing-principles) · [Basel 资本改革](https://www.bis.org/publications/201712-standards-basel-iii-finalising-post-crisis-reforms) · [美国财政部](https://www.treasurydirect.gov/marketable-securities/strips/) · [BSM](https://book.derivative-securities.org/Chapter_BlackScholes.html)

## 独立代入校验

全区 16 篇、130 条顶层 LO。上表含 85 处由程序直接计算并填入正文的数值。下表另外对典型题的分子、分母、对冲方向、临界概率及部分结果作 35 项独立数值断言。相同案例可有多项校验；这些数目不代表独立试题数。

| 所在 LO | 核对项目 | 独立代入 | 预期结果 |
|---|---|---|---:|
| [VRM-01 · 04](../02_Core_Readings/VRM-01.md#detail-04) | 离散 ES | `(.01*80+.04*20)/.05` | 32 |
| [VRM-01 · 04](../02_Core_Readings/VRM-01.md#detail-04) | 加重极尾 | `(.01*200+.04*20)/.05` | 56 |
| [VRM-01 · 06](../02_Core_Readings/VRM-01.md#detail-06) | 单户零损概率乘积 | `.97**2` | 0.9409 |
| [VRM-02 · 03](../02_Core_Readings/VRM-02.md#detail-03) | 金额波动 | `100*.4*80*.015` | 48 |
| [VRM-02 · 04](../02_Core_Readings/VRM-02.md#detail-04) | 反向头寸方差 | `3**2+2**2-2*3*2*.5` | 7 |
| [VRM-03 · 06](../02_Core_Readings/VRM-03.md#detail-06) | 方差递推 | `.000002+.08*.04**2+.90*.0001` | 0.00022 |
| [VRM-03 · 09](../02_Core_Readings/VRM-03.md#detail-09) | 新协方差 | `.9*(-.00002)+.1*.02*.03` | 4.2e-05 |
| [VRM-04 · 08](../02_Core_Readings/VRM-04.md#detail-08) | 两年未违约 B 档概率 | `.1*.06+.8*.8` | 0.646 |
| [VRM-04 · 08](../02_Core_Readings/VRM-04.md#detail-08) | 三年存活 | `1-(.172*.02+.646*.10+.182)` | 0.74996 |
| [VRM-05 · 02](../02_Core_Readings/VRM-05.md#detail-02) | 综合评分 A 的两组数 | `(.8*20+.2*80)+(.2*20+.8*80)` | 100 |
| [VRM-05 · 06](../02_Core_Readings/VRM-05.md#detail-06) | CDS 减现券利差，bp | `210-250` | -40 |
| [VRM-06 · 03](../02_Core_Readings/VRM-06.md#detail-03) | EL，万 | `120*.45*.025` | 1.35 |
| [VRM-06 · 04](../02_Core_Readings/VRM-06.md#detail-04) | 标准差口径 UL，万 | `100*sqrt(.02*.98)` | 14 |
| [VRM-06 · 09](../02_Core_Readings/VRM-06.md#detail-09) | Euler 分量之和 | `9/5+16/5` | 5 |
| [VRM-07 · 03](../02_Core_Readings/VRM-07.md#detail-03) | ORC，十亿 | `(1*.12+.2*.15)*1.1` | 0.165 |
| [VRM-07 · 04](../02_Core_Readings/VRM-07.md#detail-04) | 复合 Poisson 均值，万 | `2*(.75*1+.25*5)` | 4 |
| [VRM-07 · 04](../02_Core_Readings/VRM-07.md#detail-04) | 复合 Poisson 方差，万元平方 | `2*(.75*1**2+.25*5**2)` | 14 |
| [VRM-08 · 05](../02_Core_Readings/VRM-08.md#detail-05) | 反向现金门槛，百万 | `8/1.25` | 6.4 |
| [VRM-09 · 03](../02_Core_Readings/VRM-09.md#detail-03) | 复制成本 | `(.06*97+1.06*92)` | 103.34 |
| [VRM-10 · 07](../02_Core_Readings/VRM-10.md#detail-07) | 斜率组合金额损益 | `250*8-250*2` | 1500 |
| [VRM-11 · 06](../02_Core_Readings/VRM-11.md#detail-06) | 曲线含息定价 | `4*.98+104*.9` | 97.52 |
| [VRM-11 · 08](../02_Core_Readings/VRM-11.md#detail-08) | 损益归因合计 | `2-1.6-1.3` | -0.9 |
| [VRM-12 · 02](../02_Core_Readings/VRM-12.md#detail-02) | 每 100 面值 DV01 | `(100.505-99.505)/20` | 0.05 |
| [VRM-12 · 04](../02_Core_Readings/VRM-12.md#detail-04) | 中心差分有效久期 | `(100.505-99.505)/(2*.001*100)` | 5 |
| [VRM-12 · 06](../02_Core_Readings/VRM-12.md#detail-06) | 中心差分凸性 | `(100.505+99.505-200)/(100*.001**2)` | 100 |
| [VRM-12 · 08](../02_Core_Readings/VRM-12.md#detail-08) | 配对后金额久期 | `100+4*(-15)+8*(-5)` | 0 |
| [VRM-12 · 08](../02_Core_Readings/VRM-12.md#detail-08) | 配对后金额凸性 | `700+20*(-15)+80*(-5)` | 0 |
| [VRM-13 · 04](../02_Core_Readings/VRM-13.md#detail-04) | 取整后十年 KR01 | `100-6*1-16*6` | -2 |
| [VRM-13 · 05](../02_Core_Readings/VRM-13.md#detail-05) | PCA 旋转后的方差 | `8*(150/sqrt(2))**2+2*(50/sqrt(2))**2` | 92500 |
| [VRM-14 · 01](../02_Core_Readings/VRM-14.md#detail-01) | 树上概率 | `(1.05-.8)/(1.2-.8)` | 0.625 |
| [VRM-15 · 08](../02_Core_Readings/VRM-15.md#detail-08) | 稀释系数 | `80/(80+20)` | 0.8 |
| [VRM-16 · 04](../02_Core_Readings/VRM-16.md#detail-04) | 调仓股数 | `30*100*(.68-.55)` | 390 |
| [VRM-16 · 06](../02_Core_Readings/VRM-16.md#detail-06) | 新 delta | `-300-3000*.60` | -2100 |
| [VRM-16 · 08](../02_Core_Readings/VRM-16.md#detail-08) | 组合 vega 每个百分点 | `(200*15-100*12)*.01` | 18 |
| [VRM-16 · 09](../02_Core_Readings/VRM-16.md#detail-09) | 减持股数 | `(.75-.30)` | 0.45 |

监管口径复核使用了 Basel RMA30 的第 30.13 条（银行董事会监督职责）及 OPE25.2、25.3、25.7（资本、BI 构成和边际系数）。内容按所引版本作为教学说明。[RMA30](https://www.bis.org/committees/bcbs/basel-consolidated-guidelines/module/rma/30) · [OPE](https://www.bis.org/committees/bcbs/basel-framework/standard/ope?allChapters=true)
