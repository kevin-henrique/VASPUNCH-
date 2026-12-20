// Exclusive move for fanecojj. Shared combat rules live in special-moves.js.
globalThis.VaspunchMoves[5] = function({ctx,polygon,ellipse,line}) {

  return {
    ...{name:'MORDIDA FEROZ',kind:'bite',cooldown:7,color:'#ffb18b',description:'Estende o queixo e morde à frente.'},
    area:{range:150,lane:48,damage:95,push:20},
    drawHero({h,f,p,pulse}) {
        const reach=20+120*pulse,y=-h*.80,opening=26*pulse;
        polygon([[0,y-8],[reach,y-8],[reach+9,y+4],[4,y+12]],'#efbc99','#5b3633');
        polygon([[1,y+10],[reach+7,y+opening],[reach,y+opening+18],[-3,y+24]],'#d9987d','#5b3633');
        for(let i=12;i<reach;i+=15){polygon([[i,y+3],[i+9,y+3],[i+5,y+13]],'#fff6dc',null);polygon([[i,y+opening+4],[i+9,y+opening+4],[i+5,y+opening-5]],'#fff6dc',null);}

    },
  };
};
