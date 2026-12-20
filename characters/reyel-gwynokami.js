// Exclusive move for reyel-gwynokami. Shared combat rules live in special-moves.js.
globalThis.VaspunchMoves[0] = function({ctx,polygon,ellipse,line}) {

  return {
    ...{name:'CORTE DO DRAGÃO',kind:'sword',cooldown:8,color:'#8cff8b',description:'Espada tecnológica: corte frontal em área.'},
    area:{range:250,lane:85,damage:85,push:48},
    drawHero({h,f,p,pulse}) {
        ctx.save();ctx.translate(45,-h*.70);ctx.rotate(-1.1+p*1.9);
        polygon([[0,-6],[180,-11],[226,-3],[185,7],[0,6]],'#d8fff1','#67ff9d',3);
        line([[-22,0],[0,0]],'#263e4b',12);line([[0,-17],[0,17]],'#91ff72',5);
        line([[18,0],[185,0]],'#6bff64',3);ctx.restore();
        ctx.globalAlpha=.65*(1-p);ctx.beginPath();ctx.ellipse(35,-h*.54,210*p,90,0,-1.3,1.3);ctx.strokeStyle='#afffd1';ctx.lineWidth=17;ctx.stroke();

    },
  };
};
