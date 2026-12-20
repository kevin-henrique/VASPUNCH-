// Exclusive move for benchimol-arcticskets. Shared combat rules live in special-moves.js.
globalThis.VaspunchMoves[3] = function({ctx,polygon,ellipse,line}) {
  function star(){
    for(const angle of [-Math.PI/2,Math.PI/2]){
      const p=Array.from({length:3},(_,i)=>[Math.cos(angle+i*Math.PI*2/3)*24,Math.sin(angle+i*Math.PI*2/3)*24]);
      polygon(p,'#ffdf7140','#ffe782',4);
    }
    ellipse(0,0,4,4,'#fff7cf');
  }

  return {
    ...{name:'ESTRELAS DOURADAS',kind:'star',cooldown:8,color:'#ffd663',description:'Quipá e três estrelas de Davi pelas mãos.'},
    projectile:{count:3,speed:480,damage:28},
    drawHero({h,f,p,pulse}) {
        ctx.shadowBlur=0;
        ctx.beginPath();ctx.ellipse(0,-h*.91,19,8,0,Math.PI,Math.PI*2);ctx.closePath();ctx.fillStyle='#253d6b';ctx.fill();
        line([[-18,-h*.91],[18,-h*.91]],'#ffd663',2);line([[0,-h*.95],[0,-h*.92]],'#7189b1',2);
        ctx.shadowBlur=18;
        for(const y of [-h*.55,-h*.64]){ctx.save();ctx.translate(37,y);ctx.scale(.5,.5);ctx.rotate(f.t*8);star();ctx.restore();}

    },
    drawShot(shot) {ctx.rotate(shot.t*8);star();},
  };
};
