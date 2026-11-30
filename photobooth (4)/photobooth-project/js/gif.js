/* Pembuat GIF animasi (encoder LZW buatan sendiri) */
function lzw(px){
  const o=[];let bits=0,nb=0,cs=9,nxt=258,fl=false;const dict=new Map();
  const emit=c=>{bits|=c<<nb;nb+=cs;while(nb>=8){o.push(bits&255);bits>>>=8;nb-=8}
    if(fl){cs=9;fl=false}else if(nxt>(1<<cs)-1&&cs<12)cs++};
  emit(256);let cu=px[0];
  for(let i=1;i<px.length;i++){const k=px[i],key=(cu<<8)|k,v=dict.get(key);
    if(v!==undefined){cu=v;continue}
    emit(cu);
    if(nxt<4096)dict.set(key,nxt++);else{dict.clear();nxt=258;fl=true;emit(256)}
    cu=k}
  emit(cu);emit(257);if(nb>0)o.push(bits&255);
  const r=[8];for(let i=0;i<o.length;i+=255){const ch=o.slice(i,i+255);r.push(ch.length);for(const b of ch)r.push(b)}r.push(0);
  return new Uint8Array(r);
}
function gifBytes(fr,w,h,delay){
  const pal=[];for(let r=0;r<6;r++)for(let g=0;g<7;g++)for(let b=0;b<6;b++)pal.push(r*51,Math.round(g*42.5),b*51);while(pal.length<768)pal.push(0);
  const head=[...'GIF89a'].map(c=>c.charCodeAt(0)).concat([w&255,w>>8,h&255,h>>8,0xF7,0,0],pal,[0x21,0xFF,11],[...'NETSCAPE2.0'].map(c=>c.charCodeAt(0)),[3,1,0,0,0]);
  const parts=[new Uint8Array(head)];
  fr.forEach(px=>{parts.push(new Uint8Array([0x21,0xF9,4,0,delay&255,delay>>8,0,0,0x2C,0,0,0,0,w&255,w>>8,h&255,h>>8,0]),lzw(px))});
  parts.push(new Uint8Array([0x3B]));
  return new Blob(parts,{type:'image/gif'});
}
function makeGif(cs){
  const w=480,h=360,t=document.createElement('canvas');t.width=w;t.height=h;const x=t.getContext('2d',{willReadFrequently:true});
  const B=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5],cl=(v,m)=>v<0?0:v>m?m:v;
  const fr=cs.map(c=>{x.drawImage(c,0,0,w,h);const d=x.getImageData(0,0,w,h).data,px=new Uint8Array(w*h);
    for(let y=0,i=0;y<h;y++)for(let xx=0;xx<w;xx++,i++){const q=B[(y&3)*4+(xx&3)]/16-.5,j=i*4;
      px[i]=cl(Math.round(d[j]/51+q),5)*42+cl(Math.round(d[j+1]/42.5+q),6)*6+cl(Math.round(d[j+2]/51+q),5)}
    return px});
  return gifBytes(fr,w,h,70);
}
