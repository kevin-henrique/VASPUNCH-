// Exclusive move for hideki-japacama. Shared combat rules live in special-moves.js.
globalThis.VaspunchMoves[2] = function({ctx,polygon,ellipse,line}) {
  function miku(){
    // Turquoise twin tails, headset, tie, dark skirt and boots.
    polygon([[-11,-32],[-27,-30],[-37,24],[-23,16],[-17,-17]],'#20b8c5');
    polygon([[11,-32],[27,-30],[37,24],[23,16],[17,-17]],'#49e7df');
    line([[-7,16],[-9,39]],'#243746',9);line([[7,16],[13,37]],'#243746',9);
    polygon([[-11,-7],[11,-7],[17,13],[-17,13]],'#e4f8f5');
    polygon([[-15,8],[15,8],[22,22],[-21,22]],'#26343f');
    line([[-12,-3],[-28,9]],'#edc5ae',7);line([[12,-3],[28,-13]],'#edc5ae',7);
    ellipse(0,-24,15,18,'#f7d6bc','#26343f');
    polygon([[-16,-24],[-15,-39],[9,-41],[17,-28],[7,-32],[0,-21],[-5,-30]],'#39d5d3');
    ellipse(-5,-23,2,4,'#128a93');ellipse(7,-23,2,4,'#128a93');
    line([[-3,-15],[3,-13],[7,-16]],'#c6597c',2);
    line([[-16,-31],[-17,-20]],'#d83f87',4);line([[16,-29],[17,-17],[8,-16]],'#26343f',3);
    polygon([[0,-7],[4,-3],[1,11],[-3,-2]],'#23cfc8',null);
  }

  return {
    ...{name:'NICO NICO NIII',kind:'miku',cooldown:8,color:'#42eadc',description:'Lança uma Miku, com voz e balão de fala.'},
    duration:1.15,bubble:'nico nico niii',projectile:{count:1,speed:390,damage:82,piercing:true},audio:{notes:[659,784,880,784,1047],wave:'triangle',decay:.99,voice:'nico nico niii'},
    drawHero({h,f,p,pulse}) {
        ctx.globalAlpha=1-p;ctx.beginPath();ctx.ellipse(30,-h*.6,35+p*30,45+p*30,0,0,Math.PI*2);ctx.strokeStyle=f.color;ctx.lineWidth=5;ctx.stroke();

    },
    drawShot(shot) {ctx.translate(0,Math.sin(shot.t*15)*8);ctx.scale(1.15,1.15);miku();},
  };
};
