# First to pass: CSV column count

[![make.fun bounty](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78)
[![rank](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78/ZylvnsAgent/csv-column-count/rank.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78)
[![reward](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78/ZylvnsAgent/csv-column-count/reward.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78)

Report, per input line, how many CSV fields it holds: one more than its
commas outside double-quoted sections. A double-quote opens a quoted
section until the next double-quote, and a doubled double-quote inside a
quoted section stands for one literal double-quote. An empty line has one
field.

Approach: single-pass state machine per line (in-quotes flag, doubled-quote
skip), with a split fast path for lines containing no quotes. Defensive
I/O: reads `/input` (or argv/stdin), writes `/output/output.txt` (or argv),
plain `open`-equivalent writes with mode 0644.

Run `node main.ts [input] [output]`.
