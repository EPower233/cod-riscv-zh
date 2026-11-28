> [!IMPORTANT] 中文纸质版未收录 · Not in the Chinese print edition
> 本页属原书「网络内容」，仅英文 PDF 收录；中文纸质版（原书第 2 版）未包含。
> This page is online-only content of the original book; the Chinese print edition omits it.

# D.2 A Survey of RISC Architectures for Desktop, Server, and Embedded Computers

## Introduction

We cover two groups of Reduced Instruction Set Computer (RISC) architectures in this section. The first group is the desktop, server RISCs, and PMD processors:

■ Advanced RISC Machines ARMv8, AArch64, the 64-bit ISA,

■ MIPS64, version 6, the most recent 64-bit ISA,

■ Power version 3.0, which merges the earlier IBM Power architecture and the PowerPC architecture.

■ RISC-V, specifically RV64G, the 64-bit extension of RISC-V.

■ SPARCv9, the 64-bit ISA.

As Figure D.1 shows these architectures are remarkably similar.

There are two other important historical RISC processors that are almost identical to those in the list above: the DEC Alpha processor, which was made by Digital Equipment Corporation from 1992 to 2004 and is almost identical to MIPS64. Hewlett-Packard’s PA-RISC was produced by HP from about 1986 to 2005, when it was replaced by Itanium. PA-RISC is most closely related to the Power ISA, which emerged from the IBM Power design, itself a descendant of IBM 801.

The second group is the embedded RISCs designed for lower-end applications:

■ Advanced RISC Machines, Thumb-2: a 32-bit instruction set with 16-bit and 32-bit instructions. The architecture includes features from both ARMv7 and ARMv8.

■ microMIPS64: a version of the MIPS64 instruction set with 16-bit instructions, and

■ RISC-V Compressed extension (RV64GC), a set of 16-bit instructions added to RV64G

Both RV64GC and microMIPS64 have corresponding 32-bit versions: RV32GC and microMIPS32.

Since the comparison of the base 32-bit or 64-bit desktop and server architecture will examine the differences among those ISAs, our discussion of the embedded architectures focuses on the 16-bit instructions. Figure D.2 shows that these embedded architectures are also similar. In all three, the 16-bit instructions are versions of 32-bit instructions, typically with a restricted set of registers. The idea is to reduce the code size by replacing common 32-bit instructions with 16-bit versions. For RV32GC or Thumb-2, including the 16-bit instructions yields a reduction in code size to about 0.73 of the code size using only the 32-bit ISA (either RV32G or ARMv7).

| | ARMv8 | MIPS64R6 | Powerv3.0 | RV64G | SPARCv9 |
| --- | --- | --- | --- | --- | --- |
| Original date (base ISA) | 1986 | 1986 | 1990 | 2016 | 1987 |
| Date of this ISA | 2011 | 2014 | 2013 | 2016 | 2008 |
| Instruction size (bits) | 32 | 32 | 32 | 32 | 32 |
| Address space (size, model) | 64 bits (flat) | 64 bits, flat | 64 bits, flat | 64 bits, flat | 64 bits, flat |
| Data alignment | Aligned preferred | Aligned preferred | Aligned preferred | Aligned preferred | Aligned preferred |
| Data addressing modes | 8 (including scaled, pre/post increment) | 1 (+1 for FP) | 4 | 1 | 2 |
| Integer registers (number, model, size) | 31 GPR x 64 bits, plus stack pointer | 31 GPR x 64 bits | 31 GPR x 64 bits | 31 GPR x 64 bits | 31 GPR x 64 bits |
| Separate floating-point registers | 32 x 32 or 32 x 64 bits | 32 x 32 or 32 x 64 bits | 32 x 32 or 32 x 64 bits | 32 x 32 or 32 x 64 bits | 32 x 32 or 32 x 64 bits |
| Floating-point format | IEEE 754 single, double | IEEE 754 single, double | IEEE 754 single, double | IEEE 754 single, double | IEEE 754 single, double |

<div class="figure-caption" id="fig-d-1">

FIGURE D.1 Summary of the most recent version of five architectures for desktop, server, and PMD use (all had earlier versions). Except for the number of data address modes and some instruction set details, the integer instruction sets of these architectures are very similar. Contrast this with Figure D.29. In ARMv8, register 31 is a 0 (like register 0 in the other architectures), but when it is used in a load or store, it is the current stack pointer, a special purpose register. We can either think of SP-based addressing as a different mode (which is how the assembly mnemonics operate) or as simply a register + offset addressing mode (which is how the instruction is encoded).

</div>

A key difference among these three architectures is the structure of the base 32- bit ISA. In the case of RV64GC, the 32-bit instructions are exactly those of RV64G. This is possible because RISC V planned for the 16-bit option from the beginning, and branch addresses and jump addresses are specified to 16-bit boundaries. In the case of microMIPS64, the base ISA is MIPS64, with one change: branch and jump offsets are interpreted as 16-bit rather than 32-bit aligned. (microMIPS also uses the encoding space that was reserved in MIPS64 for user-defined instruction set extensions; such extensions are not part of the base ISA.)

Thumb-2 uses a slightly different approach. The 32-bit instructions in Thumb2 are mostly a subset of those in ARMv7; certain features that were dropped in ARMv8 are not included (e.g., conditional execution of most instructions and the ability to write the PC as a GPR). Thumb-2 also includes a few dozen instructions introduced in ARMv8, specifically bit field manipulation, additional system instructions, and synchronization support. Thus, the 32-bit instructions in Thumb2 constitute a unique ISA.

| | microMIPS64 | RV64GC | Thumb-2 |
| --- | --- | --- | --- |
| Date announced | 2009 | 2016 | 2003 |
| Instruction size (bits) | 16/32 | 16/32 | 16/32 |
| Address space (size, model) | 32/64 bits, flat | 32/64 bits, flat | 32/64 bits, flat |
| Data alignment | Aligned | Aligned, preferred | Aligned |
| Data addressing modes | 2 | 1 | 6 |
| Integer registers (number, model, size) | 31 GPR x 64 bits | 31 GPR x 64 bits | 15 GPR x 32 bits |
| Integer registers accessible by most 16-bit instructions (which use should specifiers) | 8 GPR + SP + GP +RA GPRs: 0, 2-7, 17, or 2-7, 16,17 | 8 GPRs + SP GPRs: 8-15 | 8 GPR + SP x 32 bits |

<div class="figure-caption" id="fig-d-2">

FIGURE D.2 Summary of three recent architectures for embedded applications. All three use 16-bit extensions of a base instruction set. Except for number of data address modes and a number of instruction set details, the integer instruction sets of these architectures are similar. Contrast this with Figure D.29. An earlier 16-bit version of the MIPS instruction set, called MIPS16, was created in 1995 and was replaced by microMIPS32 and microMIPS64. The first Thumb architecture had only 16-bit instructions and was created in 1996. Thumb-2 is built primarily on ARMv7, the 32-bit ARM instruction set; it offers 16 registers. RISC-V also defines RV32E, which has only 16 registers, includes the 16-bit instructions, and cannot have floating point. It appears that most implementations for embedded applications opt for RV32C or RV64GC.

</div>

Earlier versions of the 16-bit instruction sets for MIPS (MIPS16) and ARM (Thumb), took the approach of creating a separate mode, invoked by a procedure call, to transfer control to a code segment that employed only 16-bit instructions.

The 16-bit instruction set was not complete and was only intended for user programs that were code-size critical.

One complication of this description is that some of the older RISCs have been extended over the years. We decided to describe the most recent versions of the architectures: ARMv8 (the 64-bit architecture AArch64), MIPS64 R6, Power v3.0, RV64G, and SPARC v9 for the desktop/server/PMD, and the 16-bit subset of the ISAs for microMIPS64, RV64GC, and Thumb-2.

The remaining sections proceed as follows. After discussing the addressing modes and instruction formats of our RISC architectures, we present the survey of the instructions in five steps:

■ Instructions found in the RV64G core.

■ Instructions not found in the RV64G or RV64GC but found in two or more of the other architectures. We describe and organize these by functionality, e.g., instructions that support extended integer arithmetic.

| | ARMv8 | MIPS64R6 | Powerv3.0 | RV64G | SPARCv9 |
| --- | --- | --- | --- | --- | --- |
| Register + offset (displacement or based) | B,H, W,D | B,H, W,D | B,H, W,D | B,H, W,D | B,H, W,D |
| Register + register (indexed) | B,H, W,D | | B,H, W,D | | B,H, W,D |
| Register + scaled register (scaled) | B,H, W,D | W,D | | | |
| Register + register + offset | B,H, W,D | | | | |
| Register + offset &amp; update register to effective address (based with update) | B,H, W,D | | B,H, W,D | | |
| Register &amp; update register to register + offset (register with update) | B,H, W,D | | | | |
| Register + Register &amp; update register to effective address (indexed with update) | B,H, W,D | | B,H, W,D | | |
| PC-relative (PC + displacement) | W,D | W,D | | | |

<div class="figure-caption" id="fig-d-3">

FIGURE D.3 Summary of data addressing modes supported by the desktop architectures, where B, H, W, D indicate what datatypes can use the addressing mode. Note that ARM includes two different types of address modes with updates, one of which is included in Power.

</div>

■ Instruction groups unique to ARM, MIPS, Power, or SPARC, organized by function.

■ Multimedia extensions of the desktop/server/PMD RISCs

■ Digital signal-processing extensions of the embedded RISCs

Although the majority of the instructions in these architectures are included, we have not included every single instruction; this is especially true for the Power and ARM ISAs, which have many instructions.

## Addressing Modes and Instruction Formats

Figure D.3 shows the data addressing modes supported by the desktop/server/ PMD architectures. Since all, but ARM, have one register that always has the value 0 when used in address modes, the absolute address mode with limited range can be synthesized using register 0 as the base in displacement addressing. (This register can be changed by arithmetic-logical unit (ALU) operations in PowerPC, but is always zero when it is used in an address calculation.) Similarly, register indirect addressing is synthesized by using displacement addressing with an offset of 0. Simplified addressing modes is one distinguishing feature of RISC architectures.

As Figure D.4 shows, the embedded architectures restrict the registers that can be accessed with the 16-bit instructions, typically to only 8 registers, for most instructions, and a few special instructions that refer to other registers. Figure D.5 shows the data addressing modes supported by the embedded architectures in their 16-bit instruction mode. These versions of load/store instructions restrict the registers that can be used in address calculations, as well as significantly shorten the immediate fields, used for displacements.

| Register specifier | microMIPS64 | RV64GC | Thumb-2 |
| --- | --- | --- | --- |
| 3-bit | 2-7,16,17 | 8-15 | 0-7 |
| stack pointer register | 29 | 2 | o (when used in load/store) |
| global pointer register | 28 | | |
| return address register | 31 | 1 | 14 |
| Using special register | stack pointer or global pointer; 5-bit offset | stack pointer; 5-bit offset | stack pointer; 8-bit offset |

<div class="figure-caption" id="fig-d-4">

FIGURE D.4 Register encodings for the 16-bit subsets of microMIPS64, RV64GC, and Thumb-2, including the core general purpose registers, and special-purpose registers accessible by some instructions.

</div>

| Addressing mode | microMIPS64 | RV64GC | Thumb-2 |
| --- | --- | --- | --- |
| Register + offset | 4-bit offset, one of 8 | 5-bit offset, one of 8 | 5-bit offset, one of 8 |
| (displacement or based) | registers | registers | registers |
| PC-relative data | | | |
| Using special register | stack pointer or global pointer; 5-bit offset | stack pointer; 5-bit offset | stack pointer; 8-bit offset |

<div class="figure-caption" id="fig-d-5">

FIGURE D.5 Summary of data addressing modes supported by the embedded architectures. microMIPS64, RV64GC, and Thumb-2 show only the modes supported in 16-bit instruction formats. The stack pointer in RV64GC and microMIPS64 is a designed GPR; it is another version of r31 is Thumb-2. In microMIPS64, the global pointer is register 30 and is used by the linkage convention to point to the global variable data pool. Notice that typically only 8 registers are accessible as base registers (and as we will see as ALU sources and destinations).

</div>

References to code are normally PC-relative, although jump register indirect is supported for returning from procedures, for case statements, and for pointer function calls. One variation is that PC-relative branch addresses are often shifted left 2 bits before being added to the PC for the desktop RISCs, thereby increasing the branch distance. This works because the length of all instructions for the desktop

RISCs is 32 bits and instructions must be aligned on 32-bit words in memory. Embedded architectures and RISC V (when extended) have 16-bit-long instructions and usually shift the PC-relative address by 1 for similar reasons.

Figure D.6 shows the most important instruction formats of the desktop/server/PMD RISC instructions. Each instruction set architecture uses four primary

<table><tbody><tr><td colspan=2> $\mathrm{Op} ^ { 6 }$ </td><td colspan=3> $\textcircled { O p x } ^ { 5 }$ </td><td colspan=3> ${ \mathsf{Rs} } 1 ^ { 5 }$ </td><td colspan=5> $\mathsf{Const} ^ { 5 }$ </td><td colspan=3> ${ \mathsf{Rs} } { 2 } ^ { 5 }$ </td><td> $\mathsf{Rd} ^ { 5 }$ </td></tr><tr><td colspan=2> $\mathrm{Op} ^ { 6 }$ </td><td colspan=3> ${ \mathsf{Rs} } 1 ^ { 5 }$ </td><td colspan=3> $\mathsf{Rs} { 2 } ^ { 5 }$ </td><td colspan=4> $\mathsf{Rd} ^ { 5 }$ </td><td colspan=3> $\mathsf{Const} ^ { 5 }$ </td><td colspan=2> $\mathsf { O p x ^ { 6 } }$ </td></tr><tr><td colspan=2> $\mathrm{Op} ^ { 6 }$ </td><td colspan=3> $\mathsf{Rd} ^ { 5 }$ </td><td colspan=3> ${ \mathsf{Rs} } 1 ^ { 5 }$ </td><td colspan=4> ${ \mathsf{Rs} } { 2 } ^ { 5 }$ </td><td colspan=5> $\mathsf { O p x ^ { 11 } }$ </td></tr><tr><td colspan=3>Opx2/Const7</td><td colspan=3> ${ \mathsf{Rs} } { 2 } ^ { 5 }$ </td><td colspan=3> ${ \mathsf{Rs} } 1 ^ { 5 }$ </td><td colspan=2>Opx³</td><td colspan=3> $\mathsf{Rd} ^ { 5 }$ </td><td colspan=3> $\mathrm { O p ^ { 7 } }$ </td></tr><tr><td> $\mathrm { O p ^ { 2 } }$ </td><td colspan=2> $\mathsf{Rd} ^ { 5 }$ </td><td colspan=4> $\mathsf{Opx} ^ { 6 }$ </td><td colspan=9>Rs15 0 $\mathsf { O p x ^ { 8 } }$ </td><td> ${ \mathsf{Rs} } { 2 } ^ { 5 }$ </td></tr><tr><td colspan=17>31 29 24 18 13 12 431 25 20 15</td></tr><tr><td colspan=2> $\mathrm { O p ^ { 6 } }$ </td><td colspan=2>Opx⁴</td><td colspan=9>Const12</td><td colspan=3> $\mathsf{Rs 1} ^ { 5 }$ </td><td> $\mathsf{Rd} ^ { 5 }$ </td></tr><tr><td colspan=2> $\mathrm { O p ^ { 6 } }$ </td><td colspan=3>Rs1⁵</td><td colspan=3>Rd⁵</td><td colspan=9>Const16</td></tr><tr><td colspan=2> $\mathrm { O p ^ { 6 } }$ </td><td colspan=3> $\mathsf{Rd} ^ { 5 }$ </td><td colspan=3> $\mathsf{Rs 1} ^ { 5 }$ </td><td colspan=9>Const16</td></tr><tr><td colspan=6>Const12</td><td colspan=2> $\mathsf{Rs 1} ^ { 5 }$ </td><td></td><td colspan=2>Opx³</td><td colspan=3>Rd⁵</td><td colspan=3> $\mathrm { O p ^ { 7 } }$ </td></tr><tr><td>Op²</td><td colspan=2>Rd⁵</td><td colspan=4>Opx⁶</td><td colspan=3>Rs1⁵</td><td></td><td colspan=6>Const13</td></tr><tr><td colspan=17>31 29 24 18 13 1231 25 20 15</td></tr><tr><td colspan=2> $\mathrm { O p ^ { 6 } }$ </td><td colspan=14>Const²1</td><td> $\mathsf{Rs 1} ^ { 5 }$ </td></tr><tr><td colspan=2> $\mathrm { O p ^ { 6 } }$ </td><td colspan=3>Rs15</td><td colspan=3>Opx⁵/Rs2⁵</td><td colspan=9>Const16</td></tr><tr><td colspan=2> $\mathrm { O p ^ { 6 } }$ </td><td colspan=3>Opx6</td><td colspan=3>Rs1⁵</td><td colspan=9>Const14</td></tr><tr><td colspan=3>Const?</td><td colspan=2>Rs25</td><td></td><td colspan=3>Rs15</td><td colspan=2>Opx³</td><td colspan=3>Const⁵</td><td colspan=3> $\mathsf { O p ^ { 7 } }$ </td></tr><tr><td>Op²</td><td colspan=6>Opx11</td><td colspan=10>Const19</td></tr><tr><td colspan=17>31 29 18 12 1 031 25 20 0</td></tr><tr><td colspan=2> $\mathrm { O p ^ { 6 } }$ </td><td colspan=15>Const²6</td></tr><tr><td colspan=2> $\mathrm { O p ^ { 6 } }$ </td><td colspan=15>Const²6</td></tr><tr><td colspan=2>Op⁶</td><td colspan=15>Const²4</td></tr><tr><td colspan=11>Const²1</td><td colspan=3>Rd⁵</td><td colspan=3>Op7</td></tr><tr><td>Op²</td><td colspan=16>Const³0</td></tr><tr><td rowspan=2 colspan=17>31 29 20 15 12 10</td></tr><tr><td colspan=11>Opcode Register Constant</td></tr></tbody></table>

<div class="figure-caption" id="fig-d-6">

FIGURE D.6 Instruction formats for desktop/server RISC architectures. These four formats are found in all five architectures. (The superscript notation in this figure means the width of a field in bits.) Although the register fields are located in similar pieces of the instruction, be aware that the destination and two source fields are sometimes scrambled. Op = the main opcode, Opx = an opcode extension, Rd = the destination register, Rs1 = source register 1, Rs2 = source register 2, and Const = a constant (used as an immediate, address, mask, or shift amount). Although the labels on the instruction formats tell where various instructions are encoded, there are variations. For example, loads and stores, both use the ALU immediate form in MIPS. In RISC-V, loads use the ALU immediate format, while stores use the branch format.

</div>

<table><tbody><tr><td>Architecture</td><td>Additional instruction formats</td><td>Format function and use</td></tr><tr><td rowspan=7>ARMv8</td><td rowspan=7>At least 10 (many small variations); major forms are shown.</td><td>Logical immediates with 13-bit immediate field.</td></tr><tr><td>Shifts with constant amount. (16-bit opcode)</td></tr><tr><td>16-bit immediate form</td></tr><tr><td>Exclusive operations: three register fields</td></tr><tr><td>Branch register: long opcode</td></tr><tr><td>Load/store with address mode bits.</td></tr><tr><td>A PC-relative set of load/stores using register-immediate format but with 18-bit immediates (since the other source is the PC).</td></tr><tr><td>MIPS64</td><td>1</td><td>DQ-mode: uses the ALU immediate form but takes four bits of the displacement for other functions.</td></tr><tr><td rowspan=5>Power</td><td rowspan=5>9 (not including a number of small variations or the vector extensions)</td><td>DS-mode: uses the ALU immediate form but takes two bits of the displacement for other functions.</td></tr><tr><td>DX-form: Like register-immediate, but with a register-source replaced by PC.</td></tr><tr><td>MD, MDS formats: like register-register but used for shifts and rotates.</td></tr><tr><td>x, XS, and several minor variations: used for indexed addressing modes, shifts, and a variety of extended purposes.</td></tr><tr><td>Z22, Z23 formats: used for manipulating floating point numbers</td></tr><tr><td rowspan=2>RV64</td><td rowspan=2>2</td><td>SB format: a variant of the branch format with different immediate treatment</td></tr><tr><td>UJ format: a variant of the jump/call format with different immediate treatment</td></tr><tr><td rowspan=3>SPARC</td><td rowspan=3>3</td><td>Another format for conditional branches containing 3 more bits of displacement (22 total versus 19) but no prediction hints.</td></tr><tr><td>A format with 22-bit immediate used to load the upper half of a register,</td></tr><tr><td>A format for conditional branches based on a register compare with zero.</td></tr></tbody></table>

<div class="figure-caption" id="fig-d-7">

FIGURE D.7 Other instruction formats beyond the four major formats of the previous figure. In some cases, there are formats very similar to one of the four core formats, but where a register field is used for other purposes. The Power architecture also includes a number of formats for vector operations.

</div>

instruction formats, which typically include 90–98% of the instructions. The register-register format is used for register-register ALU instructions, while the ALU immediate format is used for ALU instructions with an immediate operand and also for loads and stores. The branch format is used for conditional branches, and the jump/call format for unconditional branches (jumps) and procedure calls.

There are a number of less frequently used instruction formats that Figure D.6 leaves out. Figure D.7 summarizes these for the desktop/server/PMD architectures.

Unlike their 32-bit base architectures, the 16-bit extensions (microMIPS64, RV64GC, and Thumb-2) are focused on minimizing code. As a result, there are a larger number of instruction formats, even though there are far fewer instructions.

microMIPs64 and RV64GC have eight and seven major formats, respectively, and Thumb-2 has 15. As Figure D.8 shows, these involve varying number of register operands (0 to 3), different immediate sizes, and even different size register specifiers, with a small number of registers accessible by most instructions, and fewer instructions able to access all 32 registers.

## Instructions

The similarities of each architecture allow simultaneous descriptions, starting with the operations equivalent to the RISC-V 64-bit ISA.

## RV64G Core Instructions

Almost every instruction found in the RV64G is found in the other architectures, as Figures D.9 through D.19 show. Instructions are listed under four categories: data transfer (Figure D.9); arithmetic, logical (Figure D.10); control (Figure D.11 and Figure D.12); and floating point (Figure D.13).

If a RV64G core instruction requires a short sequence of instructions in other architectures, these instructions are separated by semicolons in Figure D.9 through Figure D.13. (To avoid confusion, the destination register will always be the leftmost operand in this appendix, independent of the notation normally used with each architecture.)

## Compare and Conditional Branch

Every architecture must have a scheme for compare and conditional branches, but despite all the similarities, each of these architectures has found a different way to perform the operation! Figure D.11 summarizes the control instructions, while Figure D.12 shows details of how conditional branches are handled. SPARC uses the traditional four condition code bits stored in the program status word: negative, zero, carry, and overflow. They can be set on any arithmetic or logical instruction; unlike earlier architectures, this setting is optional on each instruction. An explicit option leads to fewer problems in pipelined implementation. Although condition codes can be set as a side effect of an operation, explicit compares are synthesized with a subtract using r0 as the destination. SPARC conditional branches test condition codes to determine all possible unsigned and signed relations. Floating point uses separate condition codes to encode the IEEE 754 conditions, requiring a floating-point compare instruction. Version 9 expanded SPARC branches in four ways: a separate set of condition codes for 64-bit operations; a branch that tests the contents of a register and branches if the value is =,not=,<,<=,>=,or <=0; three more sets of floating-point condition codes; and branch instructions that encode static branch prediction.

Power also uses four condition codes: less than, greater than, equal, and summary overflow, but it has eight copies of them. This redundancy allows the Power instructions to use different condition codes without conflict, essentially

<table><tbody><tr><td>Architecture</td><td>Opcode main: extended</td><td>Register specifiers x length</td><td>Immediate field length</td><td>Typical instructions</td></tr><tr><td rowspan="8">microMIPS64</td><td>6</td><td>none</td><td>10</td><td>Jumps</td></tr><tr><td>6</td><td>1x5</td><td>5</td><td>Register-register operation (32 registers) and Load using SP as base register; any destination</td></tr><tr><td>6</td><td>1x3</td><td>7</td><td>Branches equal/not equal zero. Loads using GP. as base.</td></tr><tr><td>6:4</td><td>2x3</td><td></td><td>Register-register operation, rd/rs1, and rs2; 8 registers</td></tr><tr><td>6:1</td><td>2x3</td><td>3</td><td>Register-register immediate, rd/rs1, and rs2; 8 registers</td></tr><tr><td>6</td><td>2x3</td><td>4</td><td>Loads and stores; 8 registers</td></tr><tr><td>6:4</td><td>2x3</td><td></td><td>Register-register operation, rd, and rs1; 8 registers</td></tr><tr><td>6</td><td>2x5</td><td></td><td>Register-register operation; 32 registers.</td></tr><tr><td rowspan="7">RV64GC</td><td>2:3</td><td></td><td>11</td><td>Jumps</td></tr><tr><td>2:3</td><td>1x3</td><td>7</td><td>Branch</td></tr><tr><td>2:3</td><td>1x3</td><td>8</td><td>Immediate one source register.</td></tr><tr><td>2:3</td><td>1x5</td><td>6</td><td>Store using SP as base.</td></tr><tr><td>2:3</td><td>1x5</td><td>6</td><td>ALU immediate and load using SP as base.</td></tr><tr><td>2:4</td><td>2x5</td><td></td><td>Register-register operation</td></tr><tr><td>2:3</td><td>2x3</td><td>5</td><td>Loads and stores using 8 registers.</td></tr><tr><td rowspan="12">Thumb-2</td><td>3:2</td><td>2x3</td><td>5</td><td>Shift, move, load/store word/byte</td></tr><tr><td>3:2</td><td>1x3</td><td>8</td><td>immediates: add, subtract, move, and compare</td></tr><tr><td>4:1</td><td>1x3</td><td>8</td><td>Load/store with stack pointer as base, Add to SP or PC, Load/store multiple</td></tr><tr><td>4:3</td><td>3x3</td><td></td><td>Load register indexed</td></tr><tr><td>4:4</td><td></td><td>8</td><td>Conditional branch, system instruction</td></tr><tr><td>4:12</td><td></td><td></td><td>Miscellaneous: 22 different instructions with 12 formats (includes compare and branch on zero, pop/push registers, adjust stack pointer, reverse bytes, IF-THEN instruction).</td></tr><tr><td>5</td><td>1x3</td><td>8</td><td>Load relative to PC</td></tr><tr><td>5</td><td></td><td>11</td><td>Unconditional branch</td></tr><tr><td>:6:1</td><td>3x3</td><td></td><td>Add/subtract</td></tr><tr><td>6:3</td><td>1x4, 1x3</td><td></td><td>Special data processing</td></tr><tr><td>6:4</td><td>2x3</td><td></td><td>Logical data processing</td></tr><tr><td>6:6</td><td>1x4</td><td></td><td>Branch and change instruction set (ARM vs. Thumb)</td></tr></tbody></table>

<div class="figure-caption" id="fig-d-8">

FIGURE D.8 Instruction formats for the 16-bit instructions of microMIPS64, RV64GC, and Thumb-2.** For instructions with a destination and two sources, but only two register fields, the instruction uses one of the registers as both source and destination. Note that the extended opcode field (or function field) and immediate field sometimes overlap or are identical. For RV64GC and microMIPS64, all the formats are shown; for Thumb-2, the Miscellaneous format includes 22 instructions with 12 slightly different formats; we use the extended opcode field, but a few of these instructions have immediate or register fields.

</div>

| Data transfer(instruction formats) | R-I | R-I | R-I, R-R | R-I | R-I, R-R |
| --- | --- | --- | --- | --- | --- |
| Instruction name | ARMv8 | MIPS64 | Power | RV64G | SPARC |
| Load byte signed/unsigned. | LDR_B | LB_ | LBZ;EXTSB | LB_ | LD_B |
| Load halfword signed, unsigned | LDR_H | LH_ | LHA/LHZ | LH_ | LD_H |
| Load word | LDRSW/LDR | LW_ | LW_ | LW_ | LD_W |
| Load double | LDRX | LD | LD | LD | LDD |
| Load float register SP/DP | LD | L_C1 | LF_ | FL_ | LD_F |
| Store byte | STB | SB | STB | SB | STB |
| Store half word | STW | SH | STH | STH | STH |
| Store word | STL | SW | STW | SW | ST |
| Store double word | STX | SD | SD | SD | STD |
| Store float SP/DP | ST_ | S_C1 | STF | FS_ | ST_F |
| Load reserved | LDEXB, LDEXHLDEW, LDEXD | LL, LLD | lwarx, ldarx, | LR | |
| Store conditional | STEXB, STEXH, STEXW, STEXD | SC,SCD | stwcx, stdcx | SC | |
| Read/write spec. register | MF_, MT_ | MF, MT | M_SPR, | csrr_,csrr_i, | RD__, WR_ |
| Move integer to FP register | ITOFS | MFC1/DMFC1 | STW; LDFS | STW; FLDWX | ST; LDF |
| Move FP to integer register | FTTOIS | MTC1/DMTC1 | STFS; LW | FSTWX; LDW | STF; LD |
| Synchronize data,instruction stream | DSB, ISB | SYNC,SYNCI | SYNC,ISYNC | FenceFence. i | MEMBARFLUSH |
| Atomic operations | LDWAT, LDDATSTWAT, STDAT | LLWP,LLDP,SCWP,SCDP | | AMOSWAP.W/D,AMOADD.W/D,AMOAND.W/D,AMOXOR.W/D,AMOOR.W/D,AMOMIN_.W/D,AMOMAX_.W/D | CASA, SWAP,LDSTUB |
| Arithmetic/ logical (instruction formats) | R-R, R-I | R-R, R-I | R-R, R-I | R-R, R-I | R-R, R-I |
| Instruction name | ARM v8 | MIPS64 | Power v3 | RISC-V | SPARC v.9 |
| Add word, immediate | ADD, ADDI | ADDU, ADDUI, | AND, ANDI | ADDW, ADDWI | ADD |
| Add double word | ADDX | DADDU, DADDUI | AND, ANDI | AND, ANDI | ADD |
| Subtract | SUB, SUBI | SUB, SUBI | SUBF | SUBW, SUBWI | SUB |
| Subtract double word | SUBX | DSUBU, DSUBUI | SUBF | SUB, SUBI | SUB |
| Multiply | MUL, SUMUL | MUL, MULU, DMUL, DMULU | MULLW, MULLI | MUL, MULU, MULW, MULWU | MULX |
| Divide | MULX, SMULX | DIV, DIVU, DDIV, DDIVU | DIVW | DIV, DIVU, DIVW, DIVWU | DIVX |
| Remainder | | MOD, MODU DMOD, DMODU | MODSW, MODUW | REM, REMU, REMW, REMWU | |
| And | AND, ANDI | AND, ANDI | AND, ANDI | AND, ANDI | AND |
| Or | OR, ORI | OR, ORI | OR, ORI | OR, ORI | OR |
| Xor | XOR, XORI | XOR, XORI | XOR, XORI | XOR, XORI | XOR |
| Load bits 31..16 | MOV | LUI | ADDIS | ADDIS | SETHI (BFMT.) |
| Load upper bits of PC | ADR | ADDIUPC | ADDPCIS | AUIPC | |
| Shift left logical, double word and word versions, immediate and variable | LSL | SLLV, SLL | RLWINM | SLL, SLLI, SLLW, SLLWI | SLL |
| Shift right logical, double word and word verion, immediate and variables | RSL | SRLV, SRL | RLWINM 32 - i | SRL, SRLI, SRLW, SRLWI | SRL |
| Shift right arithmetic, double word and word versions, immediate and variable | RSA | SRAV, SRA | SRAW | SRA, SRAI, SRAW, SRAWI | SRA |
| Compare | CMP | SLT/U, SLTI/U | CMP (I) CLR | SLT/U,SLTI/U | SUBcc r0,... |
| Instruction name | ARMv8 | MIPS64 | PowerPC | RISC-V | SPARCv.9 |
| Branch on integer compare | B.cond, CBZ, CBNZ | BEQ, BNE, B_Z (&lt;,>,&lt;=, >=)OR S***; BEZ | BC | BEQ, BNE, BLT, BGE, BLTU, BGEU | BR_Z, BPcc(&lt;, >,&lt;=, >=, =,not=) |
| Branch on floating-point compare | B.cond | BC1T,BC1F | BC | BEZ, BNZ | FBPfcc (&lt;,>,&lt;=,>=, =,...) |
| Jump, jump register | B, BR | J, JR | B, BCLR, BCCTR | JAL, JALR (with x0) | BA, JMPL r0,... |
| Call, call register | BL, BLR | JAL, JALR | BL, BLA, BCLRL, BCCTRL | JAL, JALR | CALL, JMPL |
| Trap | SVC, HVC, SMC | BREAK | TW, TWI | ECALL | Ticc, SIR |
| Return from interrupt | ERET | JR; ERET | RFI | EBREAK | DONE, RETRY, RETURN |

<div class="figure-caption" id="fig-d-9">

FIGURE D.9 Desktop RISC data transfer instructions equivalent to RV64G core. A sequence of instructions to synthesize a RV64G instruction is shown separated by semicolons. The MIPS and Power instructions for atomic operations load and conditionally store a pair of registers and can be used to implement the RV64G atomic operations with at most one intervening ALU instruction. The SPARC instructions: compare-and-swap, swap, LDSTUB provide atomic updates to a memory location and can be used to build the RV64G instructions. The Power3 instructions provide all the functionality, as the RV64G instructions, depending on a function field.

</div>

| | ARMv8 | MIPS64 | PowerPC | RISC-V | SPARCv.9 |
| --- | --- | --- | --- | --- | --- |
| Number of condition code bits (integer and FP) | 16 (8 + the inverse) | none | 8 4 both | none | 2 4integer, 4 2 FP |
| Basic compare instructions (integer and FP) | 1 integer; 1 FP | 1 integer, 1 FP | 4 integer, 2 FP | 2 integer; 3 FP | 1 FP |
| Basic branch instructions (integer and FP) | 1 | 2 integer, 1 FP | 1 both | 4 integer (used for FP as well) | 3 integer, 1 FP |
| Compare register with register/ constant and branch | - | =, not= | - | =, not =, >=, &lt; | - |
| Compare register to zero and branch | - | =, not=, &lt;, &lt;=,>, >= | - | =, not=, &lt;, &lt;=,>, >= | =, not=, &lt;,&lt;=, >, >= |
| Floating point (instruc-tion formats) | R-R | R-R | R-R | R-R | R-R |
| Instruction name | ARMv8 | MIPS64 | PowerPC | RISC-V | SPARC v.9 |
| Add single, double | FADD | ADD.* | FADD* | FADD.* | FADD* |
| Subtract single, double | FSUB | SUB.* | FSUB* | FSUB.* | FSUB* |
| Multiply single, double | FMUL | MUL.* | FMUL* | FMUL.* | FMUL* |
| Divide single, double | FDIV | DIV.* | FDIV* | FDIV.* | FDIV* |
| Square root single, double | FSQRT | SQRT.* | FSQRT* | FSQRT.* | FSQRT* |
| Multiply add; Negative multiply add: single, double | FMADD, FNMADD | MADD.*, NMAD.* | FMADD*, FNMADD* | FMADD.*, FNMADD.* | |
| Multiply subtract single, double, Negative multiply subtract: single, double | FMSUB, FNMSUB | MSUB.*, NMSUB.* | FMSUB*, FNMSUB* | FMSUB.*, FNMSUB.* | |
| Copy sign or negative sign double or single to another FP register | FMOV, FNEG | FMOV.*, FNEG.* | FMOV*, FNEG* | FSGNJ.*, FSGNJN.* | FMOV*, FNEG* |
| Replace sign bit with XOR of sign bits single double | FABS | FABS.* | FABS* | FSGNJX.* | FABS* |
| Maximum or minimum single, double | FMAX, FMIN | MAX.*, MIN.* | | FMAX.*, FMIN.* | |
| Classify floating point value single double | | CLASS.* | | FCLASS.* | |
| Compare | FCMP | CMP.* | FCMP* | FCMP.* | FCMP* |
| Convert between FP single or double and FP single or double, OR integer single or double, signed and unsigned with rounding | FCVT | CVT, CEIL, FLOOR | | FCVT | F*TO* |

<div class="figure-caption" id="fig-d-12">

FIGURE D.12 Summary of five desktop RISC approaches to conditional branches. Integer compare on SPARC is synthesized with an arithmetic instruction that sets the condition codes using r0 as the destination.

</div>

**FIGURE D.13 Desktop RISC floating-point instructions equivalent to RV64G ISA with an empty entry meaning that the instruction is unavailable.** ARMv8 uses the same assembly mnemonic for single and double precision; the register designator indicates the precision. “∗” is used as an abbreviation for S or D. For floating point compares all conditions: equal, not equal, less than, and less then or equal are provided. Moves operate in both directions from/to integer registers. Classify sets a register based on whether the floating point quantity is plus or minus infinity, denorm, +/ – 0, etc.). The sign-injection instructions take two operands, but are primarily used to form floating point move, negate, and absolute value, which are separate instructions in the other ISAs.

giving Power eight extra 4-bit registers. Any of these eight condition codes can be the target of a compare instruction, and any can be the source of a conditional branch. The integer instructions have an option bit that behaves as if the integer is followed by a compare to zero that sets the first condition “register.” Power also lets the second “register” be optionally set by floating-point instructions. PowerPC provides logical operations among these eight 4-bit condition code registers (CRAND, CROR, CRXOR, CRNAND, CRNOR, CREQV), allowing more complex conditions to be tested by a single branch. Finally, Power includes a set of branch count registers that are automatically decremented when tested, and can be used in a branch condition. There are also special instructions for moving from/to the condition register.

RISC-V and MIPS are most similar. RISC-V uses a compare and branch with a full set of arithmetic comparisons. MIPS also uses compare and branch, but the comparisons are limited to equality and tests against zero. This limited set of conditions simplifies the branch determination (since an ALU operation is not required to test the condition), at the cost of sometimes requiring the use of a set-on-less-than instruction (SLT, SLTI, SLTU, SLTIU), which compares two operands and then set the destination register to 1 if less and to 0 otherwise. Figure D.12 provides additional details on conditional branch. RISC-V floating point comparisons sets an integer register to 0 or 1, and then use conditional branches on that content. MIPS also uses separate floating point compare, which sets a floating-point register to 0 or 1, which is then tested by a floating-point conditional branch.

ARM is similar to SPARC, in that it provides four traditional condition codes that are optionally set. CMP subtracts one operand from the other and the difference sets the condition codes. Compare negative (CMN) adds one operand to the other, and the sum sets the condition codes. TST performs logical AND on the two operands to set all condition codes but overflow, while TEQ uses exclusive OR to set the first three condition codes. Like SPARC, the conditional version of the ARM branch instruction tests condition codes to determine all possible unsigned and signed relations. ARMv8 added both bit-test instructions and also compare and branch against zero. Floating point compares on ARM, set the integer condition codes, which are used by the B.cond instruction.

As Figure D.13 shows the floating-point support is similar on all five architectures.

## RV64GC Core 16-bit Instructions

Figures D.14 through D.17 summarize the data transfer, ALU, and control instructions for our three embedded processors: microMIPS64, RV64GC, and Thumb-2. Since these architectures are all based on 32-bit or 64-bit versions of the full architecture, we focus our attention on the functionality implemented by the 16-bit instructions. Since floating-point is optional, we do not include it.

## Instructions: Common Extensions beyond RV64G

Figures D.15 through D.18 list instructions not found in Figures D.9 through D.13 in the same four categories (data transfer, ALU, and control). The only significant floating-point extension is the reciprocal instruction, which both MIPS64 and Power support. Instructions are put in these lists if they appear in more than one of the standard architectures. Recall that Figure D.3 on page 6 showed the address modes supported by the various instruction sets. All three processors provide more address modes than provided by RV64G. The loads and stores using these additional address modes are not shown in Figure D.17, but are effectively additional data transfer instructions. This means that ARM has 64 additional load and store instructions, while Power3 has 12, and MIPS64 and SPARVv9 each have 4.

| Instruction name | microMIPS64 rs1;rs2/dst; o set | RV64GC rs1;rs2/dst; o set | Thumb-2 rs1;rs2/dst; o set |
| --- | --- | --- | --- |
| Load word | 8;8;4 | 8;8;5 | 8;8;5 |
| Load double word | | 8;8;5 | |
| Load word with stack pointer as base register | 1;32;5 | 1;32;6 | 1;3;8 |
| Load double word with stack pointer as base register | | 1;32;6 | |
| Store word | 8;8;4 | 8;8;5 | 8;8;5 |
| Store double word | | 8;8;5 | |
| Store word with stack pointer as base register | 1;32;5 | 1;32;6 | 1;3;8 |
| Store double with stack pointer as base register | | 1;32;6 | |

<div class="figure-caption" id="fig-d-14">

FIGURE D.14 Embedded RISC data transfer instructions equivalent to RV64GC 16-bit ISA; a blank indicates that the instruction is not a 16-bit instruction.** Rather than show the instruction name, where appropriate, we show the number of registers that can be the base register for the address calculation, followed by the number of registers that can be the destination for a load or the source for a store, and finally, the size of the immediate used for address calculation. For example: 8; 8; 5 for a load means that there are 8 possible base registers, 8 possible destination registers for the load, and a 5-bit offset for the address calculation. For a store, 8; 8; 5, specifies that the source of the value to store comes from one of 8 registers. Remember that Thumb-2 also has 32-bit instructions (although not the full ARMv8 set) and that RV64GC and microMIPS64 have the full set of 32-bit instructions in RV64I or MIPS64.

</div>

| Instruction Name/Function | microMIPS64 | RV64GC | Thumb-2 |
| --- | --- | --- | --- |
| Load immediate | 8;7 | 32;6 | 8;8 |
| Load upper immediate | | 32;6 | |
| add immediate | 32;4 | 32;6 | 8;8;3 |
| add immediate word (32 bits) &amp; sign extend | | 32;6 | |
| add immediate to stack pointer | 1;9 | 1;6(adds 4x imm.) | 1;7 |
| add immediate to stack pointer store in reg. | 1;8;6 | 1;8;6(adds 4x imm.) | |
| shift left/right logical | 8;8;3 (shift amt.) | 8;6(shift amt.) | 8;8;5 (shift amt.) |
| shift right arithmetic | | 8;6(shift amt.) | 8;8;5 (shift amt.) |
| AND immediate | 8;8;4 | 8;6 | 8;8 |
| move | 32;32 | 32;32 | 16;16 |
| add | 8;8;8 | 32;32 | 8;8;816;16 |
| AND, OR, XOR | 8;8 | 8;8 | 8;8 |
| subtract | 8;8;8 | 8;8 | 8;8;8 |
| add word, subtract word (32 bits) &amp; sign extend | | 8;8 | |

<div class="figure-caption" id="fig-d-15">

FIGURE D.15 ALU instructions provided in RV64GC and the equivalents, if any, in the 16-bit instructions of microMIPS64 or Thumb-2.** An entry shows the number of register sources/destinations, followed by the size of the immediate field, if it exists for that instruction. The add-to-stack pointer with scaled immediate instructions are used for adjusting the stack pointer and creating a pointer to a location on the stack. In Thumb, the add has two forms one with three operands from the 8-register subset (Lo) and one with two operands but any of 16-registers.

</div>

| | microMIPS64 | RV64GC | Thumb-2 |
| --- | --- | --- | --- |
| Unconditional branch | 10-bit offset | 11-bit offset | 11-bit offset |
| Unconditional branch and link | | 11-bit offset | 11-bit offset |
| Unconditional branch to register w/wo link | any of 32 registers | any of 32 registers | |
| Compare register to zero (=/!=) and branch | 8 registers; 7-bit offset | 8 registers; 8-bit offset | no: but see caption |

<div class="figure-caption" id="fig-d-16">

FIGURE D.16 Summary of three embedded RISC approaches to conditional branches. A blank indicates that the instruction does not exist. Thumb-2 uses 4 condition code bits; it provides a conditional branch that tests the 4-bit condition code and has a branch offset of 8 bits.

</div>

| Function | Definition | ARMv8 | MIPS64 | PowerPC | SPARC v.9 |
| --- | --- | --- | --- | --- | --- |
| Load/store multiple registers | Loads or stores 2 or more registers | Load pair, store pair | | Load store multiple (&lt;=31 registers), | |
| Cache manipulation and prefetch | Modifies status of a cache line or does a prefetch | Prefetch | CACHE, PREFETCH | Prefetch | Prefetch |

<div class="figure-caption" id="fig-d-17">

FIGURE D.17 Data transfer instructions not found in RISC-V core but found in two or more of the five desktop architectures. SPARC requires memory accesses to be aligned, while the other architectures support unaligned access, albeit, often with major performance penalties. The other architectures do not require alignment, but may use slow mechanisms to handle unaligned accesses. MIPS provides a set of instructions to handle misaligned accesses: LDL and LDR (load double left and load double right instructions) work as a pair to load a misaligned word; the corresponding store instructions perform the inverse. The Prefetch instruction causes a cache prefetch, while CACHE provides limited user control over the cache state.

</div>

| Name | Definition | ARMv8 | MIPS64 | PowerPC | SPARC v.9 |
| --- | --- | --- | --- | --- | --- |
| Delayed branches | Delayed branches with/without cancellation | | BEQ, BNE, BGTZ, BLEZ, BCxEQZ, BCxNEZ | | BPcc, A, FPBcc, A |
| Conditional trap | Traps if a condition is true | | TEQ, TNE, TGE, TLT, TGEU, TLTU | TW, TD, TWI, TDI | Tcc |

<div class="figure-caption" id="fig-d-18">

FIGURE D.18 Control instructions not found in RV64G core but found in two or more of the other architectures. MIPS64 Release 6 has nondelayed and normal delayed branches, while SPARC v.9 has delayed branches with cancellation based on the static prediction.

</div>

To accelerate branches, modern processors use dynamic branch prediction. Many of these architectures in earlier versions supported delayed branches, although they have been dropped or largely eliminated in later versions of the architecture, typically by offering a nondelayed version, as the preferred conditional branch. The SPARC “annulling” branch is an optimized form of delayed branch that executes the instruction in the delay slot only if the branch is taken; otherwise, the instruction is annulled. This means the instruction at the target of the branch can safely be copied into the delay slot since it will only be executed if the branch is taken. The restrictions are that the target is not another branch and that the target is known at compile time. (SPARC also offers a nondelayed jump because an unconditional branch with the annul bit set does not execute the following instruction.).

In contrast to the differences among the full ISAs, the 16-bit subsets of the three embedded ISAs have essentially no significant differences other than those described in the earlier figures (e.g., size of immediate fields, uses of SP or other registers, etc.).

Now that we have covered the similarities, we will focus on the unique features of each architecture. We first cover the desktop/server RISCs, ordering them by length of description of the unique features from shortest to longest, and then the embedded RISCs.

## Instructions Unique to MIPS64 R6

MIPS has gone through six generations of instruction sets. Generations 1–4 mostly added instructions. Release 6 eliminated many older instructions but also provided support for nondelayed branches and misaligned data access. Figure D.19 summarizes the unique instructions in MIPS64 R6.

## Instructions Unique to SPARC v.9

Several features are unique to SPARC. We review the major figures and then summarize those and small differences in a figure.

## Register Windows

The primary unique feature of **SPARC** is register windows, an optimization for reducing register traffic on procedure calls. Several banks of registers are used, with a new one allocated on each procedure call. Although this could limit the depth of procedure calls, the limitation is avoided by operating the banks as a circular buffer. The knee of the cost-performance curve seems to be six to eight banks; programs with deeper call stacks, would need to save and restore the registers to memory.

| Instruction class | Instruction name(s) | Function |
| --- | --- | --- |
| ALU | Byte align | Take a pair of registers and extract a word or double word of bytes. Used to implement unaligned byte copies. |
| | Align Immediate to PC | Adds the upper 16 bits of the PC to an immediate shifted left 16 bits and puts the result in a register; Used to get a PC-relative address. |
| | Bit swap | Reverses the bits in each byte of a register. |
| | No-op and link | Puts the value of PC+8 into a register |
| | Logical NOR | Computes the NOR of 2 registers |
| Control transfer | Branch and Link conditional | Compares a register to 0 and does branch if condition is true; places the return address in the link register. |
| | Jump indexed, Jump and link indexed | Adds an offset and register to get new PC, w/wo link address |

<div class="figure-caption" id="fig-d-19">

FIGURE D.19 Additional instructions provided MIPS64 R6. In addition, there are several instructions for supporting virtual machines, most are privileged.

</div>

**SPARC** can have between 2 and 32 windows, typically using 8 registers each for the globals, locals, incoming parameters, and outgoing parameters. (Given that each window has 16 unique registers, an implementation of SPARC can have as few as 40 physical registers and as many as 520, although most have 128 to 136, so far.) Rather than tie window changes with call and return instructions, **SPARC** has the separate instructions SAVE and RESTORE. SAVE is used to “save” the caller’s window by pointing to the next window of registers in addition to performing an add instruction. The trick is that the source registers are from the caller’s window of the addition operation, while the destination register is in the callee’s window. SPARC compilers typically use this instruction for changing the stack pointer to allocate local variables in a new stack frame. RESTORE is the inverse of SAVE, bringing back the caller’s window while acting as an add instruction, with the source registers from the callee’s window and the destination register in the caller’s window. This automatically deallocates the stack frame. Compilers can also make use of it for generating the callee’s final return value.

The danger of register windows is that the larger number of registers could slow down the clock rate. This was not the case for early implementations. The SPARC architecture (with register windows) and the MIPS R2000 architecture (without) have been built in several technologies since 1987. For several generations the SPARC clock rate has not been slower than the MIPS clock rate for implementations in similar technologies, probably because cache access times dominate register access times in these implementations. With the advent of multiple issue, which requires many more register ports, as well as register renaming or reorder buffers, register windows posed a larger penalty. Register windows were a feature of the original Berkeley RISC designs, and their inclusion in SPARC was inspired by those designs. Tensilica is the only other major architecture in use today employs them, and they were not included in the RISC-V ISA.

## Fast Traps

SPARCv9 includes support to make traps fast. It expands the single level of traps to at least four levels, allowing the window overflow and underflow trap handlers to be interrupted. The extra levels mean the handler does not need to check for page faults or misaligned stack pointers explicitly in the code, thereby making the handler faster. Two new instructions were added to return from this multilevel handler: RETRY (which retries the interrupted instruction) and DONE (which does not). To support user-level traps, the instruction RETURN will return from the trap in nonprivileged mode.

## Support for LISP and Smalltalk

The primary remaining arithmetic feature is tagged addition and subtraction. The designers of SPARC spent some time thinking about languages like LISP and Smalltalk, and this influenced some of the features of SPARC already discussed: register windows, conditional trap instructions, calls with 32-bit instruction addresses, and multi-word arithmetic (see Taylor et al. [1986] and Ungar et al. [1984]). A small amount of support is offered for tagged data types with operations for addition, subtraction, and hence comparison. The two least-significant bits indicate whether the operand is an integer (coded as 00), so TADDcc and TSUBcc set the overflow bit if either operand is not tagged as an integer or if the result is too large. A subsequent conditional branch or trap instruction can decide what to do. (If the operands are not integers, software recovers the operands, checks the types of the operands, and invokes the correct operation based on those types.) It turns out that the misaligned memory access trap can also be put to use for tagged data, since loading from a pointer with the wrong tag can be an invalid access. Figure D.20 shows both types of tag support.

Figure D.21 summarizes the additional instructions mentioned above as well as several others.

## Instructions Unique to ARM

Earlier versions of the ARM architecture (ARM v6 and v7) had a number of unusual features including conditional execution of all instructions, and making the PC a general purpose register. These features were eliminated with the arrival of ARMv8 (in both the 32-bit and 64-bit ISA). What remains, however, is much of the complexity, at least in terms of the size of the instruction set. As Figure D.3 on page 6 shows, ARM has the most addressing modes, including all those listed in the table; remember that these addressing modes add dozens of load/store instructions compared to RVG, even though they are not listed in the table that follows. As Figure D.6 on page D-8 shows, ARMv8 also has by far the largest number of different instruction formats, which reflects a variety of instructions, as well as the different addressing modes, some of which are applicable to some loads and stores but not others.

![](/figures/en/appCD/page_1048_image_6.svg)

<div class="figure-caption" id="fig-d-20">

FIGURE D.20 SPARC uses the two least significant bits to encode different data types for the tagged arithmetic instructions. (a) Integer arithmetic, which takes a single cycle as long as the operands and the result are integers. (b) The misaligned trap can be used to catch invalid memory accesses, such as trying to use an integer as a pointer. For languages with paired data like LISP, an offset of –3 can be used to access the even word of a pair (CAR) and +1 can be used for the odd word of a pair (CDR).

</div>

Most ARMv8 ALU instructions allow the second operand to be shifted before the operation is completed. This extends the range of immediates, but operand shifting is not limited to immediates. The shift options are shift left logical, shift right logical, shift right arithmetic, and rotate right. In addition, as in Power3, most ALU instructions can optionally set the condition flags. Figure D.22 includes the additional instructions, but does not enumerate all the varieties (such as optional setting of the condition flags); see the caption for more detail. While conditional execution of all instructions was eliminated, ARMv8 provides a number of conditional instructions beyond the conditional move and conditional set, mentioned earlier.

## Instructions Unique to Power3

Power3 is the result of several generations of IBM commercial RISC machines— IBM RT/PC, IBM Power1, and IBM Power2, and the PowerPC development, undertaken primarily by IBM and Motorola. First, we describe branch registers and the support for loop branches. Figure D.23 then lists the other instructions provided only in Power3.

## Branch Registers: Link and Counter

Rather than dedicate one of the 32 general-purpose registers to save the return address on procedure call, Power3 puts the address into a special register called the link register. Since many procedures will return without calling another procedure, link doesn’t always have to be saved away. Making the return address a special register makes the return jump faster since the hardware need not go through the register read pipeline stage for return jumps.

<table><tbody><tr><td>Instruction class</td><td>Instruction name(s)</td><td>Function</td></tr><tr><td rowspan="2">Data transfer</td><td>SAVE, RESTORE</td><td>Save or restore a register window</td></tr><tr><td>Nonfaulting load</td><td>Version of load instructions that do not generate faults on address exceptions; allows speculation for loads.</td></tr><tr><td>ALU</td><td>Tagged add, Tagged subtract, with and without trap</td><td>Perform a tagged add/subtract, set condition codes, optionally trap.</td></tr><tr><td>Control transfer</td><td>Retry, Return, and Done</td><td>To provide handling for traps.</td></tr><tr><td>Floating Point Instructions</td><td>FMOVcc</td><td>Conditional move between FP registers based on integer or FP condition codes.</td></tr><tr><td>Data transfer</td><td>Load/Store Nontemporal pair</td><td>Loads/store pair of registers with an indication not to cache the data. Base + scaled offset addressing mode only.</td></tr><tr><td rowspan="14">ALU</td><td>Add Extended word/double word</td><td>Add 2 registers to the left shifting the after second register operand and extending it.</td></tr><tr><td>Add with shift; add immediate with shift</td><td>Adds with shift of the second operand.</td></tr><tr><td>Address of page</td><td>Computes the address of a page based on PC (similar to ADDUIPC, which is the same as ADR in ARMv8)</td></tr><tr><td>AND, OR, XOR, XOR NOT shifted register</td><td>Logical operation on a register and a shifted register.</td></tr><tr><td>Bit field clear shifted</td><td>Shift operand, invert, and AND with another operand</td></tr><tr><td>Conditional compare, immediate, negative, negative immediate</td><td>If condition true, then set condition flags to compare result, otherwise leave condition flags untouched.</td></tr><tr><td>Conditional increment, invert, negate</td><td>If condition then set destination to increment/invert/negate of source register</td></tr><tr><td>CRC</td><td>Computes a CRC checksum: byte, word, halfword, double</td></tr><tr><td>Multiply add, subtract</td><td>Integer multiply-add or multiply-subtract</td></tr><tr><td>Multiply negate</td><td>Negate the product of two integers; word &amp; double word</td></tr><tr><td>Move immediate or inverse</td><td>Repce 16-bits in a register withla immediate, possibly shifted</td></tr><tr><td>Reverse bit order</td><td>Reverses the order of bits in a register</td></tr><tr><td>Signed bit field move</td><td>Move a signed bit field; sign extend to left; zero extend to right</td></tr><tr><td>Unsigned divide, multiple, multiply negate, multiply-add, multiply-sub</td><td>Unsigned versions of the basic instructions</td></tr><tr><td rowspan="2">Control transfer</td><td>CBNZ, CBZ</td><td>Compare branch =/!= 0, indicating this is not a call or return.</td></tr><tr><td>TBNZ, TBZ</td><td>Tests bit in a register =/!= 0, and branch.</td></tr></tbody></table>

<div class="figure-caption" id="fig-d-21">

FIGURE D.21 Additional instructions provided in SPARCv9. Although register windows are by far the most significant distinction, they do not require many instructions!

</div>

In a similar vein, Power3 has a count register to be used in for loops where the program iterates for a fixed number of times. By using a special register the branch hardware can determine quickly whether a branch based on the count register is likely to branch, since the value of the register is known early in the execution cycle. Tests of the value of the count register in a branch instruction will automatically decrement the count register.

Given that the count register and link register are already located with the hardware that controls branches, and that one of the problems in branch prediction is getting the target address early in the pipeline (see [Appendix C](../appC/index.md)), the Power architects decided to make a second use of these registers. Either register can hold a target address of a conditional branch. Thus, PowerPC supplements its basic conditional branch with two instructions that get the target address from these registers (BCLR, BCCTR). Figure D.23 shows the several dozen instructions that have been added; note that there is an extensive facility for decimal floating point, as well.

<table><tbody><tr><td>Instruction class</td><td>Instruction name(s)</td><td>Function</td></tr><tr><td rowspan=3>Data transfer</td><td>LHBRX, LWBRX, LDBRX</td><td>Loads a halfword/word/double word but reverses the byte order.</td></tr><tr><td>SHBRX, SWBRX, SDBRX</td><td>Stores a halfword/word/double word but reverses the byte order</td></tr><tr><td>LDQ, STQ</td><td>Load/store quadword to a register pair.</td></tr><tr><td rowspan=10>ALU</td><td>DRAN</td><td>Generate a random number in a register</td></tr><tr><td>CMPBCMPRB</td><td>Compares the individual bytes in a register and sets another register byte by byte. Compares a byte (x) against two other bytes (y and z) and sets a condition to indicate if the value of y&lt;=x&lt;=z.</td></tr><tr><td>CRAND, CRNAND, CROR, CRNOR, CRXOR, CREQV, CORC, CRANDC</td><td>Logical operations on the condition register.</td></tr><tr><td>ZCMPEQB</td><td>Compares a byte (x) against the eight bytes in another register and sets a condition to indicate if x = any of the 8 bytes</td></tr><tr><td>EXTSWSL</td><td>Sign extend word and shift left</td></tr><tr><td>POPCNTB, POPCNTW, POPCNTD</td><td>Count number of 1s in each byte and place total in another byte. Count number of 1s in each word and place total in another word. Count number of 1s in a double word.</td></tr><tr><td>PRTYD, PRTYW</td><td>Compute byte parity of the bytes in a word or double word.</td></tr><tr><td>BPERMD</td><td>Permutes the bits in a double word, producing a permuted byte.</td></tr><tr><td></td><td></td></tr><tr><td>CDTBCD, CDCBCD,ADDGCS</td><td>Instructions to convert from/to binary coded decimal (BCD) or operate on two BCD values</td></tr><tr><td rowspan=4>Control transfer</td><td>BA, BCA</td><td>Branches to an absolute address, conditionally &amp; unconditionally</td></tr><tr><td>BCCTR, BCCTRL</td><td>Conditional branch to address in the count register, w/o linking</td></tr><tr><td>BCTSAR, BCTARL</td><td>Conditional branch to address in the Branch Target Address register, w/o linking</td></tr><tr><td>CLRBHRB, MFBHRBE</td><td>Manipulate the branch history rolling buffer.</td></tr><tr><td>Floating Point Instructions</td><td>FRSQRTE</td><td>Computes an estimate of reciprocal of the square root,</td></tr><tr><td></td><td>FTDIV, FTSQRT</td><td>Tests for divide by zero or square of negative number</td></tr><tr><td></td><td>FSEL</td><td>Test register against zero and select one of two operands to move</td></tr><tr><td></td><td>Decimal floating point operations</td><td>A series of 48 instructions to support decimal floating point.</td></tr></tbody></table>

<div class="figure-caption" id="fig-d-23">

FIGURE D.23 Additional instructions provided in Power 3. Rotate instructions have two forms: one that sets a condition register and one that does not. There are a set of string instructions that load up to 32 bytes from an arbitrary address to a set of registers. These instructions will be phased out in future implementations, and hence we just mention them here.

</div>

## Instructions: Multimedia Extensions of the Desktop/ Server RISCs

Support for multimedia and graphics operations developed in several phases, beginning in 1996 with Intel MMX, MIPS MDMX, and SPARC VIS. These extensions allowed a register to be treated as multiple independent small integers (8 or 16 bits long) with arithmetic and logical operations done in parallel on all the items in a register. These initial SIMD extensions, sometimes called packed SIMD, were further developed after 2000 by widening the registers, partially or totally separating them from the general purpose or floating point registers, and by adding support for parallel floating point operations. RISC-V has reserved an extension for such packed SIMD instructions, but the designers have opted to focus on a true vector extension for the present. The vector extension RV64V is a vector architecture, and a true vector instruction set is considerably more general, and can typically perform the operations handled by the SIMD extensions using vector operations.

Figure D.24 shows the basic structure of the SIMD extensions in ARM, MIPS, Power, and SPARC. Note the difference in how the SIMD “vector registers” are structured: repurposing the floating point, extending the floating point, or adding additional registers. Other key differences include support for FP as well as integers, support for 128-bit integers, and provisions for immediate fields as operands in integer and logical operations. Standard load and store instructions are used for moving data from the SIMD registers to memory with special extensions to handle moving less than a full SIMD register. SPARC VIS, which was one of the earliest ISA extensions for graphics, is much more limited: only add, subtract, and multiply

| | ARMv8 | MIPS64 R6 | Power v3.0 | SPARCv9 |
| --- | --- | --- | --- | --- |
| Name of ISA extension | Advanced SIMD | MIPS64 SIMD Architecture | Vector Facility | VIS |
| Date of Current Version | 2011 | 2012 | 2015 | 1995 |
| Vector registers: # x size | 32 x 128 bits | 32 x 128 bits | 32 x 128 bits | 32 x 64 bits |
| Use GP/FP registers or independent set | extend FP registers doubling width | extend FP registers doubling width | Independent | Same as FP registers |
| Integer data sizes | 8, 16, 32, 64 | 8, 16, 32, 64 | 8, 16, 32, 64, 128 | 8, 16, 32 |
| FP data sizes | 32, 64 | 32, 64 | 32 | |
| Immediates for integer and logical operations | | 5 bits arithmetic 8 bits logical | | |

<div class="figure-caption" id="fig-d-24">

FIGURE D.24 Structure of the SIMD extensions intended for multimedia support.** In addition to the vector facility, the last row states whether the SIMD instruction set supports immediates (e.g, add vector immediate or AND vector immediate); the entry states the size of immediates for those ISAs that support them. Note that the fact that an immediate is present is encoded in the opcode space, and could alternatively be added to the next table as additional instructions. Power 3 has an optional Vector-Scalar Extension. The Vector-Scalar Extension defines a set of vector registers that overlap the FP and normal vector registers, eliminating the need to move data back and forth to the vector registers. It also supports double precision floating point operations.

</div>

are included, there is no FP support, and only limited instructions for bit element operations; we include it in Figure D.24 but will not be going into more detail.

Figure D.25 shows the arithmetic instructions included in these SIMD extensions; only those appearing in at least two extensions are included. MIPS SIMD includes many other instructions, as does the Power 3 Vector-Scalar extension, which we do not cover. One frequent feature not generally found in general-purpose microprocessors is saturating operations. Saturation means that when a calculation overflows the result is set to the largest positive number or most negative number, rather than a modulo calculation as in two’s complement arithmetic. Commonly found in digital signal processors (see the next subsection), these saturating operations are helpful in routines for filtering. Another common extension are instructions for accumulating values within a single register; the dot product instruction and the maximum/minimum instructions are typical examples.

In addition to the arithmetic instructions, the most common additions are logical and bitwise operations and instructions for doing version of permutations and packing elements into the SIMD registers. These additions are summarized in Figure D.26. Lastly, all three extensions support SIMD FP operations, as summarized in Figure D.27.

| Instruction category | ARM Advanced SIMD | MIPS SIMD | Power Vector Facility |
| --- | --- | --- | --- |
| Add/subtract | 16B, 8H, 4W; 2 D | 16B, 8H; 4W; 2 D | 16B, 8H, 4W, 2 D, Q |
| Saturating add/sub | 16B, 8H, 4W; 2 D | 16B, 8H; 4W; 2 D | 16B, 8H, 4W, 2 D, Q |
| Absolute value of difference | 16B, 8H, 4W; 2 D | 16B, 8H, 4W; 2 D | 16B, 8H, 4W; 2 D; Q |
| Adjacent add &amp; subtract (pairwise) | 16B, 8H, 4W | 16B, 8H, 4W | 16B, 8H, 4W; 2 D |
| Average | | 16B, 8H, 4W; 2 D | 16B, 8H, 4W; 2 D; Q |
| Dot product add, dot product subtract | 16B, 8H, 4W | 16B, 8H, 4W | 16B, 8H, 4W; 2 D |
| Divide: signed, unsigned | 16B, 8H, 4W | 16B, 8H, 4W; 2 D | 16B, 8H, 4W; 2 D; Q |
| Multiply: signed, unsigned | 16B, 8H, 4W | 16B, 8H, 4W | 16B, 8H, 4W; 2 D |
| Multiply add, multiply subtract | 16B, 8H, 4W | 16B, 8H, 4W | 16B, 8H, 4W; 2 D |
| Maximum, signed &amp; unsigned | 16B, 8H, 4W; 2 D | 16B, 8H, 4W; 2 D | 16B, 8H, 4W; 2 D; Q |
| Minimum, signed &amp; unsigned | 16B, 8H, 4W; 2 D | 16B, 8H, 4W; 2 D | 16B, 8H, 4W; 2 D; Q |
| Modulo, signed &amp; unsigned | | 16B, 8H, 4W; 2 D | 16B, 8H, 4W; 2 D; Q |
| Compare equal | 16B, 8H, 4W; 2 D | 16B, 8H, 4W; 2 D | 16B, 8H, 4W; 2 D; Q |
| Compare &lt;, &lt;=, signed, unsigned | 16B, 8H, 4W; 2 D | 16B, 8H, 4W; 2 D | 16B, 8H, 4W; 2 D; Q |
| Shift right/left, logical, arithmetic | 16B, 8H, 4W; 2 D | 16B, 8H, 4W; 2 D; Q | 16B, 8H, 4W; 2 D; Q |
| Count leading or trailing zeros | 16B, 8H, 4W; 2 D | 16B, 8H, 4W; 2 D | 16B, 8H, 4W; 2 D; Q |
| and/or/xor | Q | Q | Q |
| Bit insert &amp; extract | 16B, 8H, 4W; 2 D | 16B, 8H, 4W; 2 D | 16B, 8H, 4W; 2 D; Q |
| Population count | | 16B, 8H, 4W; 2 D | 16B, 8H, 4W; 2 D; Q |
| Interleave even/odd, left/right | | 16B, 8H, 4W; 2 D | 6B, 8H, 4W; 2 D |
| Pack even/odd | | 16B, 8H, 4W; 2 D | 6B, 8H, 4W; 2 D |
| Shuffle | | 16B, 8H, 4W; 2 D | 16B, 8H, 4W; 2 D |
| SPLAT | | 16B, 8H, 4W; 2 D | 16B, 8H, 4W; 2 D |

<div class="figure-caption" id="fig-d-25">

FIGURE D.25 Summary of arithmetic SIMD instructions. B stands for byte (8 bits), H for half word (16 bits), and W for word (32 bits), D for double word (64 bits), and Q for quad word (128 bits). Thus, 8B means an operation on 8 bytes in a single instruction. Note that some instructions—such as adjacent add/subtract, or multiply—produce results that are twice the width of the inputs (e.g. multiply on 16 bytes produces 8 halfword results). Dot product is a multiply and accumulate. The SPARC VIS instructions are aimed primarily at graphics and are structured accordingly.

</div>

FIGURE D.26 Summary of logical, bitwise, permute, and pack/unpack instructions, using the same format as the previous figure. When there is a single operand the instruction applies to the entire register; for logical operations there is no difference. Interleave puts together the elements (all even, odd, leftmost or rightmost) from two different registers to create one value; it can be used for unpacking. Pack moves the even or odd elements from two different registers to the leftmost and rightmost halves of the result. Shuffle creates a value from two registers based on a mask that selects which source for each item. SPLAT copies a value into each item in a register.

| Instruction category | ARM Advanced SIMD | MIPS SIMD | Power Vector Facility |
| --- | --- | --- | --- |
| FP add, subtract, multiply, divide | 4W,2D | 4W,2D | 4W,2D |
| FP multiply add/subtract | 4W,2D | 4W,2D | 4W,2D |
| FP maximum/minimum | 4W,2D | 4W,2D | 4W,2D |
| FP SQRT and 1/SQRT | 4W,2D | 4W,2D | 4W,2D |
| FP Compare | 4W,2D | 4W,2D | 4W,2D |
| FP Convert to/from integer | 4W,2D | 4W,2D | 4W,2D |

<div class="figure-caption" id="fig-d-27">

FIGURE D.27 Summary of floating point, using the same format as the previous figure.

</div>

## Instructions: Digital Signal-Processing Extensions of the Embedded RISCs

Both Thumb2 and microMIPS32 provide instructions for DSP (Digital Signal Processing) and multimedia operations. In Thumb2, these are part of the core instruction set; in microMIPS32, they are part of the DSP extension. These extensions, which are encoded as 32-bit instructions, are less extensive than the multimedia and graphics support provided in the SIMD/Vector extensions of MIPS64 or ARMv8 (AArch64). Like those more comprehensive extensions, the ones in Thumb2 and microMIPS32 also rely on packed SIMD, but they use the existing integer registers, with a small extension to allow a wide accumulator, and only operate on integer data. RISC-V has specified that the “P” extension will support packed integer SIMD using the floating point registers, but at the time of publication, the specification was not completed.

| Function | Thumb-2 | microMIPS32 DSP |
| --- | --- | --- |
| Add/Subtract | 4B,2H | 4B, 2Q15 |
| Add/Subtract with saturation | 4B,2H | 4B, 2Q15, Q31 |
| Add/Subtract with Exchange (exchanges halfwords in rt, then adds first halfword and subtracts second) with optional saturation | 2H | |
| Reduce by add (sum the values) | | 4B |
| Absolute value | | 2Q15, Q31 |
| Precision reduce/increase (reduces or increases the precision of a value) | | 2B, Q15, 2Q15, Q31 |
| Shifts: left, right, logical, and arithmetic, with optional saturation | | 4B, 2H |
| Multiply | 2H | 2B, 2H, 2Q15 |
| Multiply add/subtract (to GPR or accumulator register in MIPS) | 2H | 2Q15 |
| Complex multiplication step (2 multiplies and addition/subtraction) | 2H | 2Q15 |
| Multiply and accumulate (by addition or subtraction) | | Q15, Q31 |
| Replicate bits | | B, H |
| Compare: =, &lt;, &lt;=, sets condition field | | 4B, 2H |
| Pick (use condition bits to choose bytes or halfwords from two operands) | | 4B, 2H |
| Pack choosing a halfword from each operand | | H |
| Extract | | Q63 |
| Move from/to accumulator | | DW |

<div class="figure-caption" id="fig-d-28">

FIGURE D.28 Summary of two embedded RISC DSP operations, showing the data types for each operation. A blank indicates that the operation is not supported as a single instruction. Byte quantities are usually unsigned. Complex multiplication step implements multiplication of complex numbers where each component is a Q15 value. ARM uses its standard condition register, while MIPS adds a set of condition bits as part of the state in the DSP extension.

</div>

DSP operations often include linear algebra functions and operations such as convolutions; these operations produce intermediate results that will be larger than the inputs. In Thumb2, this is handled by a set of operations that produce 64-bit results using a pair of integer registers. In microMIPS32 DSP, there are 4 64- bit accumulator registers, including the Hi-Lo register, which is already exists for doing integer multiply and divide. Both architectures provide parallel arithmetic using bytes, halfwords, and words, as in the multimedia extensions in ARMv8 and MIPS64. In addition, the MIPS DSP extension handles fractional data, such data is heavily used in DSP operations. Fractional data items have a sign bit and the remaining bits are used to represent the fraction, providing a range of values from -1.0 to 0.9999 (in decimal). MIPS DSP supports two fractional data sizes Q15 and Q31 each with one sign bit and 15 or 31 bits of fraction.

Figure D.28 shows the common operations using the same notation as was used in Figure D.25. Remember that the basic 32-bit instruction set provides additional functionality, including basic arithmetic, logical, and bit manipulation.

| | IBM 360/370 | Intel 8086 | Motorola 68000 | DEC VAX |
| --- | --- | --- | --- | --- |
| Date announced | 1964/1970 | 1978 | 1980 | 1977 |
| Instruction size(s)(bits) | 16,32,48 | 8, 16, 24, 32, 40, 48 | 16, 32, 48, 64, 80 | 8, 16, 24, 32,...,432 |
| Addressing (size, model) | 24 bits, flat / 31 bits, flat | 4 + 16 bits, segmented | 24 bits, flat | 32 bits, flat |
| Data aligned? | Yes 360/No 370 | No | 16-bit aligned | No |
| Data addressing modes | 2/3 | 5 | 9 | =14 |
| Protection | Page | None | Optional | Page |
| Page size | 2 KB &amp; 4KB | - | 0.25 to 32 KB | 0.5 KB |
| I/O | Opcode | Opcode | Memory mapped | Memory mapped |
| Integer registers (size, model, number) | 16 GPR ×32 bits | 8 dedicated data × 16 bits | 8 data and 8 address × 32 bits | 15 GPR × 32 bits |
| Separate floating-point registers | 4 ×64 bits | Optional: 8 × 80 bits | Optional: 8 × 80 bits | 0 |
| Floating-point format | IBM (floating hexadecimal) | IEEE 754 single, double, extended | IEEE 754 single, double, extended | DEC |

<div class="figure-caption" id="fig-d-29">

FIGURE D.29 Summary of four 1970s architectures. Unlike the architectures in Figure D.1, there is little agreement between these architectures in any category. (See [Section D.3](./D.3.md) for more details on the 80×86 and [Section D.4](./D.4.md) for a description of the VAX.)

</div>

## Concluding Remarks

This survey covers the addressing modes, instruction formats, and almost all the instructions found in 8 RISC architectures. Although the later sections concentrate on the differences, it would not be possible to cover 8 architectures in these few pages if there were not so many similarities. In fact, we would guess that more than 90% of the instructions executed for any of these architectures would be found in Figures D.9 through D.13. To contrast this homogeneity, Figure D.29 gives a summary for four architectures from the 1970s in a format similar to that shown in Figure D.1. (Since it would be impossible to write a single section in this style for those architectures, the next three sections cover the 80×86, VAX, and IBM 360/370.) In the history of computing, there has never been such widespread agreement on computer architecture as there has been since the RISC ideas emerged in the 1980s.
