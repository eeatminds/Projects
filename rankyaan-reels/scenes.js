// The visual for every scene of every reel, in the same order as the spoken lines in
// scripts.json. A scene is { html, up(lt, q, qa, dur) }: elements marked .k animate in at
// data-t seconds (or data-f, a fraction of the scene); up() drives everything else.
const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));
const P=(lt,a,d)=>clamp((lt-a)/d);
const oc=p=>1-Math.pow(1-p,3);
const ob=p=>{const c=1.70158,c3=c+1;return 1+c3*Math.pow(p-1,3)+c*Math.pow(p-1,2)};
const io=p=>p<.5?4*p*p*p:1-Math.pow(-2*p+2,3)/2;
const lerp=(a,b,p)=>a+(b-a)*p;
const esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;');
const fmt=n=>Math.round(n).toLocaleString('en-IN');
const K=(t,fx,html,cls='',style='',extra='')=>`<div class="k ${cls}" data-t="${t}" data-fx="${fx}" style="${style}" ${extra}>${html}</div>`;
const KF=(f,fx,html,cls='',style='',extra='')=>`<div class="k ${cls}" data-f="${f}" data-fx="${fx}" style="${style}" ${extra}>${html}</div>`;

// ---------- components ----------
function person(initial,name,role){
  return {html:`<div class="center">`+K(.05,'pop',initial,'avatar')+K(.22,'rise',name,'name')+K(.5,'rise',role,'tag o','font-size:42px;padding:16px 34px')+`</div>`,
    up:(lt,q)=>{}}}

function counter(to,label,chipText){
  let chips='';const pos=[[610,-40,6],[0,-10,-7],[620,560,-5],[10,585,5],[300,-95,-3],[320,610,4]];
  pos.forEach((p,i)=>chips+=`<div class="card chipn" data-x="${p[0]}" data-y="${p[1]}" data-r="${p[2]}"><i></i>${chipText}</div>`);
  return {html:`<div style="position:relative;height:640px"><div class="center" style="padding-top:110px"><div class="huge num">0</div>`+K(.25,'rise',label,'lbl','margin-top:20px')+`</div>${chips}</div>`,
    up:(lt,q,qa,dur)=>{const p=oc(P(lt,.25,dur*.5));q('.num').textContent=fmt(to*p);q('.num').style.transform=`scale(${1+.05*Math.sin(lt*14)*(p<1?1:0)})`;
      qa('.chipn').forEach((c,i)=>{const g=P(lt,.35+i*(dur*.5/6),.3);c.style.opacity=clamp(g*3);
        c.style.transform=`translate(${lerp(1100,+c.dataset.x,oc(g))}px,${+c.dataset.y+6*Math.sin(lt*3+i)}px) rotate(${c.dataset.r}deg)`})}}}

function callList(rows){
  let h='';rows.forEach((r,i)=>h+=KF((.1+i*.78/rows.length).toFixed(3),'right',`<div class="av"></div><div style="flex:1;max-width:260px"><b class="sk" style="width:100%"></b><b class="sk" style="width:60%;margin-top:14px"></b></div><span class="tag ${r[1]}">${r[0]}</span>`,'rowc'));
  return {html:`<div class="card"><div class="hd">Calls this week</div><div style="overflow:hidden">${h}</div></div>`,up:()=>{}}}

function dots(total,good,cols,size,a,b){
  const pitch=Math.floor(900/cols),rows=Math.ceil(total/cols),pick=new Set();let i=7;while(pick.size<good){pick.add(i%total);i+=Math.floor(total/good)+3}
  let h='';for(let n=0;n<total;n++)h+=`<div class="dot" data-g="${pick.has(n)?1:0}" style="width:${size}px;height:${size}px;left:${10+(n%cols)*pitch}px;top:${Math.floor(n/cols)*pitch}px"></div>`;
  return {html:`<div class="center"><div class="lbl" style="font-size:120px;letter-spacing:-4px;margin-bottom:50px"><span class="n">${total}</span> <span class="l">${a}</span></div></div><div style="position:relative;height:${rows*pitch}px">${h}</div>`,
    up:(lt,q,qa,dur)=>{const sw=dur*.42,g=P(lt,sw,.5),on=g>0;
      q('.n').textContent=on?good:total;q('.l').textContent=on?b:a;q('.n').style.color=on?'#ff5a1f':'#141414';
      q('.lbl').style.transform=`scale(${1+.25*(1-oc(P(lt,sw,.3)))*(on?1:0)})`;
      qa('.dot').forEach((d,n)=>{const inn=d.dataset.g==='1',a0=P(lt,.05+(n%cols)*.012+Math.floor(n/cols)*.02,.2);
        d.style.opacity=a0*(inn?1:1-.84*g);d.style.background=inn&&on?'#ff5a1f':'#141414';
        d.style.transform=`scale(${a0*(inn?1+.9*ob(g)*(on?1:0)+.12*Math.sin(lt*7+n)*(on?1:0):1-.3*g)})`})}}}

function form(){
  const opts=a=>`<div class="opts">${a.map((x,i)=>`<span class="tag ${i===0?'o':''}">${x}</span>`).join('')}</div>`;
  const nf=(cls,label,o)=>`<div class="new ${cls}" style="overflow:hidden;height:0"><div class="field"><label>${label} <span class="tag o" style="font-size:24px;padding:4px 14px;margin-left:10px">NEW</span></label>${opts(o)}</div></div>`;
  return {html:`<div class="card"><div class="hd">Enquiry form</div><div style="padding-top:30px">
    <div class="field"><label>Name</label><div class="inp"><b class="sk" style="width:40%"></b></div></div>
    <div class="field"><label>Phone</label><div class="inp"><b class="sk" style="width:55%"></b></div></div>
    ${nf('n1','Your budget',['₹2–5 lakh','₹5–10 lakh','₹10 lakh+'])}${nf('n2','When do you want to start?',['This month','In 3 months','Just looking'])}</div></div>`,grow:352,
    up:(lt,q,qa,dur)=>{[['.n1',.42],['.n2',.62]].forEach(([s,f])=>{const g=P(lt,dur*f,.4),e=q(s);e.style.height=(176*oc(g))+'px';e.style.opacity=g;
        e.querySelector('.field').style.transform=`scale(${.9+.1*ob(clamp(g,0.001,1))})`})}}}

// msgs: [side, text, time, f (fraction of the scene when it appears; <0 = already there), tag]
function chat(title,msgs,sticker){
  let h='';msgs.forEach(m=>{const b=`<div class="bub ${m[0]} ${m[3]<0?'':'late'}" data-f="${m[3]}">${m[4]?`<span class="tag o">${m[4]}</span>`:''}${m[1]}<small>${m[2]}</small></div>`;h+=b});
  return {html:`<div style="position:relative"><div class="card"><div class="hd"><div class="av"></div><div>${title}<small>Business account</small></div></div><div class="msgs">${h}</div></div>${sticker?KF(sticker[1],'slam',sticker[0],'tag o sticker','font-size:46px;padding:20px 36px;right:-14px;top:-46px;box-shadow:8px 8px 0 #141414','data-rot="-5"'):''}</div>`,
    up:(lt,q,qa,dur)=>qa('.late').forEach(b=>{const g=P(lt,dur*parseFloat(b.dataset.f),.3);b.style.opacity=clamp(g*3);b.style.transform=`translateY(${(1-oc(g))*50}px) scale(${.85+.15*ob(clamp(g,.001,1))})`})}}

function clockChat(title,msgs){
  const c=chat(title,msgs);
  return {html:c.html.replace('<div style="position:relative">','<div style="position:relative">'+`<div class="tag o sticker clk" style="font-size:54px;padding:18px 40px;right:-14px;top:-52px;width:380px;justify-content:center;box-shadow:8px 8px 0 #141414">9:02 PM</div>`),
    up:(lt,q,qa,dur)=>{c.up(lt,q,qa,dur);const g=io(P(lt,.25,dur*.55)),mins=(21*60+2)+g*(13*60+2),m=Math.floor(mins)%1440,h24=Math.floor(m/60),mm=m%60;
      q('.clk').textContent=`${((h24+11)%12)+1}:${String(mm).padStart(2,'0')} ${h24<12?'AM':'PM'}`;q('.clk').style.transform=`rotate(${-3+2*Math.sin(lt*20)*(g>0&&g<1?1:0)}deg) scale(${1+.08*(g>0&&g<1?1:0)})`}}}

function bigNum(n,label,top){
  return {html:`<div class="center">`+K(.05,'rise',top,'tag grey','font-size:42px;padding:14px 32px;margin-bottom:30px')+K(.3,'slam',n,'huge','font-size:520px;color:#ff5a1f')+K(.6,'rise',label,'lbl','margin-top:10px;font-size:84px')+`</div>`,up:()=>{}}}

function metrics(a,b){ // each: [label, from, to, fStart, colour]
  const row=(m,c)=>`<div class="card metric ${c}"><b>${m[0]}</b><span>${fmt(m[1])}</span></div>`;
  return {html:K(.05,'left',row(a,'ma'))+K(.2,'left',row(b,'mb')),
    up:(lt,q,qa,dur)=>{[[a,'.ma'],[b,'.mb']].forEach(([m,s])=>{const g=oc(P(lt,dur*m[3],dur*.22)),e=q(s+' span');
        e.textContent=fmt(lerp(m[1],m[2],g));e.style.color=g>0?m[4]:'#141414';e.style.display='inline-block';
        e.style.transform=`scale(${1+.18*Math.sin(P(lt,dur*m[3],dur*.22)*Math.PI)})`})}}}

// tiles: [title, small, f (when it flips to the new title), newTitle, newSmall]
function tiles(list,sticker){
  let h='';list.forEach((t,i)=>h+=`<div class="card tile" data-i="${i}"><b>${t[0]}</b><small>${t[1]}</small></div>`);
  return {html:`<div style="position:relative"><div class="grid">${h}</div>${sticker?KF(sticker[1],'slam',sticker[0],'tag o sticker','font-size:52px;padding:22px 40px;left:50%;top:50%;margin:-60px 0 0 -260px;width:520px;justify-content:center;box-shadow:8px 8px 0 #141414','data-rot="-6"'):''}</div>`,
    up:(lt,q,qa,dur)=>qa('.tile').forEach((e,i)=>{const t=list[i],a0=P(lt,.05+i*.1,.3);let sx=1;
      if(t[2]!=null){const g=P(lt,dur*t[2],.36);sx=Math.abs(1-2*g);const done=g>.5;e.querySelector('b').textContent=done?t[3]:t[0];e.querySelector('small').textContent=done?t[4]:t[1];
        e.style.background=done?'#ff5a1f':'#fff';e.style.color=done?'#fff':'#141414';e.querySelector('small').style.color=done?'#fff':'#77726a'}
      e.style.opacity=clamp(a0*3);e.style.transform=`scaleX(${sx}) scale(${a0<=0?.6:.6+.4*ob(a0)}) rotate(${(i%2?1.5:-1.5)}deg)`})}}

function punch(text){
  let i=0,h='',ink=false;text.split(/(\*)/).forEach(part=>{if(part==='*'){ink=!ink;return}
    part.split(/(\s+)/).forEach(tok=>{if(!tok)return;if(/^\s+$/.test(tok)){h+=' ';return}h+=`<span class="w k${ink?' ink':''}" data-t="${(.08+i*.16).toFixed(2)}" data-fx="slam">${esc(tok)}</span>`;i++})});
  return {theme:'orange',nocap:true,full:true,html:`<div class="punch">${h}</div>`,up:()=>{}}}

// ---------- the three reels ----------
window.VIS={
  'leads-not-customers':[
    person('R','Ravi','Interior design studio · Bengaluru'),
    counter(200,'leads in one month','New lead'),
    callList([['One cupboard','grey'],['No answer','r'],['One cupboard','grey'],['Just looking','grey'],['No answer','r']]),
    dots(200,3,20,30,'leads','customers'),
    form(),
    dots(60,14,12,50,'leads','customers'),
    punch('Count *customers,* not leads.')],
  'reply-first':[
    person('P','Priya','Dental clinic'),
    chat("Priya's Dental Clinic",[['in','Hi, how much do braces cost?','9:02 PM',.3]]),
    clockChat("Priya's Dental Clinic",[['in','Hi, how much do braces cost?','9:02 PM',-1],['out','Hello! Braces start from ₹35,000.','10:04 AM',.72]]),
    chat("Priya's Dental Clinic",[['in','Hi, how much do braces cost?','9:02 PM',-1],['out','Hello! Braces start from ₹35,000.','10:04 AM',-1],['in','Thanks, I have already booked with another clinic.','10:06 AM',.12]],['They replied in 4 minutes',.6]),
    chat("Priya's Dental Clinic",[['in','Hi, how much do braces cost?','9:02 PM',.05],['out','Hi! Braces start from ₹35,000.<br><u>Book a free check-up</u>','9:02 PM',.3,'Auto-reply'],['in','Booked for Saturday. Thank you!','9:05 PM',.78]]),
    punch('The first one to reply usually *gets the customer.*')],
  'followers-dont-pay':[
    person('A','Arjun','Modular kitchens'),
    metrics(['Followers',0,18000,.08,'#141414'],['Reel views',0,240000,.5,'#141414']),
    bigNum('4','enquiries','Last month'),
    tiles([['Trending song','61,000 views'],['Office joke','84,000 views'],['Dance reel','52,000 views'],['Meme','43,000 views']],['0 kitchen buyers',.58]),
    tiles([['Trending song','61,000 views',.36,'What does a kitchen cost?','Buyers ask this'],['Office joke','84,000 views',.52,'How long does it take?','Buyers ask this'],['Dance reel','52,000 views',.68,'What can go wrong?','Buyers ask this'],['Meme','43,000 views',.8,'A finished kitchen, before and after','Buyers want proof']]),
    metrics(['Views',240000,120000,.1,'#b42318'],['Enquiries',4,31,.5,'#11703a']),
    punch('Post for the people who will *pay you.*')]
};
