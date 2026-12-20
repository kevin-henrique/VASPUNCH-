const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..');
const context=vm.createContext({window:{},document:{getElementById:()=>({getAttribute:()=> 'true',addEventListener(){}}),addEventListener(){}}});
vm.runInContext(fs.readFileSync(path.join(root,'special-moves.js'),'utf8'),context);
for(const file of fs.readdirSync(path.join(root,'characters')))vm.runInContext(fs.readFileSync(path.join(root,'characters',file),'utf8'),context);
const ctx=new Proxy({}, {get:(o,k)=>k in o?o[k]:(...args)=>{for(const v of args)if(typeof v==='number')assert(Number.isFinite(v));return k==='measureText'?{width:100}:undefined;},set:(o,k,v)=>{o[k]=v;return true;}});
let checks=0;
for(let id=0;id<8;id++)for(const face of [-1,1]){
  const player={x:400,y:400,face,attack:0,attackCd:0,special:0,invuln:0};
  let active=true;
  const front={x:400+face*100,y:400,hp:500},back={x:400-face*100,y:400,hp:500},otherLane={x:400+face*100,y:250,hp:500};
  const moves=context.createSpecialMoves({ctx,player,clamp:(v,a,b)=>Math.max(a,Math.min(b,v)),burst(){},pop(){},width:()=>1200,height:()=>600,character:()=>id,enemies:()=>[front,back,otherLane],active:()=>active,addScore(){},shake(){},strikeBreakables(){}});
  assert(moves.primary());assert(!moves.primary());moves.update(.2);assert.equal(front.hp,435);assert.equal(back.hp,500);assert.equal(otherLane.hp,500);moves.update(.1);assert.equal(front.hp,435);
  player.attackCd=0;front.x=400+face*100;
  const available=!!context.VaspunchMoves[id];assert.equal(moves.secondary(),available);
  if(available){
    assert(!moves.secondary());
    for(let frame=0;frame<100;frame++){moves.update(.02);moves.drawHero();moves.drawShots();}
    assert.equal(back.hp,500);assert.equal(otherLane.hp,500);
    if(id===1){assert.equal(moves.speed(),2);moves.update(5);assert.equal(moves.speed(),1);}else assert(front.hp<435);
  }
  moves.reset();assert.equal(moves.status().secondary,0);assert.equal(moves.status().haste,0);assert.equal(player.special,0);
  active=false;player.attackCd=0;assert(!moves.primary());assert(!moves.secondary());checks++;
}
const html=fs.readFileSync(path.join(root,'index.html'),'utf8');
new vm.Script(html.match(/<script>([\s\S]*?)<\/script>/)[1]);
for(const [,src] of html.matchAll(/<script src="([^"]+)"/g))assert(fs.existsSync(path.join(root,src)),'Missing '+src);
console.log('PASS: '+checks+' character/direction cases; '+Object.keys(context.VaspunchMoves).length+' exclusive moves; primary, damage, lanes, cooldowns, reset, rendering and script references.');
