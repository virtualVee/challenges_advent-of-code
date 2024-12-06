import { exampleInput, puzzleInput } from "./2024-12-02_input.js";

const transformInput = (input) =>
  input
    .split("\n")
    .map((pair) => pair.match(/[^ ]+/g).map((number) => Number(number)));

// console.log("transformExampleInput >", transformInput(exampleInput));
console.log("transformPuzzleInput >", transformInput(puzzleInput));

const exampleReports = transformInput(exampleInput);
const reportsList = transformInput(puzzleInput);

const checkIfLevelIsSafe = (reports) =>
  reports
    .map((level, index) => {
      if (level[0] > level[1] && level[index] - level[index + 1] <= 2)
        return "safe";
      if (level[0] < level[1] && level[index + 1] - level[index] <= 3)
        return "safe";
      else return "unsafe";
    })
    .filter((result) => result === "safe").length;

console.log("checkIfLevelIsSafe >", checkIfLevelIsSafe(exampleReports));
console.log("checkIfLevelIsSafe >", checkIfLevelIsSafe(reportsList));
