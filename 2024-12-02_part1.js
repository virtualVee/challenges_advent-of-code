import { exampleInput, puzzleInput } from "./2024-12-02_input.js";

const transformInput = (input) =>
  input
    .split("\n")
    .map((pair) => pair.match(/[^ ]+/g).map((number) => Number(number)));

console.log("transformExampleInput >", transformInput(exampleInput));
console.log("transformPuzzleInput >", transformInput(puzzleInput));

const exampleReports = transformInput(exampleInput);
const reportsList = transformInput(puzzleInput);

// let report = [7, 6, 4, 2, 1];
// let report = [1, 2, 7, 8, 9];
// let report = [9, 7, 6, 2, 1];
// let report = [1, 3, 2, 4, 5];
// let report = [8, 6, 4, 4, 1];
// let report = [1, 3, 6, 7, 9];

// const checkLevelIsSafe = (report) => {};

// console.log("checkLevelIsSafe >", checkLevelIsSafe(report));
