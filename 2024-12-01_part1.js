import { exampleInput, puzzleInput } from "./2024-12-01_input.js";

// Transform input into an array of arrays. Each of the inner arrays contains a pair - first item in pair belongs to location ID list one, second item in pair belongs to location ID list two.
const transformInput = (input) =>
  input
    .split("\n")
    .map((pair) => pair.match(/[^ ]+/g).map((number) => Number(number)));

// console.log("transformExampleInput >", transformInput(exampleInput));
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

// Save result of orderExampleList1Ascending & orderExampleList2Ascending into variables, so it can be re-used.
let exampleList1 = orderList1Ascending(exampleLists);
let exampleList2 = orderList2Ascending(exampleLists);

// console.log("exampleList1>", exampleList1);
// console.log("exampleList2>", exampleList2);

let locationIDList1 = orderList1Ascending(locationIDLists);
let locationIDList2 = orderList2Ascending(locationIDLists);

// console.log("locationIDList1 >", locationIDList1);
// console.log("locationIDList1 >", locationIDList2);

// Use both lists to calculate the total distance between them - sum the distances between each of the value pairs.
const calculateDistance = (list1, list2) =>
  list1
    .map((item, index) => [item, list2[index]])
    .reduce(
      (accumulator, currentValue) =>
        currentValue[0] > currentValue[1]
          ? accumulator + (currentValue[0] - currentValue[1])
          : accumulator + (currentValue[1] - currentValue[0]),
      0
    );

console.log(
  "calculateDistance (exampleInput) >",
  calculateDistance(exampleList1, exampleList2)
); // 11

console.log(
  "calculateDistance (puzzleInput) >",
  calculateDistance(locationIDList1, locationIDList2)
); // 1223326
