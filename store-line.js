/* Store line for willithoop.com listings: Sewing Machines Plus through Awin. Stores and sends nothing itself. */
(function(){
var P="https://www.awin1.com/cread.php?awinmid=85561&awinaffid=2814616&clickref=willithoop&ued=",U="https://sewingmachinesplus.com/products/",d=document,M={
"baby-lock-10x10-magnetic-hoop-blsa-mh10": "blsa-mh10-baby-lock-10x10-magnetic-sash-frame-for-blsa-blsa2-blsa3-hoop-only",
"baby-lock-altair-2": "babylock-altair2",
"baby-lock-array": "bl-array",
"baby-lock-aurora": "blmar",
"baby-lock-bloom": "blmbm",
"baby-lock-cap-frame-hoop-only-epcf-b": "babylock-multi-needle-cap-frame-only-ea-for-driver-set",
"baby-lock-capella": "babylock-capella",
"baby-lock-flare": "bl-flare",
"baby-lock-luna": "baby-lock-luna-sewing-and-embroidery-machine",
"baby-lock-meridian-2": "babylock-meridian2",
"baby-lock-reflection": "blrt",
"baby-lock-ursa": "baby-lock-ursa-sewing-and-embroidery-machine",
"baby-lock-vesta": "bl-vesta",
"bernette-b59": "bernette-b59-sewing-and-embroidery",
"brother-bx1e-expedition": "brother-expedition-bx1-dedicated-embroidery-machine",
"brother-celeste-cx1e": "cx1e",
"brother-nq3550w": "nq3550w",
"brother-pe545": "pe545",
"brother-pp1": "pp1",
"brother-pr1x-entrepreneur-one": "pr1x",
"brother-prpcf1-wide-cap-frame": "bro-prpcf1-wide-cap-frame-kit-fits-brother-pr1000-only",
"brother-samf180-magnetic-sash-frame-5x7": "brother-samf180",
"brother-sams254-magnetic-frame-10x10": "brother-10x10-sams254-magnetic-sash-frame-for-xp1-xp2-xp3",
"brother-stellaire2-xe2": "xe2",
"brother-stellaire2-xj2": "xj2",
"happyjapan-hch-701p": "hch701p-all-accessories",
"husqvarna-viking-designer-sapphire-85": "957402112",
"husqvarna-viking-designer-topaz-40": "957415112",
"pfaff-creative-3-0": "pfaff-creative3",
"pfaff-creative-grand-metal-hoop-240x150": "creative-grand-metal-hoop-821097096"
};
function el(t,c,x){var e=d.createElement(t);e.className=c;if(x)e.textContent=x;return e}
function rel(){d.querySelectorAll('a[href*="awin1.com/"]').forEach(function(a){if(a.rel!=="sponsored nofollow noopener")a.rel="sponsored nofollow noopener"})}
function run(){
  var m=location.pathname.match(/^\/embroidery-machines\/([a-z0-9-]+)\/?$/),k=m?m[1]:"";
  d.querySelectorAll(".wih-slot-store-line").forEach(function(s){
    if(s.getAttribute("data-for")===k&&(!M[k]||s.firstChild))return;
    s.setAttribute("data-for",k);s.textContent="";
    if(!Object.prototype.hasOwnProperty.call(M,k))return;
    var b=el("div","wsl"),a=el("a","wsl-a","See it at Sewing Machines Plus");
    b.appendChild(el("p","wsl-n","Affiliate link: if you buy from Sewing Machines Plus through it, we may earn a commission. Our lists are never ordered by commission."));
    a.rel="sponsored nofollow noopener";a.href=P+encodeURIComponent(U+M[k]);b.appendChild(a);s.appendChild(b)});
  rel()}
run();
if(window.wihStoreLine)return;window.wihStoreLine=1;
var T;function soon(){clearTimeout(T);T=setTimeout(run,60)}
d.addEventListener("inertia:finish",soon);window.addEventListener("popstate",function(){setTimeout(run,300)});
new MutationObserver(function(){if(d.querySelector('.wih-slot-store-line:not([data-for]),a[href*="awin1.com/"]:not([rel="sponsored nofollow noopener"])'))soon()}).observe(d.documentElement,{childList:true,subtree:true});
})();
