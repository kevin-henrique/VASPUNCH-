/* Standard Gamepad API mapping (Xbox / PlayStation). No keyboard state is mutated. */
function createGamepadInput({getPads=()=>navigator.getGamepads?.()||[],isFocused=()=>!document.hidden&&document.hasFocus(),onAction=()=>{},onStatus=()=>{}}={}) {
  let padKey=null,previous={},scope=null,ready=false,repeatAt=0,lastDirection=0,status='';
  const setStatus=value=>{if(value!==status){status=value;onStatus(value);}};
  const down=(pad,index)=>!!pad.buttons?.[index]?.pressed||pad.buttons?.[index]?.value>.5;
  function poll(mode,time=0){
    let pads=[];try{pads=Array.from(getPads()||[]).filter(p=>p&&p.connected!==false);}catch{}
    const pad=pads.find(p=>p.mapping==='standard');
    if(!pad||!isFocused()){
      ready=false;previous={};padKey=null;lastDirection=0;
      setStatus(!isFocused()?'Controle pausado: volte ao jogo':pads.length?'Controle sem mapeamento padrão':'Controle: conecte e aperte um botão');
      return {};
    }
    setStatus('Controle conectado · A/✕ soco · X/□ azul · Y/△ único');
    const key=pad.index+':'+pad.id;
    const pressed={a:down(pad,0),b:down(pad,1),x:down(pad,2),y:down(pad,3),lb:down(pad,4),rb:down(pad,5),start:down(pad,9)};
    const left=down(pad,14)||(pad.axes?.[0]||0)<-.25,right=down(pad,15)||(pad.axes?.[0]||0)>.25;
    const up=down(pad,12)||(pad.axes?.[1]||0)<-.25,downward=down(pad,13)||(pad.axes?.[1]||0)>.25;
    if(!ready||padKey!==key){previous=pressed;scope=mode;padKey=key;ready=true;lastDirection=0;return {};}
    const edge=name=>pressed[name]&&!previous[name];
    const changed=mode!==scope;scope=mode;
    let result={};
    if(mode==='game'){
      result={arrowleft:left,arrowright:right,arrowup:up,arrowdown:downward,
        z:!changed&&edge('a'),x:!changed&&edge('x'),c:!changed&&edge('y')};
    }else if(!changed){
      if(edge('b'))onAction('back');
      else if(edge('a')||edge('start'))onAction('confirm');
      else if(mode==='roster'||mode==='maps'){
        const direction=Number(right)-Number(left);
        if(direction&&(direction!==lastDirection||time>=repeatAt)){onAction(direction<0?'previous':'next');repeatAt=time+(direction!==lastDirection?380:140);}
        lastDirection=direction;
        if(mode==='roster'&&edge('lb'))onAction('costumePrevious');
        if(mode==='roster'&&edge('rb'))onAction('costumeNext');
      }
    }
    previous=pressed;return result;
  }
  return {poll};
}
