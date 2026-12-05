# Quantitative Analysis 的数学与数据依据

下列均为 2026-12-03 打开的正文、公式说明或教学材料。每行标出所支持的专题。讲义中的贷款、收益、测试集、数值与推理是原创教学构造，金融用法和措辞尚待与整套 GARP 教材逐段对读。[官方逐条范围](../00_Start_Here/Scope.md#qa-01)

| 阅读与专题 | 核对位置、版本、机构 |
|---|---|
| QA-01 条件概率、独立和 Bayes | MIT OpenCourseWare，18.05，Spring 2022，[Reading 3 · Conditional Probability, Independence and Bayes’ Theorem](https://ocw.mit.edu/courses/18-05-introduction-to-probability-and-statistics-spring-2022/mit18_05_s22_class03-prep.pdf) |
| QA-02–05 分布形状、分布族与矩 | NIST/SEMATECH《e-Handbook of Statistical Methods》，在线版网页未标更新日，[§1.3.6.6 分布参数索引](https://www.itl.nist.gov/div898/handbook/eda/section3/eda366.htm)、[§1.3.5.11 偏度与峰度口径](https://www.itl.nist.gov/div898/handbook/eda/section3/eda35b.htm)。联合表、混合方差与配对样本矩按讲义定义直接推导。 |
| QA-05、06、13 抽样、假设检验、区间、bootstrap | MIT OpenCourseWare，18.05，Spring 2022，[All Statistics Reading · NHST、confidence intervals、Class 24 bootstrap](https://ocw.mit.edu/courses/18-05-introduction-to-probability-and-statistics-spring-2022/mit18_05_s22_statistics.pdf) |
| QA-07–09 斜率及方差推断 | Hanck、Arnold、Gerber、Schmelzer，《Introduction to Econometrics with R》，在线版网页未标，[§4.1 Simple Linear Regression](https://www.econometrics-with-r.org/4.1-simple-linear-regression.html)、[§5.4 Heteroskedasticity and Homoskedasticity](https://www.econometrics-with-r.org/5.4-hah.html)。F 检验、平方和、删点影响用正文所列经典假设推演。 |
| QA-09、11、12 检验对象与公式 | statsmodels 项目，所见文档标 0.15.0，[Breusch–Pagan 与 Koenker 形式](https://www.statsmodels.org/stable/generated/statsmodels.stats.diagnostic.het_breuschpagan.html)、[Augmented Dickey–Fuller](https://www.statsmodels.org/stable/generated/statsmodels.tsa.stattools.adfuller.html)、[Jarque–Bera](https://www.statsmodels.org/stable/generated/statsmodels.stats.stattools.jarque_bera.html) |
| QA-10–11 相关性、平稳与预测 | Hyndman、Athanasopoulos，《Forecasting: Principles and Practice》，第 3 版，OTexts，2021，[第 5 章 Box–Pierce / Ljung–Box](https://otexts.com/fpp3/toolbox.html)、[第 7 章季节虚拟变量](https://otexts.com/fpp3/regression.html)、[第 9 章 ARIMA、差分及预测](https://otexts.com/fpp3/arima.html) |
| QA-13 定价模拟、对偶变量与控制变量 | Boyle、Broadie、Glasserman，1997，Columbia Business School 所载作者论文，[Monte Carlo methods for security pricing · variance reduction](https://business.columbia.edu/sites/default/files-efs/pubfiles/1843/monte%20carlo.pdf) |
| QA-14–15 聚类、PCA、线性模型、集成、分类评价 | scikit-learn 项目，所见文档标 1.9.1，[K-means 与 inertia](https://scikit-learn.org/stable/modules/clustering.html)、[PCA](https://scikit-learn.org/stable/modules/decomposition.html)、[Linear Models](https://scikit-learn.org/stable/modules/linear_model.html)、[Ensembles](https://scikit-learn.org/stable/modules/ensemble.html)、[Confusion matrix 等指标](https://scikit-learn.org/stable/modules/model_evaluation.html) |
| QA-14 Q-learning | Sutton、Barto，《Reinforcement Learning: An Introduction》，第 2 版，MIT Press，2018，§6.5，[Stanford 课程托管本](https://web.stanford.edu/class/psych209/Readings/SuttonBartoIPRLBook2ndEd.pdf) |

QA-12 的幂律倍数和一因子相关性分别从尾部假设与协方差代数推出。所有分位、检验和模拟均依各自条件使用；模型选择、实证表现及报考年变更不由一次演算验证。
