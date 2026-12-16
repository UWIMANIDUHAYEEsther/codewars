function distinct(a) {
  const arr=[...new Set(a)]
  return arr;
}
console.log(distinct([1, 2, 1, 1, 3, 2]));