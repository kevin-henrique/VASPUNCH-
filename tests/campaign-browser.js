/* Injected inside the game's closure ONLY by tests/serve.cjs at /__test.
   Uses the real DOM, images, input handlers, combat and renderer. */
window.addEventListener('load',async()=>{
  let checks=0;
  const report=document.createElement('output');report.id='testResult';
  Object.assign(report.style,{position:'fixed',bottom:'0',left:'0',zIndex:99,background:'#10121b',color:'#d3ff43',font:'12px monospace',padding:'4px'});
  document.body.append(report);
  const assert=(value,message)=>{if(!value)throw Error(message);checks++;};
  const click=id=>document.getElementById(id).click();
  const key=value=>window.dispatchEvent(new KeyboardEvent('keydown',{key:value,bubbles:true}));
  const load=image=>image.decode();
  try{
    const assets=[companyBossSprite,...companyEnemySprites,bossSprite,...enemySprites,...heroSprites];
    const sheets=assets.map(getAnimation);
    await Promise.all([...assets.map(load),...sheets.map(s=>load(s.image)),...VaspunchCampaigns.flatMap(map=>map.stages.map(stage=>{const i=new Image();i.src=stage.background;return load(i);}))]);
    for(const sprite of [companyBossSprite,...companyEnemySprites]){
      const sheet=getAnimation(sprite);assert(sheet.frames.length===6,'Six animation poses');
      for(let f=0;f<6;f++){
        const p=sheet.frames[f];
        assert(p.x>=0&&p.y>=0&&p.x+p.w<=sheet.image.naturalWidth&&p.y+p.h<=sheet.image.naturalHeight,'Crop inside image');
        assert(p.anchor>=0&&p.anchor<=p.w&&p.ground>0&&p.ground<=p.h,'Local anchor inside crop');
        assert(drawAnimation(sheet,f,160),'Frame renders');
      }
    }
    click('openRoster');assert(!rosterScreen.hidden&&mapScreen.hidden,'Title to roster');
    click('start');assert(!mapScreen.hidden&&!active&&rosterScreen.hidden,'Roster to map selection');
    key('ArrowRight');assert(selectedMap===1,'Keyboard selects company');
    key('Escape');assert(!rosterScreen.hidden&&mapScreen.hidden,'Escape returns to roster');
    click('start');assert(selectedMap===1,'Map selection retained');
    click('mapPlay');assert(active&&overlay.inert&&mapScreen.hidden,'Company starts');
    assert(round===1&&stage===0&&scene.src.endsWith('vaspunch-empresa-portaria.png'),'Company exterior');
    assert(enemies.length===4&&new Set(enemies.map(e=>e.variant)).size===2,'Both employee variants spawn');
    const originalRect=cvs.getBoundingClientRect.bind(cvs),oldW=W,oldH=H,ratios=[player,...enemies].map(e=>[e.x/W,e.y/H]);
    cvs.getBoundingClientRect=()=>({width:oldW*.65,height:oldH*.7});resize();
    [player,...enemies].forEach((e,i)=>assert(Math.abs(e.x/W-ratios[i][0])<.001&&Math.abs(e.y/H-ratios[i][1])<.001,'Resize keeps actor lane and relative position'));
    cvs.getBoundingClientRect=originalRect;resize();
    advanceStage();assert(round===1,'Cannot advance before clearing enemies');
    function clearStage(){enemies.forEach(e=>e.hp=0);for(let i=0;i<16;i++)update(.035);}
    function exitRight(){player.x=W-42;keys.d=true;update(.02);keys.d=false;}
    clearStage();assert(advanceReady&&active&&round===1,'Wait at gate after wave');
    exitRight();assert(round===2&&enemies.length===6&&scene.src.endsWith('vaspunch-empresa-producao.png'),'Factory floor after walking right');
    assert(!advanceReady&&player.x<80,'Gate resets and player enters from left');
    clearStage();exitRight();assert(round===3&&enemies.length===1&&enemies[0].boss,'Final boss spawns');
    assert(scene.src.endsWith('vaspunch-empresa-chefia.png')&&document.getElementById('enemyname').textContent==='MINEIRO ARROMBADO','Boardroom and boss name');
    const boss=enemies[0];boss.x=player.x+50;boss.y=player.y;boss.face=-1;boss.attack=.47;player.invuln=0;const hp=player.hp;
    update(.02);assert(player.hp===hp-15,'Boss attack applies damage on strike frame');
    boss.hp=100;boss.stun=0;boss.attack=0;player.face=1;player.attackCd=0;
    punch(false);assert(boss.hp<100&&boss.stun>0,'Boss takes punches and reacts');
    player.hp=1;player.invuln=0;lives=1;boss.hp=100;boss.stun=0;boss.attack=.47;boss.x=player.x+40;boss.y=player.y;boss.face=-1;
    update(.02);assert(!active&&!deathScreen.hidden,'Last-life attack opens death screen');
    click('deathRetry');assert(active&&round===1&&selectedMap===1&&lives===3,'Retry retains company and resets stage');
    endGame(false);click('deathChoose');click('start');
    mapOptions.querySelector('[data-map="asfalto"]').click();click('mapPlay');
    assert(selectedMap===0&&scene.src.endsWith('vaspunch-cenario.png')&&enemies.length===4,'Original campaign selectable');
    while(round<campaign().stages.length){clearStage();exitRight();}
    assert(enemies[0].hp===520&&document.getElementById('enemyname').textContent==='GENERAL DOS CRACKUDOS','Original boss preserved');
    clearStage();assert(!active&&!rosterScreen.hidden&&deathScreen.hidden,'Original victory');
    click('start');selectMap(1);click('mapPlay');clearStage();exitRight();clearStage();exitRight();clearStage();
    assert(!active&&!rosterScreen.hidden&&document.getElementById('intro').textContent.includes('Empresa'),'Company victory');
    click('start');selectMap(VaspunchCampaigns.findIndex(c=>c.id==='balbina'));click('mapPlay');
    assert(active&&enemies.length===0&&breakables.length===0&&advanceReady,'Balbina starts as an empty traversable preview');
    for(let area=0;area<3;area++){
      assert(stage===area&&campaign().stages[stage].fog,'Correct Balbina stage and fog');
      update(.035);assert(active&&enemies.length===0,'Empty preview does not auto-complete or spawn placeholder enemies');
      drawSceneFog(ctx,W,H,1000,campaign().stages[stage].fog,false);
      exitRight();
    }
    assert(!active&&!mapScreen.hidden&&round===3,'Leaving final preview returns to maps, without fake victory');
    selectMap(0);click('mapPlay');assert(enemies.length>0&&!campaign().previewOnly,'Switching back restores normal combat');
    active=false;showMapSelection();
    // Screenshots can select stages without shipping debug controls in the game.
    const toolbar=document.createElement('div');toolbar.id='testPreviews';Object.assign(toolbar.style,{position:'fixed',top:'0',left:'0',zIndex:99});
    for(const [index,name] of ['Portaria','Produção','Chefia'].entries()){
      const button=document.createElement('button');button.textContent='Prévia '+name;
      button.onclick=()=>{active=false;titleScreen.hidden=true;selectMap(1);start();round=index+1;stage=index;scene.src=campaign().stages[index].background;spawnWave();player.x=W*.25;enemies.forEach((e,i)=>{e.x=W*(.55+i*.10);e.y=H*.88;});active=false;updateHud();};toolbar.append(button);
    }
    const menu=document.createElement('button');menu.textContent='Prévia mapas';menu.onclick=()=>{active=false;showMapSelection();};toolbar.append(menu);document.body.append(toolbar);
    showMapSelection();report.textContent='PASS: '+checks+' verificações — assets, menus, progressão, combate, morte, retry e ambas as vitórias.';
  }catch(error){report.style.color='#ff4f82';report.textContent='FAIL: '+error.message;console.error(error);}
});
