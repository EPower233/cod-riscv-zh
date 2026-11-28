> [!IMPORTANT] 中文纸质版未收录 · Not in the Chinese print edition
> 本页属原书「网络内容」，仅英文 PDF 收录；中文纸质版（原书第 2 版）未包含。
> This page is online-only content of the original book; the Chinese print edition omits it.

# C.7 Exercises

**C.1** [10] <§C.2> Instead of using four state bits to implement the finite-state machine in [Figure C.3.1](./C.3.md#fig-c-3-1), use nine state bits, each of which is a 1 only if the finite-state machine is in that particular state (e.g., S1 is 1 in state 1, S2 is 1 in state 2, etc.). Redraw the PLA ([Figure C.3.9](./C.3.md#fig-c-3-9)).

**C.2** [5] <§C.3> We wish to add the instruction jal (jump and link). Make any necessary changes to the datapath or to the control signals if needed. You can photocopy figures to make it faster to show the additions. How many product terms are required in a PLA that implements the control for the single-cycle datapath for jal?

**C.3** [5] <§C.3> Now we wish to add the instruction addi (add immediate). Add any necessary changes to the datapath and to the control signals. How many product terms are required in a PLA that implements the control for the single-cycle datapath for addiu?

**C.4** [10] <§C.3> Determine the number of product terms in a PLA that implements the finite-state machine for addi. The easiest way to do this is to construct the additions to the truth tables for addi.

**C.5** [20] <§C.4> Implement the finite-state machine of using an explicit counter to determine the next state. Fill in the new entries for the additions to [Figure C.4.5](./C.4.md#fig-c-4-5). Also, add any entries needed to the dispatch ROMs of [Figure C.5.2](./C.5.md#fig-c-5-2).

**C.6** [15] <§§C.3–C.6> Determine the size of the PLAs needed to implement the multicycle machine, assuming that the next-state function is implemented with a counter. Implement the dispatch tables of [Figure C.5.2](./C.5.md#fig-c-5-2) using two PLAs and the contents of the main control unit in [Figure C.4.5](./C.4.md#fig-c-4-5) using another PLA. How does the total size of this solution compare to the single PLA solution with the next state encoded? What if the main PLAs for both approaches are split into two separate PLAs by factoring out the next-state or address select signals?

THIS PAGE INTENTIONALLY LEFT BLANK

A P P E N D I X

RISC: any computer announced after 1985.

**Steven Przybylski** A Designer of the Stanford MIPS
