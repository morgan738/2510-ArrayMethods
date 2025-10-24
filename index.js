/* ****************** ForEach ****************** */

/* const arr = [1, 2, 3, 4, 5, 6, 7];
let sum = 0; */

/* const test = arr.forEach(function (element, idx) {
  console.log("Element: " + element, "Idx: " + idx);
  sum = sum + element;
  arr[idx] = element + idx;
  return true;
});
console.log("this is test --> ", test);
console.log(arr); */
/* arr.forEach((element, idx) => {
  console.log("Element: " + element, "Idx: " + idx);
}); */

/* ****************** Map ****************** */

/* const arr = [1, 2, 3, 4, 5, 6, 7];

const newArr = arr.map((element) => {
  return element * 5;
}); */
/* const newArr = arr.map((element) => element * 5); */
//console.log(newArr);

/* const carBrands = ["toyota", "nissan", "bmw", "porche", "infiniti", "ford"].map(
  (carBrand) => {
    return `<li>${carBrand}</li>`;
  }
);
console.log(carBrands); */

/* ****************** Find/Filter ****************** */

/* const arr = [1, 2, 3, 4, 5, 6, 7];

const evens = arr.filter((ele) => {
  return ele % 2 === 0;
});
console.log(evens); */

/* const arr = ["test", "nothing", "bad apple", "apple"]; */
/* const filteredArr = arr.filter((ele) => {
  return ele.length > 5;
}); */
/* const filteredArr = arr.filter((ele) => {
  return ele.includes("apple");
});
console.log(filteredArr); */
/* const result = arr.find((ele) => {
  return ele.length < 3;
}); */
/* const result = arr.find((ele) => {
  return ele.includes("apple");
});
console.log(result); */

/* ****************** Arrow/Anonymous Functions ****************** */

/*function test() {
  console.log("test");
}

const arrowTest = () => {
  console.log("test");
};

() => {
  console.log("call me");
};
console.log(arrowTest()); */

/* ****************** Reduce ****************** */

/* const arr = [1, 2, 3, 4, 5, 6, 7]; */
/* const sum = arr.reduce((accumulator, current) => {
  console.log("acc ==> ", accumulator);
  console.log("current ==> ", current);
  console.log("result ==> ", accumulator + current);
  accumulator = accumulator + current;
  return accumulator;
}, 0);
console.log("This is sum --> ", sum); */
/* const eveOdds = arr.reduce(
  (accumulator, current) => {
    if (current % 2 == 0) {
      accumulator.evens.push(current);
    } else {
      //add to odds array
      accumulator.odds.push(current);
    }
    return accumulator;
  },
  { evens: [], odds: [] }
);
 */

/* const str = "hello world";
const stats = str.split("").reduce((acc, cur) => {
  if (acc[cur] === undefined) {
    acc[cur] = 0;
  }
  acc[cur]++;
  return acc;
}, {});
console.log(stats);
 */

/* ****************** Sort ****************** */

/* 
const array = [1, 30, 4, 21, 100000];
const sortedArray = array.sort((a, b) => {
  return a - b;
});
console.log(sortedArray); */
