const libraryView=document.getElementById('libraryView');
const readerView=document.getElementById('readerView');
const bookEl=document.getElementById('book');
const readBtn=document.getElementById('readBtn');
const backBtn=document.getElementById('backBtn');
const prevBtn=document.getElementById('prevBtn');
const nextBtn=document.getElementById('nextBtn');
const prevEdge=document.getElementById('prevEdge');
const nextEdge=document.getElementById('nextEdge');
const pageCurrent=document.getElementById('pageCurrent');
const pageTotal=document.getElementById('pageTotal');
const progressFill=document.getElementById('progressFill');
const progressText=document.getElementById('progressText');
const fullscreenBtn=document.getElementById('fullscreenBtn');
const toast=document.getElementById('toast');
let pageFlip=null, isReaderOpen=false, toastTimer;

const pages=[
  {type:'cover',title:'The Art of<br><em>Slow Living</em>',author:'MIRA ELLISON'},
  {type:'title'},
  {type:'text',kicker:'A NOTE BEFORE WE BEGIN',title:'A small invitation',text:'This book is not a guide to doing less for the sake of doing less. It is an invitation to become more present in the life already unfolding around you. To listen without rushing toward a reply. To notice the light moving across a room. To let an ordinary day be enough.'},
  {type:'contents'},
  {type:'chapter',n:'01',title:'The quiet art of noticing',intro:'Attention is a kind of love.'},
  {type:'text',kicker:'CHAPTER ONE',title:'Begin where you are',text:'We often imagine that a meaningful life waits somewhere beyond the horizon: after the work is finished, after the house is tidy, after we finally have enough time. But life is not a waiting room. It is happening in the imperfect room we occupy now.\\n\\nStart by noticing one thing. The warmth of a mug in your hands. The sound of rain against a window. The familiar face across the table. Small observations gently return us to ourselves.'},
  {type:'quote',quote:'The present moment is the only place where life can be found.',cite:'A REMINDER TO RETURN'},
  {type:'illustration',caption:'A quiet afternoon, with nowhere else to be.'},
  {type:'chapter',n:'02',title:'Make room for stillness',intro:'Silence is not empty. It is spacious.'},
  {type:'text',kicker:'CHAPTER TWO',title:'A pause between things',text:'Stillness can be as modest as taking three breaths before opening the next message. It can be the decision to sit at the edge of the bed for a moment before the day begins.\\n\\nWe do not need to escape our routines to find quiet. We can create small clearings inside them. Let the kettle boil without checking your phone. Walk one block without a destination. Leave a little space between one task and the next.'},
  {type:'quote',quote:'You do not have to fill every silence. Some things grow there.',cite:'FROM THE AUTHOR'},
  {type:'chapter',n:'03',title:'The beauty of ordinary days',intro:'A life is made of little moments, not highlights alone.'},
  {type:'text',kicker:'CHAPTER THREE',title:'The everyday is enough',text:'There is beauty in the repeated: folding a warm towel, watering a plant, making the same breakfast. Familiarity can make us overlook these rituals, but they are the quiet architecture of a life.\\n\\nTry giving one ordinary task your full attention. Not to make it productive, but to let it be what it is. The world becomes richer when we stop demanding that every moment be extraordinary.'},
  {type:'illustration',caption:'A landscape that asks nothing of us.'},
  {type:'chapter',n:'04',title:'Living at your own pace',intro:'Your rhythm does not need to resemble anyone else’s.'},
  {type:'text',kicker:'CHAPTER FOUR',title:'A kinder measure of time',text:'Comparison has a way of making our own lives feel late. We see someone else’s milestones and begin measuring our days against a timeline that was never ours.\\n\\nThere is no universal schedule for becoming. Some seasons ask for growth; others ask for rest, repair, or simply staying. Listen for the pace that leaves you feeling alive rather than depleted. A slower answer can still be a brave one.'},
  {type:'quote',quote:'You are allowed to move through the world at the speed of your own becoming.',cite:'A NOTE FOR THE JOURNEY'},
  {type:'chapter',n:'05',title:'Carry the calm with you',intro:'Peace is a practice we can return to.'},
  {type:'text',kicker:'CHAPTER FIVE',title:'A practice, not a destination',text:'Slow living is not a perfect aesthetic or a permanent state of calm. There will be noisy days, hurried mornings, and moments when attention scatters. The practice is simply to return.\\n\\nReturn to your breath. Return to what matters. Return to the person beside you. Each time you remember, you begin again—and that is enough.'},
  {type:'end',title:'Thank you for reading',text:'May you find softness in the ordinary, space in the busy, and wonder in the things you already have.'},
  {type:'back'}
];

function esc(text){return String(text).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')}
function createPage(item,index){
  const page=document.createElement('div');page.className='page';
  let content='';
  const number=index>0&&index<pages.length-1?`<div class="page-number">${index}</div>`:'';
  if(item.type==='cover'){
    page.classList.add('cover-page');
    content=`<div class="page-content"><div class="cover-label">A BOOK ABOUT ATTENTION</div><h1>${item.title}</h1><div class="cover-motif"><i></i><i></i><i></i></div><div class="cover-author">${item.author}</div></div>`;
  }else if(item.type==='title'){
    content=`<div class="page-content page-title-page"><div class="title-small">BOOKVERSE EDITION</div><h1>The Art of<br><em>Slow Living</em></h1><div class="subtitle">A gentle guide to finding room in the everyday</div><div class="author-name">MIRA ELLISON</div></div>`;
  }else if(item.type==='contents'){
    content=`<div class="page-content page-contents"><div class="page-kicker">IN THIS BOOK</div><h2>Contents</h2><div class="page-rule"></div><ol><li><span>01 &nbsp; The quiet art of noticing</span><span>05</span></li><li><span>02 &nbsp; Make room for stillness</span><span>09</span></li><li><span>03 &nbsp; The beauty of ordinary days</span><span>12</span></li><li><span>04 &nbsp; Living at your own pace</span><span>15</span></li><li><span>05 &nbsp; Carry the calm with you</span><span>18</span></li></ol></div>`;
  }else if(item.type==='chapter'){
    content=`<div class="page-content chapter-page"><div class="chapter-number">CHAPTER ${item.n}</div><h1>${item.title}</h1><div class="page-rule"></div><p class="chapter-intro">${item.intro}</p></div>`;
  }else if(item.type==='text'){
    const paras=item.text.split('\\n\\n').map(p=>`<p>${esc(p)}</p>`).join('');
    content=`<div class="page-content text-page"><div class="page-kicker">${item.kicker}</div><h2>${item.title}</h2><div class="page-rule"></div>${paras}</div>`;
  }else if(item.type==='quote'){
    content=`<div class="page-content quote-page"><div class="quote-mark">“</div><blockquote>${item.quote}</blockquote><cite>${item.cite}</cite></div>`;
  }else if(item.type==='illustration'){
    content=`<div class="page-content illustration-page"><div class="illustration"><div class="sun"></div><div class="hill"></div><div class="hill hill2"></div><div class="tree"></div></div><p class="illustration-caption">${item.caption}</p></div>`;
  }else if(item.type==='end'){
    content=`<div class="page-content end-page"><div class="page-kicker">THE END</div><h1>${item.title}</h1><div class="page-rule"></div><p>${item.text}</p></div>`;
  }else if(item.type==='back'){
    page.classList.add('back-cover');content=`<div class="page-content"><div class="back-mark">B.</div><p>“A slower life is not a smaller life.<br>It is one that leaves room to notice.”</p></div>`;
  }
  page.innerHTML=content+number;return page;
}
// The page-turn engine pairs pages into leaves. Pad an odd page count with a blank page before building the leaves.
if(pages.length%2!==0)pages.splice(pages.length-1,0,{type:'blank'});
const pageEls=pages.map((p,i)=>{const e=createPage(p,i);e.classList.add(i%2?'pL':'pR');return e});


/* ===== Realistic page-turn engine: bending leaves, spring physics, drag ===== */
const N=pages.length/2,SEG=16,PW=460,PH=613;
const scene=document.getElementById('bookScene');
const $=s=>bookEl.querySelector(s),castL=$('.cL'),castR=$('.cR'),stL=$('.sL'),stR=$('.sR'),ground=$('.ground');
let W=400,H=533,s0=0,mobile=false,raf=0,last=0,drag=null,shift=0;
const clamp=(v,a,b)=>Math.min(b,Math.max(a,v)),RAD=Math.PI/180;
const mk=(c)=>{const d=document.createElement('div');d.className=c;return d};
function wrap(page,cls,left){const f=mk('fw '+cls),pg=mk('pg');pg.style.left=left;pg.appendChild(page);f.append(pg,mk('sh'));return f}
const leaves=[];
for(let i=0;i<N;i++){
  const A=pageEls[2*i],B=pageEls[2*i+1],el=mk('leaf'),flat=mk('flat'),segs=mk('segs'),sg=[];
  flat.append(wrap(A,'fr','0'),wrap(B,'bk','0'));
  let parent=segs;
  for(let k=0;k<SEG;k++){
    const s=mk('seg');
    s.append(wrap(A.cloneNode(true),'fr s',`calc(var(--w) * ${-k})`),wrap(B.cloneNode(true),'bk s',`calc(var(--w) * ${k+1} - var(--W))`));
    parent.appendChild(s);parent=s;
    sg.push({s,f:s.children[0].lastChild,b:s.children[1].lastChild});
  }
  el.append(flat,segs);bookEl.appendChild(el);
  leaves.push({el,flat,segs,sg,t:0,v:0,base:0,target:0,moving:null});
}
const flipped=()=>leaves.filter(l=>l.base).length;

function layout(){
  mobile=innerWidth<=700;
  const aw=scene.clientWidth,ah=scene.clientHeight,maxW=ah*.95*PW/PH;
  W=Math.floor(mobile?Math.min(aw*.92,maxW):Math.min(aw*.485,maxW,540));H=W*PH/PW;
  bookEl.style.cssText=`--W:${W}px;--H:${H}px;--w:${W/SEG}px;--s:${W/PW}`;
  render(true);
}
function pose(L){
  const t=L.t,th=-180*t,sn=Math.pow(Math.sin(Math.PI*t),.6);
  const bend=(12+clamp(L.v*15,-40,40))*sn;       // curl grows with page speed
  let a=th;
  L.sg.forEach((o,k)=>{
    const d=k?bend/SEG*(.3+1.4*k/(SEG-1)):th;
    if(k)a+=d;
    o.s.style.transform=`rotateY(${d}deg)`;
    o.f.style.opacity=clamp(.5*(1-Math.cos(a*RAD)),0,.55);
    o.b.style.opacity=clamp(.3*(1-Math.cos((a+180)*RAD)),0,.4);
  });
}
function render(force){
  let act=null;
  leaves.forEach((L,i)=>{
    const mv=(L.t>0&&L.t<1)||Math.abs(L.v)>.01||(drag&&drag.leaf===L);
    if(mv)act=L;
    if(mv!==L.moving||force){L.moving=mv;L.segs.style.display=mv?'block':'none';L.flat.style.display=mv?'none':'block'}
    if(mv)pose(L);else L.flat.style.transform=`rotateY(${-180*L.t}deg)`;
    L.el.style.transform=`translateZ(${mv?9:(L.t>.5?i*.6:(N-i)*.6)}px)`;
    L.el.style.visibility=(mobile&&!mv&&L.t>=1)?'hidden':'visible';
  });
  const c0=leaves[0].t,cL=leaves[N-1].t,T=act?act.t:0;
  const cast=(el,u)=>{el.style.opacity=u>0?.6*Math.sin(clamp(u,0,.5)*2*Math.PI):0;el.style.transform=`translateZ(7px) scaleX(${clamp(.3+1.5*u,0,1)})`};
  cast(castR,T);cast(castL,1-T);
  let rem=0;leaves.forEach(l=>rem+=1-l.t);
  stR.style.width=(W+2+rem*.6)+'px';stL.style.width=(W+2+(N-rem)*.6)+'px';
  stL.style.opacity=(mobile||c0===0)?0:1;stR.style.opacity=cL===1?0:1;
  shift=mobile?-W/2:W/2*(cL+c0-1);
  bookEl.style.transform=`translate3d(${shift}px,0,0)`;
  const gl=-W*c0,gr=W*(1-cL);
  ground.style.left=(gl-24)+'px';ground.style.width=(gr-gl+48)+'px';
}
function frame(now){
  const dt=Math.min(.033,(now-last)/1000||.016);last=now;let busy=false;
  leaves.forEach(L=>{
    const dg=drag&&drag.leaf===L,k=dg?900:75,c=dg?2*Math.sqrt(k)*.9:15;
    L.v+=(k*(L.target-L.t)-c*L.v)*dt;L.t+=L.v*dt;
    if(L.t<0||L.t>1){L.t=clamp(L.t,0,1);L.v=0}
    if(!dg&&Math.abs(L.target-L.t)<.0008&&Math.abs(L.v)<.01){L.t=L.target;L.v=0}
    else busy=true;
  });
  render();raf=busy?requestAnimationFrame(frame):0;
}
const kick=()=>{if(!raf){last=performance.now();raf=requestAnimationFrame(frame)}};

function ui(){
  const f=flipped(),cur=Math.min(2*N,2*f+1);
  pageCurrent.textContent=f===0?'1':f===N?2*N:`${2*f}–${2*f+1}`;pageTotal.textContent=2*N;
  const p=Math.round(cur/(2*N)*100);progressFill.style.width=p+'%';progressText.textContent=p+'% READ';
  prevBtn.disabled=f===0;nextBtn.disabled=f===N;prevBtn.style.opacity=f===0?.35:1;nextBtn.style.opacity=f===N?.35:1;
}
function setBase(i,b,v=0){const L=leaves[i];L.base=b;L.target=b;L.v+=v;kick();ui()}
function go(d){const f=flipped();if(d>0&&f<N)setBase(f,1,2.4);else if(d<0&&f>0)setBase(f-1,0,-2.4)}

/* pointer: drag a page from anywhere, tap to turn, hover to peek the corner */
const rel=e=>{const r=scene.getBoundingClientRect();return{dx:e.clientX-(r.left+r.width/2+shift),dy:e.clientY-(r.top+r.height/2)}};
scene.addEventListener('pointerdown',e=>{
  if(!isReaderOpen||e.button>0)return;
  const{dx,dy}=rel(e);
  if(Math.abs(dy)>H/2+14||Math.abs(dx)>W+14)return;
  drag={x0:e.clientX,dx0:dx,moved:false,leaf:null,right:dx>0};
  scene.setPointerCapture(e.pointerId);scene.style.cursor='grabbing';
});
scene.addEventListener('pointermove',e=>{
  const{dx,dy}=rel(e);
  if(!drag){
    if(mobile||e.pointerType!=='mouse')return;
    const f=flipped(),i=dx>0?f:f-1,near=Math.abs(dy)<H/2&&Math.abs(dx)>W*.78&&Math.abs(dx)<W+14&&i>=0&&i<N;
    leaves.forEach((L,j)=>L.target=(near&&j===i)?(L.base?.93:.07):L.base);
    scene.style.cursor=near?'grab':'default';kick();return;
  }
  const m=e.clientX-drag.x0;
  if(!drag.moved){
    if(Math.abs(m)<6)return;
    const f=flipped();let i=drag.right?f:f-1,right=drag.right;
    if(mobile){right=m<0;i=right?f:f-1}
    if(i<0||i>=N){drag=null;return}
    leaves.forEach(L=>L.target=L.base);
    Object.assign(drag,{moved:true,leaf:leaves[i],i,right});
  }
  const g=clamp(Math.abs(drag.dx0)/W,.18,1);
  const u=mobile?(drag.right?1:-1)+2*m/(W*.75):dx/(g*W);
  drag.leaf.target=Math.acos(clamp(u,-1,1))/Math.PI;kick();
});
const endDrag=e=>{
  if(!drag)return;const d=drag;drag=null;scene.style.cursor='default';
  if(!d.moved){const{dx}=rel(e);go(mobile?(dx>W*.2?1:-1):(d.right?1:-1))}
  else{const L=d.leaf;setBase(d.i,L.v>1.1?1:L.v<-1.1?0:(L.t>.5?1:0))}
};
scene.addEventListener('pointerup',endDrag);scene.addEventListener('pointercancel',endDrag);
scene.addEventListener('pointerleave',()=>{if(!drag){leaves.forEach(L=>L.target=L.base);kick()}});

function openReader(){
  libraryView.classList.add('hidden');readerView.classList.remove('hidden');isReaderOpen=true;
  leaves.forEach(L=>{L.t=L.v=L.base=L.target=0});
  layout();requestAnimationFrame(layout);ui();
}
function closeReader(){readerView.classList.add('hidden');libraryView.classList.remove('hidden');isReaderOpen=false}
readBtn.addEventListener('click',openReader);
backBtn.addEventListener('click',closeReader);
prevBtn.addEventListener('click',()=>go(-1));nextBtn.addEventListener('click',()=>go(1));
prevEdge.addEventListener('click',()=>go(-1));nextEdge.addEventListener('click',()=>go(1));
document.addEventListener('keydown',e=>{
  if(!isReaderOpen)return;
  if(e.key==='ArrowRight'){e.preventDefault();go(1)}
  if(e.key==='ArrowLeft'){e.preventDefault();go(-1)}
  if(e.key==='Escape'&&document.fullscreenElement)document.exitFullscreen();
});
fullscreenBtn.addEventListener('click',async()=>{
  const target=document.querySelector('.reader-view');
  try{if(!document.fullscreenElement)await target.requestFullscreen();else await document.exitFullscreen();}
  catch{showToast('Fullscreen tidak tersedia di browser ini.')}
});
document.addEventListener('fullscreenchange',()=>isReaderOpen&&setTimeout(layout,60));
window.addEventListener('resize',()=>isReaderOpen&&layout());
const aboutModal=document.getElementById('aboutModal');
document.getElementById('aboutBtn').addEventListener('click',()=>aboutModal.classList.remove('hidden'));
document.getElementById('closeModal').addEventListener('click',()=>aboutModal.classList.add('hidden'));
document.getElementById('modalOk').addEventListener('click',()=>aboutModal.classList.add('hidden'));
aboutModal.addEventListener('click',e=>{if(e.target===aboutModal)aboutModal.classList.add('hidden')});
