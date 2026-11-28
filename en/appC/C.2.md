> [!IMPORTANT] 中文纸质版未收录 · Not in the Chinese print edition
> 本页属原书「网络内容」，仅英文 PDF 收录；中文纸质版（原书第 2 版）未包含。
> This page is online-only content of the original book; the Chinese print edition omits it.

# C.2 Implementing Combinational Control Units

In this section, we show how the ALU control unit and main control unit for the single clock design are mapped down to the gate level. With modern computer-aided design (CAD) systems, this process is completely mechanical. The examples illustrate how a CAD system takes advantage of the structure of the control function, including the presence of don’t-care terms.

## Mapping the ALU Control Function to Gates

[Figure C.2.1](#fig-c-2-1) shows the truth table for the ALU control function that was developed in [Chapter 4](../ch04/index.md), [Section 4.4](../ch04/4.4.md). A logic block that implements this ALU control function will have four distinct outputs (called Operation3, Operation2, Operation1, and Operation0), each corresponding to one of the four bits of the ALU control in the last column of [Figure C.2.1](#fig-c-2-1). The logic function for each output is constructed by combining all the truth table entries that set that particular output. For example, the low-order bit of the ALU control (Operation0) is set by the last two entries of the truth table in [Figure C.2.1](#fig-c-2-1). Thus, the truth table for Operation0 will have these two entries.

Figure C.2.2 shows the truth tables for each of the four ALU control bits. We have taken advantage of the common structure in each truth table to incorporate additional don’t cares. For example, the five lines in the truth table of [Figure C.2.1](#fig-c-2-1) that set Operation1 are reduced to just two entries in Figure C.2.2. A logic minimization program will use the don’t-care terms to reduce the number of gates and the number of inputs to each gate in a logic gate realization of these truth tables.

A confusing aspect of Figure C.2.2 is that there is no logic function for Operation3. That is because this control line is only used for the NOR operation, which is not needed for the RISC-V subset in [Figure 4.12](../ch04/4.4.md#fig-4-12).

From the simplified truth table in Figure C.2.2, we can generate the logic shown in [Figure C.2.3](#fig-c-2-3), which we call the ALU control block. This process is straightforward

<table><tbody><tr><td colspan="2">ALUOp</td><td colspan="6">Funct field</td><td rowspan="2">Operation</td></tr><tr><td>ALUOp1</td><td>ALUOp0</td><td>F5</td><td>F4</td><td>F3</td><td>F2</td><td>F1</td><td>F0</td></tr><tr><td>0</td><td>0</td><td>X</td><td>X</td><td>X</td><td>X</td><td>X</td><td>X</td><td>0010</td></tr><tr><td>X</td><td>1</td><td>X</td><td>X</td><td>X</td><td>X</td><td>X</td><td>X</td><td>0110</td></tr><tr><td>1</td><td>X</td><td>X</td><td>X</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0010</td></tr><tr><td>1</td><td>X</td><td>X</td><td>X</td><td>0</td><td>0</td><td>1</td><td>0</td><td>0110</td></tr><tr><td>1</td><td>X</td><td>X</td><td>X</td><td>0</td><td>1</td><td>0</td><td>0</td><td>0000</td></tr><tr><td>1</td><td>X</td><td>X</td><td>X</td><td>0</td><td>1</td><td>0</td><td>1</td><td>0001</td></tr><tr><td>1</td><td>X</td><td>X</td><td>X</td><td>1</td><td>0</td><td>1</td><td>0</td><td>0111</td></tr></tbody></table>

<div class="figure-caption" id="fig-c-2-1">

FIGURE C.2.1 The truth table for the four ALU control bits (called Operation) as a function of the ALUOp and function code field. This table is the same as that shown in [Figure 4.13](../ch04/4.4.md#fig-4-13).

</div>

<table><tbody><tr><td colspan="2">ALUOp</td><td colspan="6">Function code fields</td></tr><tr><td>ALUOp1</td><td>ALUOp0</td><td>F5</td><td>F4</td><td>F3</td><td>F2</td><td>F1</td><td>F0</td></tr><tr><td>0</td><td>1</td><td>X</td><td>X</td><td>X</td><td>X</td><td>X</td><td>X</td></tr><tr><td>1</td><td>X</td><td>X</td><td>X</td><td>X</td><td>X</td><td>1</td><td>X</td></tr></tbody></table>

a. The truth table for Operation2 = 1 (this table corresponds to the second-to-left bit of the Operation field in [Figure C.2.1](#fig-c-2-1))

<table><tbody><tr><td colspan="2">ALUOp</td><td colspan="6">Function code fields</td></tr><tr><td>ALUOp1</td><td>ALUOp0</td><td>F5</td><td>F4</td><td>F3</td><td>F2</td><td>F1</td><td>F0</td></tr><tr><td>0</td><td>X</td><td>X</td><td>X</td><td>X</td><td>X</td><td>X</td><td>X</td></tr><tr><td>X</td><td>X</td><td>X</td><td>X</td><td>X</td><td>0</td><td>X</td><td>X</td></tr></tbody></table>

b. The truth table for Operation1 = 1

<table><tbody><tr><td colspan="2">ALUOp</td><td colspan="6">Function code fields</td></tr><tr><td>ALUOp1</td><td>ALUOp0</td><td>F5</td><td>F4</td><td>F3</td><td>F2</td><td>F1</td><td>F0</td></tr><tr><td>1</td><td>X</td><td>X</td><td>X</td><td>X</td><td>X</td><td>X</td><td>1</td></tr><tr><td>1</td><td>X</td><td>X</td><td>X</td><td>1</td><td>X</td><td>X</td><td>X</td></tr></tbody></table>

c. The truth table for Operation0 = 1

**FIGURE C.2.2 The truth tables for three ALU control lines.** Only the entries for which the output is 1 are shown. The bits in each field are numbered from right to left starting with 0; thus F5 is the most significant bit of the function field, and F0 is the least significant bit. Similarly, the names of the signals corresponding to the 4-bit operation code supplied to the ALU are Operation3, Operation2, Operation1, and Operation0 (with the last being the least significant bit). Thus the truth table above shows the input combinations for which the ALU control should be 0010, 0001, 0110, or 0111 (the other combinations are not used). The ALUOp bits are named ALUOp1 and ALUOp0. The three output values depend on the 2-bit ALUOp field and, when that field is equal to 10, the 6-bit function code in the instruction. Accordingly, when the ALUOp field is not equal to 10, we don’t care about the function code value (it is represented by an X). There is no truth table for when Operation3=1 because it is always set to 0 in [Figure C.2.1](#fig-c-2-1). See [Appendix A](../appA/index.md) for more background on don’t cares.

![](/figures/en/appCD/page_999_image_2.svg)

<div class="figure-caption" id="fig-c-2-3">

FIGURE C.2.3 The ALU control block generates the four ALU control bits, based on the function code and ALUOp bits. This logic is generated directly from the truth table in Figure C.2.2. Only 4 of the 6 bits in the function code are actually needed as inputs, since the upper 2 bits are always don’t cares. Let’s examine how this logic relates to the truth table of Figure C.2.2. Consider the Operation2 output, which is generated by two lines in the truth table for Operation2. The second line is the AND of two terms (F1 = 1 and ALUOp1 = 1); the top two-input AND gate corresponds to this term. The other term that causes Operation2 to be asserted is simply ALUOp0. These two terms are combined with an OR gate whose output is Operation2. The outputs Operation0 and Operation1 are derived in similar fashion from the truth table. Since Operation3 is always 0, we connect a signal and its complement as inputs to an AND gate to generate 0.

</div>

and can be done with a CAD program. An example of how the logic gates can be derived from the truth tables is given in the legend to [Figure C.2.3](#fig-c-2-3).

This ALU control logic is simple because there are only three outputs, and only a few of the possible input combinations need to be recognized. If a large number of possible ALU function codes had to be transformed into ALU control signals, this simple method would not be efficient. Instead, you could use a decoder, a memory, or a structured array of logic gates. These techniques are described in [Appendix A](../appA/index.md), and we will see examples when we examine the implementation of the multicycle controller in [Section C.3](./C.3.md).

> [!NOTE] Elaboration
> In general, a logic equation and truth table representation of a logic function are equivalent. (We discuss this in further detail in [Appendix A](../appA/index.md)). However, when a truth table only specifies the entries that result in nonzero outputs, it may not completely describe the logic function. A full truth table completely indicates all don’t-care entries. For example, the encoding 11 for ALUOp always generates a don’t care in the output. Thus a complete truth table would have XXX in the output portion for all entries with 11 in the ALUOp field. These don’t-care entries allow us to replace the ALUOp field 10 and 01 with 1X and X1, respectively. Incorporating the don’t-care terms and minimizing the logic is both complex and error-prone and, thus, is better left to a program.

## Mapping the Main Control Function to Gates

Implementing the main control function with an unstructured collection of gates, as we did for the ALU control, is reasonable because the control function is neither complex nor large, as we can see from the truth table shown in [Figure C.2.4](#fig-c-2-4). However, if most of the 64 possible opcodes were used and there were many more control lines, the number of gates would be much larger and each gate could have many more inputs.

Since any function can be computed in two levels of logic, another way to implement a logic function is with a structured two-level logic array. [Figure C.2.5](#fig-c-2-5) shows such an implementation. It uses an array of AND gates followed by an array of OR gates. This structure is called a programmable logic array (PLA). A PLA is one of the most common ways to implement a control function. We will return to the topic of using structured logic elements to implement control when we implement the finite-state controller in the next section.

<table><tbody><tr><td>Control</td><td>Signal name</td><td>R-format</td><td>lw</td><td>sw</td><td>beq</td></tr><tr><td rowspan="6">Inputs</td><td>Op5</td><td>0</td><td>1</td><td>1</td><td>0</td></tr><tr><td>Op4</td><td>0</td><td>0</td><td>0</td><td>0</td></tr><tr><td>Op3</td><td>0</td><td>0</td><td>1</td><td>0</td></tr><tr><td>Op2</td><td>0</td><td>0</td><td>0</td><td>1</td></tr><tr><td>Op1</td><td>0</td><td>1</td><td>1</td><td>0</td></tr><tr><td>Op0</td><td>0</td><td>1</td><td>1</td><td>0</td></tr><tr><td rowspan="9">Outputs</td><td>RegDst</td><td>1</td><td>0</td><td>X</td><td>X</td></tr><tr><td>ALUSrc</td><td>0</td><td>1</td><td>1</td><td>0</td></tr><tr><td>MemtoReg</td><td>0</td><td>1</td><td>X</td><td>X</td></tr><tr><td>RegWrite</td><td>1</td><td>1</td><td>0</td><td>0</td></tr><tr><td>MemRead</td><td>0</td><td>1</td><td>0</td><td>0</td></tr><tr><td>MemWrite</td><td>0</td><td>0</td><td>1</td><td>0</td></tr><tr><td>Branch</td><td>0</td><td>0</td><td>0</td><td>1</td></tr><tr><td>ALUOp1</td><td>1</td><td>0</td><td>0</td><td>0</td></tr><tr><td>ALUOp0</td><td>0</td><td>0</td><td>0</td><td>1</td></tr></tbody></table>

<div class="figure-caption" id="fig-c-2-4">

FIGURE C.2.4 The control function for the simple one-clock implementation is completely specified by this truth table. This table is the same as that shown in [Figure 4.22](../ch04/4.4.md#fig-4-22).

</div>

![](/figures/en/appCD/page_1001_image_2.svg)

<div class="figure-caption" id="fig-c-2-5">

FIGURE C.2.5 The structured implementation of the control function as described by the truth table in [Figure C.2.4](#fig-c-2-4). The structure, called a programmable logic array (PLA), uses an array of AND gates followed by an array of OR gates. The inputs to the AND gates are the function inputs and their inverses (bubbles indicate inversion of a signal). The inputs to the OR gates are the outputs of the AND gates (or, as a degenerate case, the function inputs and inverses). The output of the OR gates is the function outputs.

</div>
