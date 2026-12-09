function divisibleBy(numbers, divisor){
  const newarr=numbers.filter(iteam=>iteam%divisor===0);
  return newarr;
​
}
console.log(divisibleBy([1, 2, 3, 4, 5, 6], 2 ));