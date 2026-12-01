/* Kucing: berjalan, makan, tidur, bermain, bersih-bersih, berantem.
   Klik = senang -> marah -> berbaring. Tahan & seret = diangkat. Menempel pada halaman (ikut bergeser saat di-scroll, tidak berguling). */
(()=>{
  const rn=(a,b)=>a+Math.random()*(b-a),pick=a=>a[(Math.random()*a.length)|0],NOW=()=>performance.now();
  const PAL=[
    {f:'#f09a3e',b:'#ffe2bd',st:'#c9701b',e:'#1d1d22'},
    {f:'#9aa3b2',b:'#e8ecf2',st:'#6f7888',e:'#1d1d22'},
    {f:'#2b2b33',b:'#44444f',st:'#2b2b33',e:'#ffd34d',a:'#ffd34d'},
    {f:'#fbf7f2',b:'#ffffff',st:'#e3d8cc',e:'#1d1d22'},
    {f:'#f3d9a8',b:'#fff0d2',st:'#d9b878',e:'#1d1d22'},
    {f:'#8b5a3c',b:'#d9b99a',st:'#5c3a24',e:'#ffd34d'},
    {f:'#fff4ea',b:'#ffffff',st:'#f09a3e',e:'#1d1d22',x:'<ellipse cx="26" cy="22" rx="9" ry="7" fill="#f09a3e"/><ellipse cx="52" cy="26" rx="7" ry="5" fill="#2b2b33"/>'},
    {f:'#f4e6d0',b:'#fff6e8',st:'#8a6a4f',e:'#2a6fdb',ear:'#6b4a36',x:'<ellipse cx="38" cy="42" rx="12" ry="9" fill="#8a6a4f" opacity=".55"/>'}
  ];
  const leg=(x,b)=>`<line class="leg${b?' b':''}" x1="${x}" y1="48" x2="${x}" y2="64"/>`;
  const petSVG=p=>{const A=p.a||'#1d1d22',ear=p.ear||p.f,d=()=>(Math.random()*3).toFixed(1)+'s';
    return `<svg viewBox="0 0 80 90" width="80" height="90"><g class="fr"><path class="tail" d="M58 78C78 78 80 56 70 46" fill="none" stroke="${p.f}" stroke-width="9" stroke-linecap="round"/><g class="body"><ellipse cx="38" cy="68" rx="22" ry="20" fill="${p.f}"/><ellipse cx="38" cy="73" rx="12" ry="13" fill="${p.b}"/></g><ellipse class="paw p1" cx="29" cy="86" rx="7" ry="4" fill="${p.b}"/><ellipse class="paw p2" cx="47" cy="86" rx="7" ry="4" fill="${p.b}"/><g class="head"><path class="ear" d="M17 28L20 6L35 17Z" fill="${ear}"/><path class="ear r" d="M59 28L56 6L41 17Z" fill="${ear}"/><path d="M21 22L22 12L30 18Z M55 22L54 12L46 18Z" fill="#ffb3c1"/><circle cx="38" cy="34" r="22" fill="${p.f}"/>${p.x||''}<path d="M38 13v8M30 15l2 7M46 15l-2 7" stroke="${p.st}" stroke-width="3" stroke-linecap="round"/><g class="eyes"><ellipse class="eye" cx="29" cy="34" rx="3.2" ry="4.6" fill="${p.e}" style="animation-delay:${d()}"/><ellipse class="eye" cx="47" cy="34" rx="3.2" ry="4.6" fill="${p.e}" style="animation-delay:${d()}"/></g><g class="hp"><path d="M24 36q5-8 10 0M42 36q5-8 10 0" fill="none" stroke="${A}" stroke-width="2.6" stroke-linecap="round"/><path d="M32 45q6 9 12 0z" fill="#c2415f"/><ellipse cx="22" cy="42" rx="5" ry="3" fill="#ff8fa3" opacity=".8"/><ellipse cx="54" cy="42" rx="5" ry="3" fill="#ff8fa3" opacity=".8"/></g><g class="an"><path d="M23 26l12 7M53 26l-12 7" stroke="${A}" stroke-width="3.4" stroke-linecap="round"/><path d="M30 48q8-8 16 0q-8 6-16 0z" fill="#8a1f3a"/><path d="M33 47l2 3 2-3M39 47l2 3 2-3" fill="#fff"/></g><g class="ho"><ellipse cx="38" cy="47" rx="3.6" ry="4.6" fill="#8a1f3a"/></g><g class="cl"><path d="M24 36q5 4 10 0M42 36q5 4 10 0" fill="none" stroke="${A}" stroke-width="2.4" stroke-linecap="round"/></g><path d="M35 41h6l-3 3.4z" fill="#ff7a9a"/><path class="mn" d="M38 44.4q-3 4-7 2M38 44.4q3 4 7 2" fill="none" stroke="${A}" stroke-width="1.5" stroke-linecap="round" opacity=".6"/><path d="M24 42l-12-2M24 45l-12 3M52 42l12-2M52 45l12 3" stroke="#fff" stroke-opacity=".75" stroke-width="1.2" stroke-linecap="round"/></g><path class="an" d="M54 8l5 4-5 4M60 5l4 6" stroke="#ff3b3b" stroke-width="2.6" fill="none" stroke-linecap="round"/><g class="bowl"><path d="M20 70h36q-1 11-18 11T20 70z" fill="#d9534f"/><ellipse cx="38" cy="70" rx="18" ry="4.5" fill="#ffe0b2"/><ellipse cx="31" cy="69" rx="5" ry="2.2" fill="#ff9d6c"/><ellipse cx="42" cy="69.5" rx="4" ry="2" fill="#ffc27a"/></g><g transform="translate(66 80)"><g class="yarn"><circle r="9" fill="#ff8fa3"/><path d="M-7-3q7-6 14 0M-8 3q8-5 16 0" stroke="#fff" stroke-opacity=".6" fill="none" stroke-width="1.6"/></g></g></g><g class="sd" transform="translate(-10 26) scale(.95)"><path class="wt" d="M24 38C4 38 2 14 14 10" fill="none" stroke="${p.f}" stroke-width="8" stroke-linecap="round"/><g stroke="${p.f}" stroke-width="7" stroke-linecap="round">${leg(38,0)}${leg(48,1)}${leg(68,1)}${leg(78,0)}</g><ellipse cx="56" cy="38" rx="32" ry="16" fill="${p.f}"/><ellipse cx="56" cy="45" rx="22" ry="8" fill="${p.b}"/><circle cx="90" cy="30" r="15" fill="${p.f}"/><path d="M78 20L80 6L90 16Z M92 16L100 6L103 22Z" fill="${ear}"/><ellipse class="eye" cx="95" cy="29" rx="2.4" ry="3.4" fill="${p.e}"/><circle cx="104" cy="34" r="2" fill="#ff7a9a"/></g></svg>`};

  const pets=[],MOODS=['happy','angry','lie'];
  const W=()=>document.documentElement.clientWidth||innerWidth,H=()=>Math.max(document.documentElement.scrollHeight,innerHeight);
  const cur=d=>{const r=d.getBoundingClientRect();return {x:r.left+scrollX,y:r.top+scrollY}};
  const cx=(d,x)=>Math.max(0,Math.min(W()-d.offsetWidth,x)),cy=(d,y)=>Math.max(0,Math.min(H()-d.offsetHeight,y));
  const setPos=(d,x,y)=>{d.style.transition='';d.style.left=cx(d,x)+'px';d.style.top=cy(d,y)+'px'};
  const say=(d,t)=>{if(d.querySelector('.bub'))return;const b=document.createElement('span');b.className='bub';b.textContent=t;b.addEventListener('animationend',()=>b.remove());d.appendChild(b)};
  const hearts=d=>{for(let k=0;k<5;k++){const h=document.createElement('span');h.className='hrt';h.textContent='♥';h.style.left=rn(10,60)+'px';h.style.top=rn(0,20)+'px';h.style.setProperty('--hx',rn(-22,22)+'px');h.style.animationDelay=(k*.12)+'s';h.addEventListener('animationend',()=>h.remove());d.appendChild(h)}};
  const after=(d,ms,fn)=>{clearTimeout(d.tm);d.tm=setTimeout(fn,ms)};
  const done=(d,st)=>{clearTimeout(d.tm);d.busy=false;d.style.transition='';d.style.visibility='';d.dataset.s='idle';d.nextAt=NOW()+rn(2500,6500);if(st){d.classList.remove('st');void d.offsetWidth;d.classList.add('st')}};
  const mk=p=>{
    const d=document.createElement('div');d.className='pet';d.dataset.s='idle';d.setAttribute('aria-hidden','true');
    d.innerHTML=petSVG(p)+'<span class="zz">z</span><span class="zz" style="animation-delay:1s">z</span>';
    d.pal=p;d.mi=(Math.random()*3)|0;d.busy=false;d.nextAt=NOW()+rn(3000,7000);pets.push(d);
    d.addEventListener('pointerdown',e=>down(d,e));
    d.addEventListener('animationend',e=>{
      if(e.target===d&&d.classList.contains('fall')){d.classList.remove('fall');d.classList.add('land')}
      else if(e.target.tagName==='svg')d.classList.remove('land','st','hop');
    });
    return d;
  };
  /* klik: senang -> marah -> berbaring */
  const react=d=>{
    const m=MOODS[d.mi++%3];clearTimeout(d.tm);d.fid=0;d.busy=true;d.style.visibility='';d.style.transition='';d.dataset.s=m;
    if(m==='happy'){hearts(d);say(d,pick(['yey! ♥','purrr…','nyaa~ ♥','senang banget!']));after(d,2100,()=>done(d))}
    else if(m==='angry'){say(d,pick(['grrr!','hsss!','💢 mrow!!','jangan diganggu!']));after(d,1900,()=>done(d))}
    else{say(d,'zzz…');after(d,6500,()=>done(d,1))}
  };
  /* berjalan */
  const walkTo=(d,x,y,cb)=>{
    clearTimeout(d.tm);const c=cur(d);x=cx(d,x);y=cy(d,y);
    const dist=Math.hypot(x-c.x,y-c.y),dur=Math.max(.6,dist/72);
    d.style.setProperty('--dir',x>=c.x?1:-1);d.dataset.s='walk';d.roamed=true;
    d.style.transition='';d.style.left=c.x+'px';d.style.top=c.y+'px';void d.offsetWidth;
    d.style.transition=`left ${dur}s linear,top ${dur}s linear`;d.style.left=x+'px';d.style.top=y+'px';
    d.tm=setTimeout(()=>{d.style.transition='';cb&&cb()},dur*1000+60);
  };
  /* awan debu untuk berantem */
  const dust=(x,y,p,q)=>{const e=document.createElement('div');e.className='dust';e.style.left=x+'px';e.style.top=y+'px';
    e.innerHTML=`<svg viewBox="0 0 110 88" width="110" height="88"><g class="dsp"><circle cx="55" cy="46" r="28" fill="#e6dfee"/><circle cx="32" cy="52" r="19" fill="#f4f0f8"/><circle cx="78" cy="52" r="19" fill="#f4f0f8"/><circle cx="55" cy="32" r="19" fill="#fff"/><circle cx="46" cy="58" r="16" fill="#fff"/></g><g class="lb"><circle cx="20" cy="26" r="8" fill="${p.f}"/></g><g class="lb b"><path d="M92 62q16 2 12-16" stroke="${q.f}" stroke-width="8" fill="none" stroke-linecap="round"/></g><g class="lb"><path d="M70 18l6-14 9 13z" fill="${q.f}"/></g><g class="lb b"><circle cx="90" cy="24" r="8" fill="${q.f}"/></g><g class="lb"><path d="M18 60q-14 0-10-14" stroke="${p.f}" stroke-width="8" fill="none" stroke-linecap="round"/></g><g class="lb b"><path d="M30 14l-6-12 10 6z" fill="${p.f}"/></g><text x="55" y="54" font-size="22" text-anchor="middle">💥</text></svg>`;return e};
  let fidc=0;
  const fight=(a,b)=>{
    const id=++fidc;a.fid=b.fid=id;b.busy=true;clearTimeout(b.tm);
    let ds=null,ready=0;
    const ok=()=>a.fid===id&&b.fid===id;
    const abort=()=>{if(ds)ds.remove();for(const x of [a,b])if(x.fid===id){x.fid=0;done(x)}};
    const ca=cur(a),cb=cur(b),mx=(ca.x+cb.x)/2,my=(ca.y+cb.y)/2,left=ca.x<=cb.x?a:b,right=left===a?b:a;
    const go=()=>{
      if(++ready<2)return;if(!ok())return abort();
      const p1=cur(a),p2=cur(b);
      a.style.visibility=b.style.visibility='hidden';
      ds=dust((p1.x+p2.x)/2+40,(p1.y+p2.y)/2+48,a.pal,b.pal);document.body.appendChild(ds);say(ds,'mrow! hsss!');
      setTimeout(()=>{
        if(!ok())return abort();
        ds.remove();a.style.visibility=b.style.visibility='';
        a.dataset.s=b.dataset.s='angry';say(a,'hmph!');
        setTimeout(()=>{
          if(!ok())return abort();
          let n=0;const fin=()=>{if(++n===2){a.fid=b.fid=0;done(a);done(b)}};
          const ya=cur(a),yb=cur(b);
          walkTo(left,cur(left).x-rn(120,220),ya.y,fin);walkTo(right,cur(right).x+rn(120,220),yb.y,fin);
        },1400);
      },2600);
    };
    walkTo(left,mx-38,my,go);walkTo(right,mx+38,my,go);
    setTimeout(()=>{if(a.fid===id||b.fid===id)abort()},16000);
  };
  const ACT={
    walk(d){const c=cur(d);let x=c.x+rn(90,300)*(Math.random()<.5?-1:1);if(x<10||x>W()-90)x=c.x*2-x;walkTo(d,x,c.y+rn(-30,30),()=>done(d))},
    eat(d){d.dataset.s='eat';say(d,'nyam nyam');after(d,rn(5000,7000),()=>done(d,1))},
    sleep(d){d.dataset.s='sleep';after(d,rn(9000,14000),()=>done(d,1))},
    groom(d){d.dataset.s='groom';say(d,pick(['jilat jilat','bersih-bersih']));after(d,rn(5000,7000),()=>done(d))},
    play(d){d.dataset.s='play';say(d,pick(['hehe','tangkap!']));after(d,rn(6000,8000),()=>done(d))},
    stretch(d){d.dataset.s='idle';d.classList.remove('st');void d.offsetWidth;d.classList.add('st');after(d,900,()=>done(d))},
    fight(d,o){fight(d,o)}
  };
  const think=()=>{
    const t=NOW();
    for(const d of pets){
      if(d.busy||d.dataset.s!=='idle'||!d.isConnected||t<d.nextAt)continue;
      const others=pets.filter(o=>o!==d&&!o.busy&&o.dataset.s==='idle'&&o.isConnected);
      const bag=['walk','walk','walk','groom','groom','eat','eat','sleep','sleep','play','play','stretch'];
      if(others.length&&Math.random()<.14)bag.push('fight','fight','fight');
      const a=pick(bag);d.busy=true;ACT[a](d,pick(others));
    }
  };
  /* diangkat & seret (koordinat halaman, jadi ikut bergulir) */
  let drag=null;
  const lift=d=>{
    clearTimeout(d.tm);d.fid=0;d.busy=true;d.roamed=true;const c=cur(d);
    d.style.transition='';d.style.visibility='';d.style.left=c.x+'px';d.style.top=c.y+'px';
    d.classList.remove('land','fall','st');d.dataset.s='held';
    say(d,pick(['eh eh eh!','turunin~','miaw!?','wuaaa!','aku melayang!']));
  };
  function down(d,e){
    if(e.button>0)return;e.preventDefault();clearTimeout(d.tm);
    const r=d.getBoundingClientRect();
    drag={d,sx:e.clientX,sy:e.clientY,ox:e.clientX-r.left,oy:e.clientY-r.top,moved:false};
  }
  addEventListener('pointermove',e=>{
    if(!drag)return;const d=drag.d;
    if(!drag.moved){if(Math.hypot(e.clientX-drag.sx,e.clientY-drag.sy)<6)return;drag.moved=true;lift(d)}
    if(e.clientY<70)scrollBy(0,-14);else if(e.clientY>innerHeight-70)scrollBy(0,14);
    d.style.left=cx(d,e.clientX+scrollX-drag.ox)+'px';d.style.top=cy(d,e.clientY+scrollY-drag.oy)+'px';
  });
  const up=()=>{
    if(!drag)return;const {d,moved}=drag;drag=null;
    if(moved){d.dataset.s='idle';d.busy=false;d.nextAt=NOW()+4000;d.classList.add('land');say(d,pick(['mendarat!','fiuh…','hehe, di sini enak','makasih ya ♥']))}
    else react(d);
  };
  addEventListener('pointerup',up);addEventListener('pointercancel',up);
  /* mata & kepala mengikuti kursor */
  addEventListener('pointermove',e=>{
    for(const d of pets){
      if(d.dataset.s!=='idle')continue;
      const r=d.getBoundingClientRect(),dx=e.clientX-(r.left+r.width/2),dy=e.clientY-(r.top+r.height*.4),n=Math.hypot(dx,dy)||1,k=Math.min(1,n/180);
      d.style.setProperty('--ex',(dx/n*2.4*k).toFixed(2)+'px');d.style.setProperty('--ey',(dy/n*2.4*k).toFixed(2)+'px');
      d.style.setProperty('--hr',(Math.max(-1,Math.min(1,dx/320))*8).toFixed(1)+'deg');
    }},{passive:true});
  /* posisi awal: duduk di atas bingkai kamera, pratinjau strip, dan panel */
  const R=el=>{if(!el||!el.getClientRects().length)return null;const r=el.getBoundingClientRect();return {l:r.left+scrollX,t:r.top+scrollY,r:r.right+scrollX}};
  const homes=()=>{
    const a=R(document.querySelector('.screen')),b=R(document.getElementById('strip')),c=R([...document.querySelectorAll('.opts>div')].pop());
    const nar=innerWidth<=560,f=R(document.querySelector('.opts>div'));
    return [nar?(f&&{x:f.r-74,y:f.t-64}):(a&&{x:a.r-120,y:a.t-86}),b&&{x:b.l+30,y:b.t-(nar?64:80)},c&&{x:c.r-(nar?100:150),y:c.t-(nar?66:84)}];
  };
  const snap=()=>{
    if(!pets.length)return;const hs=homes();
    for(const d of pets){
      if(d.home==null||d.roamed||d.dataset.s==='held')continue;
      const h=hs[d.home];if(h)setPos(d,h.x,h.y);
    }
  };
  let rt;addEventListener('resize',()=>{clearTimeout(rt);rt=setTimeout(()=>{snap();for(const d of pets)if(d.roamed&&d.dataset.s!=='held'&&!d.style.transition){const c=cur(d);setPos(d,c.x,c.y)}},250)});
  const init=()=>{
    const hs=homes();
    [0,1,2].forEach(i=>{
      const d=mk(PAL[i]);d.home=i;document.body.appendChild(d);
      const h=hs[i];if(!h)d.roamed=true;
      setPos(d,h?h.x:rn(30,W()-110),h?h.y:rn(160,Math.max(200,H()-160)));
      d.classList.add('fall');d.style.animationDelay=(2+i*.35)+'s';d.nextAt=NOW()+4000+i*2500;
      if(i===2){d.busy=true;d.dataset.s='sleep';after(d,rn(9000,13000),()=>done(d,1))}
    });
    if(!matchMedia('(prefers-reduced-motion:reduce)').matches)setInterval(think,1200);
    /* tombol tambah kucing */
    const add=document.createElement('button');add.className='primary addcat';add.textContent='+ Kucing';
    add.onclick=()=>{if(pets.length>=12)return;const d=mk(pick(PAL));d.roamed=true;document.body.appendChild(d);
      setPos(d,scrollX+rn(20,innerWidth-100),scrollY+rn(innerHeight*.3,innerHeight-120));d.classList.add('fall')};
    document.body.appendChild(add);
  };
  window.Cats={init,snap,pets,ACT};
})();
