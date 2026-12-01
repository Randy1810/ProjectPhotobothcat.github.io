/* 8 desain strip: ukuran, posisi foto, dan ornamen masing-masing */
const T=[
{n:'Klasik',W:640,H:1960,pad:18,pb:50,fc:'#fffdf7',rad:3,ink:'#7a5c2e',dy:1896,
 S:[0,1,2,3].map(i=>({x:80+(i%2?14:-14),y:90+i*440,w:480,h:419,r:[-3,2.5,-2,3][i]})),
 bg(c,W,H){c.fillStyle='#f3ead6';c.fillRect(0,0,W,H);const r=R(3);c.fillStyle='rgba(120,90,40,.07)';for(let i=0;i<500;i++)dot(c,r()*W,r()*H,r()*2+.5);
  c.fillStyle='#fffaf0';for(let x=0;x<=W;x+=32){dot(c,x,0,16);dot(c,x,H,16)}for(let y=0;y<=H;y+=32){dot(c,0,y,16);dot(c,W,y,16)}
  c.strokeStyle='#c9a86a';c.lineWidth=3;c.setLineDash([2,10]);c.lineCap='round';c.strokeRect(36,36,W-72,H-72);c.setLineDash([]);
  [[64,64,1],[W-64,64,-1],[64,H-64,1],[W-64,H-64,-1]].forEach(([x,y,d])=>{leaf(c,x+d*14,y-8,40,d>0?-.6:PI+.6,'#8fae7a');leaf(c,x+d*14,y+8,40,d>0?.6:PI-.6,'#a7c28f');flower(c,x,y,24,'#e9a6a6','#f6d776',8)});
  for(let y=150;y<H-150;y+=70){c.fillStyle='#d9c08a';dot(c,18,y,3);dot(c,W-18,y,3)}},
 fg(c,W,H,S){S.forEach((s,i)=>tape(c,s.x+s.w/2,s.y+4,(s.r||0)*PI/180+(i%2?.12:-.12),TC[i]))}},
{n:'Bintang',W:800,H:960,pad:8,fc:'#e8c872',rad:6,ink:'#ffe9a8',dy:925,
 S:[[50,170],[410,170],[50,470],[410,470]].map(([x,y])=>({x,y,w:340,h:259})),
 bg(c,W,H){grad(c,H,['#0c1233','#2a2670','#5b3a85']);c.fillRect(0,0,W,H);const r=R(7);
  for(let i=0;i<180;i++){c.fillStyle=`rgba(255,248,220,${.3+r()*.7})`;dot(c,r()*W,r()*H*.9,r()*1.8+.4)}
  c.fillStyle='#ffe9a8';for(let i=0;i<16;i++)spark(c,r()*W,r()*H*.85,6+r()*10);
  moon(c,W-100,95,48);
  const cs=[[520,60],[590,110],[650,70],[720,140]];c.strokeStyle='rgba(255,240,200,.5)';c.lineWidth=1.5;c.beginPath();cs.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.stroke();c.fillStyle='#fff';cs.forEach(([x,y])=>dot(c,x,y,3.5));
  const sg=c.createLinearGradient(80,780,260,730);sg.addColorStop(0,'rgba(255,255,255,0)');sg.addColorStop(1,'#fff');c.strokeStyle=sg;c.lineWidth=3;c.beginPath();c.moveTo(60,800);c.lineTo(250,735);c.stroke();c.fillStyle='#fff';spark(c,252,734,9);
  c.fillStyle='#140f3a';c.beginPath();c.moveTo(0,H);c.lineTo(0,830);c.lineTo(160,770);c.lineTo(300,840);c.lineTo(470,760);c.lineTo(640,850);c.lineTo(800,790);c.lineTo(800,H);c.fill();
  c.fillStyle='#0d0a2b';for(let x=20;x<W;x+=46){const h=34+(x*7%22);c.beginPath();c.moveTo(x,H-60);c.lineTo(x+16,H-60-h);c.lineTo(x+32,H-60);c.fill()}},
 fg(c){c.fillStyle='#ffe9a8';c.textAlign='left';c.font='40px '+HF;c.fillText('Under the Stars',50,110);c.textAlign='center'}},
{n:'Hati',W:700,H:1640,pad:12,fc:'#fff',rad:10,ink:'#8a1f45',dy:1604,
 S:[0,1,2,3].map(i=>({x:i%2?285:35,y:150+i*350,w:380,h:291,r:i%2?4:-4})),
 bg(c,W,H){grad(c,H,['#ffd9e3','#ffb3c9']);c.fillRect(0,0,W,H);const r=R(11);
  for(let i=0;i<30;i++){c.globalAlpha=.12+r()*.22;c.fillStyle=i%3?'#ff6f9c':'#fff';heart(c,r()*W,r()*H,40+r()*100)}c.globalAlpha=1;
  for(let y=150;y<H-40;y+=58){c.fillStyle=y%116?'#e0467c':'#b3224f';heart(c,16,y,26);heart(c,W-16,y,26)}
  c.strokeStyle='rgba(179,34,79,.5)';c.lineWidth=3;c.setLineDash([4,10]);c.lineCap='round';c.beginPath();c.moveTo(230,300);c.bezierCurveTo(330,380,330,420,470,470);c.moveTo(470,650);c.bezierCurveTo(360,720,360,770,230,830);c.moveTo(230,1000);c.bezierCurveTo(330,1080,330,1120,470,1170);c.stroke();c.setLineDash([]);
  c.strokeStyle='#b3224f';c.lineWidth=2.5;c.beginPath();for(let i=0;i<=40;i++){const t=i/40;c.lineTo(t*W,16+96*t*(1-t))}c.stroke();
  for(let i=0;i<10;i++){const t=(i+.5)/10,x=t*W,y=16+96*t*(1-t),L=10+(i%3)*8;c.strokeStyle='#b3224f';c.lineWidth=1.8;c.beginPath();c.moveTo(x,y);c.lineTo(x,y+L);c.stroke();c.fillStyle=['#e0467c','#b3224f','#ff8fb1'][i%3];heart(c,x,y+L+9,i%2?20:16)}
  c.fillStyle='#b3224f';c.textAlign='center';c.font='34px '+HF;c.fillText('Love Booth',W/2,126);
  c.fillStyle='rgba(255,255,255,.85)';for(let x=0;x<=W;x+=26)dot(c,x,H,13);
  c.fillStyle='#fff';for(let i=0;i<16;i++)spark(c,r()*W,150+r()*(H-200),7+r()*8)},
 fg(c,W,H,S){S.forEach((s,i)=>{c.save();c.translate(s.x+(i%2?s.w:0),s.y+4);c.rotate(i%2?.5:-.5);c.fillStyle='#e0467c';heart(c,0,0,54);c.fillStyle='#fff';heart(c,-5,-6,14);c.restore()});
  c.save();c.translate(W/2,H-96);c.fillStyle='#e0467c';[-1,1].forEach(k=>{c.save();c.scale(k,1);c.rotate(-.3);ell(c,38,0,40,22);c.restore()});c.fillStyle='#b3224f';dot(c,0,0,13);c.strokeStyle='#e0467c';c.lineWidth=11;c.lineCap='round';c.beginPath();c.moveTo(-4,10);c.lineTo(-26,50);c.moveTo(4,10);c.lineTo(26,50);c.stroke();c.restore()}},
{n:'Bunga',W:800,H:1010,pad:10,fc:'#fffdf5',rad:14,ink:'#2f5a2b',dy:955,
 S:[{x:70,y:90,w:660,h:500},{x:70,y:620,w:206,h:160},{x:297,y:620,w:206,h:160},{x:524,y:620,w:206,h:160}],
 bg(c,W,H){grad(c,H,['#e8f3dc','#f7ecd9']);c.fillRect(0,0,W,H);const r=R(5),cols=['#ff8fa3','#ffffff','#ffb703','#c7a4ff','#ff9b71'];
  const edge=(x,y)=>{leaf(c,x,y,34,r()*6,'#7fa66a');flower(c,x,y,16+r()*12,cols[(r()*5)|0],'#ffd166',6+((r()*3)|0))};
  for(let x=0;x<=W;x+=34){edge(x,r()*30+10);edge(x,H-r()*30-10)}for(let y=0;y<=H;y+=34){edge(r()*30+10,y);edge(W-r()*30-10,y)}
  },
 fg(c,W,H,S){c.fillStyle='#2f5a2b';c.textAlign='center';c.font='44px '+HF;c.fillText('Happy Moments',W/2,872);butterfly(c,W-112,118,36,'#5aa9ff','#9ad0ff');butterfly(c,W-70,640,28,'#ffb347','#ffd88a');butterfly(c,150,96,30,'#c79aff','#e6ccff');S.forEach((s,i)=>{const r=R(20+i);[[s.x,s.y],[s.x+s.w,s.y+s.h]].forEach(([x,y],k)=>{leaf(c,x,y,46,k?PI*.8:-PI*.2,'#6e9a5c');leaf(c,x,y,40,k?PI*1.2:PI*.3,'#8fb77a');flower(c,x,y,i?20:30,['#ff8fa3','#fff','#ffb703','#c7a4ff'][(i+k)%4])})})}},
{n:'Film',W:640,H:1700,pad:4,fc:'#2a2420',rad:2,ink:'#e69a2e',dy:1668,font:'600 24px monospace',
 S:[0,1,2,3].map(i=>({x:78,y:60+i*397,w:484,h:365})),
 bg(c,W,H){c.fillStyle='#14110f';c.fillRect(0,0,W,H);let g=c.createLinearGradient(0,0,W,0);g.addColorStop(0,'rgba(230,110,30,.35)');g.addColorStop(.18,'rgba(230,110,30,0)');g.addColorStop(.85,'rgba(230,60,60,0)');g.addColorStop(1,'rgba(230,60,60,.28)');c.fillStyle=g;c.fillRect(0,0,W,H);
  c.fillStyle='#e8dcc0';for(let y=24;y<H-20;y+=48){c.beginPath();c.roundRect(20,y,24,30,5);c.fill();c.beginPath();c.roundRect(W-44,y,24,30,5);c.fill()}
  c.fillStyle='#e69a2e';c.font='13px monospace';c.textAlign='left';for(let i=0;i<4;i++){c.save();c.translate(58,60+i*397+360);c.rotate(-PI/2);c.fillText('PHOTO BOOTH 400 ▸ '+(i+1)+'A',0,0);c.restore()}},
 fg(c,W,H,S){c.font='600 18px monospace';c.textAlign='left';c.fillStyle='#e69a2e';S.forEach((s,i)=>{c.fillText('▶ '+(i+1),s.x,s.y+s.h+22);c.fillText(i+1+'A',s.x+s.w-34,s.y+s.h+22)});const r=R(9);for(let i=0;i<900;i++){c.fillStyle=`rgba(255,255,255,${r()*.07})`;c.fillRect(r()*W,r()*H,1.5,1.5)}c.textAlign='center'}},
{n:'Konfeti',W:700,H:1000,pad:14,pb:46,fc:'#fff',rad:4,ink:'#e8563f',dy:965,font:'600 24px "DM Sans",sans-serif',
 S:[[50,230,-5],[360,250,4],[50,560,3],[360,540,-4]].map(([x,y,r])=>({x,y,w:290,h:270,r})),
 bg(c,W,H){c.fillStyle='#fff6e6';c.fillRect(0,0,W,H);c.fillStyle='rgba(255,93,115,.07)';for(let x=0;x<W;x+=70)c.fillRect(x,0,35,H);
  c.strokeStyle='#8a6d4b';c.lineWidth=3;c.beginPath();for(let i=0;i<=40;i++){const t=i/40;c.lineTo(t*W,28+120*t*(1-t))}c.stroke();
  for(let i=0;i<14;i++){const t=(i+.5)/14,x=t*W,y=28+120*t*(1-t);c.fillStyle=CF[i%5];c.beginPath();c.moveTo(x-22,y);c.lineTo(x+22,y+4);c.lineTo(x,y+52);c.fill()}
  confetti(c,W,H,130,4,CF);c.fillStyle='#e8563f';c.textAlign='center';c.font='56px '+HF;c.fillText('Party Time!',W/2,190)},
 fg(c,W,H){balloon(c,70,850,38,'#ff5d73');balloon(c,125,880,32,'#f2c230');balloon(c,W-70,850,38,'#4d8dff');balloon(c,W-128,885,32,'#35c2a8');confetti(c,W,H,34,77,CF)}},
{n:'Awan',W:640,H:1900,pad:10,fc:'#fff',rad:36,ink:'#3d6b34',dy:1878,
 S:[0,1,2,3].map(i=>({x:i%2?150:50,y:120+i*440,w:440,h:335,r:i%2?2:-2})),
 bg(c,W,H){grad(c,H,['#6ec1f0','#bfe6f7','#ffe3c2','#ffc9a3']);c.fillRect(0,0,W,H);const r=R(13);
  c.fillStyle='rgba(255,236,160,.35)';dot(c,W-100,100,140);c.fillStyle='#ffd34d';dot(c,W-100,100,58);c.strokeStyle='rgba(255,220,100,.7)';c.lineWidth=5;c.lineCap='round';for(let k=0;k<16;k++){const a=k*PI/8;c.beginPath();c.moveTo(W-100+Math.cos(a)*74,100+Math.sin(a)*74);c.lineTo(W-100+Math.cos(a)*(k%2?92:100),100+Math.sin(a)*(k%2?92:100));c.stroke()}
  c.fillStyle='#3b2b2b';dot(c,W-117,92,4.5);dot(c,W-83,92,4.5);c.fillStyle='rgba(255,120,120,.5)';dot(c,W-128,108,8);dot(c,W-72,108,8);c.strokeStyle='#3b2b2b';c.lineWidth=3.5;c.beginPath();c.arc(W-100,104,16,.25,PI-.25);c.stroke();
  ['#ff6b6b','#ffa94d','#ffe066','#69db7c','#4dabf7','#9775fa'].forEach((col,i)=>{c.strokeStyle=col;c.globalAlpha=.55;c.lineWidth=18;c.beginPath();c.arc(-30,760,470-i*18,-PI*.5,PI*.12);c.stroke()});c.globalAlpha=1;
  for(let i=0;i<22;i++)cloud2(c,r()*W,150+r()*(H-420),60+r()*110);
  const bx=548,by=470;c.fillStyle='#ff6b6b';ell(c,bx,by,34,42);['#ffe066','#4dabf7'].forEach((col,k)=>{c.fillStyle=col;c.beginPath();c.ellipse(bx+(k?14:-14),by,10,41,0,0,7);c.fill()});c.strokeStyle='#6b4b2a';c.lineWidth=2;c.beginPath();c.moveTo(bx-18,by+34);c.lineTo(bx-9,by+62);c.moveTo(bx+18,by+34);c.lineTo(bx+9,by+62);c.stroke();c.fillStyle='#b5834a';c.fillRect(bx-11,by+62,22,15);
  c.strokeStyle='#34495e';c.lineWidth=2.5;[[120,330],[170,365],[470,760],[430,790]].forEach(([x,y])=>{c.beginPath();c.moveTo(x-12,y);c.quadraticCurveTo(x-5,y-9,x,y);c.quadraticCurveTo(x+5,y-9,x+12,y);c.stroke()});
  c.fillStyle='#fff';for(let i=0;i<18;i++)spark(c,r()*W,r()*H*.9,5+r()*6);
  c.fillStyle='#b8e6a8';c.beginPath();c.moveTo(0,H);c.lineTo(0,H-110);c.quadraticCurveTo(160,H-190,330,H-100);c.quadraticCurveTo(500,H-170,W,H-90);c.lineTo(W,H);c.fill();c.fillStyle='#9ad98f';c.beginPath();c.moveTo(0,H);c.lineTo(0,H-70);c.quadraticCurveTo(220,H-130,420,H-60);c.quadraticCurveTo(540,H-100,W,H-50);c.lineTo(W,H);c.fill();
  for(let i=0;i<14;i++)flower(c,r()*W,H-120-r()*40,10+r()*6,['#fff','#ff8fa3','#ffe066'][i%3])},
 fg(c,W,H,S){S.forEach((s,i)=>{cloud2(c,s.x+(i%2?s.w-10:20),s.y+s.h-6,120);cloud2(c,s.x+(i%2?s.w+20:-10),s.y+30,85)})}},
{n:'Retro',W:640,H:1360,pad:10,fc:'#fffaf0',rad:6,ink:'#d9412f',dy:1262,font:'28px '+HF,
 S:[{x:44,y:120,w:552,h:419},{x:44,y:563,w:270,h:208},{x:326,y:563,w:270,h:208},{x:44,y:795,w:552,h:419}],
 bg(c,W,H){c.fillStyle='#fdf0d5';c.fillRect(0,0,W,H);for(let k=0;k<28;k++){c.fillStyle=k%2?'#f7d9a0':'#fdf0d5';c.beginPath();c.moveTo(W/2,H/2);c.arc(W/2,H/2,H,k*PI/14,(k+1)*PI/14);c.fill()}
  for(let x=0;x<W;x+=32)for(let j=0;j<2;j++){c.fillStyle=(x/32+j)%2?'#1b1b1b':'#fdf0d5';c.fillRect(x,j*32,32,32);c.fillRect(x,H-64+j*32,32,32);if(!((x/32+j)%2)){c.fillStyle='#1b1b1b';}}
  c.fillStyle='#2a9d8f';for(let y=160;y<H-120;y+=90){star(c,22,y,13);star(c,W-22,y,13)}
  c.fillStyle='#d9412f';c.textAlign='center';c.font='28px '+HF;c.fillText('★ PHOTO BOOTH ★',W/2,100)},
 fg(c,W,H,S){c.save();c.translate(W-64,560);c.rotate(.2);c.fillStyle='#d9412f';star(c,0,0,60,12,.72);c.fillStyle='#fff';c.font='19px '+HF;c.textAlign='center';c.fillText('SMILE!',0,7);c.restore();c.fillStyle='#2a9d8f';[[44,120],[596,120],[44,1214],[596,1214]].forEach(([x,y])=>{star(c,x,y,26);c.fillStyle='#fffaf0';star(c,x,y,10);c.fillStyle='#2a9d8f'})}}
,
{n:'Kucing',W:640,H:2040,pad:10,pb:36,rad:28,fc:'#fff',ink:'#9a4a22',dy:1955,
 S:['#f09a3e','#9aa3b2','#3a3a44','#fff1dc'].map((fc,i)=>({x:i%2?90:50,y:175+i*450,w:480,h:381,fc,r:i%2?1.5:-1.5})),
 bg(c,W,H){grad(c,H,['#ffe9d6','#ffd9bf','#ffc9a6']);c.fillRect(0,0,W,H);const r=R(21);
  for(let i=0;i<48;i++){c.save();c.globalAlpha=.12+r()*.13;c.translate(r()*W,r()*H);c.rotate(r()*6.28);paw(c,0,0,18+r()*20,'#b5532a');c.restore()}
  yarn(c,70,76,30,'#ff8fa3');fish(c,W-80,74,52,'#7fc4d9');
  c.fillStyle='#b5532a';c.textAlign='center';c.font='46px '+HF;c.fillText('Meow Booth',W/2,94)},
 fg(c,W,H,S){S.forEach((s,i)=>{c.save();c.translate(s.x+s.w/2,s.y+s.h/2);c.rotate(s.r*PI/180);c.translate(-s.w/2,-s.h/2);
   const w=s.w,h=s.h,e=i%2?-1:1;
   c.strokeStyle=s.fc;c.lineWidth=16;c.lineCap='round';c.beginPath();if(e>0){c.moveTo(w-6,h-30);c.bezierCurveTo(w+36,h-30,w+46,h-110,w+20,h-150)}else{c.moveTo(6,h-30);c.bezierCurveTo(-36,h-30,-46,h-110,-20,h-150)}c.stroke();
   c.fillStyle=s.fc;[[28,44,108],[w-28,w-44,w-108]].forEach(([a,b,d])=>{c.beginPath();c.moveTo(a,12);c.lineTo(b,-46);c.lineTo(d,8);c.closePath();c.fill()});
   c.fillStyle='#ffb3c1';[[46,52,82],[w-46,w-52,w-82]].forEach(([a,b,d])=>{c.beginPath();c.moveTo(a,4);c.lineTo(b,-26);c.lineTo(d,2);c.closePath();c.fill()});
   c.strokeStyle='rgba(90,40,20,.55)';c.lineWidth=2.5;c.beginPath();[-1,1].forEach(k=>{const x0=k<0?-2:w+2;[[0,-12],[12,6],[24,22]].forEach(([dy,ey])=>{c.moveTo(x0,h*.45+dy);c.lineTo(x0+k*40,h*.45+dy+ey)})});c.stroke();
   c.fillStyle='#ff7a9a';c.beginPath();c.moveTo(w/2-9,h-31);c.lineTo(w/2+9,h-31);c.lineTo(w/2,h-20);c.fill();
   c.strokeStyle=i==2?'#fff':'#6b3a22';c.lineWidth=2.5;c.beginPath();c.moveTo(w/2,h-20);c.lineTo(w/2,h-14);c.quadraticCurveTo(w/2-4,h-8,w/2-13,h-11);c.moveTo(w/2,h-14);c.quadraticCurveTo(w/2+4,h-8,w/2+13,h-11);c.stroke();
   c.restore()});
  ['#f09a3e','#9aa3b2','#3a3a44','#fff1dc','#f09a3e'].forEach((col,i)=>catFace(c,W*(i+.5)/5,H-4,40,col))}},
{n:'Kucing Malam',W:800,H:1220,pad:10,fc:'#e9dcff',rad:18,ink:'#ffe9a8',dy:1010,
 S:[[50,190],[410,330],[50,520],[410,660]].map(([x,y],i)=>({x,y,w:340,h:260,r:i%2?1.5:-1.5})),
 bg(c,W,H){grad(c,H,['#0b0f2e','#241a5a','#3b2370']);c.fillRect(0,0,W,H);const r=R(33);
  for(let i=0;i<170;i++){c.fillStyle=`rgba(255,248,220,${.25+r()*.75})`;dot(c,r()*W,r()*H*.85,r()*1.7+.4)}
  c.fillStyle='#ffe9a8';for(let i=0;i<14;i++)spark(c,r()*W,r()*H*.8,6+r()*9);
  c.save();c.shadowColor='#fff3c4';c.shadowBlur=60;c.fillStyle='#fff3c4';dot(c,690,120,78);c.restore();c.fillStyle='rgba(200,180,120,.35)';dot(c,668,100,16);dot(c,712,140,12);dot(c,690,92,8);dot(c,664,146,9);
  const sg=c.createLinearGradient(560,190,450,240);sg.addColorStop(0,'#fff');sg.addColorStop(1,'rgba(255,255,255,0)');c.strokeStyle=sg;c.lineWidth=3;c.beginPath();c.moveTo(560,190);c.lineTo(450,240);c.stroke();c.fillStyle='#fff';spark(c,562,189,9);
  c.fillStyle='#0a0920';let x=-10;while(x<W){const bw=44+r()*50,bh=60+r()*120;c.fillRect(x,H-bh,bw,bh);x+=bw+2}
  c.fillStyle='#ffd34d';for(let i=0;i<70;i++){const wx=r()*W,wy=H-20-r()*110;c.globalAlpha=.4+r()*.6;c.fillRect(wx,wy,6,8)}c.globalAlpha=1;
  c.fillStyle='#ffe9a8';c.textAlign='left';c.font='40px '+HF;c.fillText('Midnight Meow',50,78);c.textAlign='center'},
 fg(c,W,H,S){catSil(c,200,190,1.05,0);catSil(c,670,330,.95,1);catSil(c,130,H-132,1.15,0);catSil(c,W-150,H-100,1.0,1);
  const r=R(5);for(let i=0;i<18;i++){const x=r()*W,y=150+r()*(H-300),g=c.createRadialGradient(x,y,0,x,y,14);g.addColorStop(0,'rgba(232,255,154,.95)');g.addColorStop(1,'rgba(232,255,154,0)');c.fillStyle=g;dot(c,x,y,14)}}}

,
{n:'Kucing 1/2',W:980,H:1050,pad:10,rad:14,fc:'#fff',ink:'#9a4a22',dy:1022,halves:[[0,490],[490,490]],
 S:[[65,130],[65,470],[535,130],[535,470]].map(([x,y],i)=>({x,y,w:380,h:290,r:i%2?1:-1})),
 bg(c,W,H){grad(c,H,['#ffe9d6','#ffd9bf']);c.fillRect(0,0,W,H);const r=R(61);
  for(let i=0;i<36;i++){c.save();c.globalAlpha=.1+r()*.1;c.translate(r()*W,r()*H);c.rotate(r()*6.28);paw(c,0,0,16+r()*18,'#b5532a');c.restore()}
  [[40,'#f09a3e','#ffe2bd','#c9701b','1/2'],[510,'#9aa3b2','#e8ecf2','#6f7888','2/2']].forEach(([x,f,b,st,lb])=>{
    c.save();c.shadowColor='rgba(120,60,30,.3)';c.shadowBlur=18;c.shadowOffsetY=6;c.fillStyle='#fffaf0';c.beginPath();c.roundRect(x,40,430,940,26);c.fill();c.restore();
    c.strokeStyle=f;c.lineWidth=3;c.setLineDash([3,9]);c.lineCap='round';c.beginPath();c.roundRect(x+12,52,406,916,18);c.stroke();c.setLineDash([]);
    c.fillStyle=f;c.textAlign='center';c.font='36px '+HF;c.fillText(lb,x+215,104);paw(c,x+130,88,22,f);paw(c,x+300,88,22,f);
    paw(c,x+150,440,15,f);paw(c,x+215,449,15,f);paw(c,x+280,440,15,f);
    yarn(c,x+82,936,22,'#ff8fa3');fish(c,x+340,934,54,'#7fc4d9');catSit(c,x+215,968,1.5,f,b,st)});
  c.strokeStyle='#b5532a';c.lineWidth=2.5;c.setLineDash([10,10]);c.beginPath();c.moveTo(490,24);c.lineTo(490,H-72);c.stroke();c.setLineDash([]);
  c.fillStyle='#b5532a';c.font='28px sans-serif';c.fillText('✂',490,H/2)},
 fg(c,W,H,S){
  [[0,'#f09a3e'],[2,'#9aa3b2']].forEach(([i,col])=>{const s=S[i];c.save();c.translate(s.x+s.w/2,s.y+s.h/2);c.rotate(s.r*PI/180);c.translate(-s.w/2,-s.h/2);
    c.fillStyle=col;[[22,36,86],[s.w-22,s.w-36,s.w-86]].forEach(([a,b,d])=>tri(c,a,12,b,-38,d,8));
    c.fillStyle='#ffb3c1';[[38,44,70],[s.w-38,s.w-44,s.w-70]].forEach(([a,b,d])=>tri(c,a,4,b,-20,d,2));c.restore()});
  [[1,'#f09a3e'],[3,'#9aa3b2']].forEach(([i,col])=>{const s=S[i];catFace(c,s.x+s.w-8,s.y+s.h-6,24,col)})}}
];
