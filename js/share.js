/* QR, unggah hasil, halaman hasil setelah scan, tombol unduh */
const out=$('out'),ogrid=$('ogrid');
var outT,outTok=0,cur={},autoQR=false;
function qrCanvas(text){
  const q=qrcode(0,'M');q.addData(text);q.make();const n=q.getModuleCount(),s=8,m=4,c=document.createElement('canvas');
  c.width=c.height=(n+m*2)*s;const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);x.fillStyle='#3b0814';
  for(let r=0;r<n;r++)for(let k=0;k<n;k++)if(q.isDark(r,k))x.fillRect((k+m)*s,(r+m)*s,s,s);
  return c;
}
async function saveFile(name,src,btn){
  const old=btn.textContent;btn.textContent='Menyimpan…';
  try{
    const b=await (await fetch(src)).blob();
    const dls=window.claude?await claude.use('downloads').catch(()=>null):null;
    if(dls)await dls.save({filename:name,data:b});
    else{const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=name;a.click()}
  }catch(e){}
  btn.textContent=old;
}
function card(t,src,file){
  const d=document.createElement('div');d.className='oc';
  const h=document.createElement('h3');h.textContent=t;
  const im=new Image();im.src=src;im.alt=t;
  const b=document.createElement('button');b.textContent='Unduh';b.onclick=()=>saveFile(file,src,b);
  d.append(h,im,b);return d;
}
function qrCard(msg){
  const d=document.createElement('div');d.className='oc';
  const h=document.createElement('h3');h.textContent='QR untuk ambil hasil';
  const box=document.createElement('div');box.className='qrbox';box.textContent=msg;
  const b=document.createElement('button');b.className='primary';b.textContent='Buat QR';b.onclick=()=>makeQR(b,box);
  d.append(h,box,b);return d;
}
async function makeQR(b,box){
  b.disabled=true;
  try{
    if(typeof qrcode==='undefined')throw 'lib';
    let link;
    if(window.claude){
      const as=await claude.use('assets'),db=await claude.use('db');
      if(!as||!db)throw 'host';
      const tot=6+cur.halves.length,up=async(src,i)=>{box.textContent='Mengunggah '+i+'/'+tot+'…';return (await as.upload(await (await fetch(src)).blob())).id};
      const gif=await up(cur.gif,1),photos=[];
      for(let i=0;i<4;i++)photos.push(await up(cur.photos[i],i+2));
      const strip=await up(cur.strip,6),halves=[];
      for(let i=0;i<cur.halves.length;i++)halves.push(await up(cur.halves[i],7+i));
      const id=Math.random().toString(36).slice(2,8)+Date.now().toString(36).slice(-4);
      await db.doc('sessions/'+id).set({gif,photos,strip,halves,theme:theme.n,t:Date.now()});
      link=BASE+'#s-'+id;
    }else if(LOCAL){
      box.textContent='Menyimpan…';
      const b64=async src=>{const bl=await (await fetch(src)).blob();return new Promise(r=>{const f=new FileReader();f.onload=()=>r(f.result.split(',')[1]);f.readAsDataURL(bl)})};
      const body={gif:await b64(cur.gif),strip:await b64(cur.strip),halves:await Promise.all(cur.halves.map(b64)),photos:await Promise.all(cur.photos.map(b64))};
      const r=await fetch('/api/session',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)});
      if(!r.ok)throw 'x';
      link=LOCAL_BASE+'/#s-'+(await r.json()).id;
    }else throw 'host';
    box.textContent='';box.append(qrCanvas(link));
    const p=document.createElement('p');p.textContent='Scan untuk membuka GIF, tiap foto, dan strip.';box.append(p);
    b.textContent='Buat QR baru';
  }catch(e){
    box.textContent=e==='host'?'QR butuh server. Jalankan server.py (lokal) atau pakai versi online.':e==='lib'?'Pembuat QR gagal dimuat.':'Gagal membuat QR. Coba lagi.';
  }
  b.disabled=false;
}
function refreshOut(){clearTimeout(outT);outT=setTimeout(buildOut,500)}
function buildOut(){
  if(document.body.classList.contains('gallery'))return;
  const ok=shots.length>=4&&shots.slice(0,4).every(s=>s.complete&&s.naturalWidth);
  if(!ok){out.hidden=true;autoQR=false;return}
  const was=out.hidden;
  const cs=shots.slice(0,4).map(im=>{const c=document.createElement('canvas');c.width=800;c.height=600;const x=c.getContext('2d');x.filter=filter;x.drawImage(im,0,0,800,600);return c});
  if(cur.gif)URL.revokeObjectURL(cur.gif);
  const gb=makeGif(cs);
  const halfURL=(x,w)=>{const c=document.createElement('canvas');c.width=w;c.height=cv.height;c.getContext('2d').drawImage(cv,x,0,w,cv.height,0,0,w,cv.height);return c.toDataURL('image/png')};
  cur={photos:cs.map(c=>c.toDataURL('image/jpeg',.92)),strip:cv.toDataURL('image/png'),gif:URL.createObjectURL(gb),halves:(theme.halves||[]).map(([x,w])=>halfURL(x,w))};
  ogrid.textContent='';
  if(window.claude||LOCAL){
    $('oh').textContent='Scan QR untuk ambil hasil';
    const q=qrCard(autoQR?'Desain atau filter berubah. Tekan tombol untuk membuat QR baru.':'Menyiapkan QR…');
    ogrid.append(q);
    if(!autoQR){autoQR=true;setTimeout(()=>q.querySelector('button').click(),0)}
  }else{
    $('oh').textContent='Hasil kamu';
    ogrid.append(qrCard('QR butuh versi online. Unduh hasil di bawah ini.'),card('GIF animasi',cur.gif,'photobooth.gif'),card('Strip '+theme.n,cur.strip,'photobooth-strip.png'),...cur.halves.map((h,i)=>card('Strip '+(i+1)+'/2',h,'strip-'+(i+1)+'-dari-2.png')),...cur.photos.map((p,i)=>card('Foto '+(i+1),p,'foto-'+(i+1)+'.jpg')));
  }
  out.hidden=false;
  if(was)out.scrollIntoView({behavior:'smooth',block:'start'});
}
async function gallery(id){
  document.body.classList.add('gallery');out.hidden=false;$('oh').textContent='Foto kamu';ogrid.textContent='Memuat…';
  try{
    let d,u;
    if(window.claude){const db=await claude.use('db');if(!db)throw 0;const sn=await db.doc('sessions/'+id).get();if(!sn.exists)throw 1;d=sn.data();u=x=>'/_blob/'+x}
    else{const r=await fetch('/api/session/'+id);if(!r.ok)throw 1;d=await r.json();u=x=>x}
    ogrid.textContent='';
    ogrid.append(card('GIF animasi',u(d.gif),'photobooth.gif'),card('Strip',u(d.strip),'photobooth-strip.png'),...(d.halves||[]).map((h,i)=>card('Strip '+(i+1)+'/2',u(h),'strip-'+(i+1)+'-dari-2.png')),...d.photos.map((p,i)=>card('Foto '+(i+1),u(p),'foto-'+(i+1)+'.jpg')));
  }catch(e){ogrid.textContent='Hasil tidak bisa dibuka. Pastikan tautan sudah dibagikan dan kamu sudah masuk ke Claude.'}
}
