function displayValue(value) {
  //each month has 28 days
  let minPerHours=60;
  let minPerDay=60*24;
  let minPerWeek=60*24*7;
  let minPerMonth=60*24*28;
  
  let month= Math.floor(value/ minPerMonth);
  month=month===0? "":month===1? month+" month ":month +" months "
  let remainder=value %  minPerMonth
  let week=Math.floor(remainder/minPerWeek);
  week=week===0? "":week===1? week+" week ": week+" weeks "
  remainder%=minPerWeek;
  let day=Math.floor(remainder/minPerDay);
  day=day===0? "":day===1? day+" day ": day+" days "
   remainder%= minPerDay;
  let hours=Math.floor(remainder/minPerHours);
  hours=hours===0? "":hours===1? hours+" hour ": hours+" hours ";
   remainder%=minPerHours;
  let minutes=remainder ===0? "":remainder===1? remainder+" minute " :remainder+" minutes ";
    return `${month}${week}${day}${hours}${minutes}`.trim();
}
console.log( displayValue(52874));
console.log( displayValue(100));