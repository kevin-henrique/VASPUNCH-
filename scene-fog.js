/* Subtle ground mist; no assets, timers or audio. HUD and exit cue stay above it. */
function drawSceneFog(ctx,width,height,time,kind,reducedMotion=false){
  if(!kind||width<=0||height<=0)return;
  const seconds=reducedMotion?0:time/1000,indoor=kind==='indoor';
  ctx.save();
  for(let i=0;i<8;i++){
    const speed=(i%2?1:-1)*(indoor?.009:.016);
    const phase=((i*.217+seconds*speed)%1.6+1.6)%1.6;
    const x=(phase-.3)*width,y=height*(.64+(i%4)*.095);
    ctx.save();ctx.translate(x,y);ctx.scale(width*(.30+(i%3)*.07),height*.065);
    const gradient=ctx.createRadialGradient(0,0,0,0,0,1);
    gradient.addColorStop(0,indoor?'rgba(175,195,192,.10)':'rgba(175,201,205,.14)');
    gradient.addColorStop(.55,'rgba(166,190,196,.055)');gradient.addColorStop(1,'rgba(166,190,196,0)');
    ctx.fillStyle=gradient;ctx.fillRect(-1,-1,2,2);ctx.restore();
  }
  ctx.restore();
}
