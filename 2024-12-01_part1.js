import { exampleInput, puzzleInput } from "./2024-12-01_input.js";

// Transform input into an array of arrays. Each of the inner arrays contains a pair - first item in pair belongs to location ID list one, second item in pair belongs to location ID list two.
const transformInput = (input) =>
  input
    .split("\n")
    .map((pair) => pair.match(/[^ ]+/g).map((number) => Number(number)));

// console.log("transformInput(exampleInput) >", transformInput(exampleInput));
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
  "calculateDistance (example) >",
  calculateDistance(exampleList1, exampleList2)
); // 11

console.log(
  "calculateDistance (puzzle) >",
  calculateDistance(locationIDList1, locationIDList2)
); // 1223326
