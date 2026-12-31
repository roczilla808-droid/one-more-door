// Each row is an out-and-back walk. Times are minutes from home to turnaround,
// library and station. Null means that the building isn't on the route.
const routes=[
 ['Market',18,10,null],['Post office',16,9,5],['Bakery',14,7,null],
 ['College',19,12,null],['Town hall',20,13,4],['Florist',15,8,null],
 ['Sports field',17,11,null],['Harbor',17,null,10],['Music school',20,6,13],
 ['Park',7,null,null],['Cafe',6,null,null],['Hilltop',23,7,6]]
const sites=['Neither','Library','Station']
function trip([name,length,library,station],site,start,limit){
 const x=[null,library,station][site]
 const visits=x===null?[]:[x,2*length-x].map(t=>({t,open:site===2||start+t<1080}))
 const points=[0,...visits.filter(v=>v.open).map(v=>v.t),2*length]
 const gaps=points.slice(1).map((t,i)=>t-points[i])
 const gap=Math.max(...gaps)
 return {name,length,visits,points,gaps,gap,ok:gap<=limit}
}
function report(site,start,limit){
 const trips=routes.map(r=>trip(r,site,start,limit))
 return {trips,count:trips.filter(t=>t.ok).length}
}
function compare(limit){
 return sites.map((name,i)=>{
 const [day,eve]=[720,1080].map(s=>report(i,s,limit).count)
 return {name,day,eve,total:day+eve,floor:Math.min(day,eve)}
 })
}
if(typeof module!=='undefined')module.exports={routes,trip,report,compare}
