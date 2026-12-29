const fs=require('fs');
const strip=s=>s.replace(/<\?xml[^>]*>/,'').replace(/ width="\d+" height="\d+"/,'');
const logo=strip(fs.readFileSync('v2/rankyaan-logo-dark.svg','utf8'));
// unique gradient ids for the second (footer) copy
const logo2=logo.replace(/id="c(\w)"/g,'id="cf$1"').replace(/url\(#c(\w)\)/g,'url(#cf$1)');
const fav='data:image/svg+xml;base64,'+fs.readFileSync('v2/favicon.svg').toString('base64');
let t=fs.readFileSync('master.template.html','utf8');
let n=0; t=t.replace(/\{\{LOGO_DARK\}\}/g,()=> n++ ? logo2 : logo).replace('{{FAVICON}}',fav);
fs.writeFileSync('v2/rankyaan-master.html',t);
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({deviceScaleFactor:1});
await p.setViewportSize({width:1440,height:900});await p.goto('file://'+process.cwd()+'/v2/rankyaan-master.html');await p.waitForTimeout(800);
await p.screenshot({path:'v2/m-top.png'});
await p.evaluate(()=>window.scrollTo(0,950));await p.waitForTimeout(400);await p.screenshot({path:'v2/m-scrolled.png'});
await p.evaluate(()=>window.scrollTo(0,0));await p.screenshot({path:'v2/m-full.png',fullPage:true});
const m=await b.newPage({viewport:{width:390,height:844},deviceScaleFactor:1});await m.goto('file://'+process.cwd()+'/v2/rankyaan-master.html');await m.waitForTimeout(600);await m.screenshot({path:'v2/m-mobile.png'});
const ow=await m.evaluate(()=>document.documentElement.scrollWidth);console.log('mobile scrollWidth',ow);
await b.close()})();
