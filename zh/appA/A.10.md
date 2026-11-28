# A.10 有限状态自动机

如前所述，数字逻辑电路可以分为组合电路和时序电路。时序电路的状态存储在系统内部的存储元件中，它们的行为取决于所提供的一系列输入以及内部存储的数据或系统状态。因此，时序电路不能用真值表来描述。相反，它被描述为有限状态自动机（或状态机）。有限状态自动机具有一组状态和两个函数（下一状态函数和输出函数）。状态集对应于内部存储的所有可能值。因此，对于 n 位存储，就有 $2^{n}$ 个状态。下一状态函数是一种组合函数，给定输入和当前状态，就可以确定系统的下一个状态。输出函数根据当前状态和输入产生一组输出。[图 A-10-1](#fig-a-10-1) 给出了有限状态自动机的图示。

> [!NOTE] 边注
> 有限状态自动机：一种时序逻辑函数。它包括一组输入、输出、将当前状态和输入映射到新状态的下一状态函数，以及将当前状态和输入映射到一组有效输出的输出函数。

本节和[第 4 章](../ch04/index.md)讨论的状态机都是同步的。这说明状态随时钟周期变化，并且每个时钟周期计算一次新状态。因此，状态单元仅在时钟边沿更新。在本节和[第 4 章](../ch04/index.md)中我们使用了这种方法，但通常不显式地表明时钟。在[第 4 章](../ch04/index.md)中，我们使用状态机来控制处理器的执行和数据通路的操作。

> [!NOTE] 边注
> 下一状态函数：一种组合函数，通过给定输入和当前状态，就可以确定有限状态自动机的下一个状态。

![](/figures/zh/appA/loc_page_866_image_2.svg)

<div class="figure-caption" id="fig-a-10-1">

图 A-10-1 状态机由包含状态和两个组合函数（下一状态函数和输出函数）的内部存储器组成。通常，输出函数只会将当前状态作为其输入，这不会改变时序机的能力，但会影响其内部结构。本节和[第 4 章](../ch04/index.md)讨论的状态机都是同步的。这说明状态随时钟周期变化，并且每个时钟周期计算一次新状态。因此，状态单元仅在时钟边沿更新。在本节和[第 4 章](../ch04/index.md)中我们使用了这种方法，但通常不显式地表明时钟。在[第 4 章](../ch04/index.md)中，我们使用状态机来控制处理器的执行和数据通路的操作。

</div>

为了说明有限状态自动机的运行和设计，让我们看一个简单的经典示例：控制交通信号灯。（[第 4 章](../ch04/index.md)和[第 5 章](../ch05/index.md)包含使用有限状态自动机控制处理器执行的更详细示例。）当有限状态自动机用作控制器时，输出函数通常仅依赖于当前状态。这种有限状态自动机称为摩尔机。这是我们在本书中所使用的有限状态自动机。如果输出函数依赖于当前状态和当前输入，则该机器称为米利机。这两种机器的功能相同，二者在物理上可相互转换。摩尔机的基本优势在于更快，而米利机则更小巧，因为它比摩尔机需要的状态更少。在[第 5 章](../ch05/index.md)中，我们更详细地讨论了这些差异，并给出了使用米利机实现的有限状态控制的 Verilog 版本。

我们的示例是交通信号灯，其位于一个南北路线和东西路线相交的位置。为简单起见，我们只考虑绿灯和红灯，黄灯留作练习。我们希望灯在各方向的切换周期不超过 30 秒。因此采用了 0.033Hz 的时钟，以便信号灯在状态之间的控制周期不超过 30 秒。其中有两个输出信号：

- NSlite:当该信号有效时，南北方向上的交通灯为绿色；当该信号无效时，南北方向上的交通灯为红色。

- EWlite:当该信号有效时，东西方向上的交通灯为绿色；当该信号无效时，东西方向上的交通灯为红色。

- 此外，还有两个输入：

- NScar:表示汽车位于探测器处，探测器在南北向道路的交通灯前方（往南或往北）。

- EWcar:表示汽车位于探测器处，探测器在东西向道路的交通灯前方（往东或往西）。

只有当汽车正在等待向另一个方向行驶时，交通灯才会在红绿灯之间切换。否则，交通灯的状态不变，直到该方向上的最后一辆汽车通过交叉路口为止。

为了实现该交通灯，需要两个状态：

- NSgreen:南北向的交通灯为绿色。

- EWgreen:东西向的交通灯为绿色。

我们还需要通过状态表来构造下一状态函数：

<table><tbody><tr><td rowspan="2"></td><td colspan="3">输入</td></tr><tr><td>NScar</td><td>EWcar</td><td>下一状态</td></tr><tr><td>NSgreen</td><td>0</td><td>0</td><td>NSgreen</td></tr><tr><td>NSgreen</td><td>0</td><td>1</td><td>EWgreen</td></tr><tr><td>NSgreen</td><td>1</td><td>0</td><td>NSgreen</td></tr><tr><td>NSgreen</td><td>1</td><td>1</td><td>EWgreen</td></tr><tr><td>EWgreen</td><td>0</td><td>0</td><td>EWgreen</td></tr><tr><td>EWgreen</td><td>0</td><td>1</td><td>EWgreen</td></tr><tr><td>EWgreen</td><td>1</td><td>0</td><td>NSgreen</td></tr><tr><td>EWgreen</td><td>1</td><td>1</td><td>NSgreen</td></tr></tbody></table>

请注意，我们没有在算法中指定当汽车从两个方向接近时会发生什么。在这种情况下，上面的下一状态函数表需要修改以确保来自一个方向的汽车不会导致另一方向的堵塞。

有限状态自动机可通过指定输出函数来实现。

在研究如何实现这个有限状态自动机之前，我们先看一下有限状态自动机的图形表示。在该表示中，节点表示状态。在节点中，我们放置了一个对该状态有效的输出列表。有向弧用于指出下一状态函数，弧上的标签将输入条件指定为逻辑函数。[图 A-10-2](#fig-a-10-2) 给出了这种有限状态自动机的图形表示。

<table><tbody><tr><td rowspan="2"></td><td colspan="2">输出</td></tr><tr><td>NSlite</td><td>EWlite</td></tr><tr><td>NSgreen</td><td>1</td><td>0</td></tr><tr><td>EWgreen</td><td>0</td><td>1</td></tr></tbody></table>

![](/figures/zh/appA/loc_page_868_image_2.svg)

<div class="figure-caption" id="fig-a-10-2">

图 A-10-2 两状态交通灯控制器的图形表示。我们简化了状态转换的逻辑函数。例如，在下一个状态表中从 NSgreen 到 EWgreen 的传输信号是 $(\neg NScar \cdot EWcar) + (NScar \cdot EWcar)$，相当于 EWcar。

</div>

有限状态自动机可以用寄存器保存当前状态，以及一个组合逻辑块来计算下一状态函数和输出函数。[图 A-10-3](#fig-a-10-3) 展示了具有 4 位状态（最多 16 个状态）的有限状态自动机可能的样子。要以这种方式实现有限状态自动机，首先需要给状态编号；这个过程称为状态分配。例如，我们可以将 NSgreen 指定为状态 0，EWgreen 指定为状态 1。状态寄存器将包含单个位。下一状态函数由以下公式给出：

$$
\mathsf{NextState} = ( \overline { { \mathsf{CurrentState} } } \cdot \mathsf{EWcar} ) + ( \mathsf{CurrentState} \cdot \overline { { \mathsf{NScar} } } )
$$

其中 CurrentState 是状态寄存器的内容（0 或 1），NextState 是下一状态函数的输出，将在时钟周期结束时写入状态寄存器。输出函数也很简单：

$$
\begin{aligned} NSlite  &= \overline{ C urrentState } \\ EWLite  &=  C urrentState \end{aligned}
$$

组合逻辑电路通常使用结构化逻辑来实现，例如 PLA。PLA 可以通过下一状态表和输出函数表自动构建。事实上，还可以使用计算机辅助设计（CAD）软件，它先把有限状态自动机进行图形或文本表示，然后再自动生成优化电路设计。在[第 4 章](../ch04/index.md)和[第 5 章](../ch05/index.md)中，有限状态自动机被用于控制处理器执行。附录 C 详细讨论了利用 PLA 和 ROM 来实现这些控制。

![](/figures/zh/appA/loc_page_869_image_2.svg)

<div class="figure-caption" id="fig-a-10-3">

图 A.10.3 有限状态自动机由保存当前状态的状态寄存器和计算下一状态与输出函数的组合逻辑块实现。后两者通常分开并用两个独立的逻辑块实现，从而可能需要更少的门电路。

</div>
```verilog
module TrafficLite (EWCar,NSCar,EWLite,NSLite,clock);
    input EWCar, NSCar,clock;
    output EWLite, NSLite;
    reg state;
    initial state=0; //set initial state
    //following two assignments set the output, which is based only on the state variable
    assign NSLite = ~ state; //NSLite on if state = 0;
    assign EWLite = state; //EWLite on if state = 1
    always @(posedge clock) // all state updates on a positive
    clock edge
    case (state)
        0: state = EWCar; //change state only if EWCar
        1: state = ~ NSCar; // change state only if NSCar
    endcase
endmodule
```

图 A-10-4 交通信号灯的 Verilog 版本。

a. 2，因为 1 状态的米利机可能做相同的事情。

b.3，因为可能有一个简单的摩尔机，它跳转到两种不同的状态之一，并在此之后总是恢复到原始状态。对于这种简单情形，可以使用 2 状态米利机。

c. 至少需要 4 个状态才能体现米利机相对于摩尔机的优势。
