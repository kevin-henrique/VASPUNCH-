// Exclusive move for kevin-goldenslayer. Shared combat rules live in special-moves.js.
globalThis.VaspunchMoves[7] = function({ctx,polygon,ellipse,line}) {

  return {
    ...{name:'OOO CRAAAUDJEEEE',kind:'shout',cooldown:8,color:'#ffe6a0',description:'Grito com balão e onda de impacto à frente.'},
    duration:1.15,bubble:'OOO CRAAAUDJEEEE',area:{range:285,lane:90,damage:75,push:85},
    drawHero({h,f,p,pulse}) {
        ctx.globalAlpha=1-p;for(let i=0;i<3;i++){ctx.beginPath();ctx.ellipse(28,-h*.72,40+p*180+i*20,25+p*55,0,-1.2,1.2);ctx.strokeStyle='#ffe6a0';ctx.lineWidth=6-i;ctx.stroke();}

    },
  };
};
