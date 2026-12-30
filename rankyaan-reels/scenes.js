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


// ---------- Priya's reel: night, race, product ----------
const STARS=(()=>{let h='';for(let i=0;i<16;i++)h+=`<div class="star" style="left:${(i*197)%900}px;top:${(i*113)%700}px;opacity:${.3+((i*37)%60)/100};transform:scale(${.6+((i*53)%10)/10})"></div>`;return h})();
function nightPhone(){
  return {theme:'night',html:`<div style="position:relative;height:760px">${STARS}<div class="moon"></div><div class="zz">z</div><div class="zz">z</div><div class="zz">z</div>
    <div class="phone"><div class="scr"></div><div class="time" style="opacity:0">9:02</div><div class="note" style="opacity:0"><b>WhatsApp · now</b>Hi, how much do braces cost?</div></div></div>`,
    up:(lt,q,qa,dur)=>{const t0=dur*.42,on=P(lt,t0,.14),n=P(lt,t0+.12,.3);q('.scr').style.opacity=on;q('.time').style.opacity=on;
      const nt=q('.note');nt.style.opacity=clamp(n*3);nt.style.transform=`translateY(${(1-ob(clamp(n,.001,1)))*-80}px)`;
      const buzz=lt>t0&&lt<t0+.7?1:0;q('.phone').style.transform=`translateX(${Math.sin(lt*85)*9*buzz}px) rotate(${Math.sin(lt*70)*1.2*buzz}deg)`;
      qa('.zz').forEach((z,i)=>{const c=((lt*.7+i*.33)%1);z.style.opacity=(1-on)*Math.sin(c*Math.PI);z.style.transform=`translate(${c*70+i*10}px,${-c*220}px) scale(${.5+c*.8})`})}}}
function dawn(){
  return {themeFn:(lt,dur)=>io(P(lt,.2,dur*.6))<.5?'night':'paper',
    html:`<div style="position:relative;height:700px"><div class="moon mn" style="left:120px;right:auto"></div><div class="sun" style="position:absolute;right:110px;top:0;width:190px;height:190px;border-radius:50%;background:#ff5a1f;border:6px solid #141414"></div>
      <div class="card" style="position:absolute;left:60px;right:60px;top:250px;padding:50px 20px;text-align:center"><div class="clk" style="font-size:170px;font-weight:800;letter-spacing:-7px;line-height:1">9:02 PM</div></div>`+
      KF(.8,'slam','13 hours later','tag o sticker','font-size:54px;padding:20px 40px;right:20px;top:560px;box-shadow:8px 8px 0 #141414','data-rot="-5"')+`</div>`,
    up:(lt,q,qa,dur)=>{const g=io(P(lt,.2,dur*.6)),mins=(21*60+2)+g*(13*60+2),m=Math.floor(mins)%1440,h24=Math.floor(m/60),mm=m%60;
      q('.clk').textContent=`${((h24+11)%12)+1}:${String(mm).padStart(2,'0')} ${h24<12?'AM':'PM'}`;
      const c=(a,b)=>Math.round(lerp(a,b,g));document.getElementById('bg').style.background=`rgb(${c(15,242)},${c(20,237)},${c(40,228)})`;
      q('.mn').style.opacity=1-g;q('.mn').style.transform=`translateY(${-260*g}px)`;q('.mn').style.boxShadow='none';
      q('.sun').style.opacity=g;q('.sun').style.transform=`translateY(${260*(1-g)}px) scale(${1+.04*Math.sin(lt*5)})`}}}
function race(){
  return {html:`<div style="position:relative"><div class="racerow"><b>Another clinic <span class="la">0 min</span></b><div class="track"><i class="fa" style="background:#11a04f"></i></div></div>
      <div class="racerow"><b>Priya <span class="lb">0 min</span></b><div class="track"><i class="fb" style="background:#e5484d"></i></div></div>`+
      KF(.72,'slam','Patient booked elsewhere','tag o sticker','font-size:52px;padding:22px 38px;left:120px;top:400px;box-shadow:8px 8px 0 #141414','data-rot="-4"')+`<div style="height:120px"></div></div>`,
    up:(lt,q,qa,dur)=>{const a=oc(P(lt,dur*.12,dur*.12)),b=P(lt,dur*.2,dur*.5);q('.fa').style.width=(7*a)+'%';q('.la').textContent=Math.round(4*a)+' min';q('.la').style.color=a>=1?'#11703a':'#141414';
      q('.fb').style.width=(100*b)+'%';const mins=4+b*(13*60-4);q('.lb').textContent=mins<60?Math.round(mins)+' min':Math.round(mins/60)+' hours';q('.lb').style.color=b>.3?'#b42318':'#141414'}}}
function product(){
  const row=(i,n,tag,cls,msg)=>`<div class="av" style="display:flex;align-items:center;justify-content:center;font-size:30px;font-weight:800;color:#77726a">${i}</div><div style="flex:1"><div style="font-size:40px;font-weight:800">${n}</div><div style="font-size:30px;font-weight:700;color:#77726a">${msg}</div></div><span class="tag ${cls}">${tag}</span>`;
  return {html:`<div class="center">`+KF(.3,'slam','WA <span>Reach</span>','wordmark')+KF(.58,'rise','WhatsApp software by Rankyaan','tag grey','font-size:40px;padding:14px 32px;margin:26px 0 40px')+`</div>
    <div class="card"><div class="hd">Shared inbox</div>`+KF(.5,'right',row('PS','Priya S.','New','o','Website form · just now'),'rowc')+KF(.62,'right',row('RK','Rahul K.','Follow-up','grey','Shall we book a visit?'),'rowc')+KF(.74,'right',row('AN','Anita N.','Campaign','g','Festival offer'),'rowc')+`</div>`,up:()=>{}}}
function timeline(){
  const st=[[.04,'1','','New enquiry comes in',''],[.2,'2','o','Reply sent on WhatsApp','within a minute'],[.55,'3','','Follow-up','day 1'],[.68,'4','','Follow-up','day 3'],[.82,'5','o','Stops when they reply','']];
  let h='';st.forEach(s=>h+=KF(s[0],'left',`<div class="n ${s[2]}">${s[1]}</div><div class="tx">${s[3]}${s[4]?`<small>${s[4]}</small>`:''}</div>`,'step'));
  return {html:`<div style="position:relative;padding-left:40px"><div class="rail" style="left:83px;height:${(st.length-1)*132}px"></div>${h}</div>`,
    up:(lt,q,qa,dur)=>{q('.rail').style.transform=`scaleY(${P(lt,dur*.04,dur*.8)})`}}}
function endcard(){
  return {nocap:true,full:true,html:`<div>`+K(.1,'slam','WA <span>Reach</span>','wordmark','font-size:230px')+K(.5,'rise','WhatsApp software that replies to every new enquiry and follows up.','','font-size:60px;font-weight:800;line-height:1.15;letter-spacing:-1.5px;margin:40px 0 60px')+
    K(.9,'pop','rankyaan.com/whatsapp-marketing-agency','url','font-size:37px;padding:26px 34px;white-space:nowrap;transform-origin:left')+K(1.3,'rise','From ₹999 a month + GST','tag grey','font-size:40px;padding:14px 32px;margin-top:50px')+`</div>`,up:()=>{}}}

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
    nightPhone(),
    Object.assign(chat("Priya's Dental Clinic",[['in','Hi, how much do braces cost?','9:02 PM',.3]]),{theme:'night'}),
    dawn(),
    race(),
    product(),
    timeline(),
    punch('The first one to reply usually *gets the customer.*'),
    endcard()],
  'followers-dont-pay':[
    person('A','Arjun','Modular kitchens'),
    metrics(['Followers',0,18000,.08,'#141414'],['Reel views',0,240000,.5,'#141414']),
    bigNum('4','enquiries','Last month'),
    tiles([['Trending song','61,000 views'],['Office joke','84,000 views'],['Dance reel','52,000 views'],['Meme','43,000 views']],['0 kitchen buyers',.58]),
    tiles([['Trending song','61,000 views',.36,'What does a kitchen cost?','Buyers ask this'],['Office joke','84,000 views',.52,'How long does it take?','Buyers ask this'],['Dance reel','52,000 views',.68,'What can go wrong?','Buyers ask this'],['Meme','43,000 views',.8,'A finished kitchen, before and after','Buyers want proof']]),
    metrics(['Views',240000,120000,.1,'#b42318'],['Enquiries',4,31,.5,'#11703a']),
    punch('Post for the people who will *pay you.*')]
};
