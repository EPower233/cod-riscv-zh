# A.2 Gates, Truth Tables, and Logic Equations

The electronics inside a modern computer are digital. Digital electronics operate with only two voltage levels of interest: a high voltage and a low voltage. All other voltage values are temporary and occur while transitioning between the values. (As we discuss later in this section, a possible pitfall in digital design is sampling a signal when it not clearly either high or low.) The fact that computers are digital is also a key reason they use binary numbers, since a binary system matches the underlying abstraction inherent in the electronics. In various logic families, the values and relationships between the two voltage values differ. Thus, rather than refer to the voltage levels, we talk about signals that are (logically) true, or 1, or are **asserted**; or signals that are (logically) false, or 0, or are **deasserted**. The values 0 and 1 are called complements or inverses of one another.

> [!NOTE] Margin note
> asserted signal: A signal that is (logically) true, or 1.

Logic blocks are categorized as one of two types, depending on whether they contain memory. Blocks without memory are called combinational; the output of a combinational block depends only on the current input. In blocks with memory, the outputs can depend on both the inputs and the value stored in memory, which is called the state of the logic block. In this section and the next, we will focus only on **combinational logic**. After introducing different memory elements in [Section A.8](./A.8.md), we will describe how **sequential logic**, which is logic including state, is designed.

> [!NOTE] Margin note
> deasserted signal: A signal that is (logically) false, or 0.

> [!NOTE] Margin note
> A logic system whose blocks do not contain memory and hence compute the same output given the same input.

## Truth Tables

Because a combinational logic block contains no memory, it can be completely specified by defining the values of the outputs for each possible set of input values. Such a description is normally given as a truth table. For a logic block with n inputs, there are $2^{n}$ entries in the truth table, since there are that many possible combinations of input values. Each entry specifies the value of all the outputs for that particular input combination.

> [!NOTE] Margin note
> A group of logic elements that contain memory and hence whose value depends on the inputs as well as the current contents of the memory.

## Truth Tables

Consider a logic function with three inputs, A, B, and C, and three outputs, D, E, and F. The function is defined as follows: D is true if at least one input is true, E is true if exactly two inputs are true, and F is true only if all three inputs are true. Show the truth table for this function.

The truth table will contain $2^{3} = 8$ entries. Here it is:

| | Inputs | | | Outputs | |
| --- | --- | --- | --- | --- | --- |
| A | B | C | D | E | F |
| 0 | 0 | 0 | 0 | 0 | 0 |
| 0 | 0 | 1 | 1 | 0 | 0 |
| 0 | 1 | 0 | 1 | 0 | 0 |
| 0 | 1 | 1 | 1 | 1 | 0 |
| 1 | 0 | 0 | 1 | 0 | 0 |
| 1 | 0 | 1 | 1 | 1 | 0 |
| 1 | 1 | 0 | 1 | 1 | 0 |
| 1 | 1 | 1 | 1 | 0 | 1 |

Truth tables can completely describe any combinational logic function; however, they grow in size quickly and may not be easy to understand. Sometimes we want to construct a logic function that will be 0 for many input combinations, and we use a shorthand of specifying only the truth table entries for the nonzero outputs. This approach is used in [Chapter 4](../ch04/index.md) and **[Appendix C](../appC/index.md)**.

**EXAMPLE**

**ANSWER**

## Boolean Algebra

Another approach is to express the logic function with logic equations. This is done with the use of Boolean algebra (named after Boole, a 19th-century mathematician). In Boolean algebra, all the variables have the values 0 or 1 and, in typical formulations, there are three operators:

■ The OR operator is written as +, as in $A + B$. The result of an OR operator is 1 if either of the variables is 1. The OR operation is also called a logical sum, since its result is 1 if either operand is 1.

■ The AND operator is written as ·, as in $A \cdot B$. The result of an AND operator is 1 only if both inputs are 1. The AND operator is also called logical product, since its result is 1 only if both operands are 1.

■ The unary operator NOT is written as $\overline{A}$. The result of a NOT operator is 1 only if the input is 0. Applying the operator NOT to a logical value results in an inversion or negation of the value (i.e., if the input is 0 the output is 1, and vice versa).

There are several laws of Boolean algebra that are helpful in manipulating logic equations.

- Identity laws: $A + 0 = A$, $A \cdot 1 = A$

- 0/1 laws: $A + 1 = 1$, $A \cdot 0 = 0$

- Complement laws: $A + \overline{A} = 1$, $A \cdot \overline{A} = 0$

- Commutative laws: $A + B = B + A$, $A \cdot B = B \cdot A$

- Associative laws: $A + (B + C) = (A + B) + C$, $A \cdot (B \cdot C) = (A \cdot B) \cdot C$

- Distributive laws: $A \cdot (B + C) = (A \cdot B) + (A \cdot C)$, $A + (B \cdot C) = (A + B) \cdot (A + C)$

In addition, there are two other useful theorems, called DeMorgan’s laws, that are discussed in more depth in the exercises.

Any set of logic functions can be written as a series of equations with an output on the left-hand side of each equation and a formula consisting of variables and the three operators above on the right-hand side.

## Logic Equations

**EXAMPLE**

Show the logic equations for the logic functions, D, E, and F, described in the previous example.

**ANSWER**

Here’s the equation for D:

$$
D = A + B + C
$$

F is equally simple:

$$
F = A \cdot B \cdot C
$$

E is a little tricky. Think of it in two parts: what must be true for E to be true (two of the three inputs must be true), and what cannot be true (all three cannot be true). Thus we can write E as

$$
E = \left( (A \cdot B) + (A \cdot C) + (B \cdot C) \right) \cdot (\overline{A \cdot B \cdot C})
$$

We can also derive E by realizing that E is true only if exactly two of the inputs are true. Then we can write E as an OR of the three possible terms that have two true inputs and one false input:

$$
E = ( A \cdot B \cdot \overline{C} ) + ( A \cdot C \cdot \overline{B} ) + ( B \cdot C \cdot \overline {A} )
$$

Proving that these two expressions are equivalent is explored in the exercises.

In Verilog, we describe combinational logic whenever possible using the assign statement, which is described beginning on page A-23. We can write a definition for E using the Verilog exclusive-OR operator as:

```verilog
assign E = (A & (B ^ C)) | (B & C & ~A);
```

This is another way to describe this function. D and F have even simpler representations, just like the corresponding C code:

```verilog
assign D = A | B | C;
assign F = A & B & C;
```

Logic blocks are built from **gates** that implement basic logic functions. For example, an AND gate implements the AND function, and an OR gate implements the OR function. Since both AND and OR are commutative and associative, an AND or an OR gate can have multiple inputs, with the output equal to the AND or OR of all the inputs. The logical function NOT is implemented with an inverter that always has a single input. The standard representation of these three logic building blocks is shown in [Figure A.2.1](#fig-a-2-1).

Rather than draw inverters explicitly, a common practice is to add “bubbles” to the inputs or outputs of a gate to cause the logic value on that input line or output line to <u>be in</u>verted. For example, [Figure A.2.2](#fig-a-2-2) shows the logic diagram for the function ${ \overline { { A } } } + B,$ using explicit inverters on the left and bubbled inputs and outputs on the right.

Any logical function can be constructed using AND gates, OR gates, and inversion; several of the exercises give you the opportunity to try implementing some common logic functions with gates. In the next section, we’ll see how an implementation of any logic function can be constructed using this knowledge.

In fact, all logic functions can be constructed with only a single gate type, if that gate is inverting. The two common inverting gates are called **NOR** and **NAND** and correspond to inverted OR and AND gates, respectively. NOR and NAND gates are called universal, since any logic function can be built using this one gate type. The exercises explore this concept further.

Are the following two logical expressions equivalent? If not, find a setting of the variables to show they are not:

$$
\equiv \; \equiv \; ( A \cdot B \cdot { \overline { { C } } } ) + ( A \cdot C \cdot { \overline { { B } } } ) + ( B \cdot C \cdot { \overline { { A } } } )
$$

$\texttt{mm} B \cdot ( A \cdot \overline { { C } } + C \cdot \overline { { A } } )$

![](/figures/en/appA/page_807_image_14.svg)

<div class="figure-caption" id="fig-a-2-1">

FIGURE A.2.1 Standard drawing for an AND gate, OR gate, and an inverter, shown from left to right. The signals to the left of each symbol are the inputs, while the output appears on the right. The AND and OR gates both have two inputs. Inverters have a single input.

</div>

![](/figures/en/appA/page_807_image_16.svg)

<div class="figure-caption" id="fig-a-2-2">

FIGURE A.2.2 Logic gate implementation of $\overline { { \overline { { A } } + B } }$ using explicit inverts on the left and bubbled inputs and outputs on the right. This logic function can be simplified to $A \cdot { \overline { { B } } }$ or in Verilog, $\mathrm{\ A} \mathrm{\ \&} \sim \mathrm{\ B}$

</div>
