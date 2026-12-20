// Exclusive move for victorya-myttics. Shared combat rules live in special-moves.js.
globalThis.VaspunchMoves[6] = function({ctx,polygon,ellipse,line}) {
  function interest(index,t){
    if(index===0){ // Dinosaur silhouette with tail, teeth and tiny arms.
      polygon([[-29,12],[-9,3],[-7,-15],[6,-24],[26,-24],[29,-9],[13,-7],[11,8],[2,17],[-15,17]],'#89d65e');
      line([[-4,12],[-6,26],[3,26]],'#426e37',6);line([[10,-3],[20,2]],'#426e37',4);
      ellipse(17,-19,2,2,'#152233');line([[15,-9],[26,-9]],'#fff7d9',3);
    }else if(index===1){ // Sonic: blue quills, tan muzzle, gloves and red shoes.
      polygon([[-5,-24],[-30,-20],[-19,-10],[-34,0],[-18,6],[-26,18],[0,12]],'#1567ed');
      ellipse(2,-6,20,23,'#2382ff','#112d70');ellipse(10,2,14,10,'#ffd5a3');
      ellipse(10,-13,8,11,'white');ellipse(13,-12,2,6,'#19876a');ellipse(24,-2,5,4,'#172036');
      line([[0,13],[-3,28]],'#267aef',8);ellipse(1,30,15,6,'#ee4458');
      line([[0,30],[5,30]],'white',5);ellipse(-17,8,7,7,'white');
    }else if(index===2){
      polygon([[-28,-8],[-11,-8],[-11,-27],[8,-27],[8,-10],[25,-10],[25,13],[-28,13]],'#e26462');
      ctx.fillStyle='#9de4ff';ctx.fillRect(-7,-23,11,12);ctx.fillStyle='#ffc96a';ctx.fillRect(12,-22,7,13);
      for(const x of [-19,0,19])ellipse(x,16,7,7,'#293b58','#d9f0ff');
      ellipse(15,-32,7,6,'#e1f3ff');ellipse(9,-43,10,7,'#e1f3ff88');
    }else if(index===3){
      const colors=['#ffca54','#57caff','#f279c0','#8dd773'];
      for(let i=0;i<4;i++){const x=(i%2)*23-23,y=Math.floor(i/2)*23-23;ctx.fillStyle=colors[i];ctx.fillRect(x,y,22,22);ellipse(x+21,y+11,5,5,colors[i]);}
    }else{
      ctx.rotate(t*13);for(let i=0;i<3;i++){ctx.save();ctx.rotate(i*Math.PI*2/3);line([[0,0],[0,-22]],'#c7a4ff',10);ellipse(0,-24,12,12,'#b78aff','#35224e');ellipse(0,-24,6,6,'#e7e9ff');ctx.restore();}ellipse(0,0,9,9,'#f5edff','#35224e');
    }
  }

  return {
    ...{name:'RAJADA DE AUTISMO',kind:'interests',cooldown:9,color:'#d3a0ff',description:'Dinossauro, Sonic, trem, quebra-cabeça e spinner.'},
    projectile:{count:5,speed:480,damage:19},
    drawHero({h,f,p,pulse}) {
        ctx.globalAlpha=1-p;ctx.beginPath();ctx.ellipse(30,-h*.6,35+p*30,45+p*30,0,0,Math.PI*2);ctx.strokeStyle=f.color;ctx.lineWidth=5;ctx.stroke();

    },
    drawShot(shot) {interest(shot.icon,shot.t);},
  };
};
