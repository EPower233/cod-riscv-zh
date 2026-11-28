# 术语表

absolute address 绝对地址 访问单个变量或函数时使用的内存地址。

abstraction 抽象为实现复杂设计，对计算机系统的底层细节进行屏蔽的方法。

access bit 被访问位（也称为被使用位或引用位）页表属性的一个字段，用来实现 LRU（最近最少使用）算法或其他替换算法。

acronym 缩写单词首字母组成的字符串。比如，RAM 是 Random Access Memory（随机访问存储器）的缩写，CPU 是 Central Processing Unit（中央处理单元）的缩写。

active matrix display 有源矩阵显示器（也称为液晶显示屏）使用晶体管来控制光在每个像素点的传输。

address 地址用来描述在内存中的位置的数值。address translation 地址转换（也称为地址映射）将虚地址映射到内存访问的真实物理地址上。

address mode 寻址模式通过对操作数和地址的不同处理来确定存储访问方式。

aliasing 别名使用两个不同的地址访问同一个对象的情况，一般出现在使用虚拟存储的系统中。例如，在不同的进程中使用不同的虚拟地址访问相同物理页面。

alignment restriction 对齐限制数据在内存中的地址需与自然边界对齐。

Amdahl's Law Amdahl 定律对于一种给定的改进，其带来的性能提升受限于这种改进的改进量。这是收益递减规律的量化版。

AND 与一种逻辑位操作。两数相与，都为 1 时结果为 1。

antidependence 反相关（也称为名字相关）由于使用相同寄存器名而带来的指令之间的相关，与真相关不同，可以采取重命名技术消除。

antifuse 反熔断可编程集成电路中的技术，可使得两条线永久相连。

application binary interface (ABI) 应用程序二进制接口指令系统中的用户部分，加上操作系统与应用程序接口部分。ABI 标准用来保证不同机器间的二进制可移植性。

architectural registers 体系结构寄存器处理器中可见的寄存器的指令系统，例如，在 RISC-V 中，有 32 个整型寄存器和 32 个浮点寄存器。

arithmetic intensity 算术强度程序中浮点运算数量与程序从主存中访问的字节数的比值。

arithmetic logic unit (ALU) 算术逻辑单元 执行加法、减法和通常的逻辑运算（如与和或）的硬件。

assembler 汇编器将符号语言的指令翻译为二进制语言的程序。

assembler directive 汇编制导一种告诉汇编程序如何翻译程序但不产生机器指令的操作，总是以句号开始。

assembly language 汇编语言能被翻译为二进制机器语言的符号语言。

asserted 有效信号为逻辑高或为真。

asserted signal 有效信号一个是逻辑高或 1 的信号。

backpatching 回填在将汇编语言翻译为机器指令过程中的一种技术。汇编程序通过扫描一遍程序为每条指令建立一种（可能不完整的）二进制表示，再返回填写之前不确定的标签。

basic block 基本块不包含分支指令（除非可能在结尾）、不包含分支指令目标指令或分支标签（除非可能在开头）的一段指令序列。

behavioral specification 行为规范描述一个数字系统如何正常运作。

benchmark 基准程序一个用于比较计算机性能的程序。

biased notation 偏移表示法最大的负数用 00…000₂表示，最大的正数用 11…11₂表示，0 一般用 10…00₂表示，即通过将数加一个偏移使其具有非负的表示形式。

binary digit 二进制位二进制数字之一，为 0 或 1，信息的基本组成。

bisectionbandwidth 切分带宽 多处理器中两个相等部分之间的带宽。这种测量表示多处理器的最差拆分情况。

block(orline)块（或行）可出现或不出现在 cache 中的信息的最小单位。

blocking assignment 阻塞赋值语句在 Verilog 语言中，在执行下一条语句前完成的赋值语句。

branch address table 分支地址表（也称为分支表）由二选一的指令序列的地址构成的表。

branch-and-linkinstruction 带链接的分支指令分支到一个地址，同时将下一条指令的地址保存在寄存器（在 RISC-V 中通常是 x1 寄存器）的指令。

branch not taken or(untaken branch) 分支未发生跳转（或未发生的分支）一种分支指令，其分支条件不成立，程序计数器(PC)变为分支指令的下一条指令的地址。

branchprediction 分支预测一种解决分支冒险的方法。它预测分支的结果并沿预测方向执行，而不是等分支结果确定后才开始执行。

branchpredictionbuffer 分支预测缓冲（也称为分支历史表）由分支指令的低位部分索引的一小块存储，包含一至多位来表明最近分支是否发生。

branchtaken 分支发生跳转一条分支指令，其分支条件满足，PC 变为分支目标地址。所有无条件分支指令都是发生的分支。

branch target address 分支目标地址在一个分支指令中指定的地址，如果分支发生，该地址成为新的 PC 的值。在 RISC-V 体系结构中，分支目标地址为该指令的立即数字段，与分支指令的地址的和。

branch target buffer 分支目标缓冲一种用来缓存分支目标 PC 或分支目标指令的结构。通常是一个带标签的 cache，比简单的预测缓冲消耗更多硬件。

bus 总线在逻辑设计中，被共同看作一个逻辑信号的一组数据线。或者，一组有多个源和用途的共享线。

cache memory 缓存一种小而快的存储器，作为大而慢存储器的缓冲。

cachemiss 缓存失效由于数据不在缓存中，而无法填充缓存的数据请求。

callee 被调用者根据调用者提供的参数，执行一系列已经存储的指令。然后控制返回到调用者的过程。

callee-savedregister 被调用者保存寄存器种由程序保存的寄存器，进行过程调用。

caller 调用者 调用一个过程并提供必要参数值的程序。

caller-saved register 调用者保存寄存器 调用者程序保存的寄存器。由被调用的程序保存的寄存器。

capacity miss 容量失效一种缓存失效，因为即使是全相联也不能包含为满足请求所需要的所有块。

centralprocessingunit(CPU)中央处理单元（也称为中央处理器或处理器）计算机中包含数据通路和控制的活跃部分，做加法、比较、向 I/O 设备发信号使其激活等。

clockcycle 时钟周期数（也称为滴答数、时钟滴答数、时钟数、周期数）一个时钟周期的时间，通常是处理器时钟。

clock cycles per instruction(CPl) 每条指令时钟周期数执行一个程序或程序片段，平均每条指令的时钟周期数。

clockperiod 时钟周期长度一个时钟周期的长度。

clock skew 时钟扭斜两个状态元素看到时钟沿的时间之间的绝对时间差。

clocking methodology 时钟同步方法 用来确定数据相对于时钟何时稳定和有效的方法。

cloud computing 云计算指通过互联网提供服务的大量服务器。一些提供商出租数量动态变化的服务器作为实用程序。

cluster 集群通过局域网连接的一组计算机，其作用等同于一个大型的多处理器。

clusters 集群一组通过 I/O 接口与标准网络交换机连接而形成的消息传递多处理机。

coarse-grained multithreading 粗粒度多线程硬件多线程的一种形式，暗示仅在一些重要事件（如缓存缺失）之后进行线程切换。

combinational element 组合单元一个操作单元，如 AND 门或 ALU。

combinational logic 组合逻辑一个逻辑系统，其模块不包含存储器，因此在给定相同输入的情况下计算出相同的输出。

commit unit 提交单元位于动态流水线或乱序流水线中的一个单元，用以决定何时可以安全地将操作结果发至程序员可见的寄存器和存储器。

compiler 编译器将高级语言语句翻译为汇编语言语句的程序。

compulsory miss 强制失效（也称为冷启动失效）第一次访问从未出现在 cache 中的块所引起的缓存失效。

conditional branch 条件分支指令该指令测试一个值，并且允许根据测试的结果将控制转移到程序中的新地址。

conflict miss 冲突失效（也称为碰撞失效）在组相联或者直接映射 cache 中，很多块竞争同一个组导致的失效。这种失效在使用相同大小的全相联 cache 中可被消除。

context switch 上下文切换为允许另一个不同的进程使用处理器，改变处理器内部的状态，并保存返回正在执行的进程所需要的状态。

control 控制器处理器中根据程序的指令，控制数据通路、存储器和 I/O 设备的部件。

control hazard 控制冒险（也称为分支冒险）由于取到的指令并不是所需要的，或者指令地址的流向不是流水线所预期的，导致正确的指令无法在正确的时钟周期内执行。

control signal 控制信号 决定多选器的选择或指示功能单元操作的信号；与数据信号相比，数据信号包含功能单元所操作的信息。

correlating predictor 相关预测器结合特定分支的局部行为，以及一些最近执行的分支的行为的全局信息的分支预测器。

CPU execution time CPU 执行时间（也称为 CPU 时间）CPU 为特定任务做计算的实际时间。

crossbar network 交叉开关网络任何一个节点仅需一次即可与其他任意一个节点通信的网络。

D flip-flop D 触发器 有一个数据输入的触发器，它在时钟沿将输入信号的值存入内部存储器。

data hazard 数据冒险（也称为流水线数据冒险）因无法提供指令执行所需数据而导致指令不能在预期的时钟周期内执行。

data race 数据竞争如果来自不同线程的两个内存访问指向同一个地址，它们连续出现，并且其中至少一个是写操作，那么这两个存储访问形成数据竞争。

data segment 数据段 UNIX 目标文件或可执行文件中的一段，包含程序使用的初始化数据的二进制表示。

data transfer instruction 数据传送指令 在存储器和寄存器之间移动数据的命令。

data-level parallelism 数据级并行对相互独立的数据执行相同操作所获得的并行。

datapath 数据通路处理器中执行算术操作的部件。

datapath element 数据通路单元一个用来操作或保存处理器中数据的单元。在 RISC-V 的实现中，数据通路单元包括指令存储器、数据存储器、寄存器堆、ALU 和加法器。

deasserted 无效信号为逻辑低或假。

deasserted signal 无效信号一个为逻辑低或 0 的信号。

decoder 译码器一个为有 $n$ 位输入和 $2^{n}$ 个输出的逻辑块，每种输入的组合只对应一种输出。

defect 瑕疵晶圆上或者图样化过程中的一个微小缺陷，包含这个缺陷会导致芯片失效。

delayed branch 延迟转移不管分支条件是否成立，分支指令之后的那条指令总被执行的一种分支。

die 晶片从晶圆中切割出来的一个独立的矩形区域，更正式的叫法是芯片(chip)。

direct-mapped cache 直接映射缓存一种 cache 结构，每个内存地址正好只映射到 cache 中的一个位置。

dividend 被除数被除的数。

divisor 除数 去除被除数的数。

don't-care term 无关项逻辑函数的一个元素，输出与所有输入的取值无关。无关项可以用不同的方式指定。

double precision 双精度 以 64 位双字表示的浮点值。

doubleword 双字计算机中另一种自然的访问单元，通常是一组 64 位；对应 RISC-V 体系结构的一种寄存器的大小。

dynamic branch prediction 动态分支预测根据运行信息在运行时进行分支预测。

dynamic multiple issue 动态多发射实现多发射处理器的一种方式，其中很多决策是由处理器在执行阶段做出的。

dynamic pipeline scheduling 动态流水线调度为避免阻塞对指令进行重排序的硬件支持。

dynamic random access memory (DRAM) 动态随机访问存储构建为集成电路的存储器，它提供对任何位置的随机访问。访问时间为 50 纳秒，2012 年每千兆字节的成本为 5 到 10 美元。

dynamically linked libraries (DLL) 动态链接库在程序执行过程中被链接的库例程。

edge-triggered clocking 边沿触发的时钟同步所有状态的改变发生于时钟沿的时钟机制。

embedded computer 嵌入式计算机用于运行一个预定应用程序或软件集合的另一个设备内的计算机。

EOR 异或二元操作数的逻辑按位运算，计算两个操作数的异或。也就是说，只有两个操作数的值不同时，它才会计算 1。

error detection code 检错码能够检测数据中的错误并纠正错误的代码，不能确定错误的准确位置。

exception 例外（也称为中断）一种打断程序执行的非预期的事件，用于溢出检测。

exception enable 例外使能（也称为中断使能）用于控制处理器是否响应异常的信号或动作；在处理器安全地保存重启所需信息之前，必须阻止异常的发生。

executable file 可执行文件一个具有目标文件格式的功能程序，不包含未确定的引用。它可以包含符号表和调试信息。“被剥离的可执行程序”不包含这些信息。可能包含加载器所需的重定位信息。

exponent 指数（也称为阶码）在浮点运算的数值表示系统中，放置在指数字段中的值。

external label 外部标签（也称为全局标签）指向一个对象的标签，该标签可被除了定义该标签的文件之外的文件引用。

false sharing 伪共享当两个不相关的共享变量放在相同的 cache 块中时，尽管每个处理器访问的是不同的变量，但是在处理器之间还是将整个块进行交换。

field programmable devices (FPD) 现场可编程设备包含组合逻辑，以及可能的存储器设备，且可由最终用户配置的集成电路。

field programmable gate array (FPGA) 现场可编程门阵列一个包含组合逻辑块和触发器的可配置集成电路。

fine-grained multithreading 细粒度多线程硬件多线程的一种形式，暗示每条指令执行之后都进行线程切换。

finite-state machine 有限状态自动机由一组输入和输出，以及下一状态函数和输出函数组成的时序逻辑函数。下一状态函数将当前状态和当前输入映射为一个新的状态，输出函数将当前状态和当前输入映射为一组确定的输出。

flash memory 闪存一种非易失性半导体内存，价格和速度均低于 DRAM，但每一位比磁盘昂贵，比磁盘快。访问时间大约为 5 到 50 微秒，2012 年每千兆字节的成本为 0.75 到 1.00 美元。

flip-flop 触发器一个存储元件，其输出等于元件内部存储状态的值，并且内部状态仅在时钟沿上改变。

floating point 浮点计算机算术，表示二进制点不固定的数字。

flush 清除因发生了意外而丢弃流水线中的指令。

formal parameter 形式参数过程或者宏的参数，一旦宏被展开，这个参数将被变量替换。

forward reference 前向引用一个标签在被定义之前就被使用。

forwarding 前递（也称为旁路）一种解决数据冒险的方法，从内部缓冲中取回数据，而不是等到数据从程序员可见的寄存器或存储器中到达。

fraction 分数值通常在 0 和 1 之间，放置在分数字段中。

frame pointer 帧指针 指向给定过程中保存的寄存器和局部变量的值。

fully associative cache 全相联缓存一种缓存结构，一个块可以放在缓存中的任意位置。

fully connected network 全连接网络通过在每个节点之间提供专用通信链路，来连接处理器-内存节点的网络。

fused multiply add 混合乘加指令一个浮点指令，既执行乘法又执行加法，但在加法后只舍入一次。

gate 逻辑门实现基本逻辑功能的设备，如与、或。

global miss rate 全局失效率在多级 cache 中所有级都缺失的那部分访问。

global pointer 全局指针指向静态数据区的保留寄存器。

guard 保护位在浮点数的中间计算期间，两个额外位的第一位保持在右侧；用于提高舍入精度。

handler 处理程序用于“处理”例外或中断的软件程序的名称。

hardware description language 硬件描述语言一种用于描述硬件的编程语言，用于生成硬件设计的模拟，也可作为生成实际硬件的综合工具的输入。

hardware multithreading 硬件多线程当一个线程被阻塞时，通过切换到另一个线程来提高处理器的利用率。

hardware synthesis tools 硬件综合工具计算机辅助设计软件，根据对数字系统的行为描述，可生成门级设计。

hexadecimal 十六进制 基数为 16 的数。

high-level programming language 高级编程语言一种轻便的语言，如 C、C++、Java 或 Visual Basic，由单词和代数符号组成，可由编译器翻译成汇编语言。

hit rate 命中率在一层存储层次结构中找到目标数据的存储访问比例。

hit time 命中时间访问某存储器层次结构所需要的时间，包括判断这个访问是命中还是缺失所需的时间。

hold time 保持时间在时钟沿之后，输入必须保持有效的最短时间。

implementation 实现遵循体系结构抽象的硬件。

imprecise interrupt 非精确中断（也称为非精确异常）流水线处理器中的中断或异常，其不与导致中断或异常的指令精确地关联。

in-order commit 按序提交流水线执行的结果以取出指令的顺序写回程序员可见寄存器的一种提交方式。

input device 输入设备为计算机提供信息的装置，如键盘和鼠标。

instruction 指令计算机硬件能够理解并且遵循的命令。

instruction count 指令数程序执行的指令数量。

instruction format 指令格式由二进制数组成的指令表示形式。

instruction latency 指令延迟指令的固有执行时间。

instruction-level parallelism 指令级并行 指令间的并行性。

instruction mix 指令混合比例一个或多个程序中指令的动态频率的度量。

instruction set architecture 指令系统体系结构（也称为体系结构）低层次软件和硬件之间的抽象接口，包含了写一段能正确运行的机器语言程序需要的所有信息，包括指令、寄存器、存储访问和 I/O 等。

integrated circuit 集成电路（也称为芯片）一种结合数十至数百万个晶体管的器件。

interrupt 中断来自处理器之外的异常（一些体系结构对所有的异常都使用术语“中断”）

interrupt handler 中断处理程序 一段由于异常或中断而运行的代码。

issue packet 发射包在一个时钟周期内发射的多条指令的集合。这个包可以由编译器静态生成，也可以由处理器动态生成。

issue slots 发射槽指令在一个给定的时钟周期内可以发射的位置；做一个类比，这些位置对应着冲刺起跑的位置。

Java bytecode Java 字节码一个指令集中，为了解释 Java 程序而设计的指令。

just in time compiler (JIT) 即时编译器一类通用编译器的名称，编译器能够在运行时将解释的代码段翻译成宿主计算机上的机器语言。

latch 锁存器一个存储元件，其中输出等于元件内部存储状态的值，只要适当的输入改变并且时钟有效就改变状态。

latency (pipeline) 延迟（流水线）流水线的级数，或执行过程中两条指令间的级数。

least recently used (LRU) 最近最少使用的一种替换策略，总是替换最长时间没有被使用的块。

least significant bit 最低有效位 RISC-V 双字中最右的一位。

level-sensitive clocking 电平敏感的时钟同步一种时序方法，其中状态变化发生在高或低时钟电平，但不是瞬时的，因为这种变化发生在边沿触发设计中。

linker 链接器（也称为链接编辑器）一个系统程序，把各个独立的汇编机器语言结合起来，并且确定所有未定义的标记，最后生成可执行文件。

liquid crystal display 液晶显示器一种使用液态聚合物薄层的显示技术，可以根据是否施加电荷来传输或阻挡光线。

load-use data hazard 载入一使用的数据冒险一种特定的数据冒险，指当载入指令要取的数据还没取回来时，其他指令就需要该数据的情况。

loader 加载器把目标程序装载到内存中以准备运行的系统程序。

local area network (LAN) 局域网一种在一定地理区域使用的传输数据的网络，通常在一个建筑物内。

local label 局部标签指向一个对象的标签，只能在定义这个标签的文件中使用。

local miss rate 局部失效率在多级 cache 中，某一级 cache 的缺失率。

lock 锁一个时刻仅允许一个处理器访问数据的同步装置。

lookup tables (LUT) 查找表在现场可编程设备中，由少量的逻辑和 RAM 组成的单元。

loop unrolling 循环展开一种从存取数组的循环中获取更多性能的技术，其中循环体会被复制多份并且不同循环体中的指令可能被调度到一起。

machine language 机器语言 在计算机系统中，用以交流的二进制表示形式。

macro 宏一种模式匹配和替换技术，为常用的指令序列提供简单的命名机制。

magnetic disk 磁盘（也称为硬盘）由磁性记录材料涂覆的旋转盘片组成的非易失性二级存储器形式。它们是旋转的机械设备，访问时间大约为 5 到 20 毫秒，2012 年的每千兆字节成本为 0.05 到 0.10 美元。

main memory 主存用于在程序运行时保存程序。现代计算机中，通常由 DRAM 构成内存。

memory 内存程序运行时的存储空间，也包含程序运行时所需的数据。

memory hierarchy 存储层次一种由多存储层次组成的结构，存储器的容量和访问时间随着与处理器距离的增加而增加。

message passing 消息传递通过显式发送和接收信息的方式在多个处理器之间通信。

metastability 亚稳态如果信号在设置和保持时间不稳定时进行采样，可能导致信号采样值落入高值和低值之间的不确定区域，这种情况即为亚稳态。

microarchitecture 微体系结构处理器的组织架构，包括主要的功能单元及它们的互连关系与流水线控制。

million instructions per second (MIPS) 每秒百万条指令基于数百万条指令的程序执行速度的度量。MIPS 被计算为指令总数除以执行时间与 $10^{6}$ 的乘积。

MIMD 多指令流多数据流一种多处理器。

minterms 小项（也称为乘积项）通过 AND 操作连接的一组逻辑输入；乘积项形成可编程逻辑阵列（PLA）的第一个逻辑阶段。

miss penalty 失效损失或者失效代价将相应的块从低层存储器替换到高层存储器所需的时间，包括访问块、将数据逐层传输、将数据插入发生缺失的层和将信息块传送给请求者的时间。

miss rate 失效率在高层存储器中没有找到目标数据的存储访问比例。

most significant bit 最高有效位在 RISC-V 双字节字中最左边的一位。

multicore microprocessor 多核微处理器 在单一集成电路上包含多个处理器（核）的微处理器。当今几乎所有台式机和服务器中的微处理器都是多核的。

multilevel cache 多级 cache 存储系统由多级 cache 组成，而不仅仅只有主存和一个缓存。

multiple issue 多发射一种单时钟周期内发射多条指令的机制。

multiprocessor 多处理器一种至少有两个处理器的计算机系统。与之对应的概念是单处理器。单处理器计算机只有一个处理器，现在这种计算机已经使用得越来越少了。

multistage network 多级网络在每个节点上提供小型交换机的网络。

NAND gate 与非门一个倒置的与门。

network bandwidth 网络带宽非正式用语，用于表示网络传输速度的峰值；既可以指单一链路的速度，也可以指网络中全部链路的共同传输速度。

next-state function 下一状态函数根据当前状态及当前输入来确定有限状态自动机下一状态的组合函数。

nonblocking assignment 非阻塞赋值一种仅在求值右侧后才继续执行的任务，只有在右侧全部被求值后才能对左侧进行赋值。

nonblocking cache 非阻塞 cache 在处理器处理前面的 cache 缺失时仍可正常访问的 cache。

nonuniform memory access (NUMA) 非统一存储访问使用单一地址空间多处理器的一种类型，某些存储访存速度高于其他访存，访存速度与访问哪个处理器及访问哪个字相关。

nonvolatile memory 非易失性存储即使在没有电源的情况下也可保留数据的存储器形式，用于在运行之间存储程序。DVD 就是非易失性存储器。

nop 空指令一种不进行任何操作或不改变任何状态的指令。

NOR 或非具有两个操作数的逻辑逐位操作，用于计算两个操作数的或的非。也就是说，它只在两个操作数中都有 0 时才计算为 1。

NOR gate 或非门一个倒置的或门。

normalized 规格化没有前导 0 的浮点数。

NOT 非一个逻辑逐位操作，该操作将操作数反转；也就是说，用 0 替换 1，用 1 替换 0。

object-oriented language 面向对象语言一种面向对象而非动作或数据的编程语言。

one's complement 反码 使用 $10...000_2$ 表示最大负数，$01...11_2$ 表示最大正数，正数和负数的数量相同，但保留两个零，即正零（$00...00_2$）与负零（$11...11_2$）。该术语也用于表示模式中每个位的反转，即由 0 变 1 或由 1 变 0。

opcode 操作码表示指令操作和格式的字段。

OpenMP OpenMP 语言在 C、C++或 Fortran 中用于共享内存多处理编程的 API，可以运行于 UNIX 和 Microsoft 平台。它包括编译器指示、库和运行时指令。

OR 或 使用两个操作数的逻辑逐位操作，只要两个操作数中有一个为 1，则计算结果为 1。

out-of-order execution 乱序执行 流水线执行的一种情况，即执行的指令被阻塞时不会导致后面的指令等待。

output device 输出设备将计算结果传送给用户或另一台计算机的装置。

page fault 缺页异常当访问页面不在主存中时发生的事件。

page table 页表该表包含虚拟内存系统中的虚实地址转换。页表存储在内存中，通常由虚拟页面编号索引；如果页面当前在内存中，页表中的每个条目都包含该虚拟页面的物理页号。

parallel processing program 并行处理程序可同时运行在多个处理器上的单一程序。

PC-relative addressing PC 相对寻址一种寻址机制，它将 PC 和指令中的常数相加作为寻址结果。

personal computer (PC) 个人计算机 专为个人设计的计算机，通常包含图形显示器、键盘和鼠标。

personal mobile devices (PMD) 个人移动设备连接到互联网的小型无线设备，依靠电池供电，并通过下载应用程序来安装软件。典型的例子是智能手机和平板电脑。

physical address 物理地址主存中的地址。

physically addressed cache 物理地址 cache 使用物理地址寻址的 cache。

pipeline stall 流水线停顿（也称为气泡）为了解决冒险而实施的一种阻塞。

pipelining 流水线一种实现多条指令重叠执行的技术，与生产流水线类似。

pixel 像素最小的单个图片元素。屏幕由数十万至数百万像素组成，以矩阵形式组织。

pop 出栈从堆栈中移除元素。

precise interrupt 精确中断（也称为精确例外）流水线处理器中的中断或异常与导致中断或异常的指令精确地关联。

prefetching 预取使用特殊指令将未来可能用到的指定地址的 cache 块提前搬到 cache 中的一种技术。

procedure 过程根据提供的参数执行特定任务的存储子程序。

procedure call frame 过程调用帧用来保存被调用过程的参数，保存可能会被过程修改的寄存器的值，但是这些寄存器的值不会被调用者所修改，并为被调用程序的局部变量提供空间。

procedure frame 过程帧（也称为活动记录）栈中包含过程所保存的寄存器以及局部变量的片段。

process 进程包括一个或多个线程、地址空间和操作系统状态。因此，进程切换通常调用操作系统，而不是切换线程。

program counter (PC) 程序计数器包含当前程序正在执行的指令地址的寄存器。

programmable array logic (PAL) 可编程阵列逻辑 PAL 由一个可编程的“与”平面和一个固定的“或”平面构成。

programmable logic array (PLA) 可编程逻辑阵列可编程逻辑器件的一种，它是与/或阵列均可编程的、包含有记忆元件的大规模集成电路，能实现任意逻辑函数的组合电路以及时序电路。

programmable logic device (PLD) 可编程逻辑器件包含组合逻辑的集成电路，其功能由最终用户配置。

programmable ROM (PROM) 可编程 ROM 一种只读存储器，可在设计人员知道其内容时进行编程。

propagationtime 传播时间从输入到触发器传播到触发器的输出所需的时间。

protection 保护用于确保共享处理器、存储器或 I/0 设备的多个进程不会有意或无意地通过读取或写入彼此的数据来相互干扰的一组机制。这些机制还将操作系统与用户进程隔离开来。

pseudoinstruction 伪指令汇编语言指令的一个变种，常被看作一条汇编指令。

Pthreads 并行线程用于创建和操作线程的 UNIXAPI。它的结构是一个库。

push 压栈 向栈中增加元素。

quotient 商除法的主要结果。该数乘以除数再加上余数得到被除数。

read-onlymemory(ROM)只读存储器一种存储器，其内容在创建时指定，之后只能读取内容。ROM 用作结构化逻辑，通过将逻辑功能中的术语用作地址输入并将输出用作存储器的每个字中的位来实现一组逻辑功能。

receivemessage routine 接收消息例程具有私有存储器的机器中一个处理接收来自其他处理器消息的例程。

recursiveprocedures 递归程序通过一连串的调用直接或间接调用自己的程序。

reduction 约简处理一个数据结构并返回单一值的函数。

referencebit 引用位（也称为使用位或访问位）每当访问一个页面时该位被置位，通常用来实现 LRU 或其他替换策略。

reg 寄存器 在 Verilog 中是一个寄存器。

registerfile 寄存器组（或寄存器堆）状态元素，由一组寄存器组成，可通过提供要访问的寄存器编号进行读写。

register renaming 寄存器重命名由编译器或硬件对寄存器进行重命名以消除反相关。

register useconvention 寄存器使用惯例（也称为过程调用惯例）管理过程（调用）使用寄存器的软件协议。

relocationinformation 重定位信息 UNIX 目标文件中的一段，根据绝对地址来区别数据字和指令。

remainder 余数除法的次要结果。该数加在商和除数的乘积上产生被除数。

reorder buffer 重排序缓冲动态调度处理器中用于暂时保存执行结果的缓冲区，等到安全时才将其中的结果写回寄存器或存储器。

reservation station 保留站功能单元的缓冲区，用来保存操作数和操作。

response time Also called execution time 响应时间（也称为执行时间）计算机完成某任务所需的总时间，包括硬盘访问、内存访问、I/O 活动、操作系统开销和 CPU 执行时间。

restartableinstruction 可重启指令一种在异常被处理之后能从异常中恢复而不会影响指令的执行结果的指令。

return address 返回地址指向调用点的链接，使过程可以返回到合适的地址。

rotationallatency 旋转时间（也称为旋转延迟）使得合适的扇区旋转到读/写头下的时间。

round 舍入使中间浮点结果符合浮点格式的方法，目标通常是找到可以形式化表示的最近数字。它也是在中间浮点计算期间保留在右侧的两个额外位的第二个的名称，这提高了舍入精度。

scientific notation 科学记数法使用小数点左边的单个数字呈现数字的表示法。

secondarymemory 辅助存储非易失性存储器，用来保存两次运行之间的程序和数据；在现代计算机中，一般由磁盘组成。

sector 扇区磁道上的一段弧称为扇区，是磁盘中被读或者写的最小信息块。

seek 寻道在一个读或者写操作中，把磁头定位到合适的磁道的过程。

segmentation 分段一种可变大小的地址映射方案，其中地址由两部分组成：映射到物理地址的段号和段偏移量。

selector value 选择器值（也称为控制值）用于选择多路复用器的输入值之一作为多路复用器的输出的控制信号。

semiconductor 半导体导电能力介于导体和绝缘体之间。

send message routine 发送消息例程 具有私有存储器的机器中一个处理器将消息发送给另一个处理器的例程。

sensitivity list 敏感变量列表指定何时应该重新评估 always 块的信号列表。

separate compilation 单独编译将程序划分成多个文件，每个文件被编译时，并不知道其他文件的信息。

sequential logic 时序逻辑一组包含内存的逻辑单元，因此其值取决于输入以及内存的当前内容。

server 服务器用于为多个用户运行较大程序的计算机，通常是并行的，并且通常只能通过网络访问。

set-associative cache 组相联 cache cache 的另一种组织方式，块可以放置到 cache 中的部分位置（至少两个）。

setup time 建立时间在时钟沿之前，存储器设备的输入必须有效的最短时间。

shared memory multiprocessor (SMP) 共享存储多处理器具有单一地址空间的并行处理器，存取时采用隐式通信的方式。

sign-extend 符号扩展为增加数据项的长度，将原数据项的最高位复制到新数据多出来的高位。

silicon 硅一种自然元素，是一种半导体。

silicon crystal ingot 硅锭由硅晶体组成的棒，直径 8\~12 英寸，长约 12\~24 英寸。

SIMD 单指令流多数据流同样的指令在多个数据流上操作，和向量处理器或阵列处理器一样。

simple programmable logic device (SPLD) 简单可编程逻辑器件可编程逻辑器件，通常包含一个 PAL 或 PLA。

simultaneous multithreading (SMT) 同时多线程多线程一个版本，通过利用多个问题所需的资源、动态调度的微体系结构，降低多线程成本。

single precision 单精度以 32 位字表示的浮点值。

single-cycle implementation 单周期实现（也称为单时钟周期实现）一个时钟周期执行一条指令的实现机制。

SISD 单指令流单数据流一个单处理器。

Software as a Service (SaaS) 软件即服务软件不再是安装和运行在客户自己的计算机上，而是运行在远程计算机上，通过网络来使用。典型情况是通过网络接口为客户服务，然后根据使用情况向客户收费。

source language 源语言程序最初编写的高级语言。

spatial locality 空间局部性本地原则指出，如果数据位置被引用，那么附近地址的数据位置也将很快被引用。

speculation 推测一种编译器或处理器推测指令结果以消除执行其他指令对该结果依赖的技术。

split cache 分离 cache 一级 cache 由两个独立的 cache 组成，两者可以并行工作，一个处理指令，另一个处理数据。

SPMD 单程序多数据流 传统的 MIMD 编程模型，其中一个程序在所有处理器上运行。

stack 栈被组织成后进先出队列形式并用于寄存器换出的数据结构。

stack pointer 栈指针指示栈中最近分配的地址的值。它指示寄存器被换出的位置，或寄存器旧值的存放位置。

stack segment 堆栈段程序用来保存过程调用帧的那段内存。

state element 状态单元一个存储单元，如寄存器或存储器。

static data 静态数据包含数据的那部分内存，其大小为编译器所知，生命周期为整个程序的运行时间。

static multiple issue 静态多发射 实现多发射处理器的一种方式，其中决策是在执行前的编译阶段做出的。

static random access memory (SRAM) 静态随机访问存储器一种存储器的集成电路，但是更快，比 DRAM 集成度低。

sticky bit 粘滞位除了保护位和舍入位之外，还有一位也用于舍入，只要舍入位右侧有非零位，就设置该位。

stored-program concept 存储程序概念多种类型的指令和数据均以数字形式存储于存储器中的概念，存储程序型计算机即源于此。

strong scaling 强比例缩放在多处理器上不需增加问题规模即可获得的加速比。

structural hazard 结构冒险因缺乏硬件支持而导致指令不能在预定的时钟周期内执行的情况。

structural specification 结构规范描述数字系统如何按照单元的层次连接进行组织。

sum of products 积之和逻辑表示形式，将使用 AND 运算符连接的项做逻辑和(OR)的结果。

supercomputer 超级计算机一类性能和成本最高的计算机；它们被配置为服务器，通常花费数十亿美元到数亿美元。

superscalar 超标量一种先进的流水线技术，通过在执行期间选择它们，处理器可以在每个时钟周期执行多条指令。

supervisor mode 超级用户模式（也称作管理态、核心模式）运行操作系统进程的模式。

swap space 交换区 为进程的全部虚拟地址空间所预留的磁盘空间。

symbol table 符号表用来将标签的名字和指令占用的内存字的地址相匹配的表。

synchronization 同步对可能运行于不同处理器上的两个或者更多进程的行为进行协调的过程。

synchronizer failure 同步故障触发器进入亚稳态，其中一些逻辑块读取该触发器的输出为 0，但是其他逻辑块读取输出为 1。

synchronous system 同步系统一种采用时钟的存储系统，只有当时钟指示信号值稳定时才读取数据信号。

system call 系统调用将控制权从用户模式转换到管理员模式的特殊指令，触发进程中的一个异常机制。

system CPU time 系统 CPU 时间 在代表程序执行任务的操作系统中花费的 CPU 时间。

systems software 系统软件提供常用服务的软件，包括操作系统、编译程序、加载程序和汇编程序。

tag 标签表中的一个字段，包含了地址信息，这些地址信息可以用来判断缓存中的字是否就是所请求的字。

task-level parallelism or process-level parallelism 任务级并行或进程级并行通过同时运行独立程序来利用多个处理器。

temporal locality 时间局部性该原则规定如果一个数据位置被引用，那么它将很快被重新引用。

terabyte (TB) 太（即兆兆字节）最初表示 $1\,099\,511\,627\,776 (2^{40})$ 字节，尽管通信和辅助存储系统开发人员开始使用该术语表示 $1\,000\,000\,000\,000 (10^{12})$ 字节。为了减少混淆，我们现在使用 tebibyte（TiB）这个术语来表示 $2^{40}$ 字节，定义 TB 表示 $10^{12}$ 字节。（图 1.1 显示了十进制和二进制值的全部范围和名称。）

text segment 代码段 UNIX 目标文件中的段，包含源文件中例程对应的机器语言代码。

thread 线程线程包括程序计数器、寄存器状态和堆栈。这是一个轻量级的过程；线程之间通常共享一个地址空间，进程则不会。

threeCs model 3C 模型 将所有的 cache 缺失都归为三种类型的 cache 模型，三类分别为强制缺失、容量缺失和冲突缺失。因其三类名称的英文单词首字母均为 C 而得名。

throughput 吞吐率（也叫带宽）性能的另一种度量参数，表示单位时间内完成的任务数量。

tournament branch predictor 锦标赛分支预测器具有多种预测机制的分支预测器。其带有一个选择器，对给定分支可选择其中一个作为预测结果。

track 磁道磁盘面上的一个同心圆为一个磁道。transistor 晶体管一种由电信号控制的简单开关。

translation-lookasidebuffer(TLB) 快表（也称为旁视缓冲器）用于记录最近使用的映射信息的 cache，从而可以避免每次都要访问页表。

truthtable 真值表逻辑操作的一种表示方法，即列出输入的所有情况和每种情况下的输出。

underflow(floating-point)浮点下溢负指数变得太大而不适合指数字段的情况。

uniform memoryaccess(UMA)统一存储访问无论访存的是哪个处理器，也无论访存的是哪个字，访存时间都大致相同的多处理器。

unitsin thelast place(ulp)最后位置单位实际数字与可表示数字之间最低有效位中的错误位数。

unmapped 未映射地址空间的一部分，在这个区域不会导致缺页异常。

unresolvedreference 未解析引用需要从外部获得更多信息以进行完善的引用。

usebit 引用位（也称为使用位、访问位）每当访问一个页面时该位被置位，通常用来实现 LRU 或其他替换策略。

uselatency 使用延迟 在装载指令与可以无阻塞使用其结果的指令间相隔的时钟周期数。

userCPU time 用户 CPU 时间在程序本身花费的 CPU 时间。

valid bit 有效位 表中的一个字段，用来标识一个块是否含有有效数据。

vectorlane 向量通道一或多个向量功能单元和向量寄存器组的一部分。受高速公路上提高交通速度的车道启发，多车道同时执行向量操作。

vectoredinterrupt 向量式中断由异常原因决定中断控制转移地址的中断。

Verilog 两种最常见的硬件描述语言之一。

very-large-scaleintegrated(VLSI)circuit 超大规模集成电路一种含有数十万至数百万晶体管的器件。

verylonginstruction word(VLIW) 超长指令字一类可以同时启动多个操作的指令集，其中操作在单个指令中相互独立，并且一般都有独立的操作码域。

VHDL 两种最常见的硬件描述语言之一。

virtualaddress 虚拟地址虚拟空间的地址，当需要访问主存时需要通过地址映射转换为物理地址。

virtualmachine 虚拟机一种虚拟计算机，它的分支和取数指令没有延迟，且指令集比实际硬件更丰富。

virtualmemory 虚拟存储一种将主存用作辅助存储器 cache 的技术。

virtually addressed cache 虚拟地址 cache 种使用虚拟地址而不是物理地址访问的 cache。

volatile memory storage 易失性存储 如 DRAM,只有在上电时才保留数据。

wafer 晶圆厚度不超过 0.1 英寸的硅锭片，用来制造芯片。

weakscaling 弱比例缩放在多处理器上增加处理器数量的同时按比例增加问题规模所能获得的加速比。

wide area network(WAN) 广域网 一个延伸数百公里的网络，可以跨越一块大陆。

wire 线在 Verilog 中，指定一个组合信号。

word 字计算机中的基本访问单位，通常是 32 位为一组。

workload 工作负载运作在计算机上的一组程序，可以直接使用用户的一组实际应用程序，也可以从实际程序中构建。

writebuffer 写缓冲一个保存等待写入主存数据的缓冲队列。

write-back 写返回当发生写操作时，新值仅仅被写入 cache 块中，只有当修改过的块被替换时才写到较低层存储结构中。

write-through 写直达（也称为写穿透）写操作总是同时更新主存和 cache，以保持二者一致性的一种方法。

yield 成品率（或良率）合格芯片数占总芯片数的百分比。
