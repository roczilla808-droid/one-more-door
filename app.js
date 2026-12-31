const $=id=>document.getElementById(id)
const clock=t=>(Math.floor(t/60)%12||12)+':'+String(t%60).padStart(2,'0')
let site=1,index=0
for(let i=10;i<=24;i++)$('limit').add(new Option(i+' min',i,false,i===16))
const buttons=[...$('sites').children]
buttons.forEach((b,i)=>b.onclick=()=>{site=i;render()})
for(const b of $('jump').children)b.onclick=()=>{$('start').value=b.dataset.t;render()}
$('limit').onchange=$('start').oninput=render
routes.forEach(([name],i)=>{
 const b=document.createElement('button')
 b.innerHTML='<span>'+name+'</span><span class="track"><i></i><em></em></span><b></b>'
 b.onclick=()=>{index=i;render()}
 $('list').append(b)
})
function render(){
 const s=+$('start').value,l=+$('limit').value
 const {trips,count}=report(site,s,l)
 buttons.forEach((b,i)=>b.setAttribute('aria-pressed',i===site))
 $('clock').textContent=clock(s)+' PM'
 $('start').setAttribute('aria-valuetext',clock(s)+' PM')
 $('result').textContent=count+'/12 fit'
 trips.forEach((t,i)=>{
 const b=$('list').children[i]
 b.setAttribute('aria-pressed',i===index)
 b.querySelector('i').style.width=t.gap/46*100+'%'
 b.querySelector('i').className=t.ok?'':'over'
 b.querySelector('em').style.left=l/46*100+'%'
 b.querySelector('b').textContent=(t.ok?'Fit ':'Over ')+t.gap
 })
 const a=trips[index],end=a.length*2,pos=t=>100*t/end+'%'
 $('route').textContent=a.name+' · '+end+' min round trip'
 $('verdict').textContent=(a.ok?'Within limit':'Over limit')+' · '+a.gap+' min gap'
 const events=[{t:0,label:'Home'},...a.visits.map(v=>({...v,label:v.open?'Open':'Closed'})),{t:end,label:'Home'}]
 $('path').className=a.visits.length&&a.visits[0].t/end<0.2?'compact':''
 $('path').innerHTML=a.gaps.map((g,i)=>{
 const p=a.points[i]
 return '<i class="'+(g>l?'bad':'')+'" style="left:'+pos(p)+';width:'+pos(g)+'"></i><em style="left:'+pos(p+g/2)+'">'+g+'m</em>'
 }).join('')+events.map(e=>'<span class="'+(e.open===false?'closed':'')+'" style="left:'+pos(e.t)+'">'+e.label+'<br>'+clock(s+e.t)+'</span>').join('')
 $('why').textContent=(a.visits.length?sites[site]+' is '+a.visits.map(v=>(v.open?'open':'closed')+' at '+clock(s+v.t)).join(' and ')+'. ':'No funded restroom on this route. ')+'Home at '+clock(s+end)+'.'
 const data=compare(l)
 function best(k){return Math.max(...data.map(r=>r[k]))}
 function winners(k){return data.filter(r=>r[k]===best(k)).map(r=>r.name).join(' / ')}
 $('table').innerHTML=data.map(r=>'<tr><th scope="row">'+r.name+'</th><td>'+r.day+'/12</td><td>'+r.eve+'/12</td>'+['total','floor'].map(k=>'<td class="'+(r[k]===best(k)?'win':'')+'">'+r[k]+'</td>').join('')+'</tr>').join('')
 $('choice').textContent='Most trips across both times — '+winners('total')+'. Best result in the weaker time slot — '+winners('floor')+'.'
}
render()

