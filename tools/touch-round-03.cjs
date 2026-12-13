const {chromium}=require('playwright'),fs=require('fs'),assert=require('node:assert/strict');
// Run from the project root with Node and studio Playwright.
const branch=require('node:child_process').execFileSync('git',['branch','--show-current'],{encoding:'utf8'}).trim().replace(/[^a-zA-Z0-9_-]/g,'-');
const round=String(JSON.parse(fs.readFileSync('state/status.json','utf8')).round).padStart(2,'0');
const desktop=process.argv.includes('--desktop');
const out='state/captures/'+branch+'/round_'+round+(desktop?'/desktop/':'/touch/');
fs.mkdirSync(out,{recursive:true});
const server=require('http').createServer((req,res)=>{
 const js=req.url.endsWith('.js');
 res.setHeader('content-type',js?'text/javascript':'text/html; charset=utf-8');
 res.end(fs.readFileSync('game/'+(js?'three.module.min.js':'index.html')));
});
server.listen(0,'127.0.0.1',async()=>{
 const b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try{
 const page=await b.newPage(desktop?{viewport:{width:1440,height:900}}:{viewport:{width:390,height:844},isMobile:true,hasTouch:true});
 const errors=[];
 page.on('pageerror',e=>{errors.push(e.message);if(errors.length<3)console.error(e)});
 page.on('console',e=>{if(e.type()==='error')errors.push(e.text())});
 await page.goto('http://127.0.0.1:'+server.address().port);
 await page.waitForSelector('body[data-studio-ready="1"]',{state:'attached',timeout:10000});
 const tap=id=>page.locator('#'+id).tap({timeout:2000}),wait=t=>page.waitForTimeout(t);
 const pos=()=>page.evaluate(()=>[AF.player.x,AF.player.z,AF.player.yaw,document.querySelector('#goal').textContent]);
 if(desktop){
  const start=Date.now(),samples=[],kb=page.keyboard;
  await kb.press('Enter');await kb.down('Shift');
  async function leg(key,axis,point){
   const dir=['s','d'].includes(key)?1:-1;
   await kb.down(key);
   try{
    await page.waitForFunction(([axis,point,dir])=>dir*(AF.player[axis]-point)>=0,[axis,point,dir],{timeout:20000});
   }finally{await kb.up(key)}
   const sample=await page.evaluate(()=>({...__STUDIO__.getMetrics(),triangles:AF.renderer.info.render.triangles}));
   samples.push(sample);console.log(await pos(),sample);
  }
  async function moment(name){
   await kb.press('f');await wait(850);
   assert(await page.locator('#discover').isVisible());
   await page.screenshot({path:out+name+'.png'});await kb.press('f');
  }
  await leg('w','z',-28.75);await leg('d','x',12);await moment('ribera');
  await leg('a','x',-39);await moment('patio');await leg('d','x',-.15);
  await leg('s','z',52);await moment('plaza');await leg('s','z',54.5);
  await leg('a','x',-55);await kb.up('Shift');
  const seconds=(Date.now()-start)/1000;
  assert.match((await pos())[3],/4\/4/);assert(seconds<180);
  await page.screenshot({path:out+'finish.png'});await moment('alameda');
  const download=page.waitForEvent('download');await kb.press('p');
  await (await download).saveAs(out+'postal.png');
  await page.click('#repeat');await wait(200);
  assert.match((await pos())[3],/0\/4/);assert.deepEqual(errors,[]);
  await page.screenshot({path:out+'replay.png'});
  fs.writeFileSync(out+'metrics.json',JSON.stringify({seconds,samples,errors},null,2));
  console.log('Keyboard route passed',seconds);return;
 }
 const shot=async name=>{
 await wait(180);
 const issues=await page.evaluate(()=>{
 const issues=[],rects=[];
 if(document.documentElement.scrollWidth>390)issues.push('overflow');
 for(const el of document.querySelectorAll('button,#stick,aside')){
 const r=el.getBoundingClientRect();if(!r.width)continue;
 if(r.width<44||r.height<44||r.left<0||r.right>390)issues.push(el.id+' size');
 if(el.closest('#list'))continue;
 for(const other of rects)if(r.left<other.right&&r.right>other.left&&r.top<other.bottom&&r.bottom>other.top)issues.push(el.id+' overlap');
 rects.push(r);
 }
 return issues;
 });
 console.log(name,await pos(),issues);assert.deepEqual(issues,[]);
 await page.screenshot({path:out+name+'.png'});
 };
 const c=await page.context().newCDPSession(page);
 const touch=(type,...touchPoints)=>c.send('Input.dispatchTouchEvent',{type,touchPoints});
 const stick=(x,y)=>({id:1,x:72+x*40,y:768+y*40});
 const end=()=>touch('touchEnd');
 await shot('title');await tap('start');await shot('start');
const go=async(X,Z)=>{
 const start=Date.now();
 for(let i=0;;i++){
 const [x,z,a]=await pos(),dx=X-x,dz=Z-z,d=Math.hypot(dx,dz);
 if(d<.32)break;
 if(Date.now()-start>21000){await end();await shot('blocked');throw Error('blocked '+X+' '+Z)}
 const k=Math.max(d,1);
 await touch(i?'touchMove':'touchStart',stick((dx*Math.cos(a)+dz*Math.sin(a))/k,(dz*Math.cos(a)-dx*Math.sin(a))/k),{id:2,x:238,y:803});
 await wait(65);
 }
 await end();console.log(await pos());
};
const start=Date.now();
await go(0,-29);await go(14,-29);await shot('ribera');
await go(-39,-29);await shot('patio');await go(0,-29);await go(0,51);await shot('plaza');
await go(0,54);await go(-6,54);await go(-55,55);await shot('finish');
assert.match((await pos())[3],/4\/4/);const seconds=(Date.now()-start)/1000;console.log(seconds);assert(seconds<=180);
await tap('repeat');await shot('replay');assert.match((await pos())[3],/0\/4/);
async function tryRide(id){
 const goal=(await pos())[3];await tap('mount');await wait(150);
 const [,before]=await pos();
 await touch('touchStart',stick(0,-1));await wait(800);await end();
 await tap('run');await wait(800);
 await shot(id);assert.equal((await pos())[3],goal);const [,after]=await pos();assert(after<before-1);
 await tap('view');await shot(id+'-fps');assert.equal(await page.locator('#view').textContent(),'FPS');
 const saved=await pos();
 await tap('demo');await page.getByRole('button',{name:id==='bike'?'Bicicleta':'Coche clásico'}).tap();
 await shot(id+'-demo');
 const info=await page.locator('#info').textContent();
 assert.match(info,/En uso · Hasta \d+,\d km\/h/);
 assert.doesNotMatch(info,/\b[xz]\s*-?\d/i);
 await tap('back');await wait(100);
 assert.deepEqual(await pos(),saved);assert.equal(await page.locator('#mount').textContent(),'Bajar');
 await tap('view');await tap('mount');await wait(180);
 assert(await page.locator('#jump').isVisible());
}
await tryRide('bike');
await go(0,4);await go(0,49);await tryRide('car');
assert.deepEqual(errors,[]);
 console.log('Touch route and vehicle checks passed');
 }finally{await b.close();server.close()}
});
