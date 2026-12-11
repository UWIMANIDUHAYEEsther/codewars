function filterString(value) {
  const num= value.split("").filter(n=>(n>=0&&n<=9)).join("");
  return Number(num);
}
console.log(filterString("a1b2c3"))