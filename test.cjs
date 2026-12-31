const {routes,trip,report,compare}=require('./model')
const assert=require('node:assert/strict')
assert.deepEqual(compare(16).map(r=>[r.day,r.eve,r.total,r.floor]),[[2,2,4,2],[9,2,11,2],[4,4,8,4]])
assert.deepEqual(trip(routes[0],1,1053,16).gaps,[10,16,10])
assert.deepEqual(trip(routes[0],1,1054,16).gaps,[10,26])
assert.equal(trip(routes[0],1,720,15).ok,false)
let cases=0
for(let site=0;site<=2;site++)for(let start=720;start<=1110;start++)for(let limit=10;limit<=24;limit++){
 for(const [i,r] of routes.entries()){
 const stop=site?r[site+1]:null
 let longest=0,elapsed=0
 for(let m=1;m<=2*r[1];m++){
 longest=Math.max(longest,++elapsed)
 if(Math.min(m,2*r[1]-m)===stop&&(site===2||start+m<1080))elapsed=0
 }
 const a=trip(r,site,start,limit)
 assert.equal(a.gap,longest)
 assert.equal(a.ok,longest<=limit)
 cases++
 }
}
console.log(cases,'route cases passed')
