function reverseLetter(str) {
  //reverse letter only 
  return str.split("").reverse().filter((chr)=>(chr>='a'&&chr<='z')||(chr>="A"&&chr<="Z")).join('');
  
}
console.log( reverseLetter("kr67han"));