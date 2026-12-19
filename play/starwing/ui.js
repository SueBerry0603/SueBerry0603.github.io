'use strict';
const KEY='sueberry.trial.starwing.v1', native=window.chrome?.webview;
const num=n=>n.toLocaleString('en-US');
const short=n=>n>=1e6?(n/1e6).toFixed(2)+'M':num(n);
const detail=i=>GEAR[i.kind],cost=n=>ico('coin')+short(n),gems=n=>ico('gem')+num(n);
const percent=k=>['crit','rate'].includes(k)?'%':'';
const attr=(k,n)=>ATTR[k]+' +'+n+percent(k);
const adj=i=>i.affix<0?'':AFFIX[i.affix][0]+' · ';
let page=0,drag=null,modal='',selected=0,unloading=false,pip=null,soundCtx,toastTimer,noticeTimer;
let s,flight,bagSignature='',lastZone=-1,alertText='',isMini=false,offline,hangar=false;
const compact=()=>isMini&&!hangar&&!pip;
const clock=sec=>Math.floor(sec/60)+':'+String(Math.floor(sec%60)).padStart(2,'0');
function validate(data){
  if(!data||data.v!==1||!Array.isArray(data.items)||data.items.length>108||!Array.isArray(data.tech)||data.tech.length!==6)return false;
  for(const [k,v] of Object.entries(newGame())){
    if(typeof v!==typeof data[k])return false;
    if(typeof v==='number'&&(!Number.isSafeInteger(data[k])||data[k]<(k==='filter'?-1:0)))return false;
  }
  if(!data.best||!data.stage||data.stage>data.best||data.stage>500||data.best>500||!data.rank||!data.lv||data.rank>1e6||data.lv>1e6||data.xp>=xpNeed(data.rank)||!BOARDS[data.board]||![1,2,3].includes(data.speed)||data.filter>2)return false;
  if(!data.tech.every(n=>Number.isInteger(n)&&n>=0&&n<=10))return false;
  if(!data.items.every(i=>i&&['id','q','kind','x','y','lv','affix'].every(k=>Number.isSafeInteger(i[k]))&&
    i.id>0&&i.id<data.uid&&i.q>=0&&i.q<5&&GEAR[i.kind]&&i.lv>0&&i.lv<1e6&&i.affix>=-1&&i.affix<5&&typeof i.rot==='boolean'&&typeof i.lock==='boolean'))return false;
  const tmp=new Flight(structuredClone(data));
  return tmp.bag.length<=CAP&&new Set(data.items.map(i=>i.id)).size===data.items.length&&tmp.mounted.every(i=>tmp.fits(i,i.x,i.y));
}
try{const data=JSON.parse(localStorage.getItem(KEY));if(validate(data))s=data}catch{}
s=s||newGame();
flight=new Flight(s,eventFX);
const absence=(Date.now()-s.stamp)/1000;
if(absence>45)offline=flight.away(absence);
function save(){
  if(unloading)return;
  flight.checkpoint();
  s.stamp=Date.now();
  try{localStorage.setItem(KEY,JSON.stringify(s))}catch{toast('无法保存，请在设置中导出存档')}
}
function toast(str){
  if(compact()){notice(str);return}
  $('toast').textContent=str;clearTimeout(toastTimer);
  toastTimer=setTimeout(()=>$('toast').textContent='',2000);
}
function notice(str){
  alertText=str;clearTimeout(noticeTimer);noticeTimer=setTimeout(()=>alertText='',1500);
}
function beep(hz,type='square',time=.06,vol=.032,end=0){
  if(!s.sound||!soundCtx||soundCtx.state!=='running'||document.hidden)return;
  const t=soundCtx.currentTime,osc=soundCtx.createOscillator(),gain=soundCtx.createGain();
  osc.type=type;osc.frequency.setValueAtTime(hz,t);
  if(end)osc.frequency.exponentialRampToValueAtTime(end,t+time);
  gain.gain.setValueAtTime(vol,t);gain.gain.exponentialRampToValueAtTime(.0001,t+time);
  osc.connect(gain).connect(soundCtx.destination);osc.start();osc.stop(t+time);
}
function activateAudio(){
  if(!s.sound)return;
  try{soundCtx=soundCtx||new AudioContext();if(soundCtx.state==='suspended')soundCtx.resume()}catch{}
}
function eventFX(type,v){
  switch(type){
    case 'fire':if(v.kind==='main')beep(690,'triangle',.095,.027,100);break;
    case 'hit':if(s.numbers)particle(v.e,String(v.dmg)+(v.crit?'!':''),v.crit?'#ffdf4d':'#fff9d8',v.crit?29:21,choose(28)-14);break;
    case 'damage':if(s.numbers)particle(flight.hero,'−'+v,'#ff7f89',18,-15);break;
    case 'kill':
      explode(v.e,v.e.type===3);beep(132,'sawtooth',.16,.027,23);
      if(s.numbers)particle({...v.e,y:v.e.y+.15},'+'+v.gold,'#ffd444',19,32);break;
    case 'rank':notice('驾驶员晋升 Lv.'+v+'   星晶 +2');break;
    case 'down':explode(flight.hero,true);break;
    case 'drop':{
      if(isMini)break;
      const el=document.createElement('div');
      el.innerHTML=gearArt(v)+'获得 <span style="color:'+Q[v.q]+'">'+detail(v)[0]+'</span>';
      $('loot').append(el);drawIcons(el);
      if($('loot').children.length>2)$('loot').firstChild.remove();
      setTimeout(()=>el.remove(),4250);beep(980,'sine',.32,.065,1650);break;
    }
    case 'leg':notice(LEGS[v][0]+' · '+LEGS[v][1]);break;
    case 'boss':notice('旗舰抵达 · '+BOSSES[sector(s.stage)]);break;
    case 'support':if(flight.bossAge<13)notice('友军抵达 · 联合攻击');break;
    case 'clear':
      if(v.victory){
        notice('远征完成 · 288 关全部收复');
        if(!isMini&&!modal)openPopup('complete','远征完成','<p>黎明核心已收复。24 个星区的 288 关均已完成。舰队会继续巡航，你也可以从航线图重返任意星区。</p>'+button('close','继续巡航','gold wide'));
      }else notice(stageName(v.stage)+'  通关  ·  星晶 +'+v.gems);
      save();break;
  }
}
function textAt(id,value){const e=$(id);value=String(value);if(e.textContent!==value)e.textContent=value}
function htmlAt(id,value){const e=$(id);if(e._html!==value){e.innerHTML=value;e._html=value}}
function meter(){
  const f=flight,a=f.stats,zone=sector(s.stage);
  const boss=f.enemies.find(e=>e.type===3);
  $('boss').hidden=!boss;
  if(boss){textAt('bossName','旗舰 · '+BOSSES[zone]);$('bossLife').style.width=(boss.hp/boss.life*100)+'%'}
  const steps=f.route.legs.length,eta=f.inFinale?'旗舰战':clock(f.remaining);
  textAt('stage',stageName(s.stage));textAt('sector',SECTORS[zone]);
  textAt('wave',f.inFinale?'旗舰战':'航段 '+f.wave+'/'+steps);
  const legName=f.inFinale?(f.bossAge>=12?'友军支援中':'消灭旗舰编队'):LEGS[f.leg][0]+' · '+eta;
  textAt('objective',(!isMini&&innerWidth>800?f.route.name+' / ':'')+legName);
  $('objective').title=f.inFinale?'击败旗舰后进入下一关':LEGS[f.leg][1]+'，距旗舰抵达 '+eta;
  if(pip)textAt('pipStatus','画中画作战中　'+stageName(s.stage)+' '+SECTORS[zone]+' · '+eta);
  if(zone!==lastZone){$('orbit').style.filter='hue-rotate('+f.route.hue+'deg)';lastZone=zone}
  htmlAt('ticks',Array.from({length:steps},(_,j)=>'<i class="'+(j<f.wave?'on':'')+'"></i>').join(''));
  $('progress').firstElementChild.style.width=(100*f.distance/f.route.length)+'%';
  textAt('speed',s.speed+'x');
  htmlAt('pause',ico(s.paused?'play':'pause'));$('pause').title=s.paused?'继续战斗':'暂停战斗';
  htmlAt('auto','<i>'+(s.auto?ico('check'):'')+'</i>自动推进');$('auto').classList.toggle('on',s.auto);
  textAt('hp',Math.ceil(f.hp)+' / '+a.hp);$('health').style.width=(f.hp/a.hp*100)+'%';
  textAt('exp',s.xp+' / '+xpNeed(s.rank));$('xp').style.width=100*s.xp/xpNeed(s.rank)+'%';
  textAt('rank','Lv.'+s.rank);
  $('notice').classList.toggle('reward',!s.paused&&!f.down);
  textAt('notice',s.paused?'战斗已暂停':f.down?'战机维修中  '+Math.ceil(f.wait)+'s':alertText);
}
function hud(){
  meter();if(compact())return;
  const f=flight,a=f.stats;
  htmlAt('sound',ico(s.sound?'sound':'mute'));$('sound').title=s.sound?'静音':'开启音效';
  Object.entries({gold:short(s.gold),gems:short(s.gems),power:short(a.power),lv:'Lv.'+s.lv,atk:a.atk,life:a.hp,rate:a.hz+'/秒',crit:a.crit+'%',cost:short(levelCost(s.lv))}).forEach(([k,v])=>textAt(k,v));
  const [cols,rows]=f.board,occupied=f.mounted.reduce((n,i)=>n+detail(i)[1]*detail(i)[2],0);
  textAt('used',occupied+' / '+cols*rows);textAt('qty',f.bag.length+' / '+CAP);
  const sig=f.bag.map(i=>i.id).join(',');
  if(sig!==bagSignature&&!drag)renderBag();
}
function getLayout(id,cols,rows,gap){
  const wrap=$(id+'Wrap'),cs=getComputedStyle(wrap);
  const width=wrap.clientWidth-2*parseFloat(cs.paddingLeft),height=wrap.clientHeight-parseFloat(cs.paddingTop);
  const box=$(id),w=Math.floor((width+gap)/cols),h=Math.floor((height+gap)/rows);
  const stepX=Math.max(1,Math.min(w,Math.floor(h*1.13))),stepY=Math.max(1,Math.min(h,Math.floor(w*1.10)));
  Object.assign(box.style,{gap:gap+'px',gridTemplateColumns:'repeat('+cols+','+(stepX-gap)+'px)',gridTemplateRows:'repeat('+rows+','+(stepY-gap)+'px)'});
  return {stepX,stepY,gap};
}
let boardGeo;
function bounds(item,x,y,g,r=item.rot){
  const [w,h]=sizeOf(item,r);
  return 'left:'+x*g.stepX+'px;top:'+y*g.stepY+'px;width:'+(w*g.stepX-g.gap)+'px;height:'+(h*g.stepY-g.gap)+'px;';
}
function itemHTML(i,style){
  return '<button class="item" data-id="'+i.id+'" aria-label="'+detail(i)[0]+' '+RARITY[i.q]+'" style="--q:'+Q[i.q]+';'+style+'">'+gearArt(i)+'<b>Lv.'+i.lv+'</b>'+(i.lock?'<i class="lock">'+ico('lock')+'</i>':'')+'</button>';
}
function renderBoard(){
  const [cols,rows]=flight.board;
  boardGeo=getLayout('board',cols,rows,5);
  $('board').innerHTML='<div class="cell"></div>'.repeat(cols*rows)+flight.mounted.map(i=>itemHTML(i,bounds(i,i.x,i.y,boardGeo))).join('');
  drawIcons($('board'));
}
function renderBag(){
  const bag=flight.bag;
  bagSignature=bag.map(i=>i.id).join(',');
  getLayout('bag',5,4,6);textAt('page',(page+1)+' / 3');
  $('bag').innerHTML=Array.from({length:20},(_,j)=>{
    const i=bag[page*20+j];
    return '<div class="cell">'+(i?itemHTML(i,'inset:-2px;width:auto;height:auto'):'')+'</div>';
  }).join('');
  drawIcons($('bag'));
}
function layout(){
  if(compact())return;
  renderBoard();renderBag();hud();
}
function update(){flight.refresh();layout();save()}
new ResizeObserver(()=>{if(!drag)layout()}).observe($('dock'));
function button(id,name,cl='flat',disabled=false){return '<button class="'+cl+'" data-act="'+id+'"'+(disabled?' disabled':'')+'>'+name+'</button>'}
function row(left,right){return '<div class="row"><div>'+left+'</div>'+right+'</div>'}
function openPopup(id,title,body){
  $('hover').hidden=true;modal=id;
  $('toast').textContent='';
  $('popup').innerHTML='<h2>'+title+button('close','×','right')+'</h2><div class="content">'+body+'</div>';
  $('shade').hidden=false;drawIcons($('popup'));
}
function closePopup(){modal='';flight.held=null;$('shade').hidden=true}
function summary(i){
  const spec=detail(i),a=spec[3],b=i.affix;
  const special={burst:'每 3 秒发射一枚追踪弹',drone:'僚机每秒攻击 2 次',beam:'每 6 秒对全体敌机造成伤害'};
  return '<div style="color:'+Q[i.q]+'">'+adj(i)+spec[0]+'　Lv.'+i.lv+'</div><div class="sub">'+RARITY[i.q]+'　占用 '+sizeOf(i).join(' × ')+' 格</div><div class="cyan">'+attr(a,bonus(i))+'</div>'+(b>=0?'<div class="good">'+attr(AFFIX[b][1],subBonus(i))+'</div>':'')+(special[a]?'<small>'+special[a]+'</small>':'');
}
function itemPopup(i){
  if(!i)return closePopup();
  selected=i.id;flight.held=selected;const inside=i.x>=0;
  const count=flight.materials(i).length;
  openPopup('item',inside?'已装配':'仓库装备',
    '<div class="row"><div class="socket" style="--q:'+Q[i.q]+'">'+gearArt(i)+'</div><div class="detail">'+summary(i)+'</div></div><hr>'+
    row('强化至 Lv.'+(i.lv+1)+'<small>'+attr(detail(i)[3],bonus({...i,lv:i.lv+1}))+'</small>',button('forge','强化 '+cost(forgeCost(i))))+
    (i.affix>=0?row('随机更换副词条',button('roll','重铸 '+gems(3))):'')+
    (i.q<4?row('合成'+RARITY[i.q+1]+'品质<small>仓库同款同品质 · 未锁定</small>',button('fusion','合成 '+count+'/2','flat',count<2)):'')+
    '<hr><div class="row">'+button('lock',i.lock?'解除锁定':'锁定')+(sizeOf(i)[0]!==sizeOf(i)[1]?button('rotate','旋转'):'')+(!inside?button('sell','回收 '+cost(valueOfItem(i)),'flat danger',i.lock):'')+'</div>'+
    button('mount',inside?'卸回仓库':'装配至空位','gold wide'));
}
function fusionPopup(i){
  const parts=flight.materials(i);
  if(parts.length<2)return itemPopup(i);
  const next={...i,q:i.q+1,lv:Math.max(i.lv,...parts.map(p=>p.lv))};
  const names=parts.map(p=>'<span style="color:'+Q[p.q]+'">'+adj(p)+detail(p)[0]+' Lv.'+p.lv+'</span>').join('<br>');
  openPopup('fusion','确认合成','<p>将消耗仓库中的以下两件装备</p>'+names+
    '<hr><p>所选装备升至三件中的最高等级，保留已有副词条和装配位置。合成后无法撤销。</p>'+
    '<div style="color:'+Q[next.q]+'">'+RARITY[next.q]+' · '+detail(i)[0]+' Lv.'+next.lv+'</div>'+
    '<p>'+attr(detail(i)[3],bonus(i))+' → +'+bonus(next)+percent(detail(i)[3])+'</p>'+
    '<div class="row">'+button('backItem','返回')+button('fuse','确认合成','gold')+'</div>');
  $('popup').querySelector('[data-act="fuse"]')._ids=parts.map(p=>p.id);
}
function techPopup(){
  openPopup('tech','战机科技',row('剩余星晶','<span class="cyan">'+s.gems+'</span>')+'<hr>'+
    TECH.map(([name,info,k],j)=>'<div class="row"><div class="socket" style="width:44px;height:44px;--q:#416389">'+gearArt({kind:k})+'</div><div class="detail">'+name+' <span class="em">Lv.'+s.tech[j]+'</span><small>每级 '+info+'</small></div>'+button('research-'+j,s.tech[j]===10?'已满级':gems(techCost(s.tech[j])),'flat',s.tech[j]===10)+'</div>').join(''));
}
function report(){
  const a=flight.stats;
  openPopup('report','远征战报',[
    ['战役进度',(s.completed?'远征完成　'+STAGES:s.best-1)+' / '+STAGES],['最高航线',stageName(s.best)+'　'+SECTORS[sector(s.best)]],['累计击落',num(s.kills)],['战胜旗舰',num(s.bosses)],['战斗星币',num(s.earn)],['获得装备',num(s.dropCount)],['回收装备',num(s.recycled)],['预计每秒伤害',num(Math.round(a.dps))],['每秒修复',a.regen],['僚机 / 飞弹 / 光束',[a.drone,a.burst,a.beam].join(' / ')]
  ].map(([k,v])=>row(k,'<span class="cyan">'+v+'</span>')).join('')+'<p>每次击落都会获得驾驶经验。驾驶员升级自动提升攻击和耐久，补满机体并奖励 2 星晶。</p>');
}
function mapPopup(z=sector(s.stage)){
  z=clamp(z,0,CHAPTERS.length-1);
  const first=z*PER_CHAPTER+1,done=s.completed?STAGES:s.best-1;
  const chapter=CHAPTERS[z];
  const rows=Array.from({length:PER_CHAPTER},(_,j)=>{
    const n=first+j,r=routeOf(n),current=n===s.stage;
    const eta=clock(Math.ceil(travelSeconds(r,s.speed)));
    return button('stage-'+n,'<small>'+stageName(n)+'</small><span>'+r.name+'</span><b>'+
      (current?'当前':n<=done?'已通关':n>s.best?'未解锁':eta)+'</b>','flat lane'+(current?' active':''),n>s.best);
  }).join('');
  openPopup('map','远征航线　'+done+' / '+STAGES,
    '<div class="row">'+button('zone-'+(z-1),ico('left'),'flat',!z)+
    '<span class="em">'+(z+1)+' / '+CHAPTERS.length+'　'+chapter[0]+'</span>'+
    button('zone-'+(z+1),ico('right'),'flat',z===CHAPTERS.length-1)+'</div>'+
    '<p>'+chapter[4]+'　·　旗舰「'+chapter[1]+'」</p><div class="lanes">'+rows+'</div>'+
    '<p>当前任务「'+flight.route.name+'」，'+(flight.inFinale?'正在迎战旗舰':'距旗舰抵达 '+clock(flight.remaining))+'。切换关卡会重新起飞，选择当前关保留进度。</p>'+
    button('frontier',s.stage===s.best?'返回作战':'前往最远航线 '+stageName(s.best),'gold wide'));
}
function expandPopup(){
  const [x,y,c]=flight.board,next=BOARDS[s.board+1];
  openPopup('expand','矩阵扩容',row('当前矩阵',x+' × '+y+'　共 '+x*y+' 格')+(next?
    row('升级后','<span class="good">'+next[0]+' × '+next[1]+'　共 '+next[0]*next[1]+' 格</span>')+
    '<p>已有装备将保留在原位。击败旗舰和提升驾驶员等级可以获得星晶。</p>'+row('持有 '+s.gems+' 星晶',button('buyBoard','扩容 '+gems(c),'gold')):'<p>矩阵已达到最大尺寸。</p>'));
}
function scrapPopup(limit=1){
  const list=flight.bag.filter(i=>i.q<=limit&&!i.lock);
  const batch=RARITY.slice(0,4).map((n,k)=>'<option value="'+k+'" '+(limit===k?'selected':'')+'>'+n+(k?'及以下':'')+'</option>').join('');
  const options=['关闭','仅普通','普通和精良','稀有及以下'].map((n,k)=>'<option value="'+(k-1)+'" '+(s.filter===k-1?'selected':'')+'>'+n+'</option>').join('');
  openPopup('scrap','装备回收',row('自动回收新掉落','<select id="filter" aria-label="自动回收品质">'+options+'</select>')+
    '<p>仓库满时，优先回收更低品质且等级不高于新装备的库存。已锁定、史诗和传说库存会保留。没有可替换的库存时，新掉落会转化为星币。</p><hr>'+
    row('本次批量回收','<select id="batch" aria-label="批量回收品质">'+batch+'</select>')+
    '<p>仅回收仓库内符合条件的未锁定装备。已装配的装备不受影响。</p>'+
    row('共 '+list.length+' 件',button('scrapAll','回收 '+cost(list.reduce((n,i)=>n+valueOfItem(i),0)),'gold',!list.length)));
  const ids=list.map(i=>i.id);
  $('popup').querySelector('[data-act="scrapAll"]')._ids=ids;
}
function settings(){
  const toggle=(k,label)=>row(label,button('toggle-'+k,s[k]?'开启':'关闭',s[k]?'flat active':'flat'));
  openPopup('settings','设置与帮助',toggle('sound','游戏音效')+toggle('numbers','伤害数字')+toggle('flash','命中闪光')+toggle('auto','自动推进')+'<hr>'+
    '<div class="row">'+button('help','玩法说明')+button('backup','导出存档')+button('import','导入存档')+'</div><p>自动保存至本机，离线巡航最多结算 8 小时。暂停战斗时不产生收益。网页和桌面版可用存档文件互通。</p>');
}
function help(){
  openPopup('help','飞行手册','<p>24 个星区共 288 关，每关 2 至 5 分钟。旗舰首通额外奖励 6 星晶，星区决战奖励 18 星晶。维修保留航程，旗舰战超过 12 秒会获得友军支援。</p>'+
  '<p>倍速加快战斗和掉落。航速最多提高 50%，接敌航程至少 132 秒。离线最多推进 8 小时，关闭自动推进可重复挑战。</p>'+
  '<p>同款装备直接拖到原件上，金色表示可替换，旧件回到原仓位。绿色表示可以装入空位，红色表示冲突。拖动时按 R 旋转。快速装配只填补空位。</p>'+
  '<p>驾驶员随击落获取经验。星币用于升级白隼和强化部件，星晶用于解锁科技和扩容矩阵。暴击伤害为两倍，暴击率上限 85%，射速上限 8.8 次/秒。</p>'+
  '<p>点击左上角航线可返回已解锁的关卡。空格暂停，Esc 关闭弹窗。桌面版的战斗条始终置顶，浏览器模式需要支持文档画中画。</p>'+button('settings','返回设置','flat wide'));
}
function offlinePopup(v){
  openPopup('offline',v.finished?'远征完成':'离线巡航结束','<p>离线期间通过 '+v.cleared+' 个新关卡，当前航线 '+stageName(s.stage)+' '+SECTORS[sector(s.stage)]+'。</p>'+
    row('巡航时长',Math.floor(v.t/3600)+' 时 '+Math.floor(v.t%3600/60)+' 分 '+v.t%60+' 秒')+
    row('击落敌机',num(v.kills))+row('星币','<span class="em">+'+num(v.gold)+'</span>')+row('星晶','<span class="cyan">+'+v.gems+'</span>')+
    row('装备掉落 / 回收',v.count+' / '+v.scrap)+'<hr>'+button('close','继续远征','gold wide'));
}
function backup(){
  save();const blob=new Blob([JSON.stringify(s)],{type:'application/json'});
  const a=document.createElement('a');a.download='星翼远征-'+Date.now()+'.json';a.href=URL.createObjectURL(blob);a.click();
  setTimeout(()=>URL.revokeObjectURL(a.href),5000);
}
let pendingSave;
function loadBackup(){
  const file=document.createElement('input');file.type='file';file.accept='.json';
  file.onchange=async()=>{
    try{
      const f=file.files[0];if(f.size>200000)throw Error();
      const loaded=JSON.parse(await f.text());if(!validate(loaded))throw Error();
      pendingSave=loaded;
      openPopup('import','替换当前进度','<p>此操作会覆盖本机当前存档。导入的战机为 Lv.'+loaded.lv+'，最高航线 '+stageName(loaded.best)+'。</p>'+button('confirmImport','确认导入','gold wide'));
    }catch{toast('无法读取该存档')}
  };file.click();
}

function setHangar(value){
  hangar=value;
  document.body.classList.toggle('hangar',value);
  textAt('hangarLabel',value?'收起':'机库');
  if(native)native.postMessage(value?'hangar':'dock');
  if(value)layout();
}
function setMini(value){
  isMini=value;hangar=false;
  document.body.classList.remove('hangar');
  document.body.classList.toggle('mini',value);
  textAt('hangarLabel','机库');
  if(!value)layout();
  if(native)native.postMessage(value?'dock':'expand');
}
function returnToMain(){
  if(pip)pip.close();else setMini(false);
}
async function mini(){
  if(pip){returnToMain();return}
  if(window !== window.top){setMini(true);return}
  if(native||!window.documentPictureInPicture){setMini(true);return}
  try{
    const target=await window.documentPictureInPicture.requestWindow({width:Math.min(screen.availWidth,1120),height:154});
    pip=target;const doc=target.document;
    const link=doc.createElement('link');link.rel='stylesheet';link.href=new URL('style.css',location.href).href;
    doc.head.append(link);doc.body.className='mini popout';
    const sky=$('sky');
    target.addEventListener('pagehide',()=>{
      $('app').insertBefore(sky,$('dock'));pip=null;
      $('pipBanner').hidden=true;
      document.body.classList.remove('piphost');
      document.querySelector('[data-act="mini"] span').textContent='桌面模式';
      setMini(false);restartLoop();
    },{once:true});
    doc.body.append(sky);isMini=true;
    document.body.classList.add('piphost');
    $('pipBanner').hidden=false;
    document.querySelector('[data-act="mini"] span').textContent='收回战场';
    doc.body.addEventListener('click',clicked);
    doc.addEventListener('keydown',e=>{
      if(e.key==='Escape')returnToMain();
      if(e.code==='Space'&&!e.target.closest('button')){e.preventDefault();$('pause').click()}
    });
    restartLoop();layout();
  }catch{
    if(pip)pip.close();
    setMini(true);notice('已切换页内战场，置顶可使用桌面版');
  }
}
function quick(){
  const list=flight.bag.sort((a,b)=>b.q-a.q||b.lv-a.lv);
  const before=flight.stats.power;
  let n=0;for(const item of list)if(flight.fitFirst(item))n++;
  update();toast(n?'已装配 '+n+' 件　战力 +'+(flight.stats.power-before):'没有合适的空位');
}
function clicked(e){
  const el=e.target.closest('button');
  if(!el||el.disabled||e.target.closest('.dragging'))return;
  activateAudio();beep(670,'sine',.055,.055);
  if(el.dataset.id){
    const item=flight.item(+el.dataset.id);if(item)itemPopup(item);
    return;
  }
  const [act,arg]=String(el.dataset.act).split('-'),i=flight.item(selected);
  if(modal&&!el.closest('#popup')&&el.ownerDocument===document)return;
  switch(act){
    case 'close':closePopup();break;
    case 'report':report();break;
    case 'map':
      if(pip){returnToMain();window.focus()}
      else if(compact())setHangar(true);
      mapPopup();break;
    case 'zone':mapPopup(+arg);break;
    case 'frontier':case 'stage':{
      const n=act==='frontier'?s.best:+arg;
      if(n!==s.stage){flight.start(n);fx.length=0;drawFlight(flight,0)}
      closePopup();break;
    }
    case 'settings':settings();break;
    case 'help':help();break;
    case 'toggle':
      if(!['auto','sound','flash','numbers'].includes(arg))break;
      s[arg]=!s[arg];activateAudio();settings();break;
    case 'auto':s.auto=!s.auto;toast(s.auto?'通关后前往下一航线':'将循环挑战当前关卡');break;
    case 'sound':s.sound=!s.sound;activateAudio();beep(970,'triangle',.16,.12);break;
    case 'speed':s.speed=s.speed%3+1;notice('战斗 '+s.speed+'x　航速 '+(flight.route.length/travelSeconds(flight.route,s.speed)).toFixed(2)+'x');break;
    case 'pause':s.paused=!s.paused;break;
    case 'minimize':case 'exit':native?.postMessage(act);break;
    case 'mini':mini();break;
    case 'hangar':
      if(pip){returnToMain();window.focus()}else setHangar(!hangar);
      break;
    case 'return':case 'restore':returnToMain();break;
    case 'backup':backup();break;
    case 'import':loadBackup();break;
    case 'confirmImport':
      if(!pendingSave)break;
      s=pendingSave;pendingSave=null;flight=new Flight(s,eventFX);fx.length=0;page=0;
      closePopup();update();toast('存档已导入');break;
    case 'tech':techPopup();break;
    case 'research':
      if(flight.research(+arg)){techPopup();toast(TECH[+arg][0]+' 已升级')}
      else toast('星晶不足');break;
    case 'upgrade':
      if(flight.upgrade()){beep(400,'triangle',.4,.14,1260);toast('白隼升级至 Lv.'+s.lv)}
      else toast('星币不足，继续击落敌机获取星币');break;
    case 'expand':expandPopup();break;
    case 'buyBoard':
      if(flight.expand()){closePopup();layout();toast('矩阵已扩容至 '+flight.board.slice(0,2).join(' × '))}
      else toast('星晶不足');break;
    case 'quick':quick();break;
    case 'sort':
      s.items.sort((a,b)=>b.q-a.q||b.lv-a.lv||a.kind-b.kind);page=0;renderBag();toast('已按品质和等级整理');break;
    case 'next':case 'prev':page=(page+(act==='next'?1:2))%3;renderBag();break;
    case 'scrap':scrapPopup();break;
    case 'scrapAll':case 'sell':{
      if(act==='sell'&&i&&i.q>=3&&modal==='item'){
        openPopup('sell','确认回收','<p>回收后无法找回 '+RARITY[i.q]+' 装备「'+detail(i)[0]+'」。</p>'+button('sell','确认回收 '+cost(valueOfItem(i)),'gold wide'));break;
      }
      if(act==='scrapAll'&&modal==='scrap'&&el._ids.some(id=>flight.item(id)?.q>=2)){
        const ids=el._ids;
        openPopup('confirmScrap','确认批量回收','<p>选中的 '+ids.length+' 件装备中含有稀有或史诗装备。回收后无法找回。</p>'+
          button('scrapAll','确认回收','gold wide'));
        $('popup').querySelector('[data-act="scrapAll"]')._ids=ids;break;
      }
      const sum=flight.scrap(act==='sell'?[i]:el._ids.map(n=>flight.item(n)));
      toast('已回收　星币 +'+num(sum));closePopup();update();break;
    }
    case 'fusion':fusionPopup(i);break;
    case 'backItem':itemPopup(i);break;
    case 'fuse':{
      const done=flight.fuse(i,el._ids);
      update();itemPopup(i);toast(done?'合成成功 · '+RARITY[i.q]+'品质':'仓库已变化，请重新选择');break;
    }
    case 'lock':case 'forge':case 'roll':case 'rotate':case 'mount':{
      if(!i){closePopup();toast('该装备已自动回收');break}
      if(act==='mount'){
        const mounted=i.x>=0;
        if(!(mounted?flight.move(i,-1,-1):flight.fitFirst(i))){toast(mounted?'仓库已满，请先回收装备':'放不下，请调整矩阵或扩容');break}
        if(mounted)page=Math.floor(flight.bag.indexOf(i)/20);
        closePopup();toast(mounted?'已卸下 '+detail(i)[0]:'已装配 '+detail(i)[0]);
      }else{
        if(act==='forge'){
          if(s.gold<forgeCost(i)){toast('星币不足');break}
          s.gold-=forgeCost(i);i.lv++;beep(450,'triangle',.25,.1,950);
        }else if(act==='roll'){
          if(s.gems<3){toast('星晶不足');break}
          s.gems-=3;i.affix=(i.affix+1+choose(4))%5;
        }else if(act==='rotate'){
          if(i.x<0)i.rot=!i.rot;
          else if(!flight.move(i,i.x,i.y,!i.rot)){toast('旋转后空间不足，可在拖动时按 R');break}
        }else i.lock=!i.lock;
        itemPopup(i);
      }
      update();break;
    }
  }
  save();hud();
}
document.addEventListener('click',clicked);
$('shade').addEventListener('click',e=>{if(e.target===$('shade'))closePopup()});
document.addEventListener('change',e=>{if(e.target.id==='filter'){s.filter=Number(e.target.value);save();toast('已更新自动回收规则')}});
document.addEventListener('change',e=>{if(e.target.id==='batch')scrapPopup(Number(e.target.value))});
let skipClick=false;
document.addEventListener('click',e=>{if(skipClick){e.stopImmediatePropagation();e.preventDefault();skipClick=false}},true);
function preview(x,y){
  const d=drag;d.px=x;d.py=y;
  const g=boardGeo,rect=$('board').getBoundingClientRect(),[w,h]=sizeOf(d.item,d.rot);
  const left=x-(w*g.stepX-g.gap)/2,top=y-(h*g.stepY-g.gap)/2;
  d.x=Math.round((left-rect.left)/g.stepX);d.y=Math.round((top-rect.top)/g.stepY);
  const onBoard=x>=rect.left-5&&x<rect.right+5&&y>=rect.top-5&&y<rect.bottom+5;
  if(onBoard){d.x=clamp(d.x,0,flight.board[0]-w);d.y=clamp(d.y,0,flight.board[1]-h)}
  // Hit-test the actual pointer so a rotated replacement snaps to either end of a long item.
  d.target=onBoard&&flight.mounted.find(i=>{
    if(i===d.item||i.kind!==d.item.kind)return false;
    const [u,v]=sizeOf(i),dx=x-rect.left-i.x*g.stepX,dy=y-rect.top-i.y*g.stepY;
    return dx>=0&&dx<u*g.stepX-g.gap&&dy>=0&&dy<v*g.stepY-g.gap;
  });
  d.ok=onBoard&&(!!d.target||flight.fits(d.item,d.x,d.y,d.rot));
  const b=$('bagWrap').getBoundingClientRect();
  d.bag=x>=b.left&&x<=b.right&&y>=b.top&&y<=b.bottom&&d.item.x>=0;
  document.querySelector('.cargo').classList.toggle('target',d.bag);
  d.highlight.hidden=!onBoard;d.highlight.className='preview'+(d.target?' swap':d.ok?'':' no');
  d.highlight.style.cssText=d.target?bounds(d.target,d.target.x,d.target.y,g):bounds(d.item,d.x,d.y,g,d.rot);
  d.highlight.textContent=d.target?(d.item.x<0?'替换':'互换'):'';
  const ghost=$('ghost');ghost.style.left=left+'px';ghost.style.top=top+'px';
  if(ghost.hidden||d.rebuild){
    ghost.hidden=false;ghost.innerHTML=itemHTML({...d.item,rot:d.rot},bounds(d.item,0,0,g,d.rot));
    drawIcons(ghost);d.rebuild=false;
  }
}
function endDrag(apply){
  if(!drag)return;
  const d=drag;drag=null;flight.held=null;
  if(!d.active)return;
  d.highlight.remove();d.el.classList.remove('dragging');$('ghost').hidden=true;$('ghost').replaceChildren();
  document.querySelector('.cargo').classList.remove('target');
  skipClick=true;setTimeout(()=>skipClick=false,80);
  if(apply){
    if(d.target){
      const fromBag=d.item.x<0;
      if(flight.swap(d.item,d.target)){
        beep(500,'sine',.18,.08,910);
        toast(fromBag?'已替换 '+detail(d.item)[0]+'，原件已放回仓库':'已交换装配位置');
      }
    }else if(d.ok&&flight.item(d.item.id)){flight.move(d.item,d.x,d.y,d.rot);beep(500,'sine',.18,.08,910)}
    else if(d.bag){
      if(flight.move(d.item,-1,-1))page=Math.floor(flight.bag.indexOf(d.item)/20);
      else toast('仓库已满，请先回收装备');
    }else toast('请拖至空格或同款装备上，按 R 旋转');
  }
  update();
}
$('dock').addEventListener('pointerdown',e=>{
  const el=e.target.closest('[data-id]');
  if(!el||e.button!==0||drag)return;
  const item=flight.item(+el.dataset.id);if(!item)return;
  $('hover').hidden=true;el.setPointerCapture(e.pointerId);
  flight.held=item.id;
  drag={el,item,rot:item.rot,id:e.pointerId,ox:e.clientX,oy:e.clientY,active:false};
});
document.addEventListener('pointermove',e=>{
  const x=e.clientX,y=e.clientY;
  if(drag){
    if(e.pointerId!==drag.id)return;
    if(!drag.active&&Math.hypot(x-drag.ox,y-drag.oy)>5){
      drag.active=true;drag.el.classList.add('dragging');
      drag.highlight=document.createElement('div');$('board').append(drag.highlight);
    }
    if(drag.active)preview(x,y);
    return;
  }
  const el=e.target.closest?.('[data-id]'),tip=$('hover');
  if(modal||!el||e.pointerType!=='mouse'){tip.hidden=true;return}
  const item=flight.item(+el.dataset.id);if(!item)return;
  tip.hidden=false;htmlAt('hover',summary(item)+'<div class="sub">点击查看　拖动装配</div>');
  tip.style.left=Math.min(innerWidth-tip.offsetWidth-8,x+18)+'px';
  tip.style.top=Math.max(8,y-tip.offsetHeight-12)+'px';
});
document.addEventListener('pointerup',e=>{if(drag?.id===e.pointerId)endDrag(true)});
document.addEventListener('pointercancel',()=>endDrag(false));
window.addEventListener('blur',()=>{endDrag(false);$('hover').hidden=true});
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'){if(drag)endDrag(false);else if(modal)closePopup();else if(hangar)setHangar(false);else if(isMini)returnToMain()}
  if(drag?.active&&e.code==='KeyR'&&!e.repeat){drag.rot=!drag.rot;drag.rebuild=true;preview(drag.px,drag.py)}
  if(!modal&&!drag&&e.code==='Space'&&!e.repeat&&!e.target.closest('button')){e.preventDefault();$('pause').click()}
});
let last=performance.now(),lastPaint=0,lastHUD=0,acc=0;
function advance(){
  const now=performance.now();let dt=(now-last)/1000;last=now;
  if(s.paused)return 0;
  if(dt>45){
    const v=flight.away(dt);save();
    if(v&&!isMini&&!modal&&!document.hidden)offlinePopup(v);return 0;
  }
  acc+=dt;
  while(acc>=1/60){flight.step(1/60);acc-=1/60}
  return dt*s.speed;
}
let generation=0;
function restartLoop(){
  const token=++generation;
  (pip||window).requestAnimationFrame(()=>loop(token));
}
function loop(token){
  if(token!==generation)return;
  const now=performance.now();
  if(now-lastPaint>=(isMini?32:15)){
    const dt=advance();
    if(!s.paused||W!==canvas.clientWidth||H!==canvas.clientHeight||!cached.sprite0)drawFlight(flight,dt);
    lastPaint=now;
    if(now-lastHUD>90){hud();lastHUD=now}
  }
  (pip||window).requestAnimationFrame(()=>loop(token));
}
if(native){
  document.body.classList.add('native');$('native').hidden=false;
  native.addEventListener('message',e=>{if(e.data==='save'){save();native.postMessage('saved')}});
}
document.addEventListener('visibilitychange',()=>{advance();save()});
window.addEventListener('pagehide',save);
setInterval(()=>{if(document.hidden&&!pip){advance();fx.length=0}save()},3500);
layout();save();if(offline)offlinePopup(offline);
restartLoop();


