# VRM-01 · 中文解析

AI-generated practice，非官方题。

### 1.

**正确选项 B。** C 只计算严格超过阈值的最差 2%，遗漏应进入最差 5% 的另 3% 概率；D 把最大损失当成了 95% 分位；A 的 0 只累计到 94%。

累计概率先为 94%，再达 98%，故 VaR 为 5 百万美元。尾部 5% 平均为 $(.02\times20+.03\times5)/.05=11$ 百万美元。

### 2.

每台账以 4% 概率亏 1 万，其余不亏，且两种亏损互斥。组合有 8% 概率亏 1 万，95% 分位为 1 万。分台账限额可能错过合并风险。

### 3.

Translation invariance。在相同的期末单位下，所有情景的损失整体平移 1 百万美元，风险也平移同额；无需分布对称或正态。

[重新作答](../04_Practice/VRM-01.md) · [回到讲义](../02_Core_Readings/VRM-01.md)

[本单元目标与讲解](../02_Core_Readings/VRM-01.md) · **下一篇** [VRM-02 · Calculating and Applying VaR](../02_Core_Readings/VRM-02.md)
