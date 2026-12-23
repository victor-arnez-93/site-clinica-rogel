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
  // mapa do rosto
  var pts=qa('.ponto'),z=q('#mz'),corpo=q('#mc');
  if(z){
    var base=z.href,sel=[];
    var troca=function(k,b){var i=sel.indexOf(k);if(i<0)sel.push(k);else sel.splice(i,1);b.setAttribute('aria-pressed',i<0);
      if(!sel.length){z.href=base;q('#ml').textContent='Quero uma orientação';return}
      var l=sel.length>1?sel.slice(0,-1).join(', ')+' e '+sel[sel.length-1]:sel[0];
      z.href='https://wa.me/5511918312866?text='+encodeURIComponent('Olá! Vim pelo site e gostaria de uma avaliação sobre: '+l+'.');
      q('#ml').textContent=sel.length>1?'Conversar sobre '+sel.length+' pontos':'Conversar sobre '+l};
    var mostra=function(t,x){q('#mt').textContent=t;q('#md').innerHTML=x;ajusta([q('#md')])};
    pts.forEach(function(b){b.onclick=function(){troca(b.dataset.n.toLowerCase(),b);mostra(b.dataset.t,b.dataset.d)}});
    corpo.onclick=function(){troca('corpo',corpo);q('span',corpo).textContent=sel.indexOf('corpo')<0?'Incluir o corpo':'Corpo incluído';mostra('Harmonização corporal','Glúteo Master Rogel, bioestimulador e ultrassom focado. A avaliação mostra qual caminho combina com o seu corpo.')};
  }
  // tecnologias
  var tb=qa('[role=tab]');
  tb.forEach(function(t,i){t.onclick=function(){tb.forEach(function(o){var s=o===t;o.setAttribute('aria-selected',s);q('#'+o.getAttribute('aria-controls')).classList.toggle('on',s)});ajusta(qa('.pan.on .j'))};
    t.onkeydown=function(e){var k=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;if(k){var o=tb[(i+k+tb.length)%tb.length];o.focus();o.click()}}});
  // vídeo com som
  var v=q('#vf'),p=q('#vp');
  if(v){p.onclick=function(){v.controls=true;v.play();p.hidden=true};v.onended=function(){v.controls=false;p.hidden=false;v.load()}}
})();
