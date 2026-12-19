'use strict';
const $=id=>document.getElementById(id)||pip?.document.getElementById(id);
const Q=['#93a4c0','#46da95','#4ca5ff','#bd76ff','#ffbf38'];
const sprites=new Image(), equipment=new Image();
sprites.src='assets/fleet.png';
equipment.src='assets/equipment.png';
const fleetFrames=[[18,107,596,442],[728,151,470,350],[23,700,549,466],[602,695,652,490]];
const icons={
coin:['...yyyyyy...','..ywwwwwwy..','.ywyyyyyyooy','ywyoooooyyor','ywyoyyyoyyor','ywyoywyoyyor','ywyoywyoyyor','ywyoyyyoyyor','yyyoooooyyor','.yyyyyyyyorr','..yoooooorr.','...rrrrrr...'],
gem:['.....aa.....','....awwa....','...awwcda...','..awwccdda..','.awwcccddda.','awwwcccdddda','.accbccbbba.','..acccbbba..','...accbba...','....acba....','.....aa.....'],
planet:['....cccc.....','..ccwwwcd....','.ccwwccdda..a','acccccdddaa.a','accdddbaawaa.','acdbbaawaab..','abbawaa.dbb..','.waa.bbdddb.','aa..bbbbbb..','...bbbbbb...','.....bb.....'],
heart:['.rrr..rrr.','rppprrpppr','rpwppppppr','rpwppppppr','rppppppppr','.rppppppr.','..rppppr..','...rppr...','....rr....'],
bolt:['.....yy..','....yyy..','...yyy...','..yyy....','.yyyyyyyy','yyyyyyyy.','....yyy..','...yyy...','..yyy....','..yy.....','.y.......'],
atk:['.........ppp','........pwwp','.......pwwp.','......pwwp..','.....pwwp...','p...pwwp....','pp.pwwp.....','.ppwwp......','..ppp.......','..pppp......','.pp..pp.....','pp..........'],
aim:['.....yy.....','...yyyyyy...','..yy.yy.yy..','.yy......yy.','.y........y.','yyy..yy..yyy','yyy..yy..yyy','.y........y.','.yy......yy.','..yy.yy.yy..','...yyyyyy...','.....yy.....'],
rate:['..cc..cc....','...cc..cc...','....cc..cc..','.....cc..cc.','.cc...cc..cc','.cc...cc..cc','.....cc..cc.','....cc..cc..','...cc..cc...','..cc..cc....'],
plane:['.....ww.....','.....ww.....','....wwww....','....wccw....','...wwccww...','.wwwwccwwww.','wwwwwwwwwwww','cc..wwww..cc','....wddw....','...wwwwww...','...dd..dd...'],
box:['.....yy.....','...yyyyyy...','.yyyywooyyy.','yy.yyooyy.oy','yyyy..yyoooo','yyyyyyoooooo','yyyoyyoooooo','yyyoyyoooooo','yyyyyyoooooo','.yyyyyooooo.','...yyyooo...','.....yo.....'],
skull:['..######..','.########.','##########','##########','##..##..##','##..##..##','##########','..######..','..#.##.#..'],
grid:['#####..#####','#####..#####','#####..#####','#####..#####','#####..#####','............','............','#####..#####','#####..#####','#####..#####','#####..#####','#####..#####'],
gear:['....####....','.#..####..#.','############','.###....###.','###......###','###..##..###','###..##..###','###......###','.###....###.','############','.#..####..#.','....####....'],
sound:['....##...#..','...###....#.','..####..#..#','######...#.#','######...#.#','######...#.#','######...#.#','..####..#..#','...###....#.','....##...#..'],
mute:['....##......','...###......','..####.#...#','######..#.#.','######...#..','######...#..','######..#.#.','..####.#...#','...###......','....##......'],
lab:['...######...','....#..#....','....#..#....','....#..#....','...##..##...','...#....#...','..##.##.##..','..########..','.###..#####.','##..#####.##','############','.##########.'],
report:['#########.','##.....##.','##.###.##.','##.....##.','##.###.##.','##.....##.','##.##..##.','##.....##.','#########.'],
mini:['############','#..........#','#..........#','#..........#','#..........#','#.########.#','############','.....##.....','..########..'],
restore:['############','############','#..........#','#..........#','#..........#','#..........#','#..........#','############'],
down:['########','.######.','..####..','...##...'],
left:['....##','...##.','..##..','.##...','##....','##....','.##...','..##..','...##.','....##'],
right:['##....','.##...','..##..','...##.','....##','....##','...##.','..##..','.##...','##....'],
up:['....##....','...####...','..######..','.########.','###.##.###','....##....','....##....','....##....','....##....'],
fast:['##....##....','####..####..','############','############','####..####..','##....##....'],
pause:['###..###','###..###','###..###','###..###','###..###','###..###','###..###','###..###','###..###'],
play:['#.......','###.....','#####...','#######.','########','#######.','#####...','###.....','#.......'],
check:['.........##','........###','.......###.','##....###..','###..###...','.######....','..####.....','...##......'],
sort:['.##..#######','.##..#######','.##.........','.##..#####..','.##..#####..','####........','.##..###....','.....###....'],
scrap:['...####...','##########','##########','.##.##.##.','.##.##.##.','.##.##.##.','.##.##.##.','.##.##.##.','.########.'],
drag:['#........','##.......','###......','####.....','#####....','######...','#######..','##.##....','#...##...','....##...'],
expand:['####....####','#..........#','#....##....#','#....##....#','.....##.....','..########..','..########..','.....##.....','#....##....#','#....##....#','#..........#','####....####'],
lock:['..####..','.##..##.','.##..##.','########','###..###','###..###','########','########']
};
const palette={y:'#ffce3b',w:'#fffde7',o:'#ec8b19',r:'#b22f35',p:'#ff626b',a:'#90f4ff',c:'#4fdcff',b:'#2668cb',d:'#15a8f8','#':'currentColor'};
const cached={};
function ico(name){
  if(cached[name])return cached[name];
  const rows=icons[name],w=Math.max(...rows.map(v=>v.length));
  let paths={};
  rows.forEach((s,y)=>[...s].forEach((key,x)=>{
    if(key!=='.')paths[key]=(paths[key]||'')+'M'+x+' '+y+'h1v1h-1z';
  }));
  return cached[name]='<svg viewBox="0 0 '+w+' '+rows.length+'" aria-hidden="true">'+Object.entries(paths).map(([c,d])=>'<path d="'+d+'" fill="'+palette[c]+'"/>').join('')+'</svg>';
}
document.querySelectorAll('[data-ico]').forEach(el=>el.innerHTML=ico(el.dataset.ico));

const frames=[[0,67,366,234],[369,0,341,349],[711,16,374,332],[1094,16,346,328],[9,368,350,333],[361,350,363,366],[780,351,252,362],[1090,372,358,323],[0,776,366,246],[365,726,350,344],[725,734,346,332],[1071,770,377,260]];
function drawIcon(canvas){
  if(!equipment.naturalWidth)return;
  const [x,y,w,h]=frames[+canvas.dataset.kind];
  const k=canvas.clientWidth||64,l=canvas.clientHeight||64;
  canvas.width=Math.max(24,Math.round(k*.8));canvas.height=Math.max(24,Math.round(l*.8));
  const c=canvas.getContext('2d'),aw=canvas.width,ah=canvas.height;
  const rotate=(canvas.dataset.spin==='true')&&w>h*1.2;
  const scale=rotate?Math.min(aw/h,ah/w):Math.min(aw/w,ah/h);
  c.translate(aw/2,ah/2);
  if(rotate)c.rotate(-Math.PI/2);
  c.imageSmoothingQuality='high';
  c.drawImage(equipment,x,y,w,h,-w*scale/2,-h*scale/2,w*scale,h*scale);
}
function drawIcons(where=document){where.querySelectorAll('canvas[data-kind]').forEach(drawIcon)}
equipment.onload=()=>drawIcons();
function gearArt(i){return '<canvas data-kind="'+i.kind+'" data-spin="'+i.rot+'"></canvas>'}

const canvas=$('arena'),ctx=canvas.getContext('2d'),fx=[];
const stars=Array.from({length:128},()=>[Math.random(),Math.random(),Math.random()]);
let W=0,H=0,margin=0,slide=0;
const X=x=>Math.round(x*W),Y=y=>Math.round(margin+y*(H-2*margin));
function rect(x,y,w,h,color){
  ctx.fillStyle=color;ctx.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h));
}
function label(x,y,str,color,size){
  ctx.font=size+'px Fusion,monospace';ctx.textAlign='center';
  ctx.lineWidth=3;ctx.strokeStyle='#060b22';ctx.strokeText(str,x,y);ctx.fillStyle=color;ctx.fillText(str,x,y);
}
function sprite(type,x,y,width,hit=false,hue=0){
  const [sx,sy,sw,sh]=fleetFrames[type];
  // Cache a low resolution sprite for crisp and stable moving pixels.
  const key='sprite'+type+(hue?'_'+hue:'');
  if(!cached[key]&&sprites.naturalWidth){
    const p=document.createElement('canvas');p.width=type===3?106:type===0?80:55;p.height=Math.round(p.width*sh/sw*.9);
    const pen=p.getContext('2d');pen.imageSmoothingQuality='high';
    if(hue)pen.filter='hue-rotate('+hue+'deg)';
    pen.drawImage(sprites,sx,sy,sw,sh,0,0,p.width,p.height);cached[key]=p;
  }
  const s=cached[key];if(!s)return;
  const height=Math.round(width*s.height/s.width);
  ctx.save();ctx.translate(x,y);if(type)ctx.scale(-1,1);
  const flame=type===0?['#165aff','#16c4ff','#b7fbff']:type===2?['#7d158b','#ff35ed','#ffb5ea']:['#ff3128','#ff8533','#fff778'];
  const start=-width/2+width*.045;
  for(const side of [-1,1]){
    const dy=height*(type===3?.18:.12)*side,r=width*(type?.26:.63)*(1+.13*Math.cos(slide*38+side));
    for(let j=0;j<3;j++){
      const h=height*(.16-.041*j),w=r*(1-.24*j);
      rect(start-w*.7,dy-h/2,w*.72,h,flame[j]);rect(start-w,dy-h*.22,w*.35,h*.44,flame[j]);
    }
  }
  if(hit)ctx.filter='brightness(2.6)';
  if(type===0){ctx.shadowColor='#020c30';ctx.shadowBlur=6;ctx.shadowOffsetY=3}
  ctx.drawImage(s,-Math.round(width/2),-Math.round(height/2),width,height);
  ctx.restore();
}
function particle(e,text,color,size,off=0){
  fx.push({x:e.x,y:e.y,t:0,end:.9,text,color,size,off});
}
function explode(e,boss){
  for(let j=0;j<(boss?46:21);j++){
    const angle=Math.random()*Math.PI*2,v=20+Math.random()*(boss?175:88);
    fx.push({x:e.x,y:e.y,t:0,end:.18+Math.random()*.45,dx:Math.cos(angle)*v,dy:Math.sin(angle)*v,
      size:4+Math.random()*11,color:['#fff8bf','#fff','#ffad28','#fa5643'][choose(4)]});
  }
}
function drawFlight(f,dt){
  const w=canvas.clientWidth,h=canvas.clientHeight;
  if(W!==w||H!==h){canvas.width=W=w;canvas.height=H=h;ctx.imageSmoothingEnabled=false}
  if(!W||!H)return;
  const mini=H<180;
  margin=mini?H*.23:clamp(H*.18,46,92);slide+=dt;
  ctx.clearRect(0,0,W,H);
  for(const [x,y,z] of stars){
    const p=((x-slide*(.012+.065*z))%1+1)%1;
    rect(p*W,y*H,1+z*z*5,z>.82?2:1,z>.82?'#ccf2ffce':'#d3e8ff80');
  }
  const hero=f.hero,hh=X(hero.x),hy=Y(hero.y),hw=Math.round(Math.min(H*.43,clamp(W*.094,55,170)));
  const ew=Math.round(hw*.58);
  if(!f.down){
    sprite(0,hh,hy,hw);
    if(f.wingman)sprite(0,X(hero.x-.052),Y(hero.y-.2),hw*.39);
    if(f.leg===6){
      const r=hw*.62;
      ctx.strokeStyle='#4effbf80';ctx.lineWidth=2;
      ctx.beginPath();ctx.ellipse(hh,hy,r,r*.74,0,0,2*Math.PI);ctx.stroke();
    }
  }
  for(const e of f.enemies){
    const x=X(e.x),y=Y(e.y),width=e.type===3?hw*1.65:e.type===2?ew*1.09:ew;
    if(e.elite){
      ctx.save();ctx.shadowColor='#ffcc32';ctx.shadowBlur=14;ctx.filter='sepia(1) saturate(4)';
    }
    sprite(e.type,x,y,width,e.hit>0&&f.s.flash,f.route.hue);
    if(e.elite)ctx.restore();
    const bw=Math.round(width*.8),by=y-width*.38-7;
    if(!mini&&e.type!==3){
      rect(x-bw/2-2,by-2,bw+4,8,'#0b1022');rect(x-bw/2,by,bw,4,'#452745');
      rect(x-bw/2,by,bw*e.hp/e.life,4,e.elite?'#ffc640':'#f55170');rect(x-bw/2,by,bw*e.hp/e.life,1,'#ffb7b2');
    }
  }
  if(f.inFinale&&f.bossAge>11){
    for(const side of [-1,1]){
      const y=Y(.5+side*.3);
      sprite(0,X(.12),y,hw*.49);
      const target=f.enemies[0];
      const t=(f.bossAge%1);
      if(target&&t<.8){
        const dx=X(target.x)-X(.12),dy=Y(target.y)-y;
        ctx.save();ctx.translate(X(.12),y);ctx.rotate(Math.atan2(dy,dx));
        const offset=Math.hypot(dx,dy)*t/.8;
        rect(offset,-3,24,6,'#46ffa7');rect(offset+5,-1,22,2,'#fff');
        ctx.restore();
      }
    }
  }
  for(const b of f.shots){
    const from=b.from,to=b.to||hero,enemy=b.kind==='enemy',r=b.age/b.duration;
    const x0=X(from.x)+(enemy?-ew:hw)*.38,y0=Y(from.y),x1=X(to.x),y1=Y(to.y);
    let x=x0+(x1-x0)*r,y=y0+(y1-y0)*r;
    if(b.kind==='burst')y-=H*.16*Math.sin(Math.PI*r);
    const fill=enemy?'#ff315d':b.kind==='burst'?'#ffb222':b.kind==='beam'?'#ee64ff':'#21c7ff';
    const len=Math.min(W*.034,mini?16:45);
    ctx.save();ctx.translate(Math.round(x),Math.round(y));ctx.rotate(Math.atan2(y1-y0,x1-x0));
    ctx.shadowColor=fill;ctx.shadowBlur=mini?3:10;
    if(b.kind==='beam'){
      const d=Math.hypot(y1-y0,x1-x0);
      rect(-r*d,-5,d*1.65,10,fill);rect(-r*d,-2,d*1.65,4,'#fff');
    }else if(enemy){
      rect(-len*.45,-3,len*.47,6,fill);rect(-len*.19,-5,len*.24,10,fill);rect(-len*.27,-1.5,len*.27,3,'#fff0af');
    }else{
      const delta=b.kind==='main'?Math.round(hw*.062):0;
      for(const j of delta?[-delta,delta]:[0]){
        rect(-len*1.3,j-2,len*.56,4,fill+'88');rect(-len*.89,j-3,len*.93,6,fill);rect(-len*.75,j-1,len*.8,3,'white');
      }
    }
    ctx.restore();
  }
  for(let i=fx.length-1;i>=0;i--){
    const p=fx[i];p.t+=dt;
    if(p.t>p.end){fx.splice(i,1);continue}
    const k=p.t/p.end;ctx.globalAlpha=Math.min(1,2.5*(1-k));
    if(p.text){
      if(!mini)label(X(p.x)+p.off,Y(p.y)-10-56*k,p.text,p.color,p.size);
    }else{
      const r=p.size*(1-k);rect(X(p.x)+p.dx*p.t-r/2,Y(p.y)+p.dy*p.t-r/2,r,r,p.color);
    }
    ctx.globalAlpha=1;
  }
}

