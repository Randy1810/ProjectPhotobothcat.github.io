/* Render strip di canvas, pratinjau, miniatur, pilihan filter */
let shots=[],filter='none',theme=T[0],busy=false,camOK=false;
const wait=ms=>new Promise(r=>setTimeout(r,ms));
const dateTxt=()=>new Date().toLocaleDateString('id-ID',{day:'numeric',month:'long',year:'numeric'});

function slot(c,t,s,im,f){
  const p=t.pad||0,pb=t.pb||0;
  c.save();c.translate(s.x+s.w/2,s.y+s.h/2);c.rotate((s.r||0)*PI/180);c.translate(-s.w/2,-s.h/2);
  c.shadowColor='rgba(0,0,0,.3)';c.shadowBlur=18;c.shadowOffsetY=6;
  c.fillStyle=s.fc||t.fc;c.beginPath();c.roundRect(0,0,s.w,s.h,t.rad||0);c.fill();c.shadowColor='transparent';
  const pw=s.w-2*p,ph=s.h-2*p-pb;
  c.beginPath();c.roundRect(p,p,pw,ph,Math.max(0,(t.rad||0)-p/2));c.clip();
  if(im&&im.complete&&im.naturalWidth){c.filter=f;const a=pw/ph;let sw=800,sh=sw/a;if(sh>600){sh=600;sw=sh*a}c.drawImage(im,(800-sw)/2,(600-sh)/2,sw,sh,p,p,pw,ph)}
  else{c.fillStyle='rgba(0,0,0,.2)';c.fillRect(p,p,pw,ph);c.fillStyle='rgba(255,255,255,.75)';c.font='600 56px sans-serif';c.textAlign='center';c.fillText(s.i+1,p+pw/2,p+ph/2+20)}
  c.restore();
}
function drawStrip(c,t,imgs,f){
  c.save();c.textAlign='center';c.lineCap='butt';
  t.bg(c,t.W,t.H);
  t.S.forEach((s,i)=>slot(c,t,{...s,i},imgs[i],f||'none'));
  c.save();t.fg(c,t.W,t.H,t.S);c.restore();
  c.fillStyle=t.ink;c.textAlign='center';c.font=t.font||'600 26px "DM Sans",sans-serif';c.fillText(dateTxt(),t.W/2,t.dy);
  c.restore();
}
function renderStrip(){
  const t=theme,nar=innerWidth<900,sc=Math.min((nar?Math.min(340,innerWidth-48):300)/t.W,(nar?460:540)/t.H);
  cv.width=t.W;cv.height=t.H;cv.style.width=Math.round(t.W*sc)+'px';cv.style.height=Math.round(t.H*sc)+'px';
  drawStrip(cv.getContext('2d'),t,shots,filter);
  const n=shots.filter(s=>s.complete&&s.naturalWidth).length;
  hint.textContent=n>=4?'Selesai! Scan QR di bawah untuk mengambil hasil.':`Foto ${n} dari 4.`;
  refreshOut();
  if(window.Cats)Cats.snap();
  if(window.FS)FS.draw();
}
function addShot(url){const im=new Image();im.onload=renderStrip;im.src=url;shots.push(im);cv.classList.remove("pop");void cv.offsetWidth;cv.classList.add("pop")}
const thumbCv=[];
function paintThumbs(){thumbCv.forEach(([c,t])=>{const x=c.getContext('2d');x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,c.width,c.height);x.scale(c.width/t.W,c.width/t.W);drawStrip(x,t,[],'none')})}
function setFilter(i){filter=FILTERS[i][1];video.style.filter=filter;document.querySelectorAll('[data-f]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.f===i));renderStrip()}
function setTheme(i){theme=T[i];document.querySelectorAll('[data-t]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.t===i));renderStrip()}
function buildOptions(fEl,tEl){
  FILTERS.forEach(([n,v],i)=>{
    const b=document.createElement('button');b.className='chip';b.textContent=n;b.dataset.f=i;b.setAttribute('aria-pressed',filter===v);
    b.onclick=()=>setFilter(i);fEl.appendChild(b);
  });
  T.forEach((t,i)=>{
    const b=document.createElement('button');b.className='th';b.dataset.t=i;b.setAttribute('aria-pressed',theme===t);b.setAttribute('aria-label','Strip '+t.n);
    const c=document.createElement('canvas');c.width=130;c.height=Math.round(130*t.H/t.W);thumbCv.push([c,t]);
    const l=document.createElement('span');l.textContent=t.n;
    b.append(c,l);b.onclick=()=>setTheme(i);tEl.appendChild(b);
  });
  paintThumbs();
}
function buildChips(){buildOptions($('filters'),$('thumbs'))}
