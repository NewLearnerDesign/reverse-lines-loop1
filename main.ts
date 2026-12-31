// Reverse the lines of a file, byte for byte.
//
// Lines are separated by LF (0x0A) only. A trailing LF ends the last line
// (it does not create an extra empty line); a final line without LF is
// still a line and gains a final LF in the output. An empty file gives
// empty output. Every other byte -- CR, BOM, tabs, NUL, multi-byte UTF-8 --
// is line content and is preserved exactly, so all work is done on raw
// Buffers with no text decoding or encoding normalisation.
//
// Usage:
//   node main.ts <input-file>   write the reversed lines to stdout
//   node main.ts                read the only /input/<id>.in file and
//                               write /output/<id>.out (the grader mode;
//                               MAKEFUN_INPUT_DIR / MAKEFUN_OUTPUT_DIR
//                               override the directories when set)
import { readdirSync, readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const LF = 0x0a;

function reverseLines(data) {
  if (data.length === 0) return Buffer.alloc(0);

  // Record the start offset of every line. Buffer.indexOf scans natively,
  // so this stays fast on a 1,000,000-line file where a per-byte JS loop
  // plus a Buffer.concat of millions of pieces would not. When the file
  // ends with LF, the segment after that last LF is not a line, so no
  // start offset is recorded for it.
  const starts = [0];
  let pos = data.indexOf(LF);
  while (pos !== -1) {
    if (pos + 1 < data.length) starts.push(pos + 1);
    pos = data.indexOf(LF, pos + 1);
  }

  // The output is exactly as long as the input, plus one byte when the
  // last line has no LF of its own and must gain one. Allocate it once
  // and copy each line (without its LF) into place in reverse order,
  // writing the LF after it.
  const endsWithLf = data[data.length - 1] === LF;
  const out = Buffer.allocUnsafe(data.length + (endsWithLf ? 0 : 1));
  let writePos = 0;
  for (let i = starts.length - 1; i >= 0; i--) {
    const lineStart = starts[i];
    // This line ends just before its LF, or at end of file for a final
    // line without one.
    const lineEnd =
      i + 1 < starts.length
        ? starts[i + 1] - 1
        : endsWithLf
          ? data.length - 1
          : data.length;
    data.copy(out, writePos, lineStart, lineEnd);
    writePos += lineEnd - lineStart;
    out[writePos++] = LF;
  }
  return out;
}

const argPath = process.argv[2];
if (argPath !== undefined) {
  process.stdout.write(reverseLines(readFileSync(argPath)));
} else {
  const inputDir = process.env.MAKEFUN_INPUT_DIR || "/input";
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  const inputName = readdirSync(inputDir)
    .filter((name) => name.endsWith(".in"))
    .sort()[0];
  const id = inputName.slice(0, -".in".length);
  const result = reverseLines(readFileSync(join(inputDir, inputName)));
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, `${id}.out`), result);
}
