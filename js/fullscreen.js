/* Layar penuh kamera: kontrol, efek foto, dan pengaturan strip */
(()=>{
  const scr=document.querySelector('.screen'),fb=$('fsBtn'),panel=$('fsPanel'),fcv=$('fsStrip'),show=$('fsShow'),size=$('fsSize'),shoot=$('fsShoot'),st=$('start');
  let side='right',built=false;
  const real=()=>(document.fullscreenElement||document.webkitFullscreenElement)===scr;
  const active=()=>scr.classList.contains('fs');
  const draw=()=>{
    const on=active()&&show.checked;fcv.hidden=!on;if(!on)return;
    fcv.width=cv.width;fcv.height=cv.height;fcv.getContext('2d').drawImage(cv,0,0);
    let h=size.value/100*innerHeight;const w=h*cv.width/cv.height,k=Math.min(1,innerWidth*.4/w);h*=k;
    fcv.style.height=h+'px';fcv.style.width=(h*cv.width/cv.height)+'px';fcv.className='fsstrip '+side;
  };
  const sync=()=>{
    const pseudo=scr.classList.contains('pseudo-fs'),on=real()||pseudo;
    scr.classList.toggle('fs',on);document.body.classList.toggle('fs-lock',pseudo);
    fb.setAttribute('aria-label',on?'Keluar layar penuh':'Layar penuh');
    if(!on)panel.hidden=true;
    if(on&&!built){built=true;buildOptions($('fsFilters'),$('fsThumbs'))}
    draw();
  };
  const enter=()=>{
    const r=scr.requestFullscreen||scr.webkitRequestFullscreen;
    if(r){try{Promise.resolve(r.call(scr)).catch(()=>{scr.classList.add('pseudo-fs');sync()})}catch(e){scr.classList.add('pseudo-fs')}}
    else scr.classList.add('pseudo-fs');
    sync();
  };
  const exit=()=>{
    if(real()){(document.exitFullscreen||document.webkitExitFullscreen).call(document)}
    scr.classList.remove('pseudo-fs');sync();
  };
  fb.onclick=()=>active()?exit():enter();
  $('fsExit').onclick=exit;
  $('fsSet').onclick=()=>{panel.hidden=!panel.hidden};
  shoot.onclick=()=>{panel.hidden=true;st.click()};
  $('fsReset').onclick=()=>$('reset').click();
  show.onchange=draw;size.oninput=draw;
  document.querySelectorAll('[data-side]').forEach(b=>b.onclick=()=>{
    side=b.dataset.side;document.querySelectorAll('[data-side]').forEach(x=>x.setAttribute('aria-pressed',x===b));draw();
  });
  document.addEventListener('fullscreenchange',sync);document.addEventListener('webkitfullscreenchange',sync);
  addEventListener('resize',()=>{if(active())draw()});
  addEventListener('keydown',e=>{
    if(!active())return;
    if(e.key==='Escape'&&scr.classList.contains('pseudo-fs'))exit();
    else if((e.key===' '||e.key==='Enter')&&!e.target.closest('button,input,label')){e.preventDefault();if(!st.disabled)st.click()}
  });
  const mirror=()=>{shoot.disabled=st.disabled;shoot.textContent=st.textContent};
  new MutationObserver(mirror).observe(st,{attributes:true,childList:true,characterData:true,subtree:true});mirror();
  window.FS={draw,enter,exit};
})();
