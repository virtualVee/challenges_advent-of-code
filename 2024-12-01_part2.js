import { exampleInput, puzzleInput } from "./2024-12-01_input.js";

// Transform input into an array of arrays, with each of the inner arrays containing a pair - first item in pair belongs to location ID list one, second item in pair belongs to location ID list two.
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

console.log("orderList1Ascending >", orderList1Ascending(exampleLists));

// console.log(
//   "orderLocationIDList1Ascending >",
//   orderList1Ascending(locationIDLists)
// );

// Order the elements on the right side of each of the inner arrays in ascending order.
const orderList2Ascending = (list) =>
  list.map((item, index) => item[1]).sort((a, b) => a - b);

console.log("orderList2Ascending >", orderList2Ascending(exampleLists));

// console.log(
//   "orderLocationIDList2Ascending >",
//   orderList2Ascending(locationIDLists)
// );

// Save result of orderList1Ascending/orderList2Ascending into a variable, so it can be re-used.
let exampleList1 = orderList1Ascending(exampleLists);
let exampleList2 = orderList2Ascending(exampleLists);

let locationIDList1 = orderList1Ascending(locationIDLists);
let locationIDList2 = orderList2Ascending(locationIDLists);

//
// const calculateSimilarityScore = (list1, list2) => {
//   console.log("list1 >", list1);
//   console.log("list2 >", list2);
//   list1.map((item, index) => {
//     if (list2.includes(list1[item])) {
//       let test = [];
//       test.push(list2[item]);
//       console.log("t", test);
//       return test;
//     }
//     //   console.log("?", [item, list2[index]]);
//     //   return [(item, list2[index])];
//   });
//   // .reduce((obj, b, index) => {
//   //   obj[b] = ++obj[b] || 1;
//   //   console.log("obj", obj, "b", b, ">", b[0], ">", b[1]);
//   //   return obj;
//   // }, {});
// };

// console.log(
//   "calculateSimilarityScore >",
//   calculateSimilarityScore(exampleList1, exampleList2)
// ); // 31

// console.log(
//   "calculateSimilarityScore >",
//   calculateSimilarityScore(locationIDList1, locationIDList2)
// ); // ?

const result1 = exampleList1.reduce(
  (r, v) => (v in r && r[v]++, r),
  Object.fromEntries(exampleList2.map((v) => [v, 0]))
);

const result2 = exampleList2.reduce(
  (r, v) => (v in r && r[v]++, r),
  Object.fromEntries(exampleList1.map((v) => [v, 0]))
);

const biglist1 = locationIDList1.reduce(
  (r, v) => (v in r && r[v]++, r),
  Object.fromEntries(locationIDList2.map((v) => [v, 0]))
);

const biglist2 = locationIDList2.reduce(
  (r, v) => (v in r && r[v]++, r),
  Object.fromEntries(locationIDList1.map((v) => [v, 0]))
);

const mix = { ...result1, ...result2 };
const mix2 = { ...biglist1, ...biglist2 };

// console.log(result1, result2, ">>>>", mix);

let merge = mix;
let merge2 = mix2;

// for (const property in merge) {
//   //   console.log(`${property}: ${merge[property]}`);
//   //   console.log(Number(property) * merge[property]);
//   console.log(
//     ">>>",
//     merge[property] > 1
//       ? Number(property) * merge[property] * Number(property)
//       : Number(property) * merge[property]
//   );
//   //   merge[property] > 1
//   //     ? Number(property) * merge[property] * Number(property)
//   //     : Number(property) * merge[property];
// }

// console.log("listing", listing(merge));

let finalTest = (bla) => {
  let sum = [];
  for (const property in bla) {
    //   console.log(`${property}: ${merge[property]}`);
    //   console.log(Number(property) * merge[property]);
    // console.log(
    //   ">>>",
    //   bla[property] > 1
    //     ? Number(property) * bla[property] * Number(property)
    //     : Number(property) * bla[property]
    // );

    bla[property] > 1
      ? sum.push(Number(property) * bla[property])
      : sum.push(Number(property) * bla[property]);
  }
  return sum.reduce((acc, cv) => acc + cv, 0);
};

console.log(finalTest(merge));
console.log(finalTest(merge2));
