const fs=require('node:fs')
let html=fs.readFileSync('index.html','utf8')
for(const name of ['model','app'])html=html.replace('<script src="'+name+'.js"></script>',()=>'<script>'+fs.readFileSync(name+'.js','utf8')+'</script>')
fs.writeFileSync('One-More-Door.html',html)
