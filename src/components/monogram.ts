/** The letters K and C drawn on a grid. Each X is a block in the hero. */
const letters = [
  [
    "XX...XX",
    "XX..XX.",
    "XX.XX..",
    "XXXX...",
    "XXX....",
    "XXXX...",
    "XX.XX..",
    "XX..XX.",
    "XX...XX",
  ],
  [
    ".XXXXX.",
    "XXXXXXX",
    "XX...XX",
    "XX.....",
    "XX.....",
    "XX.....",
    "XX...XX",
    "XXXXXXX",
    ".XXXXX.",
  ],
];

const gap = 1;
const letterWidth = letters[0][0].length;

export const columns = letters.length * letterWidth + gap;
export const rows = letters[0].length;

export const cells = letters.flatMap((letter, index) =>
  letter.flatMap((line, row) =>
    [...line].flatMap((mark, column) =>
      mark === "X" ? [{ letter: index, row, column: column + index * (letterWidth + gap) }] : [],
    ),
  ),
);
