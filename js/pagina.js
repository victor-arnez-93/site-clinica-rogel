(function(){
  var d=document,q=function(s,c){return (c||d).querySelector(s)},qa=function(s,c){return [].slice.call((c||d).querySelectorAll(s))};
  // entrada suave das seções
  var rv=qa('.rv');
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting||e.boundingClientRect.top<0){e.target.classList.add('vis');io.unobserve(e.target)}})},{rootMargin:'0px 0px -6% 0px'});
    rv.forEach(function(e){io.observe(e)});
  }else rv.forEach(function(e){e.classList.add('vis')});
  // vídeos automáticos: garante o início e retoma ao voltar para a tela
  var av=qa('video[autoplay]');
  function toca(){av.forEach(function(v){v.muted=true;if(v.paused){var p=v.play();if(p)p.catch(function(){})}})}
  toca();['touchstart','click','scroll'].forEach(function(e){addEventListener(e,toca,{once:true,passive:true})});
  addEventListener('pageshow',toca);d.addEventListener('visibilitychange',function(){if(!d.hidden)toca()});
  // texto justificado: ajuste fino do espaço entre letras para não abrir buracos entre palavras
  function vao(e){var w=d.createTreeWalker(e,4),n,m=0,g=d.createRange();while(n=w.nextNode())for(var i=0;i<n.data.length;i++)if(n.data[i]===' '){g.setStart(n,i);g.setEnd(n,i+1);m=Math.max(m,g.getBoundingClientRect().width)}return m}
  function ajusta(lista){lista.forEach(function(e){if(!e.offsetParent||getComputedStyle(e).textAlign!=='justify')return;
    var melhor=1e9,qual=0;[0,.1,-.1,.2,-.2,.3,-.3,.42,.55].some(function(l){e.style.letterSpacing=l+'px';var v=vao(e);if(v<melhor-.3){melhor=v;qual=l}return melhor<=10.5});e.style.letterSpacing=qual?qual+'px':''})}
  var tj=qa('.j'),larg=0,tm;
  function todos(){larg=innerWidth;ajusta(tj)}
  if(d.fonts&&d.fonts.ready)d.fonts.ready.then(todos);else todos();
  addEventListener('resize',function(){if(innerWidth!==larg){clearTimeout(tm);tm=setTimeout(todos,150)}});
  qa('details').forEach(function(x){x.addEventListener('toggle',function(){ajusta(qa('.j',x))})});
  // menu
  var m=q('.menu'),n=q('#nav');
  if(m){m.onclick=function(){var a=n.classList.toggle('ab');m.setAttribute('aria-expanded',a)};n.onclick=function(){n.classList.remove('ab');m.setAttribute('aria-expanded',false)}}
  var cab=q('.cab');if(cab){var f=function(){cab.classList.toggle('fx',scrollY>40)};addEventListener('scroll',f,{passive:true});f()}
  // folhas: na página acendem com a rolagem; na bio, com o toque
  var fol=q('.fol'),raiz=fol||q('.toque'),atual=-1;
  function acende(i){if(!raiz||i===atual)return;atual=i;qa('[data-i]',raiz).forEach(function(e){e.classList.toggle('on',+e.dataset.i===i)});var j=q('.fp.on .j',raiz);if(j)ajusta([j])}
  if(raiz){acende(0);qa('.alvo,.nomes button',raiz).forEach(function(b){b.onclick=function(){var i=+b.dataset.i;
    if(!fol)return acende(i);var t=fol.getBoundingClientRect().top+scrollY,c=fol.offsetHeight-innerHeight;scrollTo({top:t+c*(i+.5)/5,behavior:'smooth'})}})}
  // rolagem: folhas, frase e foto da recepção
  var fr=qa('#frase span'),tela=q('#tela'),lu=q('.fg .emb'),pede=false;
  function rola(){pede=false;var h=innerHeight,r;
    if(fol){r=fol.getBoundingClientRect();var p=Math.min(1,Math.max(0,-r.top/(r.height-h)));acende(Math.min(4,Math.floor(p*5)));if(r.bottom>0&&r.top<h)lu.style.rotate=((p-.5)*7).toFixed(2)+'deg'}
    if(fr.length){r=fr[0].parentNode.getBoundingClientRect();var k=(h*.92-r.top)/(r.height+h*.32);fr.forEach(function(s,i){s.classList.toggle('ok',k>i/fr.length)})}
    if(tela&&innerWidth>900){r=tela.getBoundingClientRect();var g=Math.min(1,Math.max(0,1-(r.top-h*.12)/(h*.75))),m=(1-g)*Math.min(260,innerWidth*.16);tela.style.setProperty('--m',m+'px');tela.style.setProperty('--r',(1-g)*150+'px 12px 12px 12px')}}
  function pedir(){if(!pede){pede=true;requestAnimationFrame(rola)}}
  addEventListener('scroll',pedir,{passive:true});addEventListener('resize',pedir);rola();
  // lista de cuidados
  var it=qa('.it'),z=q('#cz');
  if(z){var base=z.href,nada=q('#cs').textContent;it.forEach(function(b){b.onclick=function(){b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')!=='true');
    var l=it.filter(function(x){return x.getAttribute('aria-pressed')==='true'}).map(function(x){return x.dataset.n});
    if(!l.length){z.href=base;q('#cs').textContent=nada;return}
    q('#cs').textContent=l.join(', ');var so=l.length===1&&l[0]==='Ainda não sei',m=l.filter(function(n){return n!=='Ainda não sei'}).map(function(n){return n.charAt(0).toLowerCase()+n.slice(1)});
    z.href='https://wa.me/5511918312866?text='+encodeURIComponent(so?'Olá! Vim pelo site. Ainda não sei qual cuidado faz sentido para mim e gostaria de uma orientação.':'Olá! Vim pelo site e gostaria de uma avaliação sobre: '+m.join(', ')+'.')}})}
  // pólen dourado da abertura
  var cv=q('.polen');
  if(cv&&!matchMedia('(prefers-reduced-motion:reduce)').matches){var cx=cv.getContext('2d'),W,H,pt=[],viva=true;
    var med=function(){W=cv.width=cv.offsetWidth;H=cv.height=cv.offsetHeight};med();addEventListener('resize',med);
    for(var i=0;i<(innerWidth<700?22:44);i++)pt.push({x:Math.random(),y:Math.random(),r:.6+Math.random()*2.2,v:.00012+Math.random()*.0003,f:Math.random()*6.3});
    if('IntersectionObserver' in window)new IntersectionObserver(function(e){var a=viva;viva=e[0].isIntersecting;if(viva&&!a)requestAnimationFrame(voa)}).observe(cv);
    var voa=function(t){if(!viva)return;cx.clearRect(0,0,W,H);pt.forEach(function(p){p.y-=p.v;if(p.y<-.02){p.y=1.02;p.x=Math.random()}var a=.25+.45*Math.abs(Math.sin(t/1700+p.f));cx.fillStyle='rgba(251,226,170,'+a+')';cx.beginPath();cx.arc((p.x+Math.sin(t/4200+p.f)*.012)*W,p.y*H,p.r,0,6.3);cx.fill()});requestAnimationFrame(voa)};requestAnimationFrame(voa)}
  // vídeo com som
  var v=q('#vf'),p=q('#vp');
  if(v){p.onclick=function(){v.controls=true;v.play();p.hidden=true};v.onended=function(){v.controls=false;p.hidden=false;v.load()}}
})();
