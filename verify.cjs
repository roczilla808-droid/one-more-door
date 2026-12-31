const {chromium}=require('playwright'),assert=require('node:assert/strict')
;(async()=>{
const b=await chromium.launch({channel:'msedge'})
try{
const p=await b.newPage({offline:true})
const url=f=>require('url').pathToFileURL(__dirname+'/'+f).href
await p.goto(url('One-More-Door.html'))
await p.click('[data-t="1054"]')
assert.match(await p.innerText('#verdict'),/26 min/)
await p.goto(url('Walkthrough.webm'))
console.log(await p.evaluate(async()=>{const v=document.querySelector('video');v.muted=true;await v.play();v.currentTime=12;await new Promise(r=>v.onseeked=r);return [v.videoWidth,v.videoHeight,v.currentTime,v.duration]}))
}finally{await b.close()}
})()
