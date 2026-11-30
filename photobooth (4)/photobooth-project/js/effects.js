/* Efek halaman: lampu, huruf judul, partikel melayang */
function fillBulbs(){document.querySelectorAll('.bulbs').forEach(b=>{const n=Math.min(60,Math.floor(b.clientWidth/26));b.innerHTML='<i></i>'.repeat(n)})}
fillBulbs();addEventListener('resize',fillBulbs);
(()=>{const t=$('ttl'),txt=t.textContent;t.innerHTML='';[...txt].forEach((ch,i)=>{const sp=document.createElement('span');sp.className='ch';sp.setAttribute('aria-hidden','true');sp.textContent=ch;sp.style.animationDelay=(1.5+i*.06)+'s';t.appendChild(sp)})})();
(()=>{const f=$('fl'),g=['✦','♥','★','✧','❖'],r=Math.random;for(let i=0;i<16;i++){const e=document.createElement('span');e.className='fl';e.textContent=g[i%5];e.style.left=(r()*96)+'vw';e.style.fontSize=(12+r()*20)+'px';e.style.animationDuration=(12+r()*14)+'s';e.style.animationDelay=(-r()*20)+'s';f.appendChild(e)}})();

/* langit: banyak awan + bintang jatuh (kadang hujan meteor) */
(()=>{
  const sky=document.createElement('div');sky.id='sky';sky.setAttribute('aria-hidden','true');
  const cols=['#ffd9e2','#ffe9ee','#f7c6d2','#ffeccf'];
  const cloud=c=>`<svg viewBox="0 0 120 60"><g fill="${c}"><circle cx="34" cy="38" r="20"/><circle cx="60" cy="28" r="26"/><circle cx="88" cy="38" r="20"/><rect x="34" y="38" width="54" height="20" rx="10"/></g></svg>`;
  const rn=(a,b)=>a+Math.random()*(b-a);
  for(let i=0;i<18;i++){
    const big=i%3===0,c=document.createElement('div');c.className='cl';c.innerHTML=cloud(cols[i%4]);
    c.style.width=(big?rn(200,340):rn(70,150))+'px';c.style.top=rn(2,62)+'vh';
    c.style.opacity=(big?rn(.1,.2):rn(.18,.38)).toFixed(2);
    c.style.animationDuration=(big?rn(130,200):rn(55,100))+'s';c.style.animationDelay=(-rn(0,200))+'s';
    c.firstChild.style.animationDelay=(-rn(0,7))+'s';sky.appendChild(c);
  }
  document.body.prepend(sky);
  if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;
  const star=()=>{
    const s=document.createElement('div');s.className='shoot';
    const th=(Math.random()<.65?rn(120,160):rn(20,60))*Math.PI/180,D=rn(280,560);
    s.style.setProperty('--a',(th*180/Math.PI+180).toFixed(1)+'deg');
    s.style.setProperty('--dx',(Math.cos(th)*D).toFixed(0)+'px');s.style.setProperty('--dy',(Math.sin(th)*D).toFixed(0)+'px');
    s.style.setProperty('--len',rn(90,200).toFixed(0)+'px');
    s.style.left=rn(5,100)+'vw';s.style.top=rn(0,45)+'vh';s.style.animationDuration=rn(.9,1.7).toFixed(2)+'s';
    s.addEventListener('animationend',()=>s.remove());document.body.appendChild(s);
  };
  const burst=n=>{for(let k=0;k<n;k++)setTimeout(star,k*rn(120,320))};
  const loop=()=>{burst(Math.random()<.35?rn(2,4)|0:1);setTimeout(loop,rn(900,2400))};
  setTimeout(loop,800);
  setInterval(()=>burst(9),22000);
})();
/* kucing interaktif: klik = senang -> marah -> berbaring, tahan & seret = diangkat */
(()=>{
  const rn=(a,b)=>a+Math.random()*(b-a),pick=a=>a[(Math.random()*a.length)|0];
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
  const petSVG=p=>{const A=p.a||'#1d1d22',d=()=>(Math.random()*3).toFixed(1)+'s',ear=p.ear||p.f;
    return `<svg viewBox="0 0 80 90" width="80" height="90"><path class="tail" d="M58 78C78 78 80 56 70 46" fill="none" stroke="${p.f}" stroke-width="9" stroke-linecap="round"/><g class="body"><ellipse cx="38" cy="68" rx="22" ry="20" fill="${p.f}"/><ellipse cx="38" cy="73" rx="12" ry="13" fill="${p.b}"/></g><ellipse class="paw p1" cx="29" cy="86" rx="7" ry="4" fill="${p.b}"/><ellipse class="paw p2" cx="47" cy="86" rx="7" ry="4" fill="${p.b}"/><g class="head"><path class="ear" d="M17 28L20 6L35 17Z" fill="${ear}"/><path class="ear r" d="M59 28L56 6L41 17Z" fill="${ear}"/><path d="M21 22L22 12L30 18Z M55 22L54 12L46 18Z" fill="#ffb3c1"/><circle cx="38" cy="34" r="22" fill="${p.f}"/>${p.x||''}<path d="M38 13v8M30 15l2 7M46 15l-2 7" stroke="${p.st}" stroke-width="3" stroke-linecap="round"/><g class="eyes"><ellipse class="eye" cx="29" cy="34" rx="3.2" ry="4.6" fill="${p.e}" style="animation-delay:${d()}"/><ellipse class="eye" cx="47" cy="34" rx="3.2" ry="4.6" fill="${p.e}" style="animation-delay:${d()}"/></g><g class="hp"><path d="M24 36q5-8 10 0M42 36q5-8 10 0" fill="none" stroke="${A}" stroke-width="2.6" stroke-linecap="round"/><path d="M32 45q6 9 12 0z" fill="#c2415f"/><ellipse cx="22" cy="42" rx="5" ry="3" fill="#ff8fa3" opacity=".8"/><ellipse cx="54" cy="42" rx="5" ry="3" fill="#ff8fa3" opacity=".8"/></g><g class="an"><path d="M23 26l12 7M53 26l-12 7" stroke="${A}" stroke-width="3.4" stroke-linecap="round"/><path d="M30 48q8-8 16 0q-8 6-16 0z" fill="#8a1f3a"/><path d="M33 47l2 3 2-3M39 47l2 3 2-3" fill="#fff"/></g><g class="ho"><ellipse cx="38" cy="47" rx="3.6" ry="4.6" fill="#8a1f3a"/></g><g class="cl"><path d="M24 36q5 4 10 0M42 36q5 4 10 0" fill="none" stroke="${A}" stroke-width="2.4" stroke-linecap="round"/></g><path d="M35 41h6l-3 3.4z" fill="#ff7a9a"/><path class="mn" d="M38 44.4q-3 4-7 2M38 44.4q3 4 7 2" fill="none" stroke="${A}" stroke-width="1.5" stroke-linecap="round" opacity=".6"/><path d="M24 42l-12-2M24 45l-12 3M52 42l12-2M52 45l12 3" stroke="#fff" stroke-opacity=".75" stroke-width="1.2" stroke-linecap="round"/></g><path class="an" d="M54 8l5 4-5 4M60 5l4 6" stroke="#ff3b3b" stroke-width="2.6" fill="none" stroke-linecap="round"/></svg>`};
  const leg=(x,b)=>`<line class="leg${b?' b':''}" x1="${x}" y1="48" x2="${x}" y2="64" style="transform-origin:${x}px 48px"/>`;
  const walk=f=>`<svg viewBox="0 0 110 70" width="92" height="59"><path class="wt" d="M24 38C4 38 2 14 14 10" fill="none" stroke="${f}" stroke-width="8" stroke-linecap="round"/><g stroke="${f}" stroke-width="7" stroke-linecap="round">${leg(38,0)}${leg(48,1)}${leg(68,1)}${leg(78,0)}</g><ellipse cx="56" cy="38" rx="32" ry="16" fill="${f}"/><circle cx="90" cy="30" r="15" fill="${f}"/><path d="M78 20L80 6L90 16Z M92 16L100 6L103 22Z" fill="${f}"/><ellipse class="eye" cx="94" cy="29" rx="2.4" ry="3.4" fill="#ffd34d"/><circle cx="104" cy="34" r="2" fill="#ff7a9a"/></svg>`;
  const peek=(f,b)=>`<svg viewBox="0 0 70 56" width="70" height="56"><path class="ear" d="M12 24L14 4L30 16Z" fill="${f}"/><path class="ear r" d="M58 24L56 4L40 16Z" fill="${f}"/><circle cx="35" cy="32" r="22" fill="${f}"/><ellipse class="eye lk" cx="27" cy="30" rx="3" ry="4.2" fill="#1d1d22"/><ellipse class="eye lk" cx="43" cy="30" rx="3" ry="4.2" fill="#1d1d22"/><path d="M32 37h6l-3 3z" fill="#ff7a9a"/><ellipse cx="18" cy="54" rx="9" ry="6" fill="${b}"/><ellipse cx="52" cy="54" rx="9" ry="6" fill="${b}"/></svg>`;

  const pets=[],MOODS=['happy','angry','lie'];
  const say=(d,t)=>{if(d.querySelector('.bub'))return;const b=document.createElement('span');b.className='bub';b.textContent=t;b.addEventListener('animationend',()=>b.remove());d.appendChild(b)};
  const hearts=d=>{for(let k=0;k<5;k++){const h=document.createElement('span');h.className='hrt';h.textContent='♥';h.style.left=rn(10,60)+'px';h.style.top=rn(0,20)+'px';h.style.setProperty('--hx',rn(-22,22)+'px');h.style.animationDelay=(k*.12)+'s';h.addEventListener('animationend',()=>h.remove());d.appendChild(h)}};
  const idle=(d,st)=>{d.dataset.s='idle';if(st){d.classList.remove('st');void d.offsetWidth;d.classList.add('st')}};
  const react=d=>{
    const m=MOODS[d.mi++%3];clearTimeout(d.tm);d.dataset.s=m;
    if(m==='happy'){hearts(d);say(d,pick(['yey! ♥','purrr…','nyaa~ ♥','senang banget!']));d.tm=setTimeout(()=>idle(d),2100)}
    else if(m==='angry'){say(d,pick(['grrr!','hsss!','💢 mrow!!','jangan diganggu!']));d.tm=setTimeout(()=>idle(d),1900)}
    else{say(d,'zzz…');d.tm=setTimeout(()=>idle(d,1),6500)}
  };
  const mk=(p,cls)=>{
    const d=document.createElement('div');d.className='pet '+(cls||'');d.dataset.s='idle';d.setAttribute('aria-hidden','true');
    d.innerHTML=petSVG(p)+'<span class="zz">z</span><span class="zz" style="animation-delay:1s">z</span>';
    d.mi=(Math.random()*3)|0;pets.push(d);
    d.addEventListener('pointerdown',e=>down(d,e));
    d.addEventListener('animationend',e=>{
      if(e.target===d&&d.classList.contains('fall')){d.classList.remove('fall');d.classList.add('land')}
      else if(e.target.tagName==='svg')d.classList.remove('land','st','hop');
    });
    return d;
  };
  const place=(d,x,y)=>{d.classList.add('fx');d.style.left=x+'px';d.style.top=y+'px';document.body.appendChild(d)};
  /* seret & angkat */
  let drag=null;
  const lift=(d,msg=1)=>{
    clearTimeout(d.tm);
    if(!d.classList.contains('fx')){const r=d.getBoundingClientRect();document.body.appendChild(d);d.classList.add('fx');d.style.right=d.style.bottom='auto';d.style.left=r.left+'px';d.style.top=r.top+'px'}
    d.classList.remove('land','fall','st');d.dataset.s='held';
    if(msg)say(d,pick(['eh eh eh!','turunin~','miaw!?','wuaaa!','aku melayang!']));
  };
  function down(d,e){
    if(e.button>0)return;e.preventDefault();clearTimeout(d.tm);
    const r=d.getBoundingClientRect();
    drag={d,sx:e.clientX,sy:e.clientY,ox:e.clientX-r.left,oy:e.clientY-r.top,moved:false};
  }
  addEventListener('pointermove',e=>{
    if(!drag)return;const d=drag.d;
    if(!drag.moved){if(Math.hypot(e.clientX-drag.sx,e.clientY-drag.sy)<6)return;drag.moved=true;lift(d)}
    d.style.left=Math.max(0,Math.min(innerWidth-d.offsetWidth,e.clientX-drag.ox))+'px';
    d.style.top=Math.max(0,Math.min(innerHeight-d.offsetHeight,e.clientY-drag.oy))+'px';
  });
  const up=()=>{
    if(!drag)return;const {d,moved,w}=drag;drag=null;
    if(moved){d.dataset.s='idle';d.classList.add('land');say(d,pick(['mendarat!','fiuh…','hehe, di sini enak','makasih ya ♥']))}
    else react(d);
    if(w){w.remove();setTimeout(()=>document.body.appendChild(mkWalk(w.dataset.c,w.dataset.k,w.dataset.p|0)),20000)}
  };
  addEventListener('pointerup',up);addEventListener('pointercancel',up);
  /* kucing jalan: bisa diangkat -> jadi kucing biasa */
  function mkWalk(color,cls,pi){
    const w=document.createElement('div');w.className='walk '+cls;w.innerHTML=walk(color);w.dataset.c=color;w.dataset.k=cls;w.dataset.p=pi;
    w.style.cssText='pointer-events:auto;touch-action:none;cursor:grab';
    w.addEventListener('pointerdown',e=>{
      e.preventDefault();const r=w.getBoundingClientRect();w.style.visibility='hidden';
      const d=mk(PAL[pi]);place(d,r.left+r.width/2-40,r.top+r.height-90);
      drag={d,sx:e.clientX,sy:e.clientY,ox:40,oy:40,moved:true,w};lift(d);
      d.style.left=Math.max(0,e.clientX-40)+'px';d.style.top=Math.max(0,e.clientY-40)+'px';
    });
    return w;
  }
  /* mata & kepala mengikuti kursor */
  addEventListener('pointermove',e=>{
    for(const d of pets){
      if(d.dataset.s!=='idle')continue;
      const r=d.getBoundingClientRect(),dx=e.clientX-(r.left+r.width/2),dy=e.clientY-(r.top+r.height*.4),n=Math.hypot(dx,dy)||1,k=Math.min(1,n/180);
      d.style.setProperty('--ex',(dx/n*2.4*k).toFixed(2)+'px');d.style.setProperty('--ey',(dy/n*2.4*k).toFixed(2)+'px');
      d.style.setProperty('--hr',(Math.max(-1,Math.min(1,dx/320))*8).toFixed(1)+'deg');
    }},{passive:true});
  /* kucing di tata letak */
  const sec=document.querySelector('.booth>section'),side=document.querySelector('.side'),pan=[...document.querySelectorAll('.opts>div')].pop();
  if(sec)sec.appendChild(mk(PAL[0],'hA'));
  if(side)side.appendChild(mk(PAL[1],'hB'));
  if(pan){const d=mk(PAL[6],'hD');d.dataset.s='lie';pan.appendChild(d)}
  /* kucing lepas di halaman */
  const vw=innerWidth,vh=innerHeight,spots=[[.03,.66],[.9,.3],[.2,.82],[.72,.8],[.46,.86],[.94,.64]];
  spots.forEach(([fx,fy],i)=>{const d=mk(PAL[[2,3,4,5,7,6][i]],i>1?'mx':'');place(d,Math.round(vw*fx-40),Math.round(vh*fy-40));d.classList.add('fall');d.style.animationDelay=(2+i*.3)+'s'});
  document.body.appendChild(mkWalk('#2b2b33','','2'));document.body.appendChild(mkWalk('#f09a3e','w2','0'));
  const pk=document.createElement('div');pk.className='peek';pk.setAttribute('aria-hidden','true');pk.innerHTML=peek('#f4f1ea','#ffffff');document.body.appendChild(pk);
  /* tombol tambah kucing */
  const add=document.createElement('button');add.className='primary addcat';add.textContent='+ Kucing';
  add.onclick=()=>{if(pets.length>=28)return;const d=mk(pick(PAL));place(d,Math.round(rn(20,innerWidth-100)),Math.round(rn(innerHeight*.35,innerHeight-110)));d.classList.add('fall')};
  document.body.appendChild(add);
  /* celetukan acak */
  setInterval(()=>{
    const c=pets.filter(d=>d.dataset.s==='idle'&&d.getClientRects().length);if(!c.length)return;
    const d=pick(c);say(d,pick(['meow!','nyaa~','♥','purr…','miaw?','mrrp!','halo!','senyum ya 📸']));
    if(Math.random()<.5){d.classList.remove('hop');void d.offsetWidth;d.classList.add('hop')}
  },5200);
})();
