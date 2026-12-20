/* Booking form: builds a WhatsApp message. It never sends anything itself. */
(function(){
  var f=document.querySelector('form[data-wa]'); if(!f) return;
  var out=f.querySelector('[data-msg]'), err=f.querySelector('[data-err]'), d=f.querySelector('input[type=date]');
  var p=function(n){return (n<10?'0':'')+n}, t=new Date();
  var today=t.getFullYear()+'-'+p(t.getMonth()+1)+'-'+p(t.getDate()); d.min=today;
  function nice(v){var a=v.split('-');var x=new Date(+a[0],a[1]-1,+a[2]);return x.toLocaleDateString('en-GB',{weekday:'short',day:'numeric',month:'long',year:'numeric'})}
  function build(){
    var L=['Assalam o Alaikum, I would like to book '+f.dataset.place+'.'], seen={};
    [].forEach.call(f.elements,function(e){
      var k=e.dataset.line; if(!k) return;
      if((e.type==='radio'||e.type==='checkbox')&&!e.checked) return;
      var v=(e.value||'').trim(); if(!v) return;
      if(e.type==='date') v=nice(v);
      if(seen[k]!==undefined) L[seen[k]]+=', '+v; else {seen[k]=L.length; L.push(k+': '+v)}
    });
    L.push('Is it available, and what is the rate?'); return L.join('\n');
  }
  function show(){var n=build();if(out.textContent&&out.textContent!==n){out.classList.remove('hit');void out.offsetWidth;out.classList.add('hit')}out.textContent=n;var s=f.querySelector('.sent');if(s)s.remove()}
  f.addEventListener('input',show); f.addEventListener('change',show); document.addEventListener('book:update',show); show();
  f.noValidate=true;
  f.addEventListener('submit',function(ev){
    ev.preventDefault(); var slot=f.querySelector('[name=slot]:checked'), m='', go=null;
    if(!d.value){m='Please pick a date.';go=d} else if(d.value<today){m='That date has passed. Please pick another.';go=d}
    else if(!slot){m='Please choose a slot.';go=f.querySelector('[name=slot]')}
    err.textContent=m; if(go){go.focus();return}
    var url='https://wa.me/'+f.dataset.wa+'?text='+encodeURIComponent(build());
    window.open(url,'_blank','noopener');
    /* some in-app browsers block new tabs, so leave a plain link as well */
    var s=f.querySelector('.sent');if(!s){s=document.createElement('p');s.className='sent';s.setAttribute('role','status');err.parentNode.appendChild(s)}
    var a=document.createElement('a');a.href=url;a.textContent='Open it here';s.textContent='Check your message in WhatsApp, then press send. Did it not open? ';s.appendChild(a);
  });
})();
/* Header: the logo steps aside while reading down and returns on the way up; the button leaves when the form is on screen. */
(function(){var b=document.querySelector('.bar'),k=document.getElementById('book'),l=scrollY,on=0;if(!b)return; // .bar.nolog, .bar.nobtn
  function f(){var y=scrollY,r=k.getBoundingClientRect();if(Math.abs(y-l)>6||y<innerHeight*.6){b.classList.toggle('nolog',y>innerHeight*.6&&y>l);l=y}b.classList.toggle('nobtn',r.top<innerHeight*.55&&r.bottom>60);on=0}
  addEventListener('scroll',function(){if(!on)on=requestAnimationFrame(f)},{passive:true});f()})();
