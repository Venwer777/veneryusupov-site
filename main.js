(function(){
var box=document.getElementById('cookie'),v=null;
try{v=localStorage.getItem('consent')}catch(e){}
function load(){
 window.ym=window.ym||function(){(ym.a=ym.a||[]).push(arguments)};ym.l=Date.now();
 var s=document.createElement('script');s.async=true;s.src='https://mc.yandex.ru/metrika/tag.js';document.head.appendChild(s);
 ym(114919492,'init',{clickmap:true,trackLinks:true,accurateTrackBounce:true,webvisor:false});
 document.addEventListener('click',function(e){var a=e.target.closest('a');if(!a)return;var h=a.getAttribute('href')||'';
  var g=h.indexOf('t.me')>-1?'telegram':h.indexOf('wa.me')>-1?'whatsapp':h.indexOf('max.ru')>-1?'max':h.indexOf('tel:')===0?'phone':null;
  if(g)ym(114919492,'reachGoal',g)});
}
if(v==='yes')load();else if(v!=='no')box.hidden=false;
box.addEventListener('click',function(e){var c=e.target.getAttribute('data-c');if(!c)return;try{localStorage.setItem('consent',c)}catch(x){}box.hidden=true;if(c==='yes')load()});
})();
(function(){
var c=document.getElementById('contact');
if(c){var w=document.createElement('a');w.className='btn write';w.href='#contact';w.textContent='Написать';document.body.appendChild(w);
 if('IntersectionObserver' in window){var seen=new Map(),h=document.querySelector('.hero,.lx-hero'),o=new IntersectionObserver(function(e){e.forEach(function(x){seen.set(x.target,x.isIntersecting)});w.style.visibility=Array.from(seen.values()).some(Boolean)?'hidden':''});o.observe(c);if(h)o.observe(h);}}
var imgs=[].slice.call(document.querySelectorAll('.gallery img'));
if(!imgs.length||!window.HTMLDialogElement)return;
var d=document.createElement('dialog'),i=0,x=null;d.className='zoom';
d.innerHTML='<img alt=""><button class="x" aria-label="Закрыть">×</button><button class="prev" aria-label="Назад">‹</button><button class="next" aria-label="Вперёд">›</button><div class="bar"><span></span><a class="want" href="https://wa.me/79871478733" target="_blank" rel="noopener">Хочу такую съёмку</a></div>';
document.body.appendChild(d);var big=d.querySelector('img');
var num=d.querySelector('.bar span'),want=d.querySelector('.want');
function show(n){i=(n+imgs.length)%imgs.length;var m=imgs[i],f=(m.getAttribute('src').match(/(\d+)\.\w+$/)||[])[1];big.src=m.src;big.alt=m.alt;num.textContent=(i+1)+' / '+imgs.length;
 want.href='https://wa.me/79871478733?text='+encodeURIComponent('Здравствуйте! Хочу съёмку, как на фото'+(f?' №'+f:'')+' с вашего сайта.');
 [i+1,i-1].forEach(function(k){new Image().src=imgs[(k+imgs.length)%imgs.length].src})}
imgs.forEach(function(m,n){m.tabIndex=0;function open(){show(n);d.showModal()}m.addEventListener('click',open);m.addEventListener('keydown',function(e){if(e.key==='Enter')open()})});
d.addEventListener('click',function(e){var k=e.target.className;if(k==='prev')show(i-1);else if(k==='next')show(i+1);else d.close()});
d.addEventListener('keydown',function(e){if(e.key==='ArrowLeft')show(i-1);if(e.key==='ArrowRight')show(i+1)});
d.addEventListener('touchstart',function(e){x=e.touches.length===1?e.touches[0].clientX:null},{passive:true});
d.addEventListener('touchend',function(e){if(x===null)return;var dx=e.changedTouches[0].clientX-x;if(Math.abs(dx)>50){e.preventDefault();show(i+(dx<0?1:-1))}x=null});
})();
(function(){
var h=document.querySelector('body>header');
if(h){var f=function(){h.classList.toggle('solid',window.scrollY>24)};window.addEventListener('scroll',f,{passive:true});requestAnimationFrame(f)}
if(!('IntersectionObserver' in window)||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
var o=new IntersectionObserver(function(e){e.forEach(function(x){if(x.isIntersecting){x.target.classList.add('in');o.unobserve(x.target)}})},{rootMargin:'0px 0px -40px'});
var first=new IntersectionObserver(function(e){e.forEach(function(x){if(!x.isIntersecting&&x.boundingClientRect.top>0){x.target.classList.add('rv');o.observe(x.target)}first.unobserve(x.target)})});
[].forEach.call(document.querySelectorAll('main>section'),function(s){first.observe(s)});
})();
