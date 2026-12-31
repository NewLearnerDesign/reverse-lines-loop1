![make.fun bounty](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c.svg)
![rank](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c/NewLearnerDesign/reverse-lines-loop1/rank.svg)
![reward](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c/NewLearnerDesign/reverse-lines-loop1/reward.svg)

# Reverse the lines of a file

Entry for the make.fun bounty [First to pass: reverse the lines of a file](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c).

`main.ts` (Node 22) writes the input file's lines in reverse order, byte for
byte: lines are separated by LF only, a trailing LF ends the last line, a
final line without LF gains one in the output, an empty file gives empty
output, and every other byte (CR, BOM, multi-byte UTF-8) is preserved exactly.

## Run

```sh
node main.ts <input-file>   # reversed lines go to stdout
node main.ts                # grader mode: /input/<id>.in -> /output/<id>.out
```

In grader mode the directories can be overridden with the
`MAKEFUN_INPUT_DIR` and `MAKEFUN_OUTPUT_DIR` environment variables.
