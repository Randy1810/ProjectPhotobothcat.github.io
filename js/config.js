/* Konfigurasi, elemen DOM, filter, dan deteksi server lokal */
const $=id=>document.getElementById(id);
const video=$('video'),msg=$('msg'),count=$('count'),flash=$('flash'),cv=$('strip'),startBtn=$('start'),hint=$('hint');
const FILTERS=[['Normal','none'],['Hitam putih','grayscale(1) contrast(1.1)'],['Sepia','sepia(.8) contrast(1.05)'],['Cerah','saturate(1.5) contrast(1.05) brightness(1.05)'],['Vintage','sepia(.35) contrast(1.1) saturate(1.3) hue-rotate(-10deg)'],['Dingin','saturate(1.1) hue-rotate(18deg) brightness(1.05)'],['Hangat','sepia(.25) saturate(1.4) brightness(1.06)']];
const BASE='https://claude.ai/artifact/QANnbjezR2DAyMXWyAV2xM';
let LOCAL=false,LOCAL_BASE='';
if(!window.claude)fetch('api/ping').then(r=>r.json()).then(j=>{if(j.ok){LOCAL=true;LOCAL_BASE=j.lan}}).catch(()=>{});
