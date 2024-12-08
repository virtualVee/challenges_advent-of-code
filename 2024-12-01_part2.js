import { exampleInput, puzzleInput } from "./2024-12-01_input.js";

// Transform input into an array of arrays. Each of the inner arrays contains a pair - first item in pair belongs to location ID list one, second item in pair belongs to location ID list two.
const transformInput = (input) =>
  input
    .split("\n")
    .map((pair) => pair.match(/[^ ]+/g).map((number) => Number(number)));

// console.log("transformInput(exampleInput)>", transformInput(exampleInput));
// console.log("transformInput(puzzleInput) >", transformInput(puzzleInput));

// Save result of transformInput into variables, so they can be re-used.
const exampleLists = transformInput(exampleInput);

// console.log("exampleLists >", exampleLists);

const locationIDLists = transformInput(puzzleInput);

// console.log("locationIDLists >", locationIDLists);

// Order the elements inside each of the inner arrays in ascending order. Passing index 0 orders items on the left, passing index 1 orders items on the right.
const orderListAscending = (list, spot) =>
  list.map((item, index) => item[spot]).sort((a, b) => a - b);

// console.log(
//   "orderListAscending(exampleLists, 0) >",
//   orderListAscending(exampleLists, 0)
// );
// console.log(
//   "orderListAscending(exampleLists, 1) >",
//   orderListAscending(exampleLists, 1)
// );
// console.log(
//   "orderListAscending(locationIDLists, 0) >",
//   orderListAscending(locationIDLists, 0)
// );
// console.log(
//   "orderListAscending(locationIDLists, 1) >",
//   orderListAscending(locationIDLists, 1)
// );

// Save results of orderListAscending into variables, so they can be re-used.
const exampleList1 = orderListAscending(exampleLists, 0);
const exampleList2 = orderListAscending(exampleLists, 1);

// console.log("exampleList1 >", exampleList1);
// console.log("exampleList2 >", exampleList2);

const locationIDList1 = orderListAscending(locationIDLists, 0);
const locationIDList2 = orderListAscending(locationIDLists, 1);

// console.log("locationIDList1 >", locationIDList1);
// console.log("locationIDList2 >", locationIDList2);

// Count how many times each value occurs in each of the lists.
const countOccurrences = (array1, array2) =>
  array1.reduce(
    (accumulator, value) => (
      value in accumulator && accumulator[value]++, accumulator
    ),
    Object.fromEntries(array2.map((value) => [value, 0]))
  );

// console.log(
//   "countOccurrences(exampleList2, exampleList1) >",
//   countOccurrences(exampleList2, exampleList1)
// );
// console.log(
//   "countOccurrences(exampleList1, exampleList2) >",
//   countOccurrences(exampleList1, exampleList2)
// );
// console.log(
//   "countOccurrences(locationIDList2, locationIDList1) >",
//   countOccurrences(locationIDList2, locationIDList1)
// );
// console.log(
//   "countOccurrences(locationIDList1, locationIDList2) >",
//   countOccurrences(locationIDList1, locationIDList2)
// );

// Save result (as an array containing objects) of countOccurrences into variables, so they can be re-used.
const exampleOccurrences = [
  countOccurrences(exampleList2, exampleList1),
  countOccurrences(exampleList1, exampleList2),
];

// console.log("exampleOccurrences >", exampleOccurrences);

const puzzleOccurrences = [
  countOccurrences(locationIDList2, locationIDList1),
  countOccurrences(locationIDList1, locationIDList2),
];

// console.log("puzzleOccurrences", puzzleOccurrences);

// Merge existing objects into a single object. Ensure count of occurrences remains accurate - if 3 appears 3 times, 3 * 3 = 9.
const mergeLists = (lists) => {
  const result = {};
  lists.forEach((list) => {
    for (let [key, value] of Object.entries(list)) {
      if (result[key]) {
        result[key] *= value;
      } else {
        result[key] = value;
      }
    }
  });
  return result;
};

// console.log("mergeLists (exampleOccurrences)", mergeLists(exampleOccurrences));

// Save result of mergeLists into variables, so they can be re-used.
const exampleFinalCount = mergeLists(exampleOccurrences);
const puzzleFinalCount = mergeLists(puzzleOccurrences);

// Use both lists to calculate the similarity score between them - multiply repeat occurrences and sum up the total occurrence (both single and multiple)
const calculateSimilarityScore = (list) => {
  let similarityScore = [];
  for (const number in list) {
    similarityScore.push(Number(number) * list[number]);
  }
  return similarityScore.reduce((acc, cv) => acc + cv, 0);
};

console.log(
  "calculateSimilarityScore (example) >",
  calculateSimilarityScore(exampleFinalCount)
); // 31

console.log(
  "calculateSimilarityScore (puzzle) >",
  calculateSimilarityScore(puzzleFinalCount)
); // 21070419
