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
