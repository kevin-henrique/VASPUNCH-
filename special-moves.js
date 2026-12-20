/* Canvas combat effects: self-contained, with no asset downloads or external audio. */
globalThis.VaspunchMoves = globalThis.VaspunchMoves || {};
function createSpecialMoves(game) {
  const {ctx,player,clamp,burst,pop}=game;
  const unavailable={name:'SEM ESPECIAL',available:false,description:'Especial exclusivo disponível na branch deste personagem.'};
  const moves=Array.from({length:8},(_,id)=>globalThis.VaspunchMoves[id]?.({ctx,polygon,ellipse,line})||unavailable);
  let cooldown=0,haste=0,boostMove=null,cast=null,shots=[],audio=null,voices=[];
  const muted=()=>document.getElementById('soundToggle')?.getAttribute('aria-pressed')==='true';
  function stopVoice(){if(window.speechSynthesis)window.speechSynthesis.cancel();}
  function sound(kind,options={}){
    if(muted())return;
    try {
      const Audio=window.AudioContext||window.webkitAudioContext;
      if(!Audio)return;
      audio=audio||new Audio();
      if(audio.state==='suspended')audio.resume().catch(()=>{});
      const notes=options.notes||(kind==='blue'?[90,180,55]:[330,440,220]);
      notes.forEach((hz,i)=>{
        const osc=audio.createOscillator(),gain=audio.createGain(),t=audio.currentTime+i*.075;
        osc.type=options.wave||'sawtooth';osc.frequency.setValueAtTime(hz,t);
        osc.frequency.exponentialRampToValueAtTime(hz*(options.decay||.35),t+.19);
        gain.gain.setValueAtTime(.0001,t);gain.gain.exponentialRampToValueAtTime(.075,t+.012);
        gain.gain.exponentialRampToValueAtTime(.0001,t+.24);
        osc.connect(gain);gain.connect(audio.destination);osc.start(t);osc.stop(t+.25);
        voices.push({osc,gain});osc.onended=()=>{osc.disconnect();gain.disconnect();voices=voices.filter(v=>v.osc!==osc);};
      });
      if(options.voice&&window.speechSynthesis&&window.SpeechSynthesisUtterance){
        stopVoice();const line=new SpeechSynthesisUtterance(options.voice);
        line.lang='pt-BR';line.pitch=1.8;line.rate=1.1;line.volume=.7;window.speechSynthesis.speak(line);
      }
    } catch { /* Sound availability never blocks combat. */ }
  }
  document.getElementById('soundToggle')?.addEventListener('click',()=>{
    if(muted()){stopVoice();for(const {gain} of voices)gain.gain.value=0;}
  });
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stopVoice();});
  function clear(){cast=null;shots=[];haste=0;boostMove=null;stopVoice();}
  function reset(){clear();cooldown=0;player.special=0;}
  function hit(enemy,damage,face,color,push=28){
    if(enemy.hp<=0)return;
    enemy.hp-=damage;enemy.stun=Math.max(enemy.stun||0,.55);enemy.attack=0;
    enemy.x=clamp(enemy.x+face*push,30,game.width()-30);
    game.addScore(50);game.shake(6);burst(enemy.x,enemy.y-65,color,9);
  }
  function area(range,lane,damage,face,color,push){
    for(const enemy of game.enemies()){
      const dx=(enemy.x-player.x)*face;
      if(dx>=-12&&dx<=range&&Math.abs(enemy.y-player.y)<=lane)hit(enemy,damage,face,color,push);
    }
    game.strikeBreakables(2,range,lane,true);
  }
  function begin(kind,color,duration,move=null){
    cast={kind,color,duration,move,t:0,face:player.face,hit:false,emitted:0};
    player.attack=duration;player.attackType=3;player.attackCd=duration;
    player.invuln=Math.max(player.invuln,.25);sound(kind,move?.audio);
  }
  function primary(){
    if(!game.active()||player.special>0||player.attackCd>0)return false;
    player.special=5;begin('blue','#55cfff',.58);pop('IMPACTO AZUL!');return true;
  }
  function secondary(){
    if(!game.active()||cooldown>0||player.attackCd>0)return false;
    const move=moves[game.character()];if(move.available===false)return false;cooldown=move.cooldown;
    begin(move.kind,move.color,move.duration||.85,move);
    if(move.boost){haste=move.boost.duration;boostMove=move;}
    pop(move.name+'!');return true;
  }
  function launch(move,index,color,face){
    shots.push({move,x:player.x+face*55,y:player.y,face,color,t:0,life:1.5,
      speed:move.projectile.speed,damage:move.projectile.damage,piercing:!!move.projectile.piercing,
      icon:index,hit:new Set()});
  }
  function update(dt){
    cooldown=Math.max(0,cooldown-dt);haste=Math.max(0,haste-dt);
    if(cast){
      cast.t+=dt;
      const f=cast;
      if(f.t>=.18&&!f.hit){
        f.hit=true;
        if(f.kind==='blue'){area(205,65,65,f.face,f.color,65);game.shake(11);}
        if(f.move?.area){const a=f.move.area;area(a.range,a.lane,a.damage,f.face,f.color,a.push);}
      }
      const count=f.move?.projectile?.count||0;
      while(f.emitted<count&&f.t>=.16+f.emitted*.12){launch(f.move,f.emitted,f.color,f.face);f.emitted++;}
      if(f.t>=f.duration)cast=null;
    }
    for(const shot of shots){
      const previous=shot.x;shot.t+=dt;shot.x+=shot.face*shot.speed*dt;shot.life-=dt;
      for(const enemy of game.enemies()){
        if(shot.hit.has(enemy)||enemy.hp<=0||Math.abs(enemy.y-shot.y)>48)continue;
        if(enemy.x>=Math.min(previous,shot.x)-24&&enemy.x<=Math.max(previous,shot.x)+24){
          shot.hit.add(enemy);hit(enemy,shot.damage,shot.face,shot.color);
          if(!shot.piercing){shot.life=0;break;}
        }
      }
    }
    shots=shots.filter(s=>s.life>0&&s.x>-80&&s.x<game.width()+80);
  }
  function polygon(points,fill,stroke='#172036',width=3){
    ctx.beginPath();ctx.moveTo(points[0][0],points[0][1]);
    for(const point of points.slice(1))ctx.lineTo(...point);
    ctx.closePath();ctx.fillStyle=fill;ctx.fill();if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=width;ctx.stroke();}
  }
  function ellipse(x,y,rx,ry,fill,stroke){
    ctx.beginPath();ctx.ellipse(x,y,rx,ry,0,0,Math.PI*2);ctx.fillStyle=fill;ctx.fill();
    if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=2;ctx.stroke();}
  }
  function line(points,color,width=3){ctx.beginPath();ctx.moveTo(...points[0]);for(const p of points.slice(1))ctx.lineTo(...p);ctx.strokeStyle=color;ctx.lineWidth=width;ctx.stroke();}
  function bubble(text,x,y,color){
    ctx.save();ctx.font='900 '+(game.width()<500?14:19)+'px sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';
    const w=Math.min(game.width()-16,ctx.measureText(text).width+28),h=40;
    x=clamp(x,w/2+8,game.width()-w/2-8);y=Math.max(82,y);
    ctx.shadowColor=color;ctx.shadowBlur=12;ctx.fillStyle='#fffdf4';ctx.strokeStyle=color;ctx.lineWidth=3;
    ctx.beginPath();ctx.roundRect(x-w/2,y-h/2,w,h,10);ctx.fill();ctx.stroke();ctx.shadowBlur=0;
    polygon([[x-10,y+19],[x-2,y+33],[x+10,y+19]],'#fffdf4',null);
    ctx.fillStyle='#142137';ctx.fillText(text,x,y,w-16);ctx.restore();
  }
  function drawHero(){
    if(!cast&&haste<=0)return;
    const h=clamp(game.height()*.28,145,190),f=cast,face=f?.face||player.face;
    ctx.save();ctx.translate(player.x,player.y);ctx.scale(face,1);
    if(haste>0)boostMove?.drawBoost?.({h});
    if(f){
      const p=clamp(f.t/f.duration,0,1),pulse=Math.sin(Math.PI*p);
      ctx.shadowColor=f.color;ctx.shadowBlur=18;ctx.lineJoin='round';
      if(f.kind==='blue'){
        const reach=35+Math.sin(Math.min(1,p*2)*Math.PI/2)*115,y=-h*.72;
        ctx.globalAlpha=(1-p)*.7;line([[10,y],[reach,y]],'#369bff',38);ctx.globalAlpha=1;
        ctx.save();ctx.translate(reach,y);ctx.scale(.7+pulse*.5,.7+pulse*.5);
        polygon([[-27,-17],[-17,-24],[14,-24],[26,-13],[26,15],[14,24],[-17,22],[-28,10]],'#b5f3ff','#3a9eff',4);
        for(let i=0;i<3;i++)line([[-10+i*9,-20],[-10+i*9,-7]],'#387bdd',3);
        polygon([[-26,2],[-8,-1],[-2,8],[-7,18],[-22,16]],'#70dfff','#397edf',2);
        ctx.globalAlpha=1-p;ctx.beginPath();ctx.ellipse(0,0,35+p*65,40+p*38,0,0,Math.PI*2);ctx.strokeStyle='#6cdeff';ctx.lineWidth=5;ctx.stroke();ctx.restore();
      }else {
        f.move?.drawHero?.({h,f,p,pulse});
      }
    }
    ctx.restore();
    if(f?.move?.bubble)bubble(f.move.bubble,player.x,player.y-h-42,f.color);
  }
  function drawShots(){
    for(const shot of [...shots].sort((a,b)=>a.y-b.y)){
      ctx.save();ctx.translate(shot.x,shot.y-clamp(game.height()*.28,145,190)*.72);
      ctx.scale(shot.face,1);ctx.shadowColor=shot.color;ctx.shadowBlur=12;
      line([[-18,0],[-55,0]],shot.color+'88',6);
      shot.move.drawShot?.(shot);
      ctx.restore();
    }
  }
  function status(){return {primary:player.special,secondary:cooldown,haste,move:moves[game.character()]};}
  return {primary,secondary,update,drawHero,drawShots,clear,reset,status,
    speed:()=>haste>0?boostMove.boost.multiplier:cast?.t<.4?.4:1,
    casting:()=>!!cast,pose:()=>cast?3:null};
}
