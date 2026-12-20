// Exclusive move for marcus-darkraven. Shared combat rules live in special-moves.js.
globalThis.VaspunchMoves[4] = function({ctx,polygon,ellipse,line}) {
  function bread(){
    ellipse(0,0,23,19,'#c47932','#59391c');ellipse(-2,-3,20,16,'#ffdc8d');
    for(const [x,y,r] of [[-10,-5,4],[8,-7,3],[3,7,4],[-12,6,2]])ellipse(x,y,r,r,'#c78b40');
    line([[-12,-9],[-5,-12],[3,-11]],'#fff0c5',3);
  }

  return {
    ...{name:'PÃES DE QUEIJO',kind:'bread',cooldown:7,color:'#ffce83',description:'Dispara três pães de queijo pelos punhos.'},
    projectile:{count:3,speed:480,damage:28},
    drawHero({h,f,p,pulse}) {
        for(const y of [-h*.5,-h*.65]){ellipse(32,y,13,11,'#ffcc83');line([[15,y],[45,y]],'#ffe7ba',4);}

    },
    drawShot(shot) {ctx.rotate(shot.t*7);bread();},
  };
};
