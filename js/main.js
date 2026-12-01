/* Penghubung tombol dan inisialisasi */
startBtn.onclick=run;
$('reset').onclick=()=>{if(busy)return;shots=[];startBtn.textContent='Mulai foto';renderStrip()};
$('file').onchange=e=>readFiles(e.target.files);
$('uploadLbl').onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();$('file').click()}};
buildChips();renderStrip();if(!location.hash.startsWith("#s-"))initCam();
Cats.init();
(document.fonts?Promise.all([document.fonts.load('28px "Bowlby One"'),document.fonts.load('600 26px "DM Sans"')]):Promise.resolve()).then(()=>{paintThumbs();renderStrip()}).catch(()=>{});

if(location.hash.startsWith("#s-"))gallery(location.hash.slice(3));
