import fs from 'node:fs/promises';
const sample=JSON.parse(await fs.readFile(new URL('./capture.json',import.meta.url),'utf8'));
const request={...sample.request,system:'Write exactly three bare OpenUI Lang assignments and no other text. The template below shows the required references and component names. Change only the two descriptive station titles.\n'+sample.program};
const result=await fetch('http://127.0.0.1:11434/api/generate',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(request)});
if(!result.ok)throw Error(await result.text());
const {model,created_at,response}=await result.json();
const program=response.trim().replace(/^\x60{3}[^\n]*\n/,'').replace(/\n\x60{3}$/,'');
const lines=program.split(/\r?\n/);
const root=lines[0]?.match(/^root\s*=\s*PrintRoom\(("[^"]+"),\s*(\w+),\s*(\w+)\)$/);
function station(line,name,component){
 return line?.match(new RegExp('^'+name+'\\s*=\\s*'+component+'\\(("[^"]+")\\)$'));
}
if(lines.length!==3||!root||!station(lines[1],root[2],'PrintSheet')||!station(lines[2],root[3],'StreetProof'))throw Error('Rejected an unsupported composition. Existing capture has been preserved.\n'+response);
await fs.writeFile(new URL('./capture.json',import.meta.url),JSON.stringify({request,model,created_at,response,program},null,2)+'\n');
console.log(program);