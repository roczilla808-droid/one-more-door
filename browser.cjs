const {chromium}=require('playwright'),assert=require('node:assert/strict')
const fs=require('node:fs')
;(async()=>{
const browser=await chromium.launch({channel:'msedge'})
try{
for(const width of [360,1280]){
 const viewport={width,height:960}
 const record=width===1280&&process.argv.includes('--record')
 const p=await browser.newPage({offline:true,viewport,...(record?{recordVideo:{dir:'.',size:viewport}}:{})})
 const pause=ms=>p.waitForTimeout(record?ms:280)
 await p.goto(require('url').pathToFileURL(__dirname+'/index.html').href)
 const click=t=>p.getByRole('button',{name:t,exact:true}).click()
 const check=async(s,t)=>assert((await p.innerText(s)).includes(t))
 await check('#verdict','Within limit')
 await pause(3500)
 await click('5:34 PM')
 await pause(4000)
 await check('#why','closed at 6:00')
 await check('#verdict','26 min')
 await p.screenshot({path:width===360?'mobile.png':'return.png',fullPage:true})
 await click('Noon')
 await check('#result','9/12')
 await pause(3000)
 await click('6 PM')
 await check('#result','2/12')
 await pause(3000)
 await click('Station')
 await check('#result','4/12')
 await pause(2500)
 await p.locator('#list button').nth(7).click()
 await pause(4000)
 const v=p.video()
 if(record){await p.close();await v.saveAs('Walkthrough.webm');await v.delete();continue}
 await click('Library');await click('Noon');await p.locator('#list button').first().click()
 await p.selectOption('#limit','15')
 await check('#verdict','Over limit')
 await p.selectOption('#limit','16')
 await click('5:33 PM')
 await p.press('#start','ArrowRight')
 await check('#verdict','26 min')
 for(const site of ['Neither','Library','Station']){
 await click(site)
 for(const b of await p.locator('#list button').all()){
 await b.click()
 assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
 }}
 await p.close()
 console.log(width,'passed')
}
}finally{await browser.close()}
})()
