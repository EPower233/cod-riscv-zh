# A.6 Faster Addition: Carry Lookahead

The key to speeding up addition is determining the carry in to the high-order bits sooner. There are a variety of schemes to anticipate the carry so that the worst case scenario is a function of the log of the number of bits in the adder. These anticipatory signals are faster because they go through fewer gates in sequence, but it takes many more gates to anticipate the proper carry.

A key to understanding fast-carry schemes is to remember that, unlike software, hardware executes in parallel whenever inputs change.

## A.6.1 Fast Carry Using “Infinite” Hardware

As we mentioned earlier, any equation can be represented in two levels of logic. Since the only external inputs are the two operands and the CarryIn to the least significant bit of the adder, in theory we could calculate the CarryIn values to all the remaining bits of the adder in just two levels of logic.

For example, the CarryIn for bit 2 of the adder is exactly the CarryOut of bit 1, so the formula is

$$
\mathrm{CarryIn2}=(\mathrm{b1}\cdot\mathrm{CarryIn1})+(\mathrm{a1}\cdot\mathrm{CarryIn1})+(\mathrm{a1}\cdot\mathrm{b1})
$$

Similarly, CarryIn1 is defined as

$$
\mathrm{CarryIn 1} = ( \mathrm{b 0} \cdot \mathrm{CarryIn 0} ) + ( \mathrm{a 0} \cdot \mathrm{CarryIn 0} ) + ( \mathrm{a 0} \cdot \mathrm{b 0} )
$$

Using the shorter and more traditional abbreviation of ci for CarryIni, we can rewrite the formulas as

$$
\begin{aligned} &\mathrm{c2} = (\mathrm{b1} \cdot \mathrm{c1}) + (\mathrm{a1} \cdot \mathrm{c1}) + (\mathrm{a1} \cdot \mathrm{b1})\\ &\mathrm{c1} = (\mathrm{b0} \cdot \mathrm{c0}) + (\mathrm{a0} \cdot \mathrm{c0}) + (\mathrm{a0} \cdot \mathrm{b0})\end{aligned}
$$

Substituting the definition of c1 for the first equation results in this formula:

$$
\begin{aligned}c2 = & \left( \mathrm{a}1 \cdot \mathrm{a}0 \cdot \mathrm{b}0 \right) + \left( \mathrm{a}1 \cdot \mathrm{a}0 \cdot \mathrm{c}0 \right) + \left( \mathrm{a}1 \cdot \mathrm{b}0 \cdot \mathrm{c}0 \right) \\& + \left( \mathrm{b}1 \cdot \mathrm{a}0 \cdot \mathrm{b}0 \right) + \left( \mathrm{b}1 \cdot \mathrm{a}0 \cdot \mathrm{c}0 \right) + \left( \mathrm{b}1 \cdot \mathrm{b}0 \cdot \mathrm{c}0 \right) + \left( \mathrm{a}1 \cdot \mathrm{b}1 \right)\end{aligned}
$$

You can imagine how the equation expands as we get to higher bits in the adder; it grows rapidly with the number of bits. This complexity is reflected in the cost of the hardware for fast carry, making this simple scheme prohibitively expensive for wide adders.

## A.6.2 Fast Carry Using the First Level of Abstraction: Propagate and Generate

Most fast-carry schemes limit the complexity of the equations to simplify the hardware, while still making substantial speed improvements over ripple carry. One such scheme is a carry-lookahead adder. In Chapter  1, we said computer systems cope with complexity by using levels of abstraction. A carry-lookahead adder relies on levels of abstraction in its implementation.

Let’s factor our original equation as a first step:

$$
\begin{aligned} \mathrm{c}_{i+1} &= (\mathrm{b}_i \cdot \mathrm{c}_i) + (\mathrm{a}_i \cdot \mathrm{c}_i) + (\mathrm{a}_i \cdot \mathrm{b}_i) \\ &= (\mathrm{a}_i \cdot \mathrm{b}_i) + (\mathrm{a}_i + \mathrm{b}_i) \cdot \mathrm{c}_i \end{aligned}
$$

If we were to rewrite the equation for $c2$ using this formula, we would see some repeated patterns:

$$
\mathtt{c2} = (\mathtt{a1} \cdot \mathtt{b1}) + (\mathtt{a1} \cdot \mathtt{b1}) \cdot (\mathtt{a0} \cdot \mathtt{b0}) + (\mathtt{a0} + \mathtt{b0}) \cdot \mathtt{c0}
$$

Note the repeated appearance of $(a_i \cdot b_i)$ and $(a_i + b_i)$ in the formula above. These two important factors are traditionally called generate ($g_i$) and propagate ($p_i$):

$$
\begin{aligned}g_i &= a_i \cdot b_i \\ p_i &= a_i + b_i\end{aligned}
$$

Using them to define $c_{i+1}$, we get

$$
c_{i+1} = g_i + p_i \cdot c_i
$$

To see where the signals get their names, suppose $g_i$ is 1. Then

$$
c_{i+1} = g_i + p_i \cdot c_i = 1 + p_i \cdot c_i = 1
$$

That is, the adder generates a CarryOut $(c_{i+1})$ independent of the value of CarryIn $(c_i)$. Now suppose that $g_i$ is 0 and $p_i$ is 1. Then

$$
c_{i+1} = g_i + p_i \cdot c_i = 0 + 1 \cdot c_i = c_i
$$

That is, the adder propagates CarryIn to a CarryOut. Putting the two together, CarryOut $c_{i+1}$ is a 1 if either $g_i$ is 1 or both $p_i$ is 1 and CarryIn $c_i$ is 1.

As an analogy, imagine a row of dominoes set on edge. The end domino can be tipped over by pushing one far away, provided there are no gaps between the two. Similarly, a carry out can be made true by a generate far away, provided all the propagates between them are true.

Relying on the definitions of propagate and generate as our first level of abstraction, we can express the CarryIn signals more economically. Let’s show it for 4 bits:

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

These equations just represent common sense: CarryIni is a 1 if some earlier adder generates a carry and all intermediary adders propagate a carry. Figure A.6.1 uses plumbing to try to explain carry lookahead.

Even this simplified form leads to large equations and, hence, considerable logic even for a 16-bit adder. Let’s try moving to two levels of abstraction.

First, we consider this 4-bit adder with its carry-lookahead logic as a single building block. If we connect them in ripple carry fashion to form a 16-bit adder, the add will be faster than the original with a little more hardware.

To go faster, we’ll need carry lookahead at a higher level. To perform carry lookahead for 4-bit adders, we need to propagate and generate signals at this higher level. Here they are for the four 4-bit adder blocks:

$$
\begin{aligned} P0 = & p3 \cdot p2 \cdot p1 \cdot p0 \\ P1 = & p7 \cdot p6 \cdot p5 \cdot p4 \\ P2 = & p11 \cdot p10 \cdot p9 \cdot p8 \\ P3 = & p15 \cdot p14 \cdot p13 \cdot p12\end{aligned}
$$

That is, the “super” propagate signal for the 4-bit abstraction (Pi) is true only if each of the bits in the group will propagate a carry.

For the “super” generate signal (Gi), we care only if there is a carry out of the most significant bit of the 4-bit group. This obviously occurs if generate is true for that most significant bit; it also occurs if an earlier generate is true and all the intermediate propagates, including that of the most significant bit, are also true:

$$
\begin{aligned}\mathrm{G}0 &= \mathrm{g}3 + (\mathrm{p}3 \cdot \mathrm{g}2) + (\mathrm{p}3 \cdot \mathrm{p}2 \cdot \mathrm{g}1) + (\mathrm{p}3 \cdot \mathrm{p}2 \cdot \mathrm{p}1 \cdot \mathrm{g}0) \\\mathrm{G}1 &= \mathrm{g}7 + (\mathrm{p}7 \cdot \mathrm{g}6) + (\mathrm{p}7 \cdot \mathrm{p}6 \cdot \mathrm{g}5) + (\mathrm{p}7 \cdot \mathrm{p}6 \cdot \mathrm{p}5 \cdot \mathrm{g}4) \\\mathrm{G}2 &= \mathrm{g}11 + (\mathrm{p}11 \cdot \mathrm{g}10) + (\mathrm{p}11 \cdot \mathrm{p}10 \cdot \mathrm{g}9) + (\mathrm{p}11 \cdot \mathrm{p}10 \cdot \mathrm{p}9 \cdot \mathrm{g}8) \\\mathrm{G}3 &= \mathrm{g}15 + (\mathrm{p}15 \cdot \mathrm{g}14) + (\mathrm{p}15 \cdot \mathrm{p}14 \cdot \mathrm{g}13) + (\mathrm{p}15 \cdot \mathrm{p}14 \cdot \mathrm{p}13 \cdot \mathrm{g}12)\end{aligned}
$$

Figure A.6.2 updates our plumbing analogy to show P0 and G0.

Then the equations at this higher level of abstraction for the carry in for each 4-bit group of the 16-bit adder (C1, C2, C3, C4 in Figure A.6.3) are very similar to the carry out equations for each bit of the 4-bit adder (c1, c2, c3, c4) on page A-40:

$$
\begin{aligned}\mathrm{C1} &= \mathrm{G0} + (\mathrm{P0} \cdot \mathrm{c0}) \\\mathrm{C2} &= \mathrm{G1} + (\mathrm{P1} \cdot \mathrm{G0}) + (\mathrm{P1} \cdot \mathrm{P0} \cdot \mathrm{c0}) \\\mathrm{C3} &= \mathrm{G2} + (\mathrm{P2} \cdot \mathrm{G1}) + (\mathrm{P2} \cdot \mathrm{P1} \cdot \mathrm{G0}) + (\mathrm{P2} \cdot \mathrm{P1} \cdot \mathrm{P0} \cdot \mathrm{c0}) \\\mathrm{C4} &= \mathrm{G3} + (\mathrm{P3} \cdot \mathrm{G2}) + (\mathrm{P3} \cdot \mathrm{P2} \cdot \mathrm{G1}) + (\mathrm{P3} \cdot \mathrm{P2} \cdot \mathrm{P1} \cdot \mathrm{G0}) \\&\quad + (\mathrm{P3} \cdot \mathrm{P2} \cdot \mathrm{P1} \cdot \mathrm{P0} \cdot \mathrm{c0})\end{aligned}
$$

![](/figures/en/appA/page_840_image_2.jpg)

<div class="figure-caption" id="fig-a-6-1">

FIGURE A.6.1 A plumbing analogy for carry lookahead for 1 bit, 2 bits, and 4 bits using water pipes and valves. The wrenches are turned to open and close valves. Water is shown in color. The output of the pipe $( \mathsf{c} _ { i + 1 } )$ will be full if either the nearest generate value (gi) is turned on or if the i propagate value (pi) is on and there is water further upstream, either from an earlier generate or a propagate with water behind it. CarryIn (c0) can result in a carry out without the help of any generates, but with the help of all propagates.

</div>

![](/figures/en/appA/page_841_image_2.jpg)

<div class="figure-caption" id="fig-a-6-2">

FIGURE A.6.2 A plumbing analogy for the next-level carry-lookahead signals P0 and G0. P0 is open only if all four propagates (pi) are open, while water flows in G0 only if at least one generate (gi) is open and all the propagates downstream from that generate are open.

</div>

Figure A.6.3 shows 4-bit adders connected with such a carry-lookahead unit. The exercises explore the speed differences between these carry schemes, different notations for multibit propagate and generate signals, and the design of a 32-bit adder.

![](/figures/en/appA/page_842_image_2.svg)

<div class="figure-caption" id="fig-a-6-3">

FIGURE A.6.3 Four 4-bit ALUs using carry lookahead to form a 16-bit adder. Note that the carries come from the carry-lookahead unit, not from the 4-bit ALUs.

</div>

## Both Levels of the Propagate and Generate

**EXAMPLE**

Determine the gi, pi, Pi, and Gi values of these two 16-bit numbers:

Also, what is CarryOut15 (C4)?

**ANSWER**

Aligning the bits makes it easy to see the values of generate gi ($a_i \cdot b_i$) and propagate pi ($a_i + b_i$):

```text
a:  0001 1010 0011 0011
b:  1110 0101 1110 1011
gi: 0000 0000 0010 0011
pi: 1111 1111 1111 1011
```

where the bits are numbered 15 to 0 from left to right. Next, the “super” propagates (P3, P2, P1, P0) are simply the AND of the lower-level propagates:

$$
\begin{aligned} P 3 &= 1 \cdot 1 \cdot 1 \cdot 1 = 1 \\ P 2 &= 1 \cdot 1 \cdot 1 \cdot 1 = 1 \\ P 1 &= 1 \cdot 1 \cdot 1 \cdot 1 = 1 \\ P 0 &= 1 \cdot 0 \cdot 1 \cdot 1 = 0\end{aligned}
$$

The “super” generates are more complex, so use the following equations:

$$
\begin{aligned}\mathrm{G}0 &= \mathrm{g}3 + (\mathrm{p}3 \cdot \mathrm{g}2) + (\mathrm{p}3 \cdot \mathrm{p}2 \cdot \mathrm{g}1) + (\mathrm{p}3 \cdot \mathrm{p}2 \cdot \mathrm{p}1 \cdot \mathrm{g}0) \\&= 0 + (1 \cdot 0) + (1 \cdot 0 \cdot 1) + (1 \cdot 0 \cdot 1 \cdot 1) = 0 + 0 + 0 + 0 = 0 \\\mathrm{G}1 &= \mathrm{g}7 + (\mathrm{p}7 \cdot \mathrm{g}6) + (\mathrm{p}7 \cdot \mathrm{p}6 \cdot \mathrm{g}5) + (\mathrm{p}7 \cdot \mathrm{p}6 \cdot \mathrm{p}5 \cdot \mathrm{g}4) \\&= 0 + (1 \cdot 0) + (1 \cdot 1 \cdot 1) + (1 \cdot 1 \cdot 0) = 0 + 0 + 1 + 0 = 1 \\\mathrm{G}2 &= \mathrm{g}11 + (\mathrm{p}11 \cdot \mathrm{g}10) + (\mathrm{p}11 \cdot \mathrm{p}10 \cdot \mathrm{g}9) + (\mathrm{p}11 \cdot \mathrm{p}10 \cdot \mathrm{p}9 \cdot \mathrm{g}8) \\&= 0 + (1 \cdot 0) + (1 \cdot 1 \cdot 0) + (1 \cdot 1 \cdot 1 \cdot 0) = 0 + 0 + 0 + 0 = 0 \\\mathrm{G}3 &= \mathrm{g}15 + (\mathrm{p}15 \cdot \mathrm{g}14) + (\mathrm{p}15 \cdot \mathrm{p}14 \cdot \mathrm{g}13) + (\mathrm{p}15 \cdot \mathrm{p}14 \cdot \mathrm{p}13 \cdot \mathrm{g}12) \\&= 0 + (1 \cdot 0) + (1 \cdot 1 \cdot 0) + (1 \cdot 1 \cdot 1 \cdot 0) = 0 + 0 + 0 + 0 = 0\end{aligned}
$$

$$
\begin{aligned} P 3 &= 1 \cdot 1 \cdot 1 \cdot 1 = 1, \\ P 2 &= 1 \cdot 1 \cdot 1 \cdot 1 = 1, \\ P 1 &= 1 \cdot 1 \cdot 1 \cdot 1 = 1, \\ P 0 &= 1 \cdot 0 \cdot 1 \cdot 1 = 0.\end{aligned}
$$

The “super” carry generate is more complex because it uses the following equations:

$$
\begin{aligned}\mathrm{G}0 &= \mathrm{g}3+(\mathrm{p}3 \cdot \mathrm{g}2)+(\mathrm{p}3 \cdot \mathrm{p}2 \cdot \mathrm{g}1)+(\mathrm{p}3 \cdot \mathrm{p}2 \cdot \mathrm{p}1 \cdot \mathrm{g}0) \\&= 0+(1 \cdot 0)+(1 \cdot 0 \cdot 1)+(1 \cdot 0 \cdot 1 \cdot 1)=0+0+0+0=0 \\\mathrm{G}1 &= \mathrm{g}7+(\mathrm{p}7 \cdot \mathrm{g}6)+(\mathrm{p}7 \cdot \mathrm{p}6 \cdot \mathrm{g}5)+(\mathrm{p}7 \cdot \mathrm{p}6 \cdot \mathrm{p}5 \cdot \mathrm{g}4) \\&= 0+(1 \cdot 0)+(1 \cdot 1 \cdot 1)+(1 \cdot 1 \cdot 1 \cdot 0)=0+0+1+0=1 \\\mathrm{G}2 &= \mathrm{g}11+(\mathrm{p}11 \cdot \mathrm{g}10)+(\mathrm{p}11 \cdot \mathrm{p}10 \cdot \mathrm{g}9)+(\mathrm{p}11 \cdot \mathrm{p}10 \cdot \mathrm{p}9 \cdot \mathrm{g}8) \\&= 0+(1 \cdot 0)+(1 \cdot 1 \cdot 0)+(1 \cdot 1 \cdot 1 \cdot 0)=0+0+0+0=0 \\\mathrm{G}3 &= \mathrm{g}15+(\mathrm{p}15 \cdot \mathrm{g}14)+(\mathrm{p}15 \cdot \mathrm{p}14 \cdot \mathrm{g}13)+(\mathrm{p}15 \cdot \mathrm{p}14 \cdot \mathrm{p}13 \cdot \mathrm{g}12) \\&= 0+(1 \cdot 0)+(1 \cdot 1 \cdot 0)+(1 \cdot 1 \cdot 1 \cdot 0)=0+0+0=0\end{aligned}
$$

Finally, CarryOut15 (C4) is

$$
\begin{aligned}\mathrm{C}4 &= \mathrm{G}3 + (\mathrm{P}3 \cdot \mathrm{G}2) + (\mathrm{P}3 \cdot \mathrm{P}2 \cdot \mathrm{G}1) + (\mathrm{P}3 \cdot \mathrm{P}2 \cdot \mathrm{P}1 \cdot \mathrm{G}0) \\&+ (\mathrm{P}3 \cdot \mathrm{P}2 \cdot \mathrm{P}1 \cdot \mathrm{P}0 \cdot \mathrm{C}0) \\&= 0 + (1 \cdot 0) + (1 \cdot 1 \cdot 1) + (1 \cdot 1 \cdot 1 \cdot 0) + (1 \cdot 1 \cdot 1 \cdot 0 \cdot 0) \\&= 0 + 0 + 1 + 0 + 0 = 1\end{aligned}
$$

Hence, there is a carry out when adding these two 16-bit numbers.

The reason carry lookahead can make carries faster is that all logic begins evaluating the moment the clock cycle begins, and the result will not change once the output of each gate stops changing. By taking the shortcut of going through fewer gates to send the carry in signal, the output of the gates will stop changing sooner, and hence the time for the adder can be less.

To appreciate the importance of carry lookahead, we need to calculate the relative performance between it and ripple carry adders.

## Speed of Ripple Carry versus Carry Lookahead

One simple way to model time for logic is to assume each AND or OR gate takes the same time for a signal to pass through it. Time is estimated by simply counting the number of gates along the path through a piece of logic. Compare the number of gate delays for paths of two 16-bit adders, one using ripple carry and one using two-level carry lookahead.

Figure A.5.5 on page A-28 shows that the carry out signal takes two gate delays per bit. Then the number of gate delays between a carry in to the least significant bit and the carry out of the most significant is $16 \times 2 = 32$.

For carry lookahead, the carry out of the most significant bit is just C4, defined in the example. It takes two levels of logic to specify C4 in terms of Pi and Gi (the OR of several AND terms). Pi is specified in one level of logic (AND) using pi, and Gi is specified in two levels using pi and gi, so the worst case for this next level of abstraction is two levels of logic. pi and gi are each one level of logic, defined in terms of ai and bi. If we assume one gate delay for each level of logic in these equations, the worst case is $2 + 2 + 1 = 5$ gate delays.

Hence, for the path from carry in to carry out, the 16-bit addition by a carry-lookahead adder is six times faster, using this very simple estimate of hardware speed.

**ANSWER**

**EXAMPLE**

Carry lookahead offers a faster path than waiting for the carries to ripple through all 32 1-bit adders. This faster path is paved by two signals, generate and propagate.

## Summary

The former creates a carry regardless of the carry input, and the latter passes a carry along. Carry lookahead also gives another example of how abstraction is important in computer design to cope with complexity.

Check Using the simple estimate of hardware speed above with gate delays, what is the Yourself relative performance of a ripple carry 8-bit add versus a 64-bit add using carrylookahead logic?

1. A 64-bit carry-lookahead adder is three times faster: 8-bit adds are 16 gate delays and 64-bit adds are seven gate delays.

2. They are about the same speed, since 64-bit adds need more levels of logic in the 16-bit adder.

3. Eight-bit adds are faster than 64 bits, even with carry lookahead.

> [!NOTE] Elaboration
> We have now accounted for all but one of the arithmetic and logical operations for the core RISC-V instruction set: the ALU in Figure A.5.14 omits support of shift instructions. It would be possible to widen the ALU multiplexor to include a left shift by 1 bit or a right shift by 1 bit. But hardware designers have created a circuit called a barrel shifter, which can shift from 1 to 31 bits in no more time than it takes to add two 32-bit numbers, so shifting is normally done outside the ALU.

> [!NOTE] Elaboration
> The logic equation for the Sum output of the full adder on page A-28 can be expressed more simply by using a more powerful gate than AND and OR. An exclusive OR gate is true if the two operands disagree; that is,

$$
\mathtt{x} \neq \mathtt{y} \Rightarrow \mathtt{1} \mathsf{and} \mathtt{x} = = \mathtt{y} \Rightarrow \mathtt{0}
$$

In some technologies, exclusive OR is more efficient than two levels of AND and OR gates. Using the symbol ⊕ to represent exclusive OR, here is the new equation:

$$
\mathsf{Sum} = \mathsf{a} \oplus \mathsf{b} \oplus \mathsf{Carryln}
$$

Also, we have drawn the ALU the traditional way, using gates. Computers are designed today in CMOS transistors, which are basically switches. CMOS ALU and barrel shifters take advantage of these switches and have many fewer multiplexors than shown in our designs, but the design principles are similar.

> [!NOTE] Elaboration
> Using lowercase and uppercase to distinguish the hierarchy of generate and propagate symbols breaks down when you have more than two levels. An alternate notation that scales is $\mathsf { \tilde { E } } _ { i, j }$ and $\mathsf{p} _ { i, j }$ for the generate and propagate signals for bits i to j. Thus, $\mathcal { \mathsf { { E } } } _ { 1,., 1 }$ is generated for bit 1, $\mathcal { \mathsf { { E } } } _ { 4,.. 1 }$ is for bits 4 to 1, and $\mathfrak { E } _ { 16,. 1 }$ is for bits 16 to 1.
