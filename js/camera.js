/* Kamera, hitung mundur, pengambilan foto, unggah foto */
async function initCam(){
  try{
    const st=await navigator.mediaDevices.getUserMedia({video:{facingMode:'user',width:{ideal:1280},height:{ideal:960}},audio:false});
    video.srcObject=st;await video.play();camOK=true;msg.style.display='none';startBtn.disabled=false;
  }catch(e){
    msg.textContent='Kamera tidak bisa diakses. Izinkan akses kamera di browser, atau gunakan tombol “Unggah foto”.';
  }
}
function grab(){
  const c=document.createElement('canvas');c.width=800;c.height=600;
  const x=c.getContext('2d');
  const vw=video.videoWidth,vh=video.videoHeight,r=4/3;
  let sw=vw,sh=vw/r;if(sh>vh){sh=vh;sw=vh*r}
  x.translate(800,0);x.scale(-1,1);
  x.drawImage(video,(vw-sw)/2,(vh-sh)/2,sw,sh,0,0,800,600);
  return c.toDataURL('image/jpeg',.92);
}
async function run(){
  if(busy||!camOK)return;
  busy=true;startBtn.disabled=true;
  if(shots.length>=4)shots=[];
  renderStrip();
  while(shots.length<4){
    for(let n=3;n>0;n--){count.textContent=n;count.classList.remove("tick");void count.offsetWidth;count.classList.add("tick");await wait(1000)}
    count.textContent='';
    flash.classList.add('on');
    addShot(grab());
    await wait(60);flash.classList.remove('on');
    await wait(900);
  }
  busy=false;startBtn.disabled=false;startBtn.textContent='Foto lagi';
}
function download(){
  const a=document.createElement('a');a.download='photobooth-'+theme.n.toLowerCase()+'.png';a.href=cv.toDataURL('image/png');a.click();
}
function loadImg(src){return new Promise(r=>{const i=new Image();i.onload=()=>r(i);i.src=src})}
function readFiles(files){
  const list=[...files].filter(f=>f.type.startsWith('image/')).slice(0,4);
  if(!list.length)return;
  Promise.all(list.map(f=>new Promise(res=>{
    const fr=new FileReader();
    fr.onload=async()=>{
      const im=await loadImg(fr.result);
      const c=document.createElement('canvas');c.width=800;c.height=600;
      let sw=im.width,sh=im.width*.75;if(sh>im.height){sh=im.height;sw=im.height/.75}
      c.getContext('2d').drawImage(im,(im.width-sw)/2,(im.height-sh)/2,sw,sh,0,0,800,600);
      res(c.toDataURL('image/jpeg',.92));
    };fr.readAsDataURL(f);
  }))).then(r=>{
    shots=[];while(r.length<4)r.push(r[r.length-1]);
    r.forEach(addShot);renderStrip();
  });
}
