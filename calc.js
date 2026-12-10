const totalSeconds = 2*60*60 + 6*60 + 12
function seconds(h,m,s){
  console.log(`${h}h ${m}m ${s}s`)
  return h*60*60 + m*60 + s
}
const current = seconds(0,43,18)
console.log(current + 's')
console.log(((current/totalSeconds)*100).toFixed(0) + '%')
