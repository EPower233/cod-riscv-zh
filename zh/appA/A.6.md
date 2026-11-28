# A.6 快速加法：超前进位

加速加法的关键是提高高阶进位的速度。有多种方案可以预测进位，因此最坏的情况是加法器位数的 log2 函数。这些预测信号更快，因为它们按顺序通过更少的门，但需要更多的门来预测正确的进位。

理解快速进位的关键是要记住：与软件不同，无论输入何时改变，硬件都会并行执行。

## A.6.1 使用“无限”硬件的快速进位

正如前面提到的，任何等式都可以表示成两级逻辑。由于仅有的外部输入是两个操作数，以及加法器最低有效位的进位输入，理论上可以仅用两级逻辑计算加法器所有剩余位的进位输入值。

例如，加法器的第 2 位的进位输入恰好是第 1 位的进位输出，因此公式为

$$
\mathrm{CarryIn2}=(\mathrm{b1}\cdot\mathrm{CarryIn1})+(\mathrm{a1}\cdot\mathrm{CarryIn1})+(\mathrm{a1}\cdot\mathrm{b1})
$$

类似地，CarryIn1 定义为

$$
\mathrm{CarryIn1} = (\mathrm{b0} \cdot \mathrm{CarryIn0}) + (\mathrm{a0} \cdot \mathrm{CarryIn0}) + (\mathrm{a0} \cdot \mathrm{b0})
$$

用 ci 代替 CarryIni，将以上公式重写为

$$
\begin{aligned} &\mathrm{c2} = (\mathrm{b1} \cdot \mathrm{c1}) + (\mathrm{a1} \cdot \mathrm{c1}) + (\mathrm{a1} \cdot \mathrm{b1})\\ &\mathrm{c1} = (\mathrm{b0} \cdot \mathrm{c0}) + (\mathrm{a0} \cdot \mathrm{c0}) + (\mathrm{a0} \cdot \mathrm{b0})\end{aligned}
$$

把 c1 代入 c2，可得

$$
\begin{aligned}c2 = & \left( \mathrm{a}1 \cdot \mathrm{a}0 \cdot \mathrm{b}0 \right) + \left( \mathrm{a}1 \cdot \mathrm{a}0 \cdot \mathrm{c}0 \right) + \left( \mathrm{a}1 \cdot \mathrm{b}0 \cdot \mathrm{c}0 \right) \\& + \left( \mathrm{b}1 \cdot \mathrm{a}0 \cdot \mathrm{b}0 \right) + \left( \mathrm{b}1 \cdot \mathrm{a}0 \cdot \mathrm{c}0 \right) + \left( \mathrm{b}1 \cdot \mathrm{b}0 \cdot \mathrm{c}0 \right) + \left( \mathrm{a}1 \cdot \mathrm{b}1 \right)\end{aligned}
$$

可以想象一下，加法器得到更高的位时方程会如何扩大——它会随着位数的增高迅速增长。这种复杂性反映在快速进位的硬件开销上，使得这种简单机制对于扩展宽加法器来说过于昂贵。

## A.6.2 使用第一级抽象的快速进位：传播和生成

大多数快速进位机制限制了方程式的复杂性以简化硬件，同时获得比行波进位更大的速度提升。其中一种机制就是超前进位加法器（carry-lookahead adder）。在[第 1 章](../ch01/index.md)中，介绍了计算机系统通过使用抽象层次来应对复杂性。超前进位加法器依赖于其实现中的抽象层次。

将原方程式作为第一步因子：

$$
\begin{aligned} \mathrm{c}_{i+1} &= (\mathrm{b}_i \cdot \mathrm{c}_i) + (\mathrm{a}_i \cdot \mathrm{c}_i) + (\mathrm{a}_i \cdot \mathrm{b}_i) \\ &= (\mathrm{a}_i \cdot \mathrm{b}_i) + (\mathrm{a}_i + \mathrm{b}_i) \cdot \mathrm{c}_i \end{aligned}
$$

如果用这个公式重写 $c2$ 方程式，会看到一些重复的部分：

$$
\mathtt{c2} = (\mathtt{a1} \cdot \mathtt{b1}) + (\mathtt{a1} \cdot \mathtt{b1}) \cdot (\mathtt{a0} \cdot \mathtt{b0}) + (\mathtt{a0} + \mathtt{b0}) \cdot \mathtt{c0}
$$

注意上式中重复出现了 $(a_i \cdot b_i)$ 和 $(a_i + b_i)$。这两个重要的因子通常称为（进位）生成（generate $g_i$）和（进位）传播（propagate $p_i$）：

$$
\begin{aligned}g_i &= a_i \cdot b_i \\ p_i &= a_i + b_i\end{aligned}
$$

用它们来定义 $c_{i+1}$，可以得到：

$$
c_{i+1} = g_i + p_i \cdot c_i
$$

为了理解信号是从哪里来的，假设 $g_i$ 为 1。则

$$
c_{i+1} = g_i + p_i \cdot c_i = 1 + p_i \cdot c_i = 1
$$

也就是说，加法器生成一个进位输出 $(c_{i+1})$，它独立于进位输入 $(c_i)$ 的值。现假设 $g_i$ 为 0 且 $p_i$ 为 1。则

$$
c_{i+1} = g_i + p_i \cdot c_i = 0 + 1 \cdot c_i = c_i
$$

也就是说，加法器把进位输入传播给进位输出。将两者合在一起，如果 $g_i$ 为 1 或者 $p_i$ 和 CarryIn $c_i$ 均为 1，则 CarryOut $c_{i+1}$ 为 1。

作一个类比，想象一排多米诺骨牌。只要两两之间没有间隙，推倒远处的一块多米诺牌可以让最后一块多米诺牌也倒下。类似地，一个远处的（进位）生成也可以使当前的进位输出为真，只要它们之间的所有（进位）传播都为真。

根据传播和生成的定义，将其作为第一级抽象，可以更简洁地表示进位输入信号。4 位进位如下：

$$
\mathrm{c}1 = \mathrm{g}0 + (\mathrm{p}0 \cdot \mathrm{c}0)
$$

$$
\mathrm{c}2 = \mathrm{g}1 + (\mathrm{p}1 \cdot \mathrm{g}0) + (\mathrm{p}1 \cdot \mathrm{p}0 \cdot \mathrm{c}0)
$$

$$
\mathtt{c3} = \mathtt{g2} + (\mathtt{p2} \cdot \mathtt{g1}) + (\mathtt{p2} \cdot \mathtt{p1} \cdot \mathtt{g0}) + (\mathtt{p2} \cdot \mathtt{p1} \cdot \mathtt{p0} \cdot \mathtt{c0})
$$

$$
\begin{aligned}\mathtt{c4 = g3 + (p3 \cdot g2) + (p3 \cdot p2 \cdot g1) + (p3 \cdot p2 \cdot p1 \cdot g0)} \\ + (\mathtt{p3 \cdot p2 \cdot p1 \cdot p0 \cdot c0})\end{aligned}
$$

这些方程仅表示一般形式：如果某个前面的加法器生成进位且所有中间的加法器都传播进位，则 CarryIni 为 1。[图 A-6-1](#fig-a-6-1) 使用管道来解释超前进位。

![](/figures/zh/appA/page_469_image_3.jpg)

<div class="figure-caption" id="fig-a-6-1">

图 A-6-1 管道系统类比，使用水管和阀门类比 1 位、2 位和 4 位超前进位。转动扳手打开和关闭阀门。水用灰色标出。如果最近的（进位）生成值（gi）打开，或者第 i 个（进位）传播值（pi）打开且上游有水，或者有先前的（进位）生成或后面（进位）传播来的水，则管道（$c_{i+1}$）的输出将是满的。进位输入（c0）可以导致进位，即使没有任何（进位）生成的帮助，但是需要所有（进位）传播的帮助即使是这种简化形式也会产生长长的方程式，因此即使是 16 位加法器也是如此。接下来尝试使用两级抽象。

</div>

## A.6.3 使用第二级抽象的快速进位

首先，将这个 4 位加法器与其超前进位逻辑视为单个构建块。如果用行波进位机制将其连接得到一个 16 位加法器，只需要增加少量硬件，就可以使加法操作比原来更快。

为了更快，超前进位需要在更高层次上进行。为了实现 4 位加法器的超前进位，传播和生成信号也需要在这个更高层次上进行。以下是四个 4 位加法器块：

$$
\begin{aligned} P0 &= p3 \cdot p2 \cdot p1 \cdot p0 \\ P1 &= p7 \cdot p6 \cdot p5 \cdot p4 \\ P2 &= p11 \cdot p10 \cdot p9 \cdot p8 \\ P3 &= p15 \cdot p14 \cdot p13 \cdot p12\end{aligned}
$$

也就是说，只有当这一组中每一位都传播进位时，用于 4 位抽象（Pi）的“超级”传播信号(Pi) 才为真。

对于“超级”生成信号(Gi)，只关心 4 位组的最高有效位是否有进位。如果最高有效位的（进位）生成为真，则上述情况显然会发生；如果之前的（进位）生成为真且所有中间传播（包括最高有效位的传播）也都为真，上述情况也会发生：

$$
\begin{aligned}\mathrm{G}0 &= \mathrm{g}3 + (\mathrm{p}3 \cdot \mathrm{g}2) + (\mathrm{p}3 \cdot \mathrm{p}2 \cdot \mathrm{g}1) + (\mathrm{p}3 \cdot \mathrm{p}2 \cdot \mathrm{p}1 \cdot \mathrm{g}0) \\\mathrm{G}1 &= \mathrm{g}7 + (\mathrm{p}7 \cdot \mathrm{g}6) + (\mathrm{p}7 \cdot \mathrm{p}6 \cdot \mathrm{g}5) + (\mathrm{p}7 \cdot \mathrm{p}6 \cdot \mathrm{p}5 \cdot \mathrm{g}4) \\\mathrm{G}2 &= \mathrm{g}11 + (\mathrm{p}11 \cdot \mathrm{g}10) + (\mathrm{p}11 \cdot \mathrm{p}10 \cdot \mathrm{g}9) + (\mathrm{p}11 \cdot \mathrm{p}10 \cdot \mathrm{p}9 \cdot \mathrm{g}8) \\\mathrm{G}3 &= \mathrm{g}15 + (\mathrm{p}15 \cdot \mathrm{g}14) + (\mathrm{p}15 \cdot \mathrm{p}14 \cdot \mathrm{g}13) + (\mathrm{p}15 \cdot \mathrm{p}14 \cdot \mathrm{p}13 \cdot \mathrm{g}12)\end{aligned}
$$

[图 A-6-2](#fig-a-6-2) 更新了管道类比，以描述 P0 和 G0。

![](/figures/zh/appA/page_470_image_7.jpg)

<div class="figure-caption" id="fig-a-6-2">

图 A-6-2 管道系统类比下一级超前进位信号 P0 和 G0。如果 4 个（进位）传播（pi）打开，则 P0 打开，仅当至少 1 个（进位）生成（gi）打开且下游所有（进位）传播都打开，G0 才有水流。对于 16 位加法器的每个 4 位组（[图 A-6-3](#fig-a-6-3) 中的 C1、C2、C3、C4）的进位，这个更高抽象层次的方程式类似于上述 4 位加法器每一位（c1、c2、c3、c4）的进位方程式：

</div>

$$
\begin{aligned}\mathrm{C}1 &= \mathrm{G}0 + (\mathrm{P}0 \cdot \mathrm{c}0) \\\mathrm{C}2 &= \mathrm{G}1 + (\mathrm{P}1 \cdot \mathrm{G}0) + (\mathrm{P}1 \cdot \mathrm{P}0 \cdot \mathrm{c}0) \\\mathrm{C}3 &= \mathrm{G}2 + (\mathrm{P}2 \cdot \mathrm{G}1) + (\mathrm{P}2 \cdot \mathrm{P}1 \cdot \mathrm{G}0) + (\mathrm{P}2 \cdot \mathrm{P}1 \cdot \mathrm{P}0 \cdot \mathrm{c}0) \\\mathrm{C}4 &= \mathrm{G}3 + (\mathrm{P}3 \cdot \mathrm{G}2) + (\mathrm{P}3 \cdot \mathrm{P}2 \cdot \mathrm{G}1) + (\mathrm{P}3 \cdot \mathrm{P}2 \cdot \mathrm{P}1 \cdot \mathrm{G}0) \\&\quad + (\mathrm{P}3 \cdot \mathrm{P}2 \cdot \mathrm{P}1 \cdot \mathrm{P}0 \cdot \mathrm{c}0)\end{aligned}
$$

![](/figures/zh/appA/page_471_image_4.svg)

<div class="figure-caption" id="fig-a-6-3">

图 A-6-3 4 个 4 位超前进位 ALU 组成的 1 个 16 位加法器。注意进位来源于超前进位单元，而不是 4 位 ALU

</div>

## 两级传播和生成

**例题**

确定两个 16 位数的 gi、pi、Pi 和 Gi 值：

```text
a: 0001 1010 0011 0011₂
b: 1110 0101 1110 1011₂
```

CarryOut15（C4）的值是什么？

**答案**

位对齐以便看出（进位）生成值 gi（ai·bi）和（进位）传播值（ai+bi）：

```text
a: 0001 1010 0011 0011
b: 1110 0101 1110 1011
gi: 0000 0000 0010 0011
pi: 1111 1111 1111 1011
```

从左到右依次标记为 15～0，“超级”（进位）传播（P3、P2、P1、P0）是低级（进位）传播的简单相与。

$$
\begin{aligned} P 3 &= 1 \cdot 1 \cdot 1 \cdot 1 = 1, \\ P 2 &= 1 \cdot 1 \cdot 1 \cdot 1 = 1, \\ P 1 &= 1 \cdot 1 \cdot 1 \cdot 1 = 1, \\ P 0 &= 1 \cdot 0 \cdot 1 \cdot 1 = 0.\end{aligned}
$$

“超级”（进位）生成更复杂，因为使用以下等式：

$$
\begin{aligned}\mathrm{G}0 &= \mathrm{g}3+(\mathrm{p}3 \cdot \mathrm{g}2)+(\mathrm{p}3 \cdot \mathrm{p}2 \cdot \mathrm{g}1)+(\mathrm{p}3 \cdot \mathrm{p}2 \cdot \mathrm{p}1 \cdot \mathrm{g}0) \\&= 0+(1 \cdot 0)+(1 \cdot 0 \cdot 1)+(1 \cdot 0 \cdot 1 \cdot 1)=0+0+0+0=0 \\\mathrm{G}1 &= \mathrm{g}7+(\mathrm{p}7 \cdot \mathrm{g}6)+(\mathrm{p}7 \cdot \mathrm{p}6 \cdot \mathrm{g}5)+(\mathrm{p}7 \cdot \mathrm{p}6 \cdot \mathrm{p}5 \cdot \mathrm{g}4) \\&= 0+(1 \cdot 0)+(1 \cdot 1 \cdot 1)+(1 \cdot 1 \cdot 1 \cdot 0)=0+0+1+0=1 \\\mathrm{G}2 &= \mathrm{g}11+(\mathrm{p}11 \cdot \mathrm{g}10)+(\mathrm{p}11 \cdot \mathrm{p}10 \cdot \mathrm{g}9)+(\mathrm{p}11 \cdot \mathrm{p}10 \cdot \mathrm{p}9 \cdot \mathrm{g}8) \\&= 0+(1 \cdot 0)+(1 \cdot 1 \cdot 0)+(1 \cdot 1 \cdot 1 \cdot 0)=0+0+0+0=0 \\\mathrm{G}3 &= \mathrm{g}15+(\mathrm{p}15 \cdot \mathrm{g}14)+(\mathrm{p}15 \cdot \mathrm{p}14 \cdot \mathrm{g}13)+(\mathrm{p}15 \cdot \mathrm{p}14 \cdot \mathrm{p}13 \cdot \mathrm{g}12) \\&= 0+(1 \cdot 0)+(1 \cdot 1 \cdot 0)+(1 \cdot 1 \cdot 1 \cdot 0)=0+0+0=0\end{aligned}
$$

最后，CarryOut15（C4）为

$$
\begin{aligned}\mathrm{C}4 &= \mathrm{G}3 + (\mathrm{P}3 \cdot \mathrm{G}2) + (\mathrm{P}3 \cdot \mathrm{P}2 \cdot \mathrm{G}1) + (\mathrm{P}3 \cdot \mathrm{P}2 \cdot \mathrm{P}1 \cdot \mathrm{G}0) \\&+ (\mathrm{P}3 \cdot \mathrm{P}2 \cdot \mathrm{P}1 \cdot \mathrm{P}0 \cdot \mathrm{C}0) \\&= 0 + (1 \cdot 0) + (1 \cdot 1 \cdot 1) + (1 \cdot 1 \cdot 1 \cdot 0) + (1 \cdot 1 \cdot 1 \cdot 0 \cdot 0) \\&= 0 + 0 + 1 + 0 + 0 = 1\end{aligned}
$$

因此，当这两个 16 位数相加时有一个进位输出。

超前进位之所以进位更快，是因为所有逻辑在时钟周期开始的同时开始进行计算，且一旦每个门的输出停止变化，结果也不再改变。通过用较少的门来发送进位信号，门的输出能更快地停止变化，因此加法器用时更短。

为了理解超前进位的重要性，需要计算它与行波进位加法器的相对性能。

## 行波进位和超前进位的速度比较

**例题**

为逻辑时间建模的一种简单方法是假设信号通过每个与门、或门时花费的时间相同。通过简单计算通过逻辑通路的门的数量来估计时间。比较两个 16 位加法器通路的门延迟数，一个使用行波进位，另一个使用两级超前进位。

**答案**

[图 A-5-5](./A.5.md#fig-a-5-5) 展示了每一位进位输出信号需要两个门延迟。最低有效位的进位输入与最高有效位进位输出之间的门延迟数是 $16 \times 2 = 32$。

对于超前进位，最高有效位的进位输出只有例题中定义的 $\mathrm{C}4$。根据 Pi 和 Gi（几个与项的或）需要两级逻辑来定义 $C4$。用 pi 在一级逻辑（与）中定义 Pi，且用 pi 和 gi 在两个逻辑层中指定 Gi，因此下一级抽象的最坏情况也就两级逻辑。pi 和 $\mathrm{g}i$ 都是用 ai 和 bi 定义的一级逻辑。假设这些方程式中每级逻辑都有一个门延迟，则最坏情况下有 $2+2+1=5$ 个门延迟。

因此，对于从进位输入到进位输出的通路，使用这种简单的硬件速度估算（门延迟），16 位加法超前进位的速度要比行波进位快 6 倍。

## A.6.4 总结

超前进位提供比行波进位更快的通路，不需要像行波进位那样等待经过 32 个 1 位加法器的进位。这个快速通路的两个主要信号是（进位）生成和（进位）传播。

前者是不考虑进位输入的进位，后者传递进位。超前进位提供了另一个示例，即抽象对于应对计算机设计的复杂性有多重要。

> [!NOTE] 详细阐述
> 除一个算术和逻辑操作外，现在已经包含了核心 RISC-V 指令系统中的所有指令：[图 A-5-14](./A.5.md#fig-a-5-14) 中的 ALU 忽略了对移位指令的支持。可以加宽 ALU 多选器来支持左移 1 位或右移 1 位。但硬件设计者设计了一种称为桶式移位器（barrel shifter）的电路，它可以从 1 位移到 31 位，且不超过两个 32 位数相加的时间，因此通常在 ALU 外部进行移位。

> [!NOTE] 详细阐述
> 通过使用比与门、或门更强大的门，可以更简单地表示 [A.5.1 节](./A.5.md#a-5-1-1-位-alu)全加器和的输出逻辑方程式。当两个操作数不同时，异或门为真，即，

$$
x \neq y \Rightarrow 1 \text{且} x = y \Rightarrow 0
$$

在某些技术中，异或比两级与门、或门更高效。用符号表示异或，新等式为：

$$
\mathrm{Sum} = a \oplus b \oplus \mathrm{CarryIn}
$$

同时，我们使用门这种传统方式来绘制 ALU。当今的计算机设计使用 CMOS 晶体管作为基本开关电路。CMOS ALU 和桶式移位器利用这些开关的优势，比我们的设计中使用的多选器少得多，但设计原理是类似的。

> [!NOTE] 详细阐述
> 当使用超过两级的逻辑层次时，使用大小写来区分（进位）生成和（进位）传播信号的层次就不行了。用 $g_{i...j}$ 和 $p_{i...j}$ 表示从第 i 位到第 j 位的生成和传播信号。因此，$g_{1...1}$ 表示位 1 的（进位）生成，$g_{4...1}$ 表示位 4 到位 1 的（进位）生成，$g_{16...1}$ 表示位 16 到位 1 的（进位）生成。

> [!NOTE] 自测题
> 使用上述门延迟来简单估算硬件速度，行波进位的 8 位加法相比于超前进位逻辑的 64 位加法的相对性能如何？

> [!NOTE] 译者注
> 1. 64 位超前进位加法器的速度提高了 3 倍：8 位加有 16 个门延迟，64 位加有 7 个门延迟。

> [!NOTE] 译者注
> 2. 速度相当，因为 64 位加法需要 16 位加法器有更多层逻辑。

> [!NOTE] 译者注
> 3. 8 位加也比 64 位更快，即使有超前进位。
