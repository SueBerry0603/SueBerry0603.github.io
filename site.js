'use strict';
const one=(s,inEl=document)=>inEl.querySelector(s);
const all=(s,inEl=document)=>Array.from(inEl.querySelectorAll(s));

function setupCatalogue(){
  const works=one('.work-grid');
  if(!works) return;
  let timer;
  for(const jump of all('a[href="#works"]')){
    jump.addEventListener('click',()=>{
      const list=one('#works');
      list.classList.add('show');
      clearTimeout(timer);
      timer=setTimeout(()=>list.classList.remove('show'),720);
    });
  }
  const choose=(view)=>{
    works.classList.toggle('is-list',view==='list');
    all('[data-view]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.view===view));
  };
  try{choose(localStorage.getItem('sueberry-view')==='list'?'list':'grid')}catch{}
  for(const btn of all('[data-view]')){
    btn.addEventListener('click',()=>{
      choose(btn.dataset.view);
      try{localStorage.setItem('sueberry-view',btn.dataset.view)}catch{}
    });
  }
}
function setupAlbum(){
  const dialog=one('.zoom');
  if(!dialog)return;
  const thumbs=all('.thumbs button');
  let current=Number(one('#gallery').dataset.initial || 0);
  function set(n){
    current=(n+thumbs.length)%thumbs.length;
    const button=thumbs[current],src=one('img',button);
    for(const el of [one('.main-shot img'),one('.zoom-body img')]){
      el.src=src.src;el.alt=src.alt;
    }
    for(const cap of all('.cap')){
      one('strong',cap).textContent=src.alt;
      one('span',cap).textContent=button.dataset.text;
    }
    for(const count of all('.count'))count.textContent=(current+1)+' / '+thumbs.length;
    thumbs.forEach((el,i)=>el.setAttribute('aria-pressed',i===current));
  }
  all('[data-step]').forEach(b=>b.addEventListener('click',()=>set(current+Number(b.dataset.step))));
  thumbs.forEach((btn,i)=>btn.addEventListener('click',()=>set(i)));
  set(current);
  function open(e){
    e.preventDefault();set(current);
    if(!dialog.open) dialog.showModal();
  }
  one('[data-open]').addEventListener('click',open);
  one('.main-shot').addEventListener('click',open);
  one('.zoom .close').addEventListener('click',()=>dialog.close());
  dialog.addEventListener('click',e=>{
    if(e.target===dialog||e.target.classList.contains('zoom-body'))dialog.close();
  });
  document.addEventListener('keydown',e=>{
    if(!dialog.open&&!e.target.closest?.('.album'))return;
    if(['ArrowLeft','ArrowRight'].includes(e.key)){
      e.preventDefault();set(current+(e.key==='ArrowRight'?1:-1));
    }
  });
  let x,y;
  dialog.addEventListener('touchstart',e=>{x=e.touches[0].clientX;y=e.touches[0].clientY},{passive:true});
  dialog.addEventListener('touchend',e=>{
    let dx=e.changedTouches[0].clientX-x,dy=e.changedTouches[0].clientY-y;
    if(Math.abs(dx)>55&&Math.abs(dx)>Math.abs(dy)*1.5)set(current+(dx<0?1:-1));
  },{passive:true});
}

function setupLab(){
  const box=one('.lab');
  if(!box)return;
  const kind=box.dataset.kind,caption=one('.explain',box),img=one('.demo-img',box);
  const steps=['clay','turn','trim','brush','glaze','fire'];
  if(kind==='lucky'){
    const slider=one('#luck'),out=one('#luckval'),rows=all('.odds>div');
    // 与试玩版 game-config.js 的六个品质锚点一致，区间内做线性插值。
    const anchors=[[.87,.115,.014,.00099,.00001],[.5,.36,.12,.019,.001],[0,.5,.35,.14,.01],[0,0,.5,.4,.1],[0,0,0,.4,.6],[0,0,0,0,1]];
    function update(){
      const v=Number(slider.value),l=Math.min(100,v),i=Math.min(4,Math.floor(l/20)),r=l/20-i;
      out.value=String(v);
      rows.forEach((row,k)=>{
        const odds=anchors[i][k]*(1-r)+anchors[i+1][k]*r;
        one('b',row).textContent=Number((odds*100).toFixed(5))+'%';
        one('i',row).style.width=(100*odds)+'%';
      });
      caption.textContent=v>100?'每张都是秘藏。溢出的 '+(v-100)+' 点幸运让奖品价值倍率达到 '+Number((1+(v-100)*.025).toFixed(3))+' 倍。':v===100?'秘藏成为每一抽的保底。继续提高幸运，溢出的点数会直接增加奖品价值。':v>=80?'全息卡退出，只剩超稀有和秘藏。再向前一步，整包牌都会变成最高品质。':v>=60?'稀有卡也退出了。每次开包，最低都能拿到全息卡。':v>=40?'普通卡退出了基础奖池。继续升级到 60 点幸运，稀有卡也会退出。':'五档卡牌都有机会出现。提升幸运，观察普通卡让出的份额流向哪几档。';
    }
    slider.addEventListener('input',update);update();return;
  }
  const buttons=all('[data-select]',box);
  function choose(i){
    buttons.forEach((b,k)=>b.setAttribute('aria-pressed',k===i));
    img.src='assets/kiln/'+steps[i]+'.webp';
    img.alt=buttons[i].textContent;
    caption.textContent=buttons[i].dataset.stepText;
  }
  buttons.forEach((b,i)=>b.addEventListener('click',()=>choose(i)));
  choose(buttons.findIndex(b=>b.getAttribute('aria-pressed')==='true'));
}
setupCatalogue();setupAlbum();setupLab();
