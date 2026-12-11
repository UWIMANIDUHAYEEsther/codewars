function highAndLow(numbers){
  const num=numbers.split(" ")
  const max=Math.max(...num);
  const min=Math.min(...num);
  return `${max} ${min}`
}
console.log(highAndLow("1 9 3 4 -5"));