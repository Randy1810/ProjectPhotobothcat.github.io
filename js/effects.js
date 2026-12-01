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
  const box=document.createElement('div');box.id='shootbox';box.setAttribute('aria-hidden','true');document.body.appendChild(box);
  if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;
  const star=()=>{
    const s=document.createElement('div');s.className='shoot';
    const th=(Math.random()<.65?rn(120,160):rn(20,60))*Math.PI/180,D=rn(280,560);
    s.style.setProperty('--a',(th*180/Math.PI+180).toFixed(1)+'deg');
    s.style.setProperty('--dx',(Math.cos(th)*D).toFixed(0)+'px');s.style.setProperty('--dy',(Math.sin(th)*D).toFixed(0)+'px');
    s.style.setProperty('--len',rn(90,200).toFixed(0)+'px');
    s.style.left=rn(5,100)+'vw';s.style.top=rn(0,45)+'vh';s.style.animationDuration=rn(.9,1.7).toFixed(2)+'s';
    s.addEventListener('animationend',()=>s.remove());box.appendChild(s);
  };
  const burst=n=>{for(let k=0;k<n;k++)setTimeout(star,k*rn(120,320))};
  const loop=()=>{burst(Math.random()<.35?rn(2,4)|0:1);setTimeout(loop,rn(900,2400))};
  setTimeout(loop,800);
  setInterval(()=>burst(9),22000);
})();
