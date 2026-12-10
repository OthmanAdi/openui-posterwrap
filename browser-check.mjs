import assert from 'node:assert/strict';import fs from 'node:fs/promises';import {chromium} from '@playwright/test';
const browser=await chromium.launch({channel:process.env.BROWSER_CHANNEL||'msedge'}),url=process.argv[2]||'http://127.0.0.1:4633/',errors=[];
await fs.mkdir('evidence',{recursive:true});
try{for(const [size,width,height] of [['desktop',1280,800],['mobile',390,844]]){
 const p=await browser.newPage({viewport:{width,height}});p.on('pageerror',err=>errors.push(err.message));
 await p.goto(url);await p.getByRole('heading',{name:'PosterWrap'}).waitFor();
 const read=()=>p.locator('.readout>b').innerText();
 assert.equal(await read(),'76%');await p.screenshot({path:'evidence/'+size+'-open.png',fullPage:true});
 await p.getByRole('button',{name:'Stacked'}).click();assert.equal(await read(),'100%');
 const angle=p.getByRole('slider',{name:'Approach angle'});
 await angle.focus();await angle.press('End');assert.equal(await read(),'0%');
 await p.getByRole('button',{name:'Window',exact:true}).click();assert.equal(await read(),'100%');assert.equal(await angle.isDisabled(),true);
 await p.getByRole('button',{name:'Pole',exact:true}).click();assert.equal(await read(),'0%');
 await p.getByRole('textbox',{name:'Headline'}).fill('Night Circuit');
 const pos=p.getByRole('slider',{name:'Headline position'});await pos.focus();await pos.press('End');assert.equal(await pos.inputValue(),'100');
 await angle.focus();await angle.press('Home');await angle.press('ArrowRight');assert.equal(await angle.inputValue(),'-179');
 assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
 await p.getByRole('button',{name:'Window',exact:true}).click();await p.screenshot({path:'evidence/'+size+'-window.png',fullPage:true});
 await p.locator('summary').click();assert.match(await p.locator('details pre').innerText(),/PrintRoom/);await p.close();console.log(size+' checked');
}assert.deepEqual(errors,[]);}finally{await browser.close()}