# A.7 Clocks

Before we discuss memory elements and sequential logic, it is useful to discuss briefly the topic of clocks. This short section introduces the topic and is similar to the discussion found in [Section 4.2](../ch04/4.2.md). More details on clocking and timing methodologies are presented in [Section A.11](./A.11.md).

> [!NOTE] Margin note
> edge-triggered clocking A clocking scheme in which all state changes occur on a clock edge.

Clocks are needed in sequential logic to decide when an element that contains state should be updated. A clock is simply a free-running signal with a fixed cycle time; the clock frequency is simply the inverse of the cycle time. As shown in [Figure A.7.1](#fig-a-7-1), the clock cycle time or clock period is divided into two portions: when the clock is high and when the clock is low. In this text, we use only **edge-triggered clocking**. This means that all state changes occur on a clock edge. We use an edge-triggered methodology because it is simpler to explain. Depending on the technology, it may or may not be the best choice for a **clocking methodology**.

> [!NOTE] Margin note
> clocking methodology The approach used to determine when data are valid and stable relative to the clock.

![](/figures/en/appA/page_846_image_5.svg)

<div class="figure-caption" id="fig-a-7-1">

FIGURE A.7.1 A clock signal oscillates between high and low values. The clock period is the time for one full cycle. In an edge-triggered design, either the rising or falling edge of the clock is active and causes state to be changed. As we will see in the next section, the **state elements** in an edge-triggered design are implemented so that the contents of the state elements only change on the active clock edge. The choice of which edge is active is influenced by the implementation technology and does not affect the concepts involved in designing the logic.

</div>

> [!NOTE] Margin note
> state element a storage device.

The clock edge acts as a sampling signal, causing the value of the data input to a state element to be sampled and stored in the state element. Using an edge trigger means that the sampling process is essentially instantaneous, eliminating problems that could occur if signals were sampled at slightly different times.

> [!NOTE] Margin note
> synchronous system A memory system that employs clocks and where data signals are read only when the clock indicates that the signal values are stable.

The major constraint in a clocked system, also called a **synchronous system**, is that the signals that are written into state elements must be valid when the active clock edge occurs. A signal is valid if it is stable (i.e., not changing), and the value will not change again until the inputs change. Since combinational circuits cannot have feedback, if the inputs to a combinational logic unit are not changed, the outputs will eventually become valid.

[Figure A.7.2](#fig-a-7-2) shows the relationship among the state elements and the combinational logic blocks in a synchronous, sequential logic design. The state elements, whose outputs change only after the clock edge, provide valid inputs to the combinational logic block. To ensure that the values written into the state elements on the active clock edge are valid, the clock must have a long enough period so that all the signals in the combinational logic block stabilize, and then the clock edge samples those values for storage in the state elements. This constraint sets a lower bound on the length of the clock period, which must be long enough for all state element inputs to be valid.
![](/figures/en/appA/page_847_image_4.svg)

<div class="figure-caption" id="fig-a-7-2">

FIGURE A.7.2 The inputs to a combinational logic block come from a state element, and the outputs are written into a state element. The clock edge determines when the contents of the state elements are updated.

</div>

In the rest of this appendix, as well as in [Chapter 4](../ch04/index.md), we usually omit the clock signal, since we are assuming that all state elements are updated on the same clock edge. Some state elements will be written on every clock edge, while others will be written only under certain conditions (such as a register being updated). In such cases, we will have an explicit write signal for that state element. The write signal must still be gated with the clock so that the update occurs only on the clock edge if the write signal is active. We will see how this is done and used in the next section.

One other advantage of an edge-triggered methodology is that it is possible to have a state element that is used as both an input and output to the same combinational logic block, as shown in [Figure A.7.3](#fig-a-7-3). In practice, care must be taken to prevent races in such situations and to ensure that the clock period is long enough; this topic is discussed further in [Section A.11](./A.11.md).

Now that we have discussed how clocking is used to update state elements, we can discuss how to construct the state elements.

![](/figures/en/appA/page_848_image_3.svg)

<div class="figure-caption" id="fig-a-7-3">

FIGURE A.7.3 An edge-triggered methodology allows a state element to be read and written in the same clock cycle without creating a race that could lead to undetermined data values. Of course, the clock cycle must still be long enough so that the input values are stable when the active clock edge occurs.

</div>

> [!NOTE] Elaboration
> Occasionally, designers find it useful to have a small number of state elements that change on the opposite clock edge from the majority of the state elements. Doing so requires extreme care, because such an approach has effects on both the inputs and the outputs of the state element. Why then would designers ever do this? Consider the case where the amount of combinational logic before and after a state element is small enough so that each could operate in one-half clock cycle, rather than the more usual full clock cycle. Then the state element can be written on the clock edge corresponding to a half clock cycle, since the inputs and outputs will both be usable after one-half clock cycle. One common place where this technique is used is in **register files**, where simply reading or writing the register file can often be done in half the normal clock cycle. [Chapter 4](../ch04/index.md) makes use of this idea to reduce the pipelining overhead.

> [!NOTE] Margin note
> register file A state element that consists of a set of registers that can be read and written by supplying a register number to be accessed.
