/* 조리안 화면을 고르면 메뉴가 부서진 모습으로 바뀐다 (assets/zorean.css). doplay/index.html의 show()가 부른다 */
(function(){
  var last={x:innerWidth/2,y:160}, calm=matchMedia('(prefers-reduced-motion:reduce)');
  document.addEventListener('pointerdown',function(e){last={x:e.clientX,y:e.clientY}},true);
  function smash(){
    var old=document.getElementById('zr-break'); if(old) old.remove();
    var box=document.createElement('div'); box.id='zr-break'; box.setAttribute('aria-hidden','true');
    var d='',n=13,ring=[];
    for(var i=0;i<n;i++){
      var a=(i+Math.random()*.6)*6.283/n,x=last.x,y=last.y,p='M'+x+' '+y,len=Math.max(innerWidth,innerHeight)*(.22+Math.random()*.5),k=6;
      for(var j=1;j<=k;j++){a+=(Math.random()-.5)*.42;x+=Math.cos(a)*len/k;y+=Math.sin(a)*len/k;p+='L'+x.toFixed(1)+' '+y.toFixed(1);if(j===2)ring.push([x,y]);}
      d+='<path pathLength="1" d="'+p+'"/>';
    }
    d+='<path pathLength="1" style="animation-delay:.1s" d="M'+ring.concat([ring[0]]).map(function(q){return q[0].toFixed(1)+' '+q[1].toFixed(1)}).join('L')+'"/>';
    box.innerHTML='<svg>'+d+'</svg>';
    for(i=0;i<16;i++){
      var c=document.createElement('i'),s=8+Math.random()*26;
      c.style.cssText='left:'+(last.x+(Math.random()-.5)*260)+'px;top:'+(last.y+(Math.random()-.5)*70)+'px;width:'+s+'px;height:'+s*.8+'px;clip-path:polygon('+(Math.random()*40|0)+'% 0,100% '+(20+Math.random()*50|0)+'%,'+(40+Math.random()*50|0)+'% 100%,0 '+(40+Math.random()*50|0)+'%);--dx:'+((Math.random()-.5)*220|0)+'px;--r:'+((Math.random()-.5)*900|0)+'deg;animation-delay:'+(Math.random()*.16).toFixed(2)+'s';
      box.appendChild(c);
    }
    document.body.appendChild(box); document.body.classList.add('zr-hit');
    setTimeout(function(){box.remove();document.body.classList.remove('zr-hit')},1400);
  }
  window.zoreanMood=function(on,quiet){
    var was=document.body.classList.contains('zr-on');
    document.body.classList.toggle('zr-on',on);
    if(on&&!was&&!quiet&&!calm.matches) smash();
  };
})();
