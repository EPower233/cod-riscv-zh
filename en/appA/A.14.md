# A.14 Exercises

**A.1** [10] <§A.2> In addition to the basic laws we discussed in this section, there are two important theorems, called DeMorgan’s theorems:

$$
\overline { { \mathrm{A} + \mathrm{B} } } = \overline { { \mathrm{A} } } \cdot \overline { { \mathrm{B} } } \quad \mathrm{and} \quad \overline { { \mathrm{A} \cdot \mathrm{B} } } = \overline { { \mathrm{A} } } + \overline { { \mathrm{B} } }
$$

Prove DeMorgan’s theorems with a truth table of the form

| A | B | A | B | A + B | A · B | A · B | A + B |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 0 | 0 | 1 | 1 | 1 | 1 | 1 | 1 |
| 0 | 1 | 1 | 0 | 0 | 0 | 1 | 1 |
| 1 | 0 | 0 | 1 | 0 | 0 | 1 | 1 |
| 1 | 1 | 0 | 0 | 0 | 0 | 0 | 0 |

**A.2** [15] <§A.2> Prove that the two equations for E in the example starting on page A-7 are equivalent by using DeMorgan’s theorems and the axioms shown on page A-7.

**A.3** [10] <§A.2> Show that there are 2n entries in a truth table for a function with n inputs.

**A.4** [10] <§A.2> One logic function that is used for a variety of purposes (including within adders and to compute parity) is exclusive OR. The output of a two-input exclusive OR function is true only if exactly one of the inputs is true. Show the truth table for a two-input exclusive OR function and implement this function using AND gates, OR gates, and inverters.

**A.5** [15] <§A.2> Prove that the NOR gate is universal by showing how to build the AND, OR, and NOT functions using a two-input NOR gate.

**A.6** [15] <§A.2> Prove that the NAND gate is universal by showing how to build the AND, OR, and NOT functions using a two-input NAND gate.

**A.7** [10] <§§A.2, A.3> Construct the truth table for a four-input odd-parity function (see page A-65 for a description of parity).

**A.8** [10] <§§A.2, A.3> Implement the four-input odd-parity function with AND and OR gates using bubbled inputs and outputs.

**A.9** [10] <§§A.2, A.3> Implement the four-input odd-parity function with a PLA.

**A.10** [15] <§§A.2, A.3> Prove that a two-input multiplexor is also universal by showing how to build the NAND (or NOR) gate using a multiplexor.

**A.11** [5] <§§4.2, A.2, A.3> Assume that X consists of 3 bits, x2 x1 x0. Write four logic functions that are true if and only if

- X contains only one 0

- X contains an even number of 0s

- X when interpreted as an unsigned binary number is less than 4

- X when interpreted as a signed (two’s complement) number is negative

**A.12** [5] <§§4.2, A.2, A.3> Implement the four functions described in Exercise A.11 using a PLA.

**A.13** [5] <§§4.2, A.2, A.3> Assume that X consists of 3 bits, x2 x1 x0, and Y consists of 3 bits, y2 y1 y0. Write logic functions that are true if and only if

- $X < Y$, where $X$ and $Y$ are thought of as unsigned binary numbers

- $X < Y$, where $X$ and $Y$ are thought of as signed (two’s complement) numbers

- X = Y

Use a hierarchical approach that can be extended to larger numbers of bits. Show how can you extend it to 6-bit comparison.

**A.14** [5] <§§A.2, A.3> Implement a switching network that has two data inputs (A and B), two data outputs (C and D), and a control input (S). If S equals 1, the network is in pass-through mode, and C should equal A, and D should equal B. If S equals 0, the network is in crossing mode, and C should equal B, and D should equal A.

**A.15** [15] <§§A.2, A.3> Derive the product-of-sums representation for E shown on page A-11 starting with the sum-of-products representation. You will need to use DeMorgan’s theorems.

**A.16** [30] <§§A.2, A.3> Give an algorithm for constructing the sum-of-products representation for an arbitrary logic equation consisting of AND, OR, and NOT. The algorithm should be recursive and should not construct the truth table in the process.

**A.17** [5] <§§A.2, A.3> Show a truth table for a multiplexor (inputs A, B, and S; output C ), using don’t cares to simplify the table where possible.

**A.18** [5] <§A.3> What is the function implemented by the following Verilog modules:

```verilog
module FUNC1 (I0, I1, S, out);
input I0, I1;
input S;
output out;
out = S? I1: I0;
endmodule
module FUNC2 (out,ctl,clk,reset);
output [7:0] out;
input ctl, clk, reset;
reg [7:0] out;
always @(posedge clk)
if (reset) begin
out <= 8'b0 ;
end
else if (ctl) begin
out <= out + 1;
end
else begin
out <= out - 1;
end
endmodule
```

**A.19** [5] <§A.4> The Verilog code on page A-53 is for a D flip-flop. Show the Verilog code for a D latch.

**A.20** [10] <§§A.3, A.4> Write down a Verilog module implementation of a 2-to-4 decoder (and/or encoder).

**A.21** [10] <§§A.3, A.4> Given the following logic diagram for an accumulator, write down the Verilog module implementation of it. Assume a positive edgetriggered register and asynchronous Rst.

![](/figures/en/appA/page_881_image_2.svg)

**A.22** [20] $\textless \S \S B 3,$ A.4, A.5> Section 3.3 presents basic operation and possible implementations of multipliers. A basic unit of such implementations is a shiftand-add unit. Show a Verilog implementation for this unit. Show how can you use this unit to build a 32-bit multiplier.

**A.23** [20] $\textless \S \S B 3,$, A.4, A.5> Repeat Exercise A.22, but for an unsigned divider rather than a multiplier.

**A.24** [15] $< \$A.5 >$ The ALU supported set on less than (slt) using just the sign bit of the adder. Let’s try a set on less than operation using the values $- 7 _ { \mathrm { t e n } }and6 _ { \mathrm { t e n } ^ { * } }$ To make it simpler to follow the example, let’s limit the binary representations to 4 bits: $1 0 0 1 _ { _ { \mathrm { t w o } } }and0 1 1 0 _ { _ { \mathrm { t w o } ^ { \circ } } }$

$$
1001_{two}-0110_{two}=1001_{two}+1010_{two}=0011_{two}
$$

This result would suggest that $-7 > 6$, which is clearly wrong. Hence, we must factor in overflow in the decision. Modify the 1-bit ALU in Figure A.5.10 on page A-33 to handle $\varsigma \rceil \mathrm{t}$ correctly. Make your changes on a photocopy of this figure to save time.

**A.25** [20] &lt;§A.6&gt; A simple check for overflow during addition is to see if the CarryIn to the most significant bit is not the same as the CarryOut of the most significant bit. Prove that this check is the same as in Figure 3.2.

**A.26** [5] $< \$A.6 >$ Rewrite the equations on page A-44 for a carry-lookahead logic for a 16-bit adder using a new notation. First, use the names for the CarryIn signals of the individual bits of the adder. That is, use c4, c8, c12, … instead of C1, C2, $\mathsf { C 3 }, \dots$ In addition, let $\mathrm { P } i, j;$ mean a propagate signal for bits $i \mathrm { t o } j _ { \mathrm { z } }and\mathrm { G } i \mathrm {, } j \mathrm {; }$ mean a generate signal for bits i to j. For example, the equation

$$
\mathrm{C 2 = G 1 + ( P 1 \cdot G 0 ) + ( P 1 \cdot P 0 \cdot c 0 )}
$$

> [!NOTE] Margin note
> can be rewritten as

$$
\mathtt{c 8} = \mathrm{G} _ { 7, 4 } + ( \mathrm{P} _ { 7, 4 } \cdot \mathrm{G} _ { 3, 0 } ) + ( \mathrm{P} _ { 7, 4 } \cdot \mathrm{P} _ { 3, 0 } \cdot \mathtt{c 0} )
$$

This more general notation is useful in creating wider adders.

**A.27** [15] $< \$A.6 >$ Write the equations for the carry-lookahead logic for a 64- bit adder using the new notation from Exercise A.26 and using 16-bit adders as building blocks. Include a drawing similar to Figure A.6.3 in your solution.

**A.28** [10] <§A.6> Now calculate the relative performance of adders. Assume that hardware corresponding to any equation containing only OR or AND terms, such as the equations for pi and gi on page A-40, takes one time unit T. Equations that consist of the OR of several AND terms, such as the equations for c1, c2, c3, and c4 on page $A – 40,$ would thus take two time units, 2T. The reason is it would take T to produce the AND terms and then an additional T to produce the result of the OR. Calculate the numbers and performance ratio for 4-bit adders for both ripple carry and carry lookahead. If the terms in equations are further defined by other equations, then add the appropriate delays for those intermediate equations, and continue recursively until the actual input bits of the adder are used in an equation. Include a drawing of each adder labeled with the calculated delays and the path of the worst-case delay highlighted.

**A.29** [15] &lt;§A.6&gt; This exercise is similar to Exercise A.28, but this time calculate the relative speeds of a 16-bit adder using ripple carry only, ripple carry of 4-bit groups that use carry lookahead, and the carry-lookahead scheme on page A-39.

**A.30** [15] &lt;§A.6&gt; This exercise is similar to Exercises A.28 and A.29, but this time calculate the relative speeds of a 64-bit adder using ripple carry only, ripple carry of 4-bit groups that use carry lookahead, ripple carry of 16-bit groups that use carry lookahead, and the carry-lookahead scheme from Exercise A.27.

**A.31** [10] $< \$A.6 >$ Instead of thinking of an adder as a device that adds two numbers and then links the carries together, we can think of the adder as a hardware device that can add three inputs together (ai, bi, ci) and produce two outputs $( s, c _ { { } _ { i \; + \; 1 } } )$. When adding two numbers together, there is little we can do with this observation. When we are adding more than two operands, it is possible to reduce the cost of the carry. The idea is to form two independent sums, called $\mathsf { S } ^ { \prime }$ (sum bits) and $\mathrm { C ^ { \prime } }$ (carry bits). At the end of the process, we need to add C′ and S′ together using a normal adder. This technique of delaying carry propagation until the end of a sum of numbers is called carry save addition. The block drawing on the lower right of Figure A.14.1 (see below) shows the organization, with two levels of carry save adders connected by a single normal adder.

Calculate the delays to add four 16-bit numbers using full carry-lookahead adders versus carry save with a carry-lookahead adder forming the final sum. (The time unit T in Exercise A.28 is the same.)

![](/figures/en/appA/page_883_image_2.svg)

**A.31** [10] <§A.6> We can think of an adder as a hardware device that adds three inputs $(a_{i}, b_{i}, c_{i})$ and produces two outputs $(s, c_{i+1})$ (rather than a device that adds two numbers and links the carries together). This idea may not help much when adding just two numbers, but it can reduce carry overhead when adding more than two operands. The idea is to construct two independent sums called $S^{\prime}$ (sum) and $C^{\prime}$ (carry). At the end of the process, a regular adder must be used to add $C^{\prime}$ and $S^{\prime}$. This technique, which delays carry propagation until the final stage of addition, is called carry-save addition. Figure A.14.1 shows this structure in the lower right box diagram, where two levels of carry save adders are connected by a regular adder. For adding four 16-bit numbers, calculate the delay using both full carry lookahead adders and carry save adders with carry lookahead (used to form the final accumulated sum). (The time unit T is the same as in A.28.)

**A.32** [20] <§A.6> Perhaps the most likely case of adding many numbers at once in a computer would be when trying to multiply more quickly by using many adders to add many numbers in a single clock cycle. Compared with the multiply algorithm in Chapter 3, a carry save scheme with many adders could multiply more than 10 times faster. This exercise estimates the cost and speed of a combinational multiplier for multiplying two positive 16-bit numbers. Assume that you have 16 intermediate terms M15, M14, …, M0, called partial products, representing the multiplicand ANDed with each multiplier bit m15, m14, …, m0. The idea is to use carry save adders to reduce n operands into $2n/3$ parallel groups of three, and repeat until you get two large numbers to add together with a traditional adder. First, draw the block organization of the 16-bit carry save adder used to implement the addition of these 16 partial products, as shown on the right in Figure A.14.1. Then calculate the delay for adding these 16 numbers. Compare this time with the iterative multiplication scheme in Chapter 3, but assume only 16 iterations using a 16-bit adder with full carry lookahead whose speed was calculated in Exercise A.29.
**A.33** [10] <§A.6> There are times when we want to add a collection of numbers together. Suppose you wanted to add four 4-bit numbers (A, B, E, F) using 1-bit full adders. Let’s ignore carry lookahead for now. You would likely connect the 1-bit adders in the organization at the top of Figure A.14.1. Below the traditional organization is a novel organization of full adders. Try adding four numbers using both organizations to convince yourself that you get the same answer.

**A.34** [5] <§A.6> First, show the block organization of the 16-bit carry save adders to add these 16 terms, as shown in Figure A.14.1. Assume that the time delay through each 1-bit adder is $2 T$. Calculate the time of adding four 4-bit numbers to the organization at the top versus the organization at the bottom of Figure A.14.1.

**A.35** [5] <§A.8> Quite often, you would expect that given a timing diagram containing a description of changes that take place on a data input D and a clock input C (as in Figures A.8.3 and A.8.6 on pages A-52 and A-54, respectively), there would be differences between the output waveforms (Q) for a D latch and a D flipflop. In a sentence or two, describe the circumstances (e.g., the nature of the inputs) for which there would not be any difference between the two output waveforms.

**A.36** [5] <§A.8> Figure A.8.8 on page A-55 illustrates the implementation of the register file for the RISC-V datapath. Pretend that a new register file is to be built, but that there are only two registers and only one read port, and that each register has only 2 bits of data. Redraw Figure A.8.8 so that every wire in your diagram corresponds to only 1 bit of data (unlike the diagram in Figure A.8.8, in which some wires are 5 bits and some wires are 32 bits). Redraw the registers using D flipflops. You do not need to show how to implement a D flip-flop or a multiplexor.

**A.37** [10] <§A.10> A friend would like you to build an “electronic eye” for use as a fake security device. The device consists of three lights lined up in a row, controlled by the outputs Left, Middle, and Right, which, if asserted, indicate that a light should be on. Only one light is on at a time, and the light “moves” from left to right and then from right to left, thus scaring away thieves who believe that the device is monitoring their activity. Draw the graphical representation for the finite-state machine used to specify the electronic eye. Note that the rate of the eye’s movement will be controlled by the clock speed (which should not be too great) and that there are essentially no inputs.

**A.38** [10] <§A.10> Assign state numbers to the states of the finite-state machine you constructed for Exercise A.37 and write a set of logic equations for each of the outputs, including the next-state bits.

**A.39** [15] <§§A.2, A.8, A.10> Construct a 3-bit counter using three D flipflops and a selection of gates. The inputs should consist of a signal that resets the counter to 0, called reset, and a signal to increment the counter, called inc. The outputs should be the value of the counter. When the counter has value 7 and is incremented, it should wrap around and become 0.

**A.40** [20] <§A.10> A Gray code is a sequence of binary numbers with the property that no more than 1 bit changes in going from one element of the sequence to another. For example, here is a 3-bit binary Gray code: 000, 001, 011, 010, 110, 111, 101, and 100. Using three D flip-flops and a PLA, construct a 3-bit Gray code counter that has two inputs: reset, which sets the counter to 000, and inc, which makes the counter go to the next value in the sequence. Note that the code is cyclic, so that the value after 100 in the sequence is 000.

**A.41** [25] <§A.10> We wish to add a yellow light to our traffic light example on page A-68. We will do this by changing the clock to run at 0.25Hz (a 4-second clock cycle time), which is the duration of a yellow light. To prevent the green and red lights from cycling too fast, we add a 30-second timer. The timer has a single input, called TimerReset, which restarts the timer, and a single output, called TimerSignal, which indicates that the 30-second period has expired. Also, we must redefine the traffic signals to include yellow. We do this by defining two output signals for each light: green and yellow. If the output NSgreen is asserted, the green light is on; if the output NSyellow is asserted, the yellow light is on. If both signals are off, the red light is on. Do not assert both the green and yellow signals at the same time, since American drivers will certainly be confused, even if European drivers understand what this means! Draw the graphical representation for the finite-state machine for this improved controller. Choose names for the states that are different from the names of the outputs.

**A.42** [15] <§A.10> Write down the next-state and output-function tables for the traffic light controller described in Exercise A.41.

**A.43** [15] <§§A.2, A.10> Assign state numbers to the states in the traffic light example of Exercise A.41 and use the tables of Exercise A.42 to write a set of logic equations for each of the outputs, including the next-state outputs.

**A.44** [15] <§§A.3, A.10> Implement the logic equations of Exercise A.43 as a PLA.

## Answers to Check Yourself

§A.2, page A-8: No. If $A=1, C=1, B=0$, the first is true, but the second is false.

§A.3, page A-20: C.

§A.4, page A-22: They are all exactly the same.

§A.4, page A-26: $A=0, B=1$.

§A.5, page A-37: 2.

§A.6, page A-46: 1.

§A.8, page A-57: c.

§A.10, page A-71: b.

§A.11, page A-76: b.
