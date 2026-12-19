'use strict';
// The simulation runs without a DOM, in seconds of game time.
const GEAR = [
  ['脉冲炮',3,1,'atk',16], ['相位盾',2,2,'hp',160], ['离子引擎',1,2,'rate',16],
  ['运算芯片',1,1,'crit',5], ['星火飞弹',2,1,'burst',65], ['湮灭核心',2,2,'atk',24],
  ['蓄能电池',1,2,'rate',19], ['维修单元',1,1,'regen',3], ['蜂鸟僚机',2,1,'drone',12],
  ['锁定镜',1,1,'crit',7], ['钛合装甲',2,1,'hp',112], ['棱镜光束',3,1,'beam',92]
];
const ATTR = {atk:'攻击力',hp:'耐久上限',rate:'射速',crit:'暴击率',regen:'每秒修复',burst:'飞弹伤害',drone:'僚机攻击',beam:'光束伤害'};
const RARITY = ['普通','精良','稀有','史诗','传说'];
const AFFIX = [['强袭','atk',3],['坚韧','hp',30],['迅捷','rate',5],['精准','crit',2],['再生','regen',1]];
const TECH = [
  ['聚能回路','主炮攻击力 +8%',0],['复合机身','最大耐久 +10%',10],['星际贸易','击落星币 +10%',3],
  ['联动火控','射速 +6%',9],['无人机群','僚机、飞弹和光束伤害 +15%',8],['深空勘探','额外掉落率 +0.3%',5]
];
// Each chapter has a flagship, sky palette, fleet doctrine and a final objective.
const CHAPTERS=[
  ['蔚蓝星环','虚空猎手',0,0,'夺回环轨港'],['紫晶星云','晶化女王',38,1,'解救勘探队'],
  ['赤焰裂谷','熔火暴君',125,2,'突破熔岩带'],['翡翠暗礁','幽灵方舟',-65,3,'追踪失联船团'],
  ['暮光星海','日蚀之眼',80,4,'重启引力桥'],['永夜边境','寂灭之翼',-20,5,'守卫边境哨所'],
  ['琥珀航道','黄昏领主',165,3,'护送移民舰队'],['雾蓝双星','双子幻影',-26,1,'夺取中继阵列'],
  ['珊瑚星港','绯红风暴',106,0,'肃清星港外围'],['静默冰原','苍白王座',-38,5,'打通冰封水道'],
  ['织梦方阵','梦魇使徒',56,2,'关闭幻象矩阵'],['金砂旋臂','流沙巨鲸',154,4,'截获跃迁密钥'],
  ['月影长廊','暗月守卫',14,2,'揭开月背信标'],['潮汐深井','深渊长矛',-79,0,'救援坠落舰队'],
  ['朱雀星垒','赤羽统帅',128,4,'瓦解守备舰群'],['浮光天梯','破晓先驱',-9,3,'控制升降轨道'],
  ['黑曜荒原','断星巨兽',22,5,'清除黑曜集群'],['蓝焰回廊','寒焰祭司',-46,1,'点亮返航灯塔'],
  ['白昼极冠','烈阳审判',160,4,'拦截恒星采集舰'],['镜像之海','无面之镜',30,3,'定位真实坐标'],
  ['燃星战线','焚星长夜',113,1,'解围前线基地'],['银河潮头','苍穹之锚',-58,2,'解锁潮汐星门'],
  ['终焉之门','守门人',65,5,'穿越封锁线'],['黎明核心','终末主宰',-10,0,'迎接黎明']
];
const SECTORS=CHAPTERS.map(c=>c[0]),BOSSES=CHAPTERS.map(c=>c[1]);
// Routes specify segments of actual scrolling combat, not enemy health thresholds.
const LEGS=[
  ['前哨巡弋','击落星币 +30%'],['货舰护航','友军僚机协同作战'],
  ['精英拦截','金色编队长掉落额外补给'],['穿越雷暴','每 6 秒电弧冲击敌阵'],
  ['物资回收','模块掉落率提高'],['紧急驰援','编队加速入场，经验 +50%'],
  ['舰队补给','机体持续维修'],['星门封锁','敌方重甲编队，星币翻倍']
];
const ROUTES=[
  ['先遣侦察',26,'001040'],['补给航道',28,'101461'],['前线增援',26,'0525605'],
  ['巡防中队',28,'0627412'],['雷暴搜救',25,'3156315'],['物资争夺',29,'4470242'],
  ['极限穿梭',27,'35305135'],['护航突围',28,'17516471'],['精英猎场',25,'24256272'],
  ['重装防线',29,'72763727'],['星门争夺',26,'375214657'],['决战',28,'215743672']
];
const PER_CHAPTER=ROUTES.length,STAGES=CHAPTERS.length*PER_CHAPTER;
const sector=n=>Math.floor((n-1)/PER_CHAPTER);
const stageName=n=>String(sector(n)+1).padStart(2,'0')+'-'+String(1+(n-1)%PER_CHAPTER).padStart(2,'0');
function routeOf(n){
  const z=sector(n),index=(n-1)%PER_CHAPTER,chapter=CHAPTERS[z];
  const [name,legTime,pattern]=ROUTES[index];
  const legs=Array.from(pattern,Number);
  if(z>0){
    // The local fleet changes the middle of each route and its approach to the boss.
    legs[1+(z+index)%(legs.length-2)]=[5,3,7,1,4,2][chapter[3]];
    if(z>=6)legs[legs.length-2]=(z+index*3)%LEGS.length;
  }
  const length=legs.length*(legTime+z%2);
  return {name:index===PER_CHAPTER-1?chapter[4]:name,legs,length,doctrine:chapter[3],hue:chapter[2]};
}
const travelSeconds=(route,speed)=>Math.max(132,route.length/(1+.25*(speed-1)));
const SUPPORT_TIME=24;
const FORMATIONS = [
  [[.51,.46],[.66,.20],[.69,.72],[.82,.37],[.88,.80]],
  [[.54,.23],[.55,.77],[.71,.51],[.86,.21],[.87,.77]],
  [[.48,.52],[.66,.26],[.67,.79],[.82,.51],[.91,.27]],
  [[.51,.75],[.59,.33],[.72,.64],[.78,.20],[.89,.48]],
  [[.6,.22],[.58,.79],[.79,.50]]
];
const BOARDS = [[6,4,12],[7,4,24],[7,5,50],[8,5,90],[8,6,0]];
const CAP = 60;
const sizeOf = (i,r=i.rot) => r?[GEAR[i.kind][2],GEAR[i.kind][1]]:GEAR[i.kind].slice(1,3);
const bonus = i => Math.round(GEAR[i.kind][4]*[1,1.27,1.6,2.1,2.8][i.q]*(1+0.12*(i.lv-1)));
const subBonus = i => i.affix<0?0:Math.round(AFFIX[i.affix][2]*(i.q-1)*(1+0.055*(i.lv-1)));
const valueOfItem = i => Math.ceil(18*(1+i.lv*.18)*(1+i.q**2));
const forgeCost = i => 50*(i.q+1)*i.lv;
const techCost = n => 4+3*n;
const levelCost = n => Math.round(100*n**1.45);
const xpNeed = n => 60+20*n;
const choose = n => Math.floor(Math.random()*n);
const clamp = (x,a,b)=>Math.max(a,Math.min(b,x));

function newGame() {
  const s = {v:1,stamp:Date.now(),gold:1250,gems:18,lv:1,rank:1,xp:0,stage:1,best:1,board:0,uid:1,
    items:[],tech:[0,0,0,0,0,0],kills:0,bosses:0,recycled:0,earn:0,dropCount:0,
    speed:1,auto:true,sound:false,numbers:true,flash:true,paused:false,filter:-1};
  // Every new pilot starts with a working build and some alternatives.
  const put=(kind,q,x=-1,y=-1,rot=false)=>s.items.push({id:s.uid++,kind,q,x,y,rot,lv:1,affix:q>=2?kind%5:-1,lock:false});
  put(0,2,0,0); put(1,2,4,0); put(2,1,0,2); put(5,3,2,1); put(3,1,5,3);
  [[4,2],[6,1],[8,3],[9,1],[10,0],[11,3],[7,1],[2,2],[3,0],[1,1],[0,2],[5,2]].forEach(a=>put(...a));
  return s;
}

class Flight {
  constructor(data=newGame(),emit=()=>{}){
    this.s=data;this.emit=emit;this.time=0;this.serial=0;
    this.s.best=clamp(data.best,1,STAGES);
    const saved=data.routeSave;
    this.s.completed=data.completed===true;
    this.refresh();this.start(this.s.stage);
    if(saved?.stage===this.s.stage&&Number.isFinite(saved.distance)){
      this.distance=clamp(saved.distance,0,this.route.length);
      this.squads=Number.isSafeInteger(saved.squads)?clamp(saved.squads,0,5000):0;
      if(this.inFinale)this.bossAge=clamp(Number(saved.bossAge)||0,0,SUPPORT_TIME);
      this.spawn(true);
      if(this.inFinale&&Array.isArray(saved.formation)&&saved.formation.length===3&&
          saved.formation.every(h=>Number.isSafeInteger(h)&&h>=0)&&saved.formation.some(h=>h>0)){
        for(const e of this.enemies)e.hp=Math.min(e.life,saved.formation[e.slot]);
        this.enemies=this.enemies.filter(e=>e.hp>0);
      }
    }else if(Number.isInteger(data.resumeWave)&&data.resumeWave>=2&&data.resumeWave<=5){
      this.distance=this.route.length*(data.resumeWave-1)/5;this.spawn(true);
    }
  }
  checkpoint(){
    this.s.routeSave={stage:this.s.stage,distance:this.distance,bossAge:this.bossAge,squads:this.squads};
    if(this.inFinale){
      const formation=[0,0,0];
      for(const e of this.enemies)formation[e.slot]=Math.max(0,e.hp);
      this.s.routeSave.formation=formation;
    }
    delete this.s.resumeWave;
  }
  get board(){return BOARDS[this.s.board]}
  get bag(){return this.s.items.filter(i=>i.x<0)}
  get mounted(){return this.s.items.filter(i=>i.x>=0)}
  item(id){return this.s.items.find(i=>i.id===id)}
  refresh(){
    const s=this.s, t=s.tech;
    let a={atk:16+5*s.lv+2*s.rank,hp:315+55*s.lv+10*s.rank,rate:100+6*t[3],crit:5,regen:1,drone:0,burst:0,beam:0};
    for(const i of this.mounted){
      a[GEAR[i.kind][3]]+=bonus(i);
      if(i.affix>=0)a[AFFIX[i.affix][1]]+=subBonus(i);
    }
    a.atk=Math.round(a.atk*(1+t[0]*.08));
    a.hp=Math.round(a.hp*(1+t[1]*.10));
    for(const k of ['drone','burst','beam'])a[k]=Math.round(a[k]*(1+t[4]*.15));
    a.crit=Math.min(85,a.crit);a.rate=Math.min(400,a.rate);
    a.hz=+(2.2*a.rate/100).toFixed(2);
    a.dps=a.atk*a.hz*(1+a.crit/100)+a.drone*2+a.burst/3+a.beam/2;
    a.power=Math.round(5*a.dps+a.hp*.55+a.regen*14);
    this.hp=clamp((this.hp||0)+a.hp-(this.stats?.hp||0),1,a.hp);
    this.stats=a;
  }
  fits(i,x,y,r=i.rot){
    const [w,h]=sizeOf(i,r),[cols,rows]=this.board;
    if(!Number.isInteger(x)||!Number.isInteger(y)||x<0||y<0||x+w>cols||y+h>rows)return false;
    return !this.mounted.some(j=>{
      let [u,v]=sizeOf(j);
      return j!==i&&x<j.x+u&&x+w>j.x&&y<j.y+v&&y+h>j.y;
    });
  }
  move(i,x,y,r=i.rot){
    if(x===-1){
      if(i.x<0||this.bag.length>=CAP)return false;
      y=-1;
    }else if(!this.fits(i,x,y,r))return false;
    Object.assign(i,{x,y,rot:r});this.refresh();return true;
  }
  // Swap slots atomically, retaining the exact board footprint and inventory order.
  swap(i,target){
    if(!i||!target||i===target||target.x<0||i.kind!==target.kind)return false;
    const items=this.s.items,a=items.indexOf(i),b=items.indexOf(target);
    if(a<0||b<0)return false;
    const {x,y,rot}=i;
    Object.assign(i,{x:target.x,y:target.y,rot:target.rot});
    Object.assign(target,{x,y,rot});
    [items[a],items[b]]=[items[b],items[a]];
    this.refresh();return true;
  }
  fitFirst(i,r=i.rot){
    for(const rot of [r,!r])for(let y=0;y<this.board[1];y++)for(let x=0;x<this.board[0];x++)
      if(this.move(i,x,y,rot))return true;
    return false;
  }
  expand(){
    if(!this.board[2]||this.s.gems<this.board[2])return false;
    this.s.gems-=this.board[2];this.s.board++;return true;
  }
  upgrade(){
    const s=this.s,cost=levelCost(s.lv);
    if(s.gold<cost)return false;
    s.gold-=cost;s.lv++;this.refresh();return true;
  }
  research(n){
    const s=this.s,cost=techCost(s.tech[n]);
    if(s.tech[n]>=10||s.gems<cost)return false;
    s.gems-=cost;s.tech[n]++;this.refresh();return true;
  }
  scrap(items){
    const eligible=this.bag.filter(i=>!i.lock&&items.includes(i));
    if(!eligible.length)return 0;
    const sum=eligible.reduce((v,i)=>v+valueOfItem(i),0);
    this.s.items=this.s.items.filter(i=>!eligible.includes(i));
    this.s.gold+=sum;this.s.recycled+=eligible.length;return sum;
  }
  materials(base){
    if(!base||base.q>=4)return [];
    return this.bag.filter(i=>i!==base&&!i.lock&&i.kind===base.kind&&i.q===base.q)
      .sort((a,b)=>a.lv-b.lv||a.id-b.id).slice(0,2);
  }
  fuse(base,ids){
    const parts=this.materials(base);
    if(parts.length!==2||!parts.every(i=>ids.includes(i.id)))return false;
    this.s.items=this.s.items.filter(i=>!parts.includes(i));
    base.lv=Math.max(base.lv,...parts.map(i=>i.lv));
    base.q++;
    if(base.q===2)base.affix=choose(AFFIX.length);
    this.refresh();return true;
  }
  drop(minQ=0,quiet=false){
    const s=this.s,n=Math.random(),q=Math.max(minQ,n<.008?4:n<.055?3:n<.23?2:n<.59?1:0);
    const i={id:s.uid++,q,kind:choose(GEAR.length),x:-1,y:-1,rot:false,lv:1+Math.floor((s.stage-1)/5)+choose(2),affix:q>=2?choose(5):-1,lock:false};
    s.dropCount++;
    const bag=this.bag;
    if(q<=s.filter||bag.length>=CAP){
      const worst=bag.filter(j=>!j.lock&&j.id!==this.held&&j.q<q&&j.q<3&&j.lv<=i.lv).sort((a,b)=>a.q-b.q||a.lv-b.lv)[0];
      if(q>s.filter&&worst)this.scrap([worst]);
      else {s.gold+=valueOfItem(i);s.recycled++;return null}
    }
    s.items.push(i);
    if(!quiet)this.emit('drop',i);
    return i;
  }
  reward(gold,xp,quiet=false){
    const s=this.s;
    s.gold+=gold;s.earn+=gold;s.xp+=xp;
    const rank=s.rank;
    while(s.xp>=xpNeed(s.rank)){s.xp-=xpNeed(s.rank);s.rank++;s.gems+=2}
    if(rank!==s.rank){
      this.refresh();this.hp=this.stats.hp;
      if(!quiet)this.emit('rank',s.rank);
    }
  }
  scale(){return 1+.043*(this.s.stage-1)}
  coin(){return Math.round((10+Math.floor(this.s.stage/3))*(1+.1*this.s.tech[2]))}
  get inFinale(){return this.distance>=this.route.length}
  get wave(){return 1+Math.floor(this.distance/this.route.length*this.route.legs.length+1e-9)}
  get leg(){return this.route.legs[this.wave-1]??-1}
  get wingman(){return this.stats.drone+(this.leg===1?Math.round(28*this.scale()):0)}
  get remaining(){return Math.ceil((1-this.distance/this.route.length)*travelSeconds(this.route,this.s.speed))}
  // Simulate time away with the same route, rewards and pause rules, without rendering.
  away(seconds){
    if(this.s.paused||seconds<1)return null;
    const s=this.s, t=Math.min(seconds,8*3600);
    const {gold,gems,recycled,kills,dropCount,bosses,best,completed}=s;
    const emit=this.emit;
    this.emit=()=>{};this.inCatchup=true;
    try{
      const hz=10*s.speed;
      for(let n=Math.floor(t*hz);n>0;n--)this.step(1/hz);
    }finally{this.emit=emit;this.inCatchup=false}
    this.checkpoint();
    return {t:Math.floor(t),kills:s.kills-kills,gold:s.gold-gold,gems:s.gems-gems,
      count:s.dropCount-dropCount,scrap:s.recycled-recycled,bosses:s.bosses-bosses,
      cleared:s.best-best+Number(!completed&&s.completed),finished:!completed&&s.completed};
  }
  start(stage){
    this.s.stage=clamp(stage,1,this.s.best);
    this.route=routeOf(this.s.stage);
    this.distance=0;this.squads=0;this.bossAge=0;this.support=0;
    this.wait=0;this.down=false;this.hp=this.stats.hp;
    this.spawn(true);
  }
  spawn(first=false){
    const boss=this.inFinale,leg=this.leg,doctrine=this.route.doctrine;
    const formation=(this.squads+this.s.stage+doctrine+this.wave-2)%4;
    const slots=FORMATIONS[boss?4:formation];
    this.enemies=slots.map(([x,y],j)=>{
      const type=boss&&j===2?3:(j+this.squads+this.wave+doctrine)%3===0?2:1;
      const elite=!boss&&leg===2&&j===2;
      const hp=Math.round(this.scale()*(type===3?1900:type===2?172:130)*
        (elite?2.2:leg===7?1.5:1)*(doctrine===2?1.12:1));
      return {id:++this.serial,slot:j,type,x:x+(first?0:.46),y,tx:x,ty:y,life:hp,hp,elite,
        clock:(leg===5?.6:.9)+j*.36,hit:0};
    });
    this.shots=[];
    if(first)this.cd={main:.06,drone:.3,burst:.6,beam:1.5,arc:3};
    else this.cd.main=.06;
  }
  finish(){
    const s=this.s,old=s.stage,firstClear=old===s.best&&!s.completed;
    const victory=firstClear&&old===STAGES;
    const bonusGems=firstClear?(old%PER_CHAPTER===0?18:6):0;
    if(firstClear){
      if(victory)s.completed=true;
      else s.best++;
      s.gems+=bonusGems;
    }
    this.start(old+(s.auto&&old<STAGES?1:0));
    this.checkpoint();
    this.emit('clear',{stage:old,gems:4+bonusGems,victory,firstClear});
  }
  advanceRoute(dt){
    if(!this.inFinale){
      const before=this.wave;
      this.distance=Math.min(this.route.length,this.distance+dt*this.route.length/travelSeconds(this.route,this.s.speed));
      if(this.route.length-this.distance<1e-7)this.distance=this.route.length;
      if(this.inFinale){
        this.wait=0;this.down=false;this.hp=this.stats.hp;
        this.spawn(true);this.emit('boss');
      }else if(before!==this.wave){
        this.hp=Math.min(this.stats.hp,this.hp+this.stats.hp*.35);
        this.cd.arc=2;this.emit('leg',this.leg);
      }
      return;
    }
    // The convoy joins the attack in the last 12 seconds, even during repair.
    this.bossAge+=dt;
    if(this.bossAge>=12&&(this.bossAge>=SUPPORT_TIME||this.bossAge>=this.support)){
      this.support=this.bossAge+1;
      const left=Math.max(1,Math.floor(SUPPORT_TIME-this.bossAge)+1);
      this.emit('support');
      for(const e of this.enemies){
        this.resolve({kind:'support',to:e,dmg:Math.ceil(e.hp/left)});
      }
      this.enemies=this.enemies.filter(e=>e.hp>0);
      this.shots=this.shots.filter(b=>!b.to||b.to.hp>0);
      if(!this.enemies.length)this.finish();
    }
  }
  get hero(){
    return {x:.204+Math.cos(this.time*.81)*.023,y:.5+.18*Math.sin(this.time*1.56)};
  }
  shoot(from,to,kind,dmg,duration,crit=false){
    const shot={from:{x:from.x,y:from.y},to,kind,dmg,age:0,duration,crit};
    this.shots.push(shot);this.emit('fire',shot);
  }
  kill(e){
    const s=this.s,boss=e.type===3,leg=this.leg;
    const gold=Math.round(this.coin()*(boss?12:e.elite?4:leg===7?2:leg===0?1.3:1));
    s.kills++;this.emit('kill',{e,gold});
    this.reward(gold,Math.round((4+sector(s.stage))*(boss?8:leg===5?1.5:1)));
    if(boss){s.bosses++;s.gems+=4}
    if(boss||s.kills===2||Math.random()<(e.elite?.21:leg===4?.055:.022)+.003*s.tech[5])
      this.drop(boss?(s.stage%PER_CHAPTER===0?3:2):0,this.inCatchup);
  }
  resolve(b){
    if(b.kind==='enemy'){
      this.hp=Math.max(0,this.hp-b.dmg);this.emit('damage',b.dmg);
    }else{
      for(const e of b.kind==='beam'?this.enemies:[b.to]){
        if(e.hp<=0)continue;
        e.hp-=b.dmg;e.hit=.08;
        this.emit('hit',{e,dmg:b.dmg,crit:b.crit});
        if(e.hp<=0)this.kill(e);
      }
    }
  }
  step(seconds){
    const s=this.s,a=this.stats,dt=seconds*s.speed;
    if(s.paused)return;
    this.advanceRoute(seconds);
    this.time+=dt;
    for(const k of Object.keys(this.cd))this.cd[k]-=dt;
    if(this.wait>0){
      this.wait=Math.max(0,this.wait-dt);
      if(!this.wait){
        if(this.down){this.down=false;this.hp=a.hp}
        if(!this.enemies.length)this.spawn();
      }
      return;
    }
    this.hp=Math.min(a.hp,this.hp+dt*(a.regen+(this.leg===6?a.hp*.06:0)));
    const doctrine=this.route.doctrine;
    for(const e of this.enemies){
      e.x+=(e.tx+(doctrine===1?.09:.035)*Math.cos(this.time*1.3+e.id)-e.x)*dt*4;
      e.y=e.ty+(doctrine===3?.145:.081)*Math.sin(this.time*(doctrine===5?2.6:1.8)+e.id);
      e.hit=Math.max(0,e.hit-dt);e.clock-=dt;
      if(e.clock<=0){
        const boss=e.type===3;
        e.clock=(boss?1.1:2.45+Math.random()*.65)*(doctrine===4?.83:1);
        this.shoot(e,null,'enemy',Math.round((boss?30:e.type===2?14:10)*Math.sqrt(this.scale())),.68);
      }
    }
    const pick=()=>this.enemies.find(e=>e.x<.985&&e.hp>this.shots.reduce((v,b)=>v+(b.to===e||b.kind==='beam'?b.dmg:0),0));
    let target=pick();
    if(target){
      const hero=this.hero;
      if(this.leg===3&&this.cd.arc<=0){
        this.shoot({x:.55,y:-.35},target,'beam',Math.round(85*this.scale()),.23);
        this.cd.arc=6;target=pick();
      }
      if(target&&a.beam&&this.cd.beam<=0&&this.enemies.every(e=>e.x<.99)){
        this.shoot(hero,target,'beam',a.beam,.23);this.cd.beam=6;target=pick();
      }
      if(target&&a.burst&&this.cd.burst<=0){
        this.shoot(hero,target,'burst',a.burst,.55);this.cd.burst=3;target=pick();
      }
      if(target&&this.cd.main<=0){
        const crit=choose(100)<a.crit;
        this.shoot(hero,target,'main',a.atk*(crit?2:1),.36,crit);this.cd.main=1/a.hz;target=pick();
      }
      if(target&&this.wingman&&this.cd.drone<=0){
        this.shoot({x:hero.x-.052,y:hero.y-.20},target,'drone',this.wingman,.4);this.cd.drone=.5;
      }
    }
    for(const b of this.shots){b.age+=dt;if(b.age>=b.duration)this.resolve(b)}
    this.shots=this.shots.filter(b=>b.age<b.duration&&(!b.to||b.to.hp>0||b.kind==='beam'));
    this.enemies=this.enemies.filter(e=>e.hp>0);
    if(!this.enemies.length){
      if(this.inFinale){this.finish();return}
      this.squads++;
      this.hp=Math.min(a.hp,this.hp+a.hp*.10);
      this.shots=[];this.wait=this.leg===5?.12:.35;
    }
    if(this.hp<=0){
      this.down=true;this.wait=3;this.shots=[];this.emit('down');
    }
  }
}
if(typeof module!=='undefined')module.exports={Flight,newGame,GEAR,BOARDS,sizeOf,CAP,stageName,STAGES,PER_CHAPTER,routeOf,travelSeconds,SUPPORT_TIME};
