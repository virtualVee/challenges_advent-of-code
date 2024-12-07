import { exampleInput, puzzleInput } from "./2024-12-01_input.js";

// Transform input into an array of arrays. Each of the inner arrays contains a pair - first item in pair belongs to location ID list one, second item in pair belongs to location ID list two.
const transformInput = (input) =>
  input
    .split("\n")
    .map((pair) => pair.match(/[^ ]+/g).map((number) => Number(number)));

console.log("transformExampleInput >", transformInput(exampleInput));
// console.log("transformPuzzleInput >", transformInput(puzzleInput));

// Save result of transformInput into a variable, so it can be re-used.
const exampleLists = transformInput(exampleInput);

// console.log("exampleLists >", exampleLists);

const locationIDLists = transformInput(puzzleInput);

// console.log("locationIDLists >", locationIDLists);

// Order the elements on the left side of each of the inner arrays in ascending order.
const orderList1Ascending = (list) =>
  list.map((item, index) => item[0]).sort((a, b) => a - b);

// console.log("orderExampleList1Ascending >", orderList1Ascending(exampleLists));

// console.log(
//   "orderLocationIDList1Ascending >",
//   orderList1Ascending(locationIDLists)
// );

// Order the elements on the right side of each of the inner arrays in ascending order.
const orderList2Ascending = (list) =>
  list.map((item, index) => item[1]).sort((a, b) => a - b);

// console.log("orderExampleList2Ascending >", orderList2Ascending(exampleLists));

// console.log(
//   "orderLocationIDList2Ascending >",
//   orderList2Ascending(locationIDLists)
// );

// Save result of orderList1Ascending & orderList2Ascending (example input) into variables, so it can be re-used.
let exampleList1 = orderList1Ascending(exampleLists);
let exampleList2 = orderList2Ascending(exampleLists);

// console.log("exampleList1>", exampleList1);
// console.log("exampleList2>", exampleList2);

// Save result of orderList1Ascending & orderList2Ascending (puzzle input) into variables, so it can be re-used.
let locationIDList1 = orderList1Ascending(locationIDLists);
let locationIDList2 = orderList2Ascending(locationIDLists);

// console.log("locationIDList1 >", locationIDList1);
// console.log("locationIDList1 >", locationIDList2);

// =================================>
// Use both lists to calculate the similarity score between them - multiply repeat occurrences and sum up the total occurrence (both single and multiple).

const countOccurrences = (array1, array2) =>
  array1.reduce(
    (accumulator, value) => (
      value in accumulator && accumulator[value]++, accumulator
    ),
    Object.fromEntries(array2.map((value) => [value, 0]))
  );

console.log(
  "countExampleOccurrences1 >",
  countOccurrences(exampleList2, exampleList1)
);

console.log(
  "countExampleOccurrences2 >",
  countOccurrences(exampleList1, exampleList2)
);

// // console.log(
// //   "countPuzzleOccurrences1 >",
// //   countOccurrences(locationIDList2, locationIDList1)
// // );

// // console.log(
// //   "countPuzzleOccurrences2 >",
// //   countOccurrences(locationIDList1, locationIDList1)
// // );

// // Save result of countOccurrences (exampleList1 & exampleList2) into variables, so it can be re-used.
const exampleOccurrences1 = countOccurrences(exampleList2, exampleList1);

// // console.log("exampleOccurrences1 >", exampleOccurrences1);

const exampleOccurrences2 = countOccurrences(exampleList1, exampleList2);

// // console.log("exampleOccurrences2 >", exampleOccurrences1);

// // Save result of countOccurrences (locationIDList1 & locationIDList2) into variables, so it can be re-used.
const puzzleOccurrences1 = countOccurrences(locationIDList2, locationIDList1);

// // console.log("puzzleOccurrences1 >", puzzleOccurrences1);

const puzzleOccurrences2 = countOccurrences(locationIDList1, locationIDList2);

// console.log("puzzleOccurrences2 >", puzzleOccurrences2);

// // Combine both results for countOccurrences (example input) into a single object.
// const combineExampleOccurrences = {
//   ...exampleOccurrences1,
//   ...exampleOccurrences2,
// };

// console.log("combineExampleOccurrences >", combineExampleOccurrences);

// // Combine both results for countOccurrences (puzzle input) into a single object.
// const combinePuzzleOccurrences = {
//   ...puzzleOccurrences1,
//   ...puzzleOccurrences2,
// };

// // console.log("combinePuzzleOccurrences >", combinePuzzleOccurrences);

// //   let similarityScore = [];
// //   for (const number in list) {
// //     // console.log(
// //     //   "count >",
// //     //   list[number],
// //     //   "count >=1 >",
// //     //   list[number] >= 1,
// //     //   "num in list >",
// //     //   number
// //     // );
// //     // console.log(
// //     //   Number(number) * list[number],
// //     //   Number(number) * list[number] * list[number],
// //     //   list[number]
// //     // );
// //     list[number] > 1
// //       ? similarityScore.push(Number(number) * list[number])
// //       : similarityScore.push(Number(number) * list[number]);
// //     // similarityScore.push(Number(number) * list[number] * list[number]);
// //     // similarityScore.push(Number(number) * list[number]);
// //     // if ((list[number] = 1)) {
// //     //   similarityScore.push(Number(number) * list[number]);
// //     // } else if (list[number] >= 2) {
// //     //   similarityScore.push(Number(number) * list[number] * Number(number));
// //   }
// //   // console.log(">>>", similarityScore);
// //   // similarityScore.push(Number(number) * list[number] * Number(number));
// //   // } else {
// //   // console.log(similarityScore);
// //   return similarityScore.reduce((acc, cv) => acc + cv, 0);
// // };

// // console.log(
// //   "calculateSimilarityScore (example)>",
// //   calculateSimilarityScore(combineExampleOccurrences)
// // ); // 31

// // console.log(
// //   "calculateSimilarityScore (puzzle) >",
// //   calculateSimilarityScore(combinePuzzleOccurrences)
// // ); // 21070419

let test = [exampleOccurrences1, exampleOccurrences2];
let test2 = [puzzleOccurrences1, puzzleOccurrences2];

// // console.log("works?", test);

const mergeFruits = (data) => {
  const result = {}; //(1)

  data.forEach((basket) => {
    //(2)
    for (let [key, value] of Object.entries(basket)) {
      // console.log(result[key], key, value);
      //(3)
      if (result[key]) {
        //(4)
        result[key] *= value; //(5)
      } else {
        //(6)
        result[key] = value;
      }
    }
  });
  return result; //(7)
};

const mergedObject = mergeFruits(test);
const mergedObject2 = mergeFruits(test2);

console.log("correct merge", mergedObject);

const calculateSimilarityScore = (list) => {
  let similarityScore = [];
  for (const number in list) {
    similarityScore.push(Number(number) * list[number]);
  }
  return similarityScore.reduce((acc, cv) => acc + cv, 0);
};

// const total = Object.values(add).reduce((t, { value }) => t + value, 0);

console.log(
  "calculateSimilarityScore (example)>",
  calculateSimilarityScore(mergedObject)
); // 31

console.log(
  "calculateSimilarityScore (puzzle) >",
  calculateSimilarityScore(mergedObject2)
); // 21070419
