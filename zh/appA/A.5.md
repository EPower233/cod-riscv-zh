# A.5 构建基本算术逻辑单元

算术逻辑单元（Arithmetic Logical Unit，ALU）是计算机的主要组成部分，执行加/减等算术运算或者与/或等逻辑运算。本节用四种硬件单元（与门、或门、反相器、多选器）构建 ALU，并说明组合逻辑是如何工作的。下一节将介绍如何通过更好的设计来加速加法器。

由于 RISC-V 寄存器为 32 位宽，因此需要一个 32 位宽的 ALU。假设用 32 个 1 位 ALU 连接构造所需 ALU。因此，首先构建一个 1 位 ALU。

> [!NOTE] 边注
> 算术逻辑单元（Arthritic Logic Unit 或者 Arithmetic Logic Unit，ALU），一种随机数生成器，所有计算机系统的标准部件。Stan Kelly-Bootle, The Devil's DP Dictionary, 1981

## A.5.1 1 位 ALU

逻辑操作是最简单的，因为它们直接映射到[图 A-2-1](./A.2.md#fig-a-2-1) 中的硬件组件。

[图 A-5-1](#fig-a-5-1) 给出了 1 位与、或逻辑单元。右侧的多选器根据操作取值为 0 或 1，选择 a 与 b 或者 a 或 b。多选器的控制线用灰色表示，以区别于数据线。注意：多选器的控制和输出线进行了重命名，通过名称来反映 ALU 的功能。

![](/figures/zh/appA/loc_page_826_image_2.svg)

<div class="figure-caption" id="fig-a-5-1">

图 A-5-1 与和或的 1 位逻辑单元。

</div>

需要包含的下一个功能是加法。加法器必须有两个操作数输入以及一位和输出，还必须有第二个输出用来传递进位，称为进位输出(CarryOut)。由于来自相邻加法器的进位输出需要作为输入，因此加法器需要第三个输入，称为进位输入（CarryIn）。[图 A-5-2](#fig-a-5-2) 展示了 1 位加法器的输入和输出。由于已知加法的作用，因此可以根据输入指定这个“黑盒”的输出，如[图 A-5-3](#fig-a-5-3) 所示。

![](/figures/zh/appA/loc_page_826_image_4.svg)

<div class="figure-caption" id="fig-a-5-2">

图 A-5-2 1 位加法器。该加法器称为全加器，也称为（3,2）加法器，因为它含有 3 个输入和 2 个输出。只含有 a 和 b 两个输入的加法器称为（2,2）加法器或半加器

</div>

<table><thead><tr><th colspan="3">输入</th><th colspan="2">输出</th><th rowspan="2">注释</th></tr><tr><th>a</th><th>b</th><th>CarryIn</th><th>CarryOut</th><th>Sum</th></tr></thead><tbody><tr><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0 + 0 + 0 = 00<sub>two</sub></td></tr><tr><td>0</td><td>0</td><td>1</td><td>0</td><td>1</td><td>0 + 0 + 1 = 01<sub>two</sub></td></tr><tr><td>0</td><td>1</td><td>0</td><td>0</td><td>1</td><td>0 + 1 + 0 = 01<sub>two</sub></td></tr><tr><td>0</td><td>1</td><td>1</td><td>1</td><td>0</td><td>0 + 1 + 1 = 10<sub>two</sub></td></tr><tr><td>1</td><td>0</td><td>0</td><td>0</td><td>1</td><td>1 + 0 + 0 = 01<sub>two</sub></td></tr><tr><td>1</td><td>0</td><td>1</td><td>1</td><td>0</td><td>1 + 0 + 1 = 10<sub>two</sub></td></tr><tr><td>1</td><td>1</td><td>0</td><td>1</td><td>0</td><td>1 + 1 + 0 = 10<sub>two</sub></td></tr><tr><td>1</td><td>1</td><td>1</td><td>1</td><td>1</td><td>1 + 1 + 1 = 11<sub>two</sub></td></tr></tbody></table>

<div class="figure-caption" id="fig-a-5-3">

图 A-5-3 1 位加法器的输入和输出定义可以用逻辑方程来表示进位输出与和的输出函数，这些方程式又可以用逻辑门实现。以进位输出为例，[图 A-5-4](#fig-a-5-4) 给出了进位输出为 1 时的输入值。

</div>

<table><thead><tr><th colspan="3">输入</th></tr><tr><th>a</th><th>b</th><th>CarryIn</th></tr></thead><tbody><tr><td>0</td><td>1</td><td>1</td></tr><tr><td>1</td><td>0</td><td>1</td></tr><tr><td>1</td><td>1</td><td>0</td></tr><tr><td>1</td><td>1</td><td>1</td></tr></tbody></table>

<div class="figure-caption" id="fig-a-5-4">

图 A-5-4 当进位输出为 1 时输入的值可以把真值表转化为逻辑方程式：

</div>

$$
\mathrm{CarryOut} = (b \cdot \mathrm{CarryIn}) + (a \cdot \mathrm{CarryIn}) + (a \cdot b) + (a \cdot b \cdot \mathrm{CarryIn})
$$

如果 a·b·CarryIn 为真，那么其余三项也必须为真，可以根据真值表第四行将最后一项省略掉。因此，方程式可以简化为：

$$
\mathtt{CarryOut} = ( \mathtt{b} \cdot \mathtt{CarryIn} ) + ( \mathtt{a} \cdot \mathtt{CarryIn} ) + ( \mathtt{a} \cdot \mathtt{b} )
$$

[图 A-5-5](#fig-a-5-5) 给出了加法器黑盒内进位输出的硬件，由三个与门和一个或门组成。三个与门完全对应上面进位输出公式的三个带括号的项，或门对这三项求和。

当仅有一个输入为 1 或者三个输入都为 1 时，和位被置位。和由复数布尔方程（ā表示非 a）产生：

$$
\mathrm{Sum} = (a \cdot \overline{b} \cdot \overline{\mathrm{CarryIn}}) + (\overline{a} \cdot b \cdot \overline{\mathrm{CarryIn}}) + (\overline{a} \cdot \overline{b} \cdot \mathrm{CarryIn}) + (a \cdot b \cdot \mathrm{CarryIn})
$$

加法器黑盒中和位的逻辑绘制留作练习。

[图 A-5-6](#fig-a-5-6) 给出了 1 位 ALU，由加法器与先前的组件组合而成。有时设计人员还希望 ALU 执行一些更简单的操作，例如生成 0。增加操作最简单的方法就是扩展由操作线控制的多选器，对于这个例子，将 0 直接连接到扩展后的多选器的新输入端。

![](/figures/zh/appA/loc_page_827_image_7.svg)

<div class="figure-caption" id="fig-a-5-5">

图 A-5-5 进位输出信号的加法器硬件。加法器硬件的剩余部分是下式中和（Sum）的输出逻辑

</div>

![](/figures/zh/appA/loc_page_828_image_3.svg)

<div class="figure-caption" id="fig-a-5-6">

图 A-5-6 实现与、或、加的 1 位 ALU （见[图 A-5-5](#fig-a-5-5)）

</div>

## A.5.2 32 位 ALU

现在已经完成了 1 位 ALU，通过连接相邻的“黑盒”来创建完整的 32 位 ALU。使用 xi 表示 x 的第 i 位，[图 A-5-7](#fig-a-5-7) 给出了 32 位 ALU。正如一颗石子就能使平静的湖面激起阵阵涟漪，最低有效位（Result0）的一个进位就能导致进位扩展到加法器，致使最高有效位（Result31）产生进位。因此，直接连接 1 位进位加法器构成的加法器称为行波进位加法器。从 [A.6 节](./A.6.md)开始，我们将看到一种更快连接 1 位加法器的方法。

![](/figures/zh/appA/loc_page_829_image_0.svg)

<div class="figure-caption" id="fig-a-5-7">

图 A-5-7 32 个 1 位 ALU 构成的 32 位 ALU。最低有效位的进位输出连接到最高有效位的进位输入。这种组织形式叫作行波进位。减法相当于加一个操作数的负数，这正是加法器执行减法的方式。回想一下，二进制补码取负的快捷方式是每位取反（有时称为补码）再加 $1$。要对每一位取反，只需添加一个 2:1 多选器，在 b 和 $\overline {b}$ 之间选择，如[图 A-5-8](#fig-a-5-8) 所示。

</div>

![](/figures/zh/appA/loc_page_829_image_2.svg)

<div class="figure-caption" id="fig-a-5-8">

图 A-5-8 一个执行与、或、$a + b$ 或者 $a + \bar {b}$ 加法的 1 位 ALU。通过选择 $\overline {b}$ （Binvert=1）以及将最低有效位的进位输入设置为 1，可以得到 a-b 的补码而不是 $a + b$。假设连接 32 个 1 位 ALU，如[图 A-5-7](#fig-a-5-7) 所示。添加的多选器选出 b 或其取反值，具体取决于 Binvert，但这只是求二进制补码的第一步。注意：最低有效位仍然具有进位输入信号，即使对于加法无关紧要。如果将此进位输入信号设置为 1 而不是 0，会发生什么？此时加法器会计算 $a + b + 1$。通过选择 b 的取反，就能得到想要的结果：

</div>

$$
\mathtt{a} + { \tt \bar { b } } + \mathtt{1} = \mathtt{a} + ( { \tt \bar { b } } + \mathtt{1} ) = \mathtt{a} + ( - \mathtt{b} ) = \mathtt{a} - \mathtt{b}
$$

二进制补码加法器硬件设计的简单性有助于解释为什么二进制补码表示已成为整数计算机算术的通用标准。

还需要添加或非（NOR）功能。和减法一样，或非也可以通过重用 ALU 中已有的大部分硬件来实现，而不是增加单独的或非门。或非可以转化为：

$$
( { \overline { { \mathsf{a} + \mathsf{b} } } } ) = { \overline { { \mathsf{a} } } } \cdot { \overline { { \mathsf{b} } } }
$$

也就是说，（a 或 b）的非等价于非 $a$ 与非 $b$。这也被称为德摩根定律，在练习中对此进行了更深入的探讨。

由于有与和非 b，只需要在 ALU 中增加非 a 即可。[图 A-5-9](#fig-a-5-9) 给出了变化后的结构。

![](/figures/zh/appA/loc_page_831_image_2.svg)

<div class="figure-caption" id="fig-a-5-9">

图 A-5-9 一个实现与、或、a+b 或者 $a + \overline{b}$ 加法的 1 位 ALU。通过选择 $\overline{a}$ （Ainvert=1）和 $\overline{b}$ (Binvert=1)，可以得到 a 异或 b，而不是 a 与 b

</div>

## A.5.3 修改 32 位 ALU 以适应 RISC-V

几乎所有计算机的 ALU 都包括加、减、与、或四种操作，且大多数 RISC-V 指令操作都可以用这个 ALU 实现。但是这个 ALU 的设计还不完整。

还需支持的一条指令是小于置位指令(s1t)。如果 $\mathrm{rs 1} \leq \mathrm{rs 2}$，则操作产生 1，否则返回 $0$。因此，s1t 会将除最低有效位之外的所有位都置为 0,并根据比较结果设置最低有效位。为了让 ALU 执行 s1t 指令，首先需要扩展[图 A-5-9](#fig-a-5-9) 中的三输入多选器，为 s1t 结果添加一个输入，称这个新输入为 Less,仅用于 slt。

[图 A-5-10](#fig-a-5-10) 的上图给出了带有扩展多选器的新 1 位 ALU。根据以上的 s1t 描述，必须将 0 连接到 ALU 高 31 位的 Less 输入，因为这些位总是置 $0$。还需要考虑的是如何比较和设置 slt 指令的最低有效位。

如果 a-b 会发生什么？如果结果为负，那么 $a \leq b$，因为

$$
(a - b) < 0 \Rightarrow ((a - b) + b) < (0 + b) \Rightarrow a < b
$$

如果 $a \leq b$，小于置位操作的最低有效位置 1；也就是说，如果 $a - b$ 为负，则最低有效位为 1；如果为正，则为 $0$。需要的结果与符号位值完全对应：1 表示负，0 表示正。根据这个结果，只需将加法器输出的符号位连接到最低有效位就可以实现小于置位比较。（可惜，这个结果只在减法无溢出时有效；在练习中将讨论其完整实现。）

不幸的是，[图 A-5-10](#fig-a-5-10)a 中，s1t 操作的来自 ALU 最高有效位的输出结果并不是加法器的输出，slt 操作的 ALU 输出显然是 Less 的输入值。

因此，对于有额外输出位的最高有效位，需要一个新的 1 位 ALU:加法器的输出。[图 A-5-10](#fig-a-5-10)b 给出了这个设计，新的加法器输出线称为 $\mathrm{Set}_{\mathrm{o}}$ 最高有效位只需要一个特殊的 ALU，仅增加溢出检测逻辑，因为它与该位是关联的。[图 A-5-11](#fig-a-5-11) 给出了 32 位 $\mathrm{ALU_{c}}$

![](/figures/zh/appA/loc_page_832_image_2.svg)

![](/figures/zh/appA/loc_page_832_image_3.svg)

<div class="figure-caption" id="fig-a-5-10">

图 A-5-10a）实现与、或、a+b 或者 $a + \overline {b}$ 加法的 1 位 ALU；b）带有最高有效位的 1 位 ALU。上图包含一个实现小于比较置位操作的直接输入（见[图 A-5-11](#fig-a-5-11)）；下图有一个实现小于比较的来自加法器的直接输出，称为 set（见附录末练习 A.24，了解如何用更少的输入计算溢出）

</div>

![](/figures/zh/appA/loc_page_833_image_2.svg)

<div class="figure-caption" id="fig-a-5-11">

图 A-5-11 31 个[图 A-5-10](#fig-a-5-10) 上部所示的 1 位 ALU 和 1 个下部所示的 1 位 ALU 构成的 32 位 ALU。除最低有效位，Less 输入均连接到 0，最低有效位连接到最高有效位的 Set 输出。如果 ALU 执行 a-b 且[图 A-5-10](#fig-a-5-10) 中的多选器选择输入 3，则如果 $a \leq b$ $\mathrm{Result}=0\ldots001$，否则 $\mathrm{Result} = 0\ldots000$ 注意，每次使用 ALU 做减法时，要将 CarryIn 和 Binvert 都设置为 $1$。对于加法或逻辑运算，两条控制线都置 $0$。因此，通过将 CarryIn 和 Binvert 合成一条控制线 Bnegate，可以简化 ALU 的控制。

</div>

为了进一步定制 ALU 以适应 RISC-V 指令系统，还必须支持条件分支指令，如相等则分支（`beq`），即如果两个寄存器相等则分支。使用 ALU 进行相等测试的最简单方法是计算 $a - b$，然后查看结果是否为 0，因为

$$
(a - b = 0) \Rightarrow a = b
$$

因此，如果添加硬件以测试结果是否为 0，就可以测试是否相等。最简单的方法是将所有输出组合取或，然后通过反相器发送该信号：

$$
\mathrm{Zero}=\overline{\left(\mathrm{Result63}+\mathrm{Result62}+\cdots+\mathrm{Result2}+\mathrm{Result1}+\mathrm{Result0}\right)}
$$

[图 A-5-12](#fig-a-5-12) 给出了修改后的 32 位 ALU。可以将 1 位 Ainvert 线、1 位 Bnegate 线和 2 位操作线组合为 ALU 的 4 位控制线，控制执行加、减、与、或、异或、小于置位。[图 A-5-13](#fig-a-5-13) 给出了 ALU 控制线和相应的 ALU 操作。

最后，既然已经看到了 32 位 ALU 的内部结构，之后将使用通用符号表示完整的 ALU，如[图 A-5-14](#fig-a-5-14) 所示。

![](/figures/zh/appA/loc_page_834_image_2.svg)

<div class="figure-caption" id="fig-a-5-12">

图 A-5-12 最终的 ALU。在[图 A-5-11](#fig-a-5-11) 的基础上增加 0 检测器

</div>

| ALU 控制线 | 功能 |
| --- | --- |
| 0000 | 与 |
| 0001 | 或 |
| 0010 | 加 |
| 0110 | 减 |

<div class="figure-caption" id="fig-a-5-13">

图 A-5-13 三条 ALU 控制线（Ainvert 线、Bnegate 线、Operation 线）的值，以及相应的 ALU 操作

</div>

![](/figures/zh/appA/loc_page_835_image_2.svg)

<div class="figure-caption" id="fig-a-5-14">

图 A-5-14 通常用来表示[图 A-5-12](#fig-a-5-12) 所示的 ALU 符号。这个符号也用来表示加法器，因此通常使用 ALU 或 Adder 标记

</div>

## A.5.4 用 Verilog 定义 RISC-V ALU

图 A-5-15 给出了如何使用 Verilog 定义组合 RISC-V ALU。这样的规范可能会使用提供加法器的标准零件库进行编译，可以实例化。为了完整起见，图 A-5-16 给出了 RISC-V ALU 的控制（在[第 4 章](../ch04/index.md)中使用过），其中构建了 Verilog 版的 RISC-V 数据通路。

```verilog
module RISCVALU(ALUctl, A, B, ALUOut, Zero);
    input [3:0] ALUctl;
    input [31:0] A,B;
    output reg [31:0] ALUOut;
    output Zero;
    assign Zero = (ALUOut==0); //Zero is true if ALUOut is 0
    always @(ALUctl, A, B) begin //reevaluate if these change
        case(ALUctl)
            0: ALUOut <= A & B;
            1: ALUOut <= A | B;
            2: ALUOut <= A + B;
            6: ALUOut <= A - B;
            7: ALUOut <= A < B ? 1 : 0;
            12: ALUOut <= ~(A | B); // result is nor
            default: ALUOut <= 0;
        endcase
    end
endmodule
```

图 A-5-15 RISC-V ALU 的 Verilog 行为定义

```verilog
module ALUControl (ALUOp, FuncCode, ALUCtl);
    input [1:0] ALUOp;
    input [5:0] FuncCode;
    output [3:0] reg ALUCtl;
    always case (FuncCode)
        32: ALUOp<=2; // add
        34: ALUOp<=6; // subtract
        36: ALUOp<=0; // and
        37: ALUOp<=1; // or
        default: ALUOp<=15; // should not happen
    endcase
endmodule
```

图 A-5-16 RISC-V ALU 控制：一个简单的组合逻辑电路。

下一个问题是：这个 ALU 能多快地将两个 32 位操作数相加？我们可以确定 a 和 b 输入，但 CarryIn 输入取决于相邻的 1 位加法器中的操作。如果沿着依赖链一直追踪到底部，把最高有效位连接到最低有效位，那么和的最高有效位必须等待所有 32 个 1 位加法器的顺序求值。这种顺序连锁反应太慢，不能用于时间关键型硬件。下一节将探讨如何加速加法。这个主题对理解附录其余部分并不关键，可以跳过。

<div class="docvortex-algorithm" style="white-space: pre-wrap; font-family:monospace;">
> [!NOTE] 自测题
> 假设想要增加一个 NOT（a AND b）的操作，称为与非（NAND）。如何修改 ALU 以支持该操作?
> 1. 不做修改。可以使用当前 ALU 快速计算 NAND，因为 ${ \overline { { ( a \cdot b ) } } } = { \overline { { a } } } + { \overline { { b } } }$ 且已经有 NOT a、NOT b 和 OR。
> 2. 扩展多选器以增加一个新的输入，然后增加新的逻辑来计算 NAND。
</div>

```verilog
module ALUControl (ALUOp, FuncCode, ALUCtl);
    input [1:0] ALUOp;
    input [5:0] FuncCode;
    output [3:0] reg ALUCtl;
    always case(FuncCode)
        32: ALUOp<=2; // add
        34: ALUOp<=6; // subtract
        36: ALUOp<=0; // and
        37: ALUOp<=1; // or
        39: ALUOp<=12; // nor
        42: ALUOp<=7; // slt
        default: ALUOp<=15; // should not happen
    endcase
endmodule
```

图 A-5-16 RISC-V ALU 控制：一个简单的组合控制逻辑

下一个问题是，这个 ALU 进行两个 32 位操作数的加法运算能有多快?可以确定 a 和 b 的输入，但 CarryIn 输入取决于相邻 1 位加法器的操作。如果跟踪整个依赖关系链，将最高有效位连接到最低有效位，因此和的最高有效位必须等待 32 个 1 位加法器顺序求值（后才能得到）。这种顺序链式反应太慢，无法用于时序要求严格的硬件。下一节将探讨如何加速加法。这个主题对于理解附录的其余部分不是至关重要的，可以跳过。
