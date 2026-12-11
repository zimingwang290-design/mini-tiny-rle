# Notes for the Tiny RLE entry

- Input: line 1 is T, then T lines of capital letters; output one encoded line
  per input line, runs written as decimal length + letter (AAABBC -> 3A2B1C).
- The golf rests on one key observation: after stripping the first line, a single
  whole-text replace with `/(.)\1*/g` encodes every line at once. This works because
  in JavaScript regular expressions, the `.` character (and by extension backreference
  captures matching any character) by default never matches newline characters (`\n` / line terminators)
  unless the `s` (dotAll) flag is enabled. Consequently, repetition runs cannot cross line boundaries,
  newlines pass through completely untouched, and no explicit line-by-line split/map/join is required.
- fs functions are destructured to one-letter names; the input filename is
  found with readdirSync('/input')[0] and turned into the output name with
  replace('in','out').

## Verification
Simulated test cases and results:
- `AAABBC` -> `3A2B1C`
- `K` -> `1K`
- `AABAA` -> `2A1B2A`
- 10,000 `Z`'s -> `10000Z`
Final `main.ts` size: 192 bytes.


