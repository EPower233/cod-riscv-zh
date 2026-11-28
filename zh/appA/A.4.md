# A.4 使用硬件描述语言

当前，大多数处理器和相关硬件系统的数字设计都是使用硬件描述语言（hardware description language）完成的。使用这个语言有两个目的：首先，它提供了硬件的抽象描述，可用来对设计进行模拟和调试；其次，通过使用逻辑合成和硬件编译工具，可以将其编译成硬件实现。

> [!NOTE] 边注
> 硬件描述语言：一种描述硬件的编程语言。用于模拟硬件设计，以及作为可生成实际硬件的合成工具的输入。

在本节中，我们将介绍硬件描述语言 Verilog，并展示其如何用于组合逻辑设计。在附录剩余部分扩展了 Verilog 的使用，并用于时序逻辑设计。在[第 4 章](../ch04/index.md)的线上选读部分中，我们使用 Verilog 来描述处理器的实现。在[第 5 章](../ch05/index.md)的线上选读部分中，使用 System Verilog 来描述 cache 控制器的实现。相对于 Verilog，System Verilog 增加了一些结构和其他有用的特征。

Verilog 是两种主要的硬件描述语言之一，另一个是 VHDL。相比于基于 Ada 语言的 VHDL，基于 C 语言的 Verilog 在工业界使用更广泛。熟悉 C 语言的读者会发现，我们在附录中使用的 Verilog 的基本内容很容易理解。对 C 语言语法有所了解且熟悉 VHDL 的读者，应该也会发现这些概念很简单。

> [!NOTE] 边注
> Verilog：最常用的两种硬件描述语言之一。

Verilog 可以定义数字系统的行为和结构。行为规范（behavioral specification）描述了数字系统的功能操作。结构规范（structural specification）描述了数字系统的详细组织（通常使用分层描述）。结构规范可以从基本元件（如门和开关）层次描述硬件系统。因此，可以使用 Verilog 描述上一节中真值表和数据通路的具体内容。

> [!NOTE] 边注
> VHDL：最常用的两种硬件描述语言之一。

> [!NOTE] 边注
> 行为规范：从功能上描述数字系统的操作。

随着硬件综合工具（hardware synthesis tool）的出现，大多数设计者使用 Verilog 或 VHDL 仅对数据通路进行结构化描述，再通过逻辑综合工具从行为描述生成控制信号。此外，大多数 CAD 系统都提供标准化部件扩展库，例如 ALU、多选器、寄存器堆、存储器、可编程逻辑块以及基本门电路。

> [!NOTE] 边注
> 结构规范：描述数字系统元件的层次化连接的组织。

> [!NOTE] 边注
> 硬件综合工具：能根据数字系统的行为描述生成门级设计的计算机辅助设计软件。

想要利用库和逻辑综合获得可接受的结果，需要根据最终的综合结果和期望的输出来编写规范。对于简单设计来说，需要明确的是期望用组合逻辑还是时序逻辑来实现。在本节和附录剩余部分的大多数示例中，编写的 Verilog 都考虑了最终的综合结果。

## A.4.1 Verilog 中的数据类型和操作

Verilog 有两种基本数据类型：

1. wire 定义一个组合信号。

2. reg（寄存器）存储一个数值，数值可随时间变化。在实现时，reg 不一定和真实的寄存器相对应，但通常是对应的。

> [!NOTE] 边注
> wire：在 Verilog 中，定义一个组合信号。

32 位宽的名为 X 的 reg 或 wire 声明为一个数组：reg [31:0] X 或 wire [31:0] X，将索引设置为 0 以指定寄存器的最低有效位。由于经常会访问寄存器或线的子域，可以用符号[起始位：结束位] 来引用 reg 或 wire 的一段连续位，起始位和结束位都必须是常量值。

> [!NOTE] 边注
> reg：在 Verilog 中，表示寄存器。

寄存器数组用于寄存器堆或存储器一类的结构。因此，声明

```text
reg [31:0] registerfile[0:31]
```

定义了一个类似于 RISC-V 寄存器堆的变量寄存器堆，其中寄存器 0 是第一个寄存器。和 C 语言一样，在访问数组时，使用符号 registerfile[regnum] 可以访问单个元素。
Verilog 中 reg 或 wire 的可能取值有：

- 0 或 1，表示逻辑假或真。

- X，表示未知，给定所有寄存器和未连接线的初始值。

- Z，表示三态门的高阻态，不在本附录讨论。

常量值可以指定为十进制、二进制、八进制或十六进制数。由于经常需要确切地说明一个常量字段的位数，可以在数值前加上十进制数来指定其位数。例如：

- 4’b0100 表示一个值为 4 的 4 位二进制常量，也可写作 4’d4。

- -8’h4 表示一个值为-4（用补码表示）的 8 位常量。

将多个值放到 `{}` 中，并用逗号分隔，表示多个值的连接。符号 `{x{bitfield}}` 表示 `bitfield` 重复 `x` 次后的连接值。例如：

- `{16{2'b01}}` 表示创建一个 32 位值，模式是 0101…01。

- {A[31:16],B[15:0]} 表示创建一个 32 位值，由 A 的高 16 位和 B 的低 16 位连接而成。

Verilog 提供类似 C 语言的整套一元和二元运算符，包括算术运算符 (+, −, *, /)、逻辑运算符 (&, |, ~)、比较运算符 ==, !=, >, <, <=, >=、移位运算符 <<, >>，以及 C 语言的条件运算符 (?，其使用格式为 condition ? expr1 : expr2，如果条件为真则返回 expr1，否则返回 expr2)。Verilog 增加了一组一元逻辑归约运算符 (&, |, ^)，它们对操作数的所有位应用逻辑运算符并产生一位结果。例如，&A 返回将 A 的所有位进行与运算后得到的值，^A 返回对 A 的所有位进行异或归约后得到的值。

> [!NOTE] 自测题
> 以下哪些项的值完全相同？
>
> 1. 8’b11110000
> 2. 8’hF0
> 3. 8’d240
> 4. `{{4{1’b1}},{4{1’b0}}}`
> 5. {4’b1,4’b0}

## A.4.2 Verilog 程序的结构

Verilog 程序由一组模块构成，模块可以表示任何内容，小到逻辑门集合，大到完整系统。模块类似于 C++中的类，只是没有类那么强大。模块指定其输入/输出端口，描述了模块传入和传出的连接。模块还可以声明一些附加的变量。模块的主体包括：

- initial 结构，初始化 reg 变量。

- 连续赋值，仅用于定义组合逻辑。

- always 结构，定义时序逻辑或组合逻辑。

- 其他模块实例，用于定义模块的实现。

## A.4.3 Verilog 复杂组合逻辑的表示

关键字 assign 定义的连续赋值类似于组合逻辑函数：输出是连续赋给的值，输入值的变化会立即反映到输出值。wire 只能通过连续赋值进行赋值。使用连续赋值可以定义一个实现半加器的模块，如[图 A-4-1](#fig-A-4-1) 所示。

## Verilog 程序的结构

## 在 Verilog 中表示复杂组合逻辑

```verilog
module half_adder (A,B,Sum,Carry);
    input A,B; //two 1-bit inputs
    output Sum, Carry; //two 1-bit outputs
    assign Sum = A ^ B; //sum is A xor B
    assign Carry = A & B; //Carry is A and B
endmodule
```

<div class="figure-caption" id="fig-A-4-1">

图 A-4-1 一个 Verilog 块，使用连续赋值定义了一个半加器。

</div>

编写 Verilog 时，赋值语句的确是生成组合逻辑的一种方法。但是，对于更复杂的结构，使用赋值语句可能很笨拙或冗长。这时可以使用模块的 always 块来描述组合逻辑元件，但在使用时要十分小心。使用 always 块允许包含 Verilog 控制结构，例如 if-then-else、case 语句、for 语句和 repeat 语句。这些语句类似于 C 语句，仅有较小变化。

always 块定义了一个信号可选列表，这些信号对于语句块来说是敏感的（列表从@开始）。如果列表中任何信号值发生改变，always 块都会更新；如果省略列表，则 always 块会不断重新计算。当 always 块定义组合逻辑时，敏感列表(sensitivity list)应该包括所有输入信号。如果要在 always 块中执行多条 Verilog 语句，要把它们放到关键字 begin 和 end 之间，相当于 C 中的“{”和“}”。因此，always 块应该如下所示：

> [!NOTE] 边注
> 敏感列表：信号列表，定义 always 块何时应被重新计算。

```verilog
always @(list of signals that cause reevaluation) begin
    Verilog statements including assignments and other control statements end
```

reg 变量只能在 always 块中用过程赋值语句（区别于前面的连续赋值）进行赋值。但有两种不同类型的过程语句。赋值运算符=的执行类似于 C；计算等号右侧，并赋值给左侧。此外，还和 C 语言赋值语句的执行一致：即在下一条语句执行之前完成本条指令的执行。因此，赋值运算符=称作阻塞赋值（blocking assignment）。这种阻塞对于时序逻辑的生成很有用，稍后再做讲解。另一种赋值形式（非阻塞，nonblocking）用<=表示。在非阻塞赋值中，always 块所有赋值语句右侧同时进行运算，且赋值也都同时进行。作为使用 always 块实现的第一个组合逻辑示例，图 A-4-2 给出了 4 选 1 多选器的实现，使用了 case 结构使编写更加容易。case 构造类似于 C 语言的 switch 语句。图 A-4-3 给出了 RISC-V ALU 的定义，其中也使用了 case 语句。

> [!NOTE] 边注
> 阻塞赋值：Verilog 中的赋值语句，在下一条语句执行前完成。

> [!NOTE] 边注
> 非阻塞赋值：赋值语句，右侧计算持续执行，右侧计算完成后才对左侧赋值。

由于在 always 块中只有 reg 变量可以被赋值，当想用 always 块描述组合逻辑时，必须注意，确保 reg 不会被合成为寄存器。在下面的详细阐述中给出了各种陷阱。

> [!NOTE] 详细阐述
> 连续赋值语句总能生成组合逻辑，但是其他 Verilog 结构即使在 always 块中，也可能在逻辑合成时产生意想不到的结果。最常见的问题是：使用现成的锁存器或寄存器来建立时序逻辑时，实现会比预期更慢且开销更大。为了确保这种方式能合成需要的组合逻辑，需要执行以下操作：

1. 将所有组合逻辑置于连续赋值或 always 块中。

2. 确保用作输入的所有信号都出现在 always 块的敏感列表中。

3. 确保通过 always 块的每条通路都赋值给完全相同的位集合。

最后一条是最容易忽视的；仔细阅读图 A-5-15 中的示例，理解为什么要坚持这条准则。

```verilog
module Mult4to1 (In1,In2,In3,In4,Sel,Out);
    input [31:0] In1, In2, In3, In4; //four 32-bit inputs
    input [1:0] Sel; //selector signal
    output reg [31:0] Out; //32-bit output
    always @(In1, In2, In3, In4, Sel)
    case (Sel) // a 4->1 multiplexor
        0: Out <= In1;
        1: Out <= In2;
        2: Out <= In3;
        default: Out <= In4;
    endcase
endmodule
```

**图 A.4.2 使用 case 语句实现的带有 32 位输入的 4 选 1 多选器的 Verilog 模块定义。** case 语句类似于 C 语言中的 switch 语句，不过只执行 case 选中的 Verilog 代码（好像每个 case 状态后都有 break 一样）且不会执行下一条语句

```verilog
module RISCVALU (ALUctl, A, B, ALUOut, Zero);
    input [3:0] ALUctl;
    input [31:0] A,B;
    output reg [31:0] ALUOut;
    output Zero;
    assign Zero = (ALUOut==0); //Zero is true if ALUOut is 0; goes anywhere
    always @(ALUctl, A, B) //reevaluate if these change
    case(ALUctl)
        0: ALUOut <= A & B;
        1: ALUOut <= A | B;
        2: ALUOut <= A + B;
        6: ALUOut <= A - B;
        7: ALUOut <= A < B ? 1:0;
        12: ALUOut <= ~(A | B); // result is nor
        default: ALUOut <= 0; //default to 0, should not happen;
    endcase
endmodule
```

**图 A.4.3 RISC-V ALU 的 Verilog 行为定义。** 可以使用包含基本算术逻辑运算的模块库进行合成

> [!NOTE] 自测题
> 假设所有变量都被初始化为 0，在执行完以下 always 块中的 Verilog 代码后，$\textsf{A}$ 和 B 的值是多少?
>
> ```verilog
> C = 1;
> A <= C;
> B = C;
> ```
