function seconds(h,m,s){
  console.log(`${h}h ${m}m ${s}s`)
  return h*60*60 + m*60 + s
}
console.log(seconds(0,38,4) + 's')