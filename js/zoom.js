/* Tombol perkecil / perbesar tampilan (60% - 150%) */
(()=>{
  const w=document.querySelector('.wrap'),zv=$('zv'),S=[60,70,80,90,100,110,125,150];let i=4;
  try{const s=+localStorage.getItem('pb-zoom');if(S.includes(s))i=S.indexOf(s)}catch(e){}
  const ap=()=>{
    w.style.zoom=S[i]/100;zv.textContent=S[i]+'%';$('zm').disabled=i===0;$('zp').disabled=i===S.length-1;
    try{localStorage.setItem('pb-zoom',S[i])}catch(e){}
    if(window.Cats)Cats.snap();
  };
  $('zm').onclick=()=>{if(i>0){i--;ap()}};
  $('zp').onclick=()=>{if(i<S.length-1){i++;ap()}};
  ap();
})();
