// Scene definitions for every reel. Each scene is { dur, theme, html, up(lt, q, qa) }:
// text marked .k animates in by itself; up() drives the scene's own visual, given the
// seconds since the scene started.
const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));
const P=(lt,a,d)=>clamp((lt-a)/d);
const oc=p=>1-Math.pow(1-p,3);
const ob=p=>{const c=1.70158,c3=c+1;return 1+c3*Math.pow(p-1,3)+c*Math.pow(p-1,2)};
const io=p=>p<.5?4*p*p*p:1-Math.pow(-2*p+2,3)/2;
const esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;');
const fmt=n=>Math.round(n).toLocaleString('en-IN');

// *words* between asterisks are highlighted; each word animates on its own beat.
function W(text,t0=.1,step=.075,fx='rise'){
  let out='',hl=false,i=0;
  text.split(/(\*)/).forEach(part=>{
    if(part==='*'){hl=!hl;return}
    part.split(/(\s+)/).forEach(tok=>{
      if(!tok)return;if(/^\s+$/.test(tok)){out+=' ';return}
      out+=`<span class="w k${hl?' hl':''}" data-t="${(t0+i*step).toFixed(3)}" data-fx="${fx}">${esc(tok)}</span>`;i++})});
  return out}
const K=(t,fx,html,cls='',style='')=>`<div class="k ${cls}" data-t="${t}" data-fx="${fx}" style="${style}">${html}</div>`;
const S=(dur,theme,txt,viz,up)=>({dur,theme,html:`<div class="txt">${txt}</div>${viz?`<div class="viz">${viz}</div>`:''}`,up});
const chip=n=>K(.05,'pop',n,'chip');
const svg=(d,stroke,w=3.4)=>`<svg viewBox="0 0 24 24" fill="none" stroke="${stroke}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"><path d="${d}"/></svg>`;
const CHECK=c=>svg('M4 12.5l5 5L20 6.5',c),CROSS=c=>svg('M5 5l14 14M19 5L5 19',c);
const MAG=`<svg viewBox="0 0 24 24" fill="none" stroke="#52525b" stroke-width="2.6"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg>`;
const PTR=`<svg class="ptr" viewBox="0 0 24 24"><path d="M5 3l14 8-6 1.5L10 19z" fill="#fff" stroke="#0a0a0a" stroke-width="1.5" stroke-linejoin="round"/></svg>`;
const STAR=`<svg viewBox="0 0 24 24"><path d="M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z" fill="#3f3f46"/></svg>`;
const WIN=(addr,body,pad=40)=>`<div class="card"><div class="winbar"><i></i><i></i><i></i><span>${addr}</span></div><div style="padding:${pad}px">${body}</div></div>`;
const move=(e,x,y,s=1)=>e.style.transform=`translate(${x}px,${y}px) scale(${s})`;
const lerp=(a,b,p)=>a+(b-a)*p;

// ---------- shared scenes ----------
function saveScene(line){
  return S(3.2,'dark',
    `<div class="h1">${W('Save *this.*',.1,.14,'slam')}</div>`+K(.9,'rise',esc(line),'cap')+K(1.7,'rise','Follow Rankyaan for more.','cap','color:#ff5a1f;margin-top:14px'),
    `<div class="save"><svg viewBox="0 0 24 24"><path class="bm" d="M6 3h12v18l-6-5-6 5z" fill="#ff5a1f" fill-opacity="0" stroke="#ff5a1f" stroke-width="1.4" stroke-linejoin="round"/></svg></div>`,
    (lt,q)=>{const p=P(lt,.55,.3);q('.bm').setAttribute('fill-opacity',p);
      q('.save svg').style.transform=`translateY(${-30*Math.abs(Math.sin(lt*3.2))*(lt>.5?1:0)}px) scale(${.7+.3*ob(P(lt,.15,.4))+.12*Math.sin(P(lt,.55,.35)*Math.PI)})`})}
function bigCue(text){
  return S(2.0,'orange',`<div class="h1" style="font-size:150px">${W(text,.08,.12,'slam')}</div>`,
    `<svg class="arrow" viewBox="0 0 24 24" style="width:300px;height:300px;display:block;margin:0 auto" fill="none" stroke="#0a0a0a" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v17M5 13l7 7 7-7"/></svg>`,
    (lt,q)=>{q('.arrow').style.transform=`translateY(${-60+60*ob(P(lt,.5,.35))+26*Math.sin(lt*9)*(lt>.85?1:0)}px)`;q('.arrow').style.opacity=P(lt,.5,.15)})}
function chatScene(dur,headline,question,lines,good){
  let ans='';lines.forEach((l,i)=>ans+=`<div class="ln2 ${i===0?'':(good&&i===1?'yes':(good?'':'no'))}" style="opacity:0">${esc(l)}</div>`);
  return S(dur,'dark',`<div class="h2">${W(headline,.1,.09,'slam')}</div>`,
    `<div class="dark chat k" data-t="0.35" data-fx="up">`+K(.7,'pop',esc(question),'bub me')+
    `<div class="bub ai" style="opacity:0"><div class="typing"><i></i><i></i><i></i></div><div class="lines" style="display:none">${ans}</div></div></div>`,
    (lt,q,qa)=>{const ai=q('.ai');ai.style.opacity=P(lt,1.2,.2);ai.style.transform=`translateY(${(1-oc(P(lt,1.2,.3)))*40}px)`;
      const typing=lt<1.95;q('.typing').style.display=typing?'flex':'none';q('.lines').style.display=typing?'none':'block';
      qa('.typing i').forEach((d,i)=>d.style.transform=`translateY(${-12*Math.max(0,Math.sin(lt*11-i*.9))}px)`);
      qa('.ln2').forEach((d,i)=>{const p=P(lt,2.0+i*.42,.3);d.style.opacity=p;d.style.transform=`translateX(${(1-oc(p))*-50}px)`})})}

window.REELS={};

// =====================================================================
// Reel A - three reasons a website is stuck on page 2
// =====================================================================
(function(){
  let rows='';for(let n=1;n<=10;n++)rows+=`<div class="row"><div class="rk">#${n}</div><div class="ln"><b class="sk" style="width:${55+((n*37)%40)}%"></b><b class="sk" style="width:${30+((n*53)%35)}%"></b></div></div>`;
  const a1=S(3.4,'dark',`<div class="h1">${W('Your website is on *page 2.*',.1,.1,'slam')}</div>`+K(2.0,'rise','Almost nobody looks there.','cap'),
    WIN('search results',`<div style="height:500px;overflow:hidden;border-radius:26px"><div class="list">${rows}<div class="pg">PAGE 2</div><div class="row you"><div class="rk">#11</div><div class="ln"><span>Your website</span><b class="sk" style="width:48%"></b></div></div></div></div>`,28),
    (lt,q)=>{q('.list').style.transform=`translateY(${-1010*io(P(lt,.45,1.35))}px)`;
      q('.you').style.transform=`scale(${1+.035*Math.sin((lt-1.8)*9)*(lt>1.8?1:0)})`});

  const a2=S(2.4,'orange',`<div class="k" data-t="0.05" data-fx="slam" style="font-size:600px;font-weight:800;line-height:.82;letter-spacing:-24px"><span class="cnt" style="display:inline-block">3</span></div><div class="h2">${W('reasons you are *stuck* there.',.75,.09)}</div>`,'',
    (lt,q)=>{const n=lt<.28?1:lt<.56?2:3,st=lt<.28?0:lt<.56?.28:.56,c=q('.cnt');c.textContent=n;c.style.transform=`scale(${1+.3*(1-oc(P(lt,st,.24)))})`});

  const qa_='tiles',qb_='best floor tiles for a living room';
  const a3=S(4.0,'dark',chip('1')+`<div class="h3">${W('You target keywords. Buyers type *questions.*',.3,.085)}</div>`,
    `<div class="card" style="padding:40px"><div class="search">${MAG}<span><span class="typed"></span><span class="cur"></span></span></div>
     <div style="position:relative;height:104px;margin-top:34px"><div class="tag bad t1" style="position:absolute;left:0;top:0;opacity:0">${CROSS('#fff')}Too broad</div><div class="tag ok t2" style="position:absolute;left:0;top:0;opacity:0">${CHECK('#fff')}Ready to buy</div></div></div>`,
    (lt,q)=>{const first=lt<1.55;q('.typed').textContent=first?qa_.slice(0,Math.floor(P(lt,.35,.4)*qa_.length)):qb_.slice(0,Math.floor(P(lt,1.7,1.15)*qb_.length));
      q('.search').style.borderColor=first&&lt>.9?'#dc2626':(!first&&lt>2.95?'#16a34a':'#e4e4e7');
      const a=q('.t1'),b=q('.t2'),pa=P(lt,.9,.25);a.style.opacity=first?pa:0;a.style.transform=`scale(${.5+.5*ob(pa)})`;
      const pb=P(lt,2.95,.28);b.style.opacity=pb;b.style.transform=`scale(${.5+.5*ob(pb)})`});

  const a4=S(3.6,'dark',chip('2')+`<div class="h3">${W('Your page loads *slowly.*',.3,.1)}</div>`+K(1.3,'rise','People leave before it opens.','cap'),
    `<div class="tilt" style="position:relative">`+WIN('yourwebsite.com',`<div style="height:330px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:34px">
      <svg class="spin" viewBox="0 0 50 50" style="width:120px;height:120px"><circle cx="25" cy="25" r="20" fill="none" stroke="#e4e4e7" stroke-width="6"/><path d="M25 5a20 20 0 0 1 20 20" fill="none" stroke="#ff5a1f" stroke-width="6" stroke-linecap="round"/></svg>
      <div class="secs" style="font-size:84px;font-weight:800;letter-spacing:-2px">0.0s</div>
      <div style="width:100%;height:26px;border-radius:20px;background:#e4e4e7;overflow:hidden"><div class="fill" style="height:100%;background:#ff5a1f;width:0"></div></div></div>`,44)+
      `<div class="pill back" style="position:absolute;right:-10px;top:-36px;background:#dc2626;color:#fff;opacity:0">‹ Back to results</div></div>`,
    (lt,q)=>{q('.spin').style.transform=`rotate(${lt*420}deg)`;q('.secs').textContent=(lt*1.7).toFixed(1)+'s';q('.fill').style.width=(68*(1-Math.exp(-lt*.9)))+'%';
      const p=P(lt,2.3,.28),b=q('.back');b.style.opacity=p;b.style.transform=`scale(${.4+.6*ob(p)}) rotate(4deg)`;
      const g=P(lt,2.6,.5);q('.tilt').style.transform=`rotate(${-3*oc(g)}deg) translateY(${20*oc(g)}px)`;q('.tilt .card').style.opacity=1-.45*g});

  const sx=[110,285,460,635,810];let net='';
  sx.forEach((x,i)=>{net+=`<line class="lc" x1="${x}" y1="120" x2="690" y2="400" stroke="#71717a" stroke-width="6" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1"/><line class="ly" x1="${x}" y1="120" x2="230" y2="400" stroke="#ff5a1f" stroke-width="8" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1"/>`});
  sx.forEach(x=>{net+=`<rect x="${x-62}" y="40" width="124" height="84" rx="20" fill="#fff"/><rect x="${x-40}" y="62" width="80" height="12" rx="6" fill="#d4d4d8"/><rect x="${x-40}" y="86" width="50" height="12" rx="6" fill="#d4d4d8"/>`});
  net+=`<circle cx="690" cy="430" r="105" fill="#27272a" stroke="#71717a" stroke-width="5"/><text x="690" y="444" text-anchor="middle" font-size="30" font-weight="800" fill="#d4d4d8" font-family="PJS">Competitor</text>
        <g class="you"><circle class="yc" cx="230" cy="430" r="105" fill="#27272a" stroke="#ff5a1f" stroke-width="6"/><text x="230" y="446" text-anchor="middle" font-size="48" font-weight="800" fill="#fff" font-family="PJS">You</text></g>`;
  const a5=S(4.0,'dark',chip('3')+`<div class="h3">${W('No trusted site *links* to you.',.3,.09)}</div>`+K(2.1,'rise','Links from good sites are votes for yours.','cap'),
    `<svg viewBox="0 0 920 560" style="width:920px;height:560px;overflow:visible">${net}</svg>`,
    (lt,q,qa)=>{qa('.lc').forEach((l,i)=>l.setAttribute('stroke-dashoffset',1-oc(P(lt,.4+i*.12,.4))));
      qa('.ly').forEach((l,i)=>l.setAttribute('stroke-dashoffset',1-oc(P(lt,2.2+i*.12,.4))));
      const g=P(lt,2.7,.35);q('.yc').setAttribute('fill',g>0.5?'#ff5a1f':'#27272a');
      const y=q('.you');y.style.transformOrigin='230px 430px';y.style.transform=`scale(${1+.16*Math.sin(g*Math.PI)})`});

  let lad='';for(let j=0;j<4;j++)lad+=`<div class="row other" style="position:absolute;left:0;right:0;top:0"><div class="rk"></div><div class="ln"><b class="sk" style="width:${70-j*8}%"></b><b class="sk" style="width:${44-j*5}%"></b></div></div>`;
  const a6=S(3.6,'dark',`<div class="h2">${W('Fix these three, and you start to *climb.*',.1,.085,'slam')}</div>`,
    `<div class="card" style="padding:30px"><div style="position:relative;height:616px">${lad}<div class="row you me2" style="position:absolute;left:0;right:0;top:0;z-index:3"><div class="rk yrk">#5</div><div class="ln"><span>Your website</span><b class="sk" style="width:50%"></b></div></div><div class="burst" style="left:-60px;top:-95px"></div></div></div>`,
    (lt,q,qa)=>{let pos=4;const pitch=126;
      qa('.other').forEach((r,j)=>{const raw=P(lt,.5+(3-j)*.42,.34),p=oc(raw);pos-=p;
        r.style.transform=`translateY(${(j+p)*pitch}px)`;r.querySelector('.rk').textContent='#'+(j+1+(raw>.5?1:0))});
      const y=q('.me2');y.style.transform=`translateY(${pos*pitch}px) scale(${1+.025*Math.sin(lt*10)})`;
      q('.yrk').textContent='#'+(Math.round(pos)+1);
      const b=P(lt,2.25,.6),e=q('.burst');e.style.opacity=b>0?1-b:0;e.style.transform=`scale(${.3+2.6*oc(b)})`});

  window.REELS['page-2-website']={
    caption:"Is your website stuck on page 2 of Google? These are the three most common reasons.\n\n1. You target keywords, but buyers type questions.\n2. Your page loads slowly, so people leave.\n3. No trusted site links to you.\n\nSave this for your next website update.\n\n#seo #googleranking #websitetips #smallbusinessmarketing #digitalmarketingtips",
    scenes:[a1,a2,a3,a4,a5,a6,saveScene('Check all three before your next website update.')]};
})();

// =====================================================================
// Reel B - stop boosting posts
// =====================================================================
(function(){
  let coins='';for(let i=0;i<8;i++)coins+=`<div class="coin">₹</div>`;
  const b1=S(3.4,'dark',`<div class="h1">${W('Stop pressing *this button.*',.1,.11,'slam')}</div>`,
    `<div style="position:relative;height:770px"><div class="phone"><div style="display:flex;gap:18px;align-items:center"><div class="av"></div><div style="flex:1"><b class="sk" style="width:60%"></b><b class="sk" style="width:36%;margin-top:12px"></b></div></div>
      <div class="pic"></div><b class="sk" style="width:86%"></b><b class="sk" style="width:58%;margin-top:14px"></b><div class="boost">Boost post</div></div>
      ${coins}<div class="stamp">${CROSS('#dc2626').replace('stroke-width="3.4"','stroke-width="4.4"')}</div>${PTR}</div>`,
    (lt,q,qa)=>{const p=io(P(lt,.5,.55));move(q('.ptr'),lerp(840,470,p),lerp(760,640,p),lt>1.08&&lt<1.25?.82:1);
      q('.boost').style.transform=`scale(${lt>1.08&&lt<1.25?.92:1})`;
      qa('.coin').forEach((c,i)=>{const g=P(lt,1.2+i*.09,.95);c.style.opacity=g>0?1-g*g:0;move(c,430+(i-3.5)*58*g,600-430*oc(g),.7+.6*g)});
      const s=P(lt,2.0,.26),st=q('.stamp');st.style.opacity=clamp(s*3);st.style.transform=`scale(${1+2*(1-oc(s))}) rotate(-8deg)`});

  const b2=S(3.4,'dark',`<div class="h2">${W('Boosting buys *views.* Not customers.',.1,.1,'slam')}</div>`,
    `<div class="dark metric k" data-t="0.4" data-fx="left"><b>Views</b><span class="views hl">0</span></div><div class="dark metric k enq" data-t="0.6" data-fx="left"><b>Enquiries</b><span class="zero">0</span></div>`,
    (lt,q)=>{q('.views').textContent=fmt(48200*oc(P(lt,.6,1.7)));
      const z=q('.zero'),s=lt>2.0?1:0;z.style.display='inline-block';z.style.color=s?'#dc2626':'#fff';z.style.transform=`translateX(${Math.sin(lt*60)*10*s*(1-P(lt,2.0,.6))}px) scale(${1+.25*s*(1-P(lt,2.0,.4))})`});

  let dots='';for(let r=0;r<5;r++)for(let c=0;c<9;c++)dots+=`<div class="dot" data-in="${c>=5&&c<=7&&r>=1&&r<=3?1:0}" style="left:${38+c*100}px;top:${10+r*100}px"></div>`;
  const b4=S(3.4,'dark',chip('1')+`<div class="h3">${W('Pick *one* audience.',.3,.11)}</div>`+K(1.3,'rise','People who are ready to buy, not everyone.','cap'),
    `<div style="position:relative;height:470px">${dots}<div class="ringsel" style="left:470px;top:42px;width:380px;height:380px"></div></div>`,
    (lt,q,qa)=>{const r=P(lt,.8,.4);q('.ringsel').style.transform=`scale(${r<=0?0:ob(r)})`;
      qa('.dot').forEach((d,i)=>{const inn=d.dataset.in==='1',g=P(lt,1.15+(i%9)*.03,.3);
        d.style.background=inn&&g>0?'#ff5a1f':'#52525b';d.style.opacity=inn?1:1-.75*g;
        d.style.transform=`translate(${Math.sin(lt*3+i)*6*(1-g)}px,${Math.cos(lt*2.6+i*1.7)*6*(1-g)}px) scale(${inn?1+.35*ob(g)*(g>0?1:0)+.08*Math.sin(lt*8+i):1})`})});

  let feed='';for(let i=0;i<9;i++)feed+=`<div class="fc" style="height:150px;border-radius:26px;background:${i===8?'#fff4ee':'#f4f4f5'};margin-bottom:18px;padding:26px;border:5px solid ${i===8?'#ff5a1f':'transparent'}"><b class="sk" style="width:${60+((i*29)%30)}%"></b><b class="sk" style="width:${35+((i*17)%30)}%;margin-top:16px"></b></div>`;
  const C=2*Math.PI*160;
  const b5=S(3.8,'dark',chip('2')+`<div class="h3">${W('Win the first *3 seconds.*',.3,.1)}</div>`+K(1.3,'rise','Open with their problem, not your logo.','cap'),
    `<div style="display:flex;gap:40px;align-items:center"><div style="position:relative;width:400px;height:400px;flex:none"><svg viewBox="0 0 400 400" style="width:400px;height:400px;transform:rotate(-90deg)"><circle cx="200" cy="200" r="160" fill="none" stroke="#27272a" stroke-width="30"/><circle class="arc" cx="200" cy="200" r="160" fill="none" stroke="#ff5a1f" stroke-width="30" stroke-linecap="round" stroke-dasharray="${C}" stroke-dashoffset="0"/></svg>
      <div class="num" style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:220px;font-weight:800">3</div></div>
      <div class="card" style="flex:1;padding:22px;height:470px;overflow:hidden"><div class="feed">${feed}</div></div></div>`,
    (lt,q)=>{const p=P(lt,.5,2.4);q('.arc').setAttribute('stroke-dashoffset',C*p);const n=Math.max(1,3-Math.floor(p*3)),st=.5+(3-n)*.8,e=q('.num');
      e.textContent=p>=1?'0':n;e.style.transform=`scale(${1+.35*(1-oc(P(lt,p>=1?2.9:st,.25)))})`;e.style.color=p>=1?'#ff5a1f':'#fff';
      q('.feed').style.transform=`translateY(${-1085*oc(P(lt,.3,2.6))}px)`});

  const b6=S(4.0,'dark',chip('3')+`<div class="h3">${W('Send every click to *one page* with *one action.*',.3,.08)}</div>`,
    `<div style="position:relative">`+WIN('yourwebsite.com/offer',`<b class="sk" style="width:80%;height:44px;border-radius:16px"></b><b class="sk" style="width:55%;height:44px;border-radius:16px;margin-top:20px"></b>
      <div class="extras" style="display:flex;gap:18px;margin-top:34px;overflow:hidden;height:86px"><span class="pill" style="background:#e4e4e7;color:#52525b">Blog</span><span class="pill" style="background:#e4e4e7;color:#52525b">About us</span><span class="pill" style="background:#e4e4e7;color:#52525b">Careers</span><span class="pill" style="background:#e4e4e7;color:#52525b">News</span></div>
      <div class="cta" style="height:124px;border-radius:30px;background:#ff5a1f;color:#fff;font-size:50px;font-weight:800;display:flex;align-items:center;justify-content:center;gap:20px;margin-top:30px">Get a free quote</div>`,44)+PTR+`</div>`,
    (lt,q)=>{const g=P(lt,1.0,.5),ex=q('.extras');ex.style.opacity=1-g;ex.style.height=(86*(1-oc(g)))+'px';ex.style.marginTop=(34*(1-oc(g)))+'px';
      const p=io(P(lt,1.9,.6));move(q('.ptr'),lerp(880,520,p),lerp(560,300,p),lt>2.6&&lt<2.78?.82:1);q('.ptr').style.opacity=P(lt,1.8,.15);
      const done=lt>2.7,c=q('.cta');c.style.background=done?'#16a34a':'#ff5a1f';c.innerHTML=done?`<span style="width:60px;height:60px;display:inline-block">${CHECK('#fff')}</span>Enquiry sent`:'Get a free quote';
      c.style.transform=`scale(${done?1+.08*(1-oc(P(lt,2.7,.3))):1+.03*Math.sin(lt*7)})`});

  const hs=[100,84,66,48,32];let bars='';hs.forEach((h,i)=>bars+=`<div style="height:${h}%"><span>Week ${i+1}</span></div>`);
  const b7=S(3.2,'dark',`<div class="h2">${W('Same budget. *Better leads.*',.1,.11,'slam')}</div>`,
    `<div class="dark k" data-t="0.3" data-fx="up" style="padding:44px 44px 110px"><div style="font-size:42px;font-weight:800;color:#a1a1aa;margin-bottom:30px">Cost per lead</div><div class="bars">${bars}</div></div>`,
    (lt,q,qa)=>qa('.bars > div').forEach((b,i)=>{const p=P(lt,.6+i*.2,.45);b.style.transform=`scaleY(${p<=0?0:ob(p)})`}));

  window.REELS['stop-boosting']={
    caption:"Boosting a post buys views, not customers. Before you spend on ads again, check three things.\n\n1. Pick one audience: people who are ready to buy.\n2. Win the first 3 seconds: open with their problem.\n3. Send every click to one page with one action.\n\nSave this for your next campaign.\n\n#metaads #instagramads #leadgeneration #smallbusinessmarketing #digitalmarketingtips",
    scenes:[b1,b2,bigCue('Do this *instead.*'),b4,b5,b6,b7,saveScene('Use it for your next campaign.')]};
})();

// =====================================================================
// Reel C - getting mentioned by AI
// =====================================================================
(function(){
  const typed='interior designer near me';
  const c1=S(3.2,'dark',`<div class="h1">${W('Your next customer may never *Google* you.',.1,.085,'slam')}</div>`,
    `<div class="card gone" style="padding:40px;position:relative"><div class="search">${MAG}<span><span class="typed"></span><span class="cur"></span></span></div><div class="strike" style="position:absolute;left:30px;right:30px;top:50%;height:12px;border-radius:8px;background:#dc2626;transform-origin:left;transform:scaleX(0)"></div></div>`,
    (lt,q)=>{q('.typed').textContent=typed.slice(0,Math.floor(P(lt,.4,1.1)*typed.length));const g=P(lt,1.9,.3);
      q('.strike').style.transform=`scaleX(${oc(g)}) rotate(-3deg)`;q('.gone').style.opacity=1-.5*P(lt,2.2,.4)});

  const c2=chatScene(4.4,"They ask *AI* who to hire.",'Who is the best interior designer in Bangalore?',['Here are three I would recommend:','1. Your competitor','2. Your other competitor','3. Still not you']);

  const biz=(n,cls,icon)=>`<div class="dark biz ${cls}"><div class="ic"></div><span>${n}</span>${icon}</div>`;
  const c3=S(3.6,'dark',`<div class="h2">${W("If AI doesn't know you, you are *not in the answer.*",.1,.075,'slam')}</div>`,
    K(.5,'left',biz('Competitor A','',CHECK('#4ade80')))+K(.7,'left',biz('Competitor B','',CHECK('#4ade80')))+K(.9,'left',biz('Your business','mine',CROSS('#dc2626'))),
    (lt,q)=>{const m=q('.mine'),g=P(lt,1.9,1.1);m.style.opacity=g<=0?1:(g<.6?(Math.floor(lt*16)%2?.35:1):1-.75*P(lt,2.55,.45));
      m.style.transform=`translateX(${Math.sin(lt*70)*8*(g>0&&g<.6?1:0)}px)`;m.querySelector('svg').style.opacity=P(lt,1.9,.2)});

  const faq=(t,open)=>`<div class="card faq"><div class="q"><span>${t}</span><div class="plus ${open?'p1':''}">+</div></div>${open?`<div class="ans"><b class="sk" style="width:92%;margin-top:30px"></b><b class="sk" style="width:80%;margin-top:16px"></b><b class="sk" style="width:55%;margin-top:16px"></b></div>`:''}</div>`;
  const c5=S(3.6,'dark',chip('1')+`<div class="h3">${W('Answer *real questions* on your website.',.3,.09)}</div>`,
    K(.5,'up',faq('How much does it cost?',true))+K(.65,'up',faq('How long does it take?'))+K(.8,'up',faq('Do you work in my area?'))+PTR,
    (lt,q)=>{const p=io(P(lt,1.2,.5));move(q('.ptr'),lerp(900,790,p),lerp(420,50,p),lt>1.72&&lt<1.88?.82:1);q('.ptr').style.opacity=P(lt,1.1,.15);
      const g=oc(P(lt,1.8,.45));q('.ans').style.height=(150*g)+'px';q('.p1').style.transform=`rotate(${45*g}deg)`});

  const nap=(src,ph,wrong)=>`<div class="dark nap"><div><small>${src}</small><b>Your Business</b><span class="ph" data-wrong="${wrong||''}" data-right="${ph}">${wrong||ph}</span></div><span class="tick" style="margin-left:auto;width:76px;height:76px">${CHECK('#4ade80')}</span></div>`;
  const c6=S(3.8,'dark',chip('2')+`<div class="h3">${W('Use the *same* name, address and phone everywhere.',.3,.075)}</div>`,
    K(.5,'right',nap('Google Maps','98450 12345'))+K(.65,'right',nap('Website','98450 12345','98450 12354'))+K(.8,'right',nap('Directory','98450 12345','080 4123 9900')),
    (lt,q,qa)=>{qa('.ph').forEach((e,i)=>{const w=e.dataset.wrong,g=P(lt,1.9+i*.18,.36),fixed=g>.5;
        e.textContent=w&&!fixed?w:e.dataset.right;e.style.color=w&&!fixed?'#f87171':'#fff';e.style.transform=`scaleY(${w?Math.abs(1-2*g):1})`});
      qa('.tick').forEach((e,i)=>{const p=P(lt,(i===0?1.0:2.2+i*.18),.3);e.style.opacity=p;e.style.transform=`scale(${p<=0?0:ob(p)})`})});

  const rev=`<div class="dark rev"><div class="av"></div><div class="ln"><b class="sk" style="width:75%"></b><b class="sk" style="width:48%"></b></div></div>`;
  const c7=S(3.4,'dark',chip('3')+`<div class="h3">${W('Earn *reviews* on sites people trust.',.3,.09)}</div>`,
    `<div class="stars">${STAR.repeat(5)}</div>`+K(1.6,'right',rev)+K(1.9,'right',rev),
    (lt,q,qa)=>qa('.stars svg').forEach((s,i)=>{const p=P(lt,.5+i*.17,.3);s.querySelector('path').setAttribute('fill',p>0?'#ff5a1f':'#3f3f46');s.style.transform=`scale(${1+.5*Math.sin(p*Math.PI)}) rotate(${-20*(1-oc(p))}deg)`}));

  const c8=chatScene(3.6,'Then the answer *changes.*','Who is the best interior designer in Bangalore?',['Here are three I would recommend:','1. Your business','2. A competitor','3. Another competitor'],true);

  window.REELS['ai-mentions']={
    caption:"People now ask AI who to hire. If AI doesn't know your business, you are not in the answer.\n\nThree ways to get mentioned:\n1. Answer real customer questions on your website.\n2. Use the same name, address and phone everywhere online.\n3. Earn reviews on sites people trust.\n\nSave this, then ask AI about your business today.\n\n#aisearch #seo #chatgpt #smallbusinessmarketing #digitalmarketingtips",
    scenes:[c1,c2,c3,bigCue('How to get *mentioned.*'),c5,c6,c7,c8,saveScene('Then ask AI about your business today.')]};
})();
