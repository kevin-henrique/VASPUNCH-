// Exclusive move for rafa-sulivahn-kujo. Shared combat rules live in special-moves.js.
globalThis.VaspunchMoves[1] = function({ctx,polygon,ellipse,line}) {

  return {
    ...{name:'KUJO TURBO',kind:'speed',cooldown:10,color:'#ffe79a',description:'Bigodinho e velocidade dobrada por 5 segundos.'},
    boost:{duration:5,multiplier:2},
    drawBoost({h}) {
      ctx.globalAlpha=.6;for(let i=0;i<4;i++)line([[-35-i*15,-h*.6+i*14],[-75-i*16,-h*.6+i*14]],'#ffe79a',3);ctx.globalAlpha=1;
      // Curled moustache follows the fighter's face throughout the speed boost.
      const y=-h*.82;ctx.beginPath();ctx.moveTo(8,y);ctx.bezierCurveTo(-1,y-7,-8,y+9,-14,y-1);ctx.bezierCurveTo(-11,y+15,1,y+8,8,y+3);ctx.bezierCurveTo(16,y+10,28,y+12,28,y-2);ctx.bezierCurveTo(23,y+6,19,y-7,8,y);ctx.fillStyle='#302019';ctx.fill();

    },
  };
};
