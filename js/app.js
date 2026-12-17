/* LOOK-IN · MOOD FILE app */
const KAKAO='https://pf.kakao.com/_xbxoExbX';
const $=s=>document.querySelector(s);
const binder=$('#binder'),pl=$('#pl'),pr=$('#pr');
const mq=matchMedia('(min-width:960px) and (min-height:600px)');
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
let screen='cover',cur=0,ans=new Array(45).fill(0),who={name:''},RES=null,busy=false,done=false,turning=false,fast=false,linkState='';
let look=(()=>{try{return localStorage.getItem('lookin-g')||'w'}catch(e){return 'w'}})();
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function bc(seed,n){n=n||34;let s=0;for(const ch of String(seed))s=(s*31+ch.charCodeAt(0))>>>0;let o='';for(let i=0;i<n;i++){s=(s*1103515245+12345)>>>0;o+='<i style="width:'+(1+(s%3))+'px;margin-right:'+(1+((s>>3)%2))+'px"></i>'}return o}
function tag(lines,code,seed,cls){return '<div class="tag '+(cls||'')+'"><div>'+lines.map(l=>'<p>'+l+'</p>').join('')+'</div><div><div class="bars">'+bc(seed)+'</div><p>'+code+'</p></div></div>'}
const TAGS='<div class="tags">'+tag(['PRODUCT','LOOK-IN','CODE','MOOD'],'LKV · MF-045','lookin-product')+tag(['FILE','No.','AW'],'1:1 CONSULT','lookin-file','t2')+'</div>';
function toast(t){const el=$('#toast');el.textContent=t;el.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(()=>el.classList.remove('on'),2200)}

/* ---------- screens: L = left page, R = right page, M = single page ---------- */
const view={
cover(){const R='<div class="inner cover">'+TAGS+'<div class="strip mono"><span>FILE 01 / 01</span></div>'+
 '<div style="height:70px;flex:none"></div>'+
 '<div class="call"><div><q>“MOOD”</q><span>Inner Image</span></div><div><q>“VIBE”</q><span>Your Aura</span></div><div><q>“LOOK”</q><span>1:1 Styling</span></div></div>'+
 '<div class="fig" role="img" aria-label="LOOK-IN 룩 이미지"></div>'+
 '<h1 class="wide title">LOOK-IN PROJECT</h1>'+
 '<p class="lede">룩은 체형과 외관만으로 완성되지 않습니다.<br>당신이 가진 무드와 바이브가 전체 룩을 만듭니다.<br>45개의 문장으로 나의 내적인 이미지를 먼저 찾아보세요.</p>'+
 '<div class="cta"><button class="btn" data-act="open">Open the file <span>→</span></button></div>'+
 '<div class="foot"><span>LOOKIVE</span><span>MOOD FILE · 45Q · 6MIN</span></div></div>';return{R:R,M:R}},
info(){const steps='<ol class="steps">'+
 '<li><span class="no">01</span><div><b class="wide">Mood file</b><em>45문항 · 약 6분</em><p>9가지 무드 중 나의 메인·서브 무드를 찾아요.</p></div></li>'+
 '<li><span class="no">02</span><div><b class="wide">1:1 Diagnosis</b><em>골격 · 퍼스널컬러 12톤</em><p>컨설턴트가 직접 골격과 퍼스널컬러를 진단해요.</p></div></li>'+
 '<li><span class="no">03</span><div><b class="wide">Final report</b><em>무드 × 골격 × 컬러</em><p>세 가지를 합친 종합 리포트와 코디북을 같은 링크로 받아요.</p></div></li></ol>';
 const L='<div class="inner how">'+TAGS+'<p class="kick">FILE 00 · HOW IT WORKS</p><h2 class="wide h2">3 steps<br>to your look</h2>'+steps+
 '<p class="disc">이 검사는 성격을 판정하는 진단이 아니라 1:1 컨설팅의 출발점이에요.</p><div class="foot"><span>LOOKIVE</span><span>LOOK-IN PROJECT</span></div></div>';
 const form='<p class="kick">STEP 00 · FITTING CARD</p><h2 class="wide h2">Who\'s<br>in the file?</h2>'+
 '<div class="nametag"><label for="f-name">NAME · 이름</label><input id="f-name" placeholder="홍길동" autocomplete="name" maxlength="30" value="'+esc(who.name)+'"><div class="bars">'+bc('nametag',40)+'</div></div>'+
 '<label class="agree"><input type="checkbox" id="f-agree"><span>개인정보 수집·이용에 동의합니다. (필수)<br>이름과 문항 응답을 결과 안내와 1:1 컨설팅에만 사용합니다.</span></label>'+
 '<button class="btn" id="b-start" disabled data-act="start">Start fitting <span>→</span></button>';
 const R='<div class="inner info"><div class="strip mono"><span>FILE 01 / 01</span></div><div style="height:40px"></div><div class="formwrap">'+form+'</div></div>';
 const M='<div class="inner info">'+TAGS+'<div class="formwrap">'+form+'</div><div class="m-steps"><p class="kick">HOW IT WORKS</p>'+steps+'</div></div>';
 return{L:L,R:R,M:M}},
q(){const L='<div class="inner qL"><p class="kick">MOOD FILE · QUESTION</p><div class="wide qno" data-qno></div><div class="tape"><div class="fill" data-fill></div><div class="pin mono" data-pin></div></div>'+
 '<p class="kick gap">평소의 나와 가까운 정도를 골라 주세요</p><p class="hint">키보드 1–5로도 답할 수 있어요.<br>‘보통’은 가급적 피해 주세요.</p>'+
 '<div class="qnav"><button class="btn ghost" data-act="prev">← Back</button></div><div class="foot"><span>LOOKIVE</span><span>MOOD FILE · 45Q</span></div></div>';
 const R='<div class="inner qR"><div class="strip mono"><span data-qc></span></div><p class="qtext" data-qt></p><div class="scale" data-scale role="group" aria-label="답변"></div><p class="hint2" data-hint></p><button class="btn" id="b-done" style="display:none" data-act="finish">See my mood →</button></div>';
 const M='<div class="inner qM"><div class="tape"><div class="fill" data-fill></div><div class="pin mono" data-pin></div></div><div class="qhead"><div class="wide qno" data-qno></div><span class="kick">평소의 나와 가까운 정도</span></div>'+
 '<p class="qtext" data-qt></p><div class="scale" data-scale role="group" aria-label="답변"></div><p class="hint2" data-hint></p><button class="btn" id="b-done" style="display:none" data-act="finish">See my mood →</button><div class="qnav"><button class="btn ghost" data-act="prev">← Back</button></div></div>';
 return{L:L,R:R,M:M}},
loading(){const R='<div class="inner"><div class="loading">OPENING FILE…</div></div>';return{L:R,R:R,M:R}},
missing(){const R='<div class="inner cover">'+TAGS+'<div style="height:120px"></div><p class="kick">FILE NOT FOUND</p><h2 class="wide h2">This file<br>is closed.</h2><p class="lede" style="margin:0;text-align:left">링크가 잘못되었거나 결과가 삭제되었어요.<br>링크를 다시 확인하거나 새로 검사해 주세요.</p><div class="cta" style="justify-content:flex-start"><button class="btn kr" data-act="restart">새로 검사하기 →</button></div></div>';return{L:'<div class="inner"></div>',R:R,M:R}},
result(){return resultView()}
};

function figHTML(main,cls){const m=T[main];return '<figure class="look '+(cls||'')+'"><div class="gtog" role="group" aria-label="코디 성별"><button data-g="w" class="'+(look==='w'?'on':'')+'">WOMEN</button><button data-g="m" class="'+(look==='m'?'on':'')+'">MEN</button></div>'+
 '<img data-look src="'+LOOK_IMG(look,main)+'" alt="'+m.en+' 코디 예시 ('+(look==='m'?'남성':'여성')+')" onload="this.classList.add(\'ok\')">'+
 '<figcaption class="mono"><span>LOOK '+m.code+' · '+m.en.replace('THE ','')+'</span><span>AI 생성 코디 예시</span></figcaption></figure>'}
function row(k,v,cls){return '<div class="row"><span class="k">'+k+'</span><span class="v '+(cls||'')+'">'+v+'</span></div>'}
function sw(c,label){return '<span class="swatch"><i style="background:'+c+'"></i><small>'+(label||c)+'</small></span>'}

function resultView(){
 const r=RES,sc=score(r.answers),m=T[sc.main],sb=T[sc.sub],no=String(r.id||'').slice(-6).toUpperCase();
 const b=BODY[r.body],t=TONES[r.tone],rep=!!(b&&t),g=look;let d=0;const D=ms=>' style="--d:'+(d=ms)+'ms"';
 const bars=sc.rank.map((x,i)=>'<div class="rk '+(x===sc.main?'on':x===sc.sub?'sub':'')+'"><span>'+T[x].code+'</span><b>'+T[x].en.replace('THE ','')+'</b><em><i style="--w:'+Math.max(sc.s[x],3)+'%;--d:'+(250+i*90)+'ms"></i></em><span class="v">'+sc.s[x]+'</span></div>').join('');
 let h='<div class="r-tags"><div class="tags">'+tag(['LOOK-IN','FILE','No.'],no||'------','no'+no)+tag(['MOOD',m.code],new Date(r.at||Date.now()).toLocaleDateString('ko-KR'),m.en,'t2')+'</div></div>'+
 '<div class="strip mono"><span>'+(rep?'FINAL REPORT':'RESULT')+'</span></div>'+
 '<div class="reading rv"'+D(0)+'><p class="lab">READING YOUR FILE · 9 MOODS</p>'+bars+'</div>'+
 '<div class="r-call rv"'+D(1250)+'><div><q>'+m.en.replace('THE ','')+'</q><span>Main Mood</span></div><div><q>'+sb.en.replace('THE ','')+'</q><span>Sub Mood</span></div><div><q>'+esc(r.name)+'</q><span>Fitting for</span></div></div>'+
 '<h1 class="wide r-title rv"'+D(1400)+'>'+m.en+'</h1><p class="r-kr rv"'+D(1700)+'>'+m.kr+' · '+m.line+'</p>';
 h+='<div class="rv"'+D(1900)+'>'+figHTML(sc.main,'m')+'</div>';
 if(rep){
  h+='<section class="formula rv"'+D(2000)+'><p class="lab">YOUR LOOK FORMULA</p><div class="fx">'+
   '<div><span>MOOD</span><b class="wide">'+m.en.replace('THE ','')+'</b><em>'+m.kr+'</em></div><i>×</i>'+
   '<div><span>BODY</span><b class="wide">'+b.en+'</b><em>'+b.kr+' 골격</em></div><i>×</i>'+
   '<div><span>COLOR</span><b class="wide">'+t.en+'</b><em>'+t.kr+'</em></div></div>'+
   '<p class="fx-line">'+m.kr+'의 '+m.adj+' 무드를, '+b.kr+' 골격에 맞는 실루엣과 '+t.kr+'의 컬러로 입어요.</p></section>';
 }
 h+='<section class="sec rv"'+D(2100)+'><div class="sec-h"><span class="mono">01</span><b class="wide">Mood</b><em>'+m.kr+' / '+sb.kr+'</em></div>'+
  row('MOOD',m.mood,'strong')+row('KEYWORD',m.kw.map(k=>'<em class="chip">'+k+'</em>').join(''))+
  row('PALETTE','<span class="sw">'+m.pal.map(c=>sw(c)).join('')+'</span>')+row('SILHOUETTE',m.sil)+
  row('KEY ITEMS','<span class="items" data-items>'+itemsHTML(sc.main)+'</span>')+row('LESS OF',m.avoid)+
  row('BLEND','<b>'+m.en+'</b> 위에 <b>'+sb.en+'</b>의 결이 겹쳐 있어요. 베이스는 '+m.kw[0]+', 포인트 한 가지는 '+sb.kw[0]+'로 가져가 보세요.')+'</section>';
 if(rep){
  h+='<section class="sec rv"'+D(2200)+'><div class="sec-h"><span class="mono">02</span><b class="wide">Body</b><em>'+b.kr+' 골격</em></div>'+
   row('TYPE','<b>'+b.en+'</b> · '+b.kr+'<small class="sub">'+b.feat+'</small>')+row('BEST FIT',b.good)+row('FABRIC',b.fabric)+row('LESS OF',b.less)+row('POINT',b.point)+
   row('WITH '+m.en.replace('THE ',''),'<b>'+TIP[sc.main][r.body]+'</b>')+'</section>';
  const rec=RECIPE[sc.main];
  h+='<section class="sec rv"'+D(2300)+'><div class="sec-h"><span class="mono">03</span><b class="wide">Color</b><em>'+t.kr+'</em></div>'+
   row('TONE','<b>'+t.en+'</b> · '+t.kr+'<small class="sub">'+t.desc+'</small>')+
   row('BEST COLORS','<span class="sw">'+['light','mid','dark','soft','main','deep'].map(k=>sw(t.c[k])).join('')+'</span>')+
   row('MY PALETTE','<span class="remix"><span class="from">'+m.pal.map(c=>'<span class="swatch sm"><i style="background:'+c+'"></i></span>').join('')+'</span><span class="arrow">→</span><span class="sw">'+rec.map((k,i)=>sw(t.c[k],ROLE[i])).join('')+'</span></span><small class="sub">'+m.kr+' 무드의 컬러 구성을 '+t.kr+' 톤으로 바꿨어요. BASE와 MAIN을 넓게, POINT는 작은 면적에.</small>')+
   row('METAL',t.metal)+row('LESS OF',t.avoid)+'</section>';
  if(r.comment)h+='<section class="sec rv"'+D(2400)+'><div class="sec-h"><span class="mono">04</span><b class="wide">Consultant note</b><em>1:1 SESSION</em></div><p class="note" style="padding:16px 0;font-size:14.5px;line-height:1.85">'+esc(r.comment)+'</p></section>';
 }else{
  h+='<section class="next rv"'+D(2200)+'><p class="lab">NEXT · 1:1 DIAGNOSIS</p><p class="q">골격과 퍼스널컬러 진단을 마치면,<br class="dk"> 이 링크에서 종합 리포트가 완성돼요.</p><p class="linkstate" data-ls>'+linkMsg()+'</p></section>';
 }
 h+='<div class="ask rv"'+D(2400)+'><p class="lab">1:1 SESSION NOTE</p><p class="q">'+m.ask+'</p></div>'+
  '<div class="r-cta rv"'+D(2450)+'><a class="btn kr" href="'+KAKAO+'" target="_blank" rel="noopener">1:1 컨설팅 신청 →</a><button class="btn ghost kr" data-act="copy">결과 링크 복사</button>'+(rep?'<button class="btn ghost kr" data-act="print">PDF 저장</button>':'')+'<button class="btn ghost kr" data-act="restart">처음으로</button></div>'+
  '<p class="disc rv"'+D(2500)+'>이 결과는 1:1 컨설팅의 대화 출발점이에요. 성격을 판정하거나 진단하는 검사가 아닙니다. 코디 이미지는 AI로 만든 예시예요.</p><div class="foot"><span>LOOKIVE</span><span>LOOK-IN PROJECT</span></div>';
 const R='<div class="inner rR">'+h+'</div>';
 return{L:'<div class="inner rL">'+figHTML(sc.main)+'</div>',R:R,M:R}
}
function itemsHTML(main){return T[main].items[look].map((x,i)=>'<span><small>0'+(i+1)+'</small>'+x+'</span>').join('')}
function linkMsg(){return linkState==='ok'?'결과 링크가 만들어졌어요. 아래 ‘결과 링크 복사’로 저장해 두세요.':linkState==='fail'?'링크 저장에 실패했어요. 이 화면을 캡처해 두거나 잠시 후 새로고침 없이 다시 시도해 주세요.':'결과 링크를 만드는 중이에요…'}

/* ---------- paint & turn ---------- */
function paint(){
 const v=view[screen]();const sp=mq.matches;
 binder.classList.toggle('closed',screen==='cover');
 if(sp){pl.innerHTML=v.L||'<div class="inner"></div>';pr.innerHTML=v.R}else{pl.innerHTML='';pr.innerHTML=v.M}
 binder.classList.toggle('fast',fast);
 if(screen==='q')renderQ(false);
 if(screen==='info')chk();
}
function turn(next){
 if(reduce||turning){screen=next;paint();return Promise.resolve()}
 turning=true;binder.classList.add('turning');
 const sp=mq.matches,wasOpen=!binder.classList.contains('closed');
 const fl=document.createElement('div');fl.className='flipper';
 fl.style.cssText='left:'+pr.offsetLeft+'px;top:'+pr.offsetTop+'px;width:'+pr.offsetWidth+'px;height:'+pr.offsetHeight+'px';
 const front=pr.cloneNode(true);front.removeAttribute('id');front.classList.add('face','front');
 const st=pr.querySelector('.inner')?pr.querySelector('.inner').scrollTop:0;
 let ghost=null;
 if(sp&&wasOpen){ghost=pl.cloneNode(true);ghost.removeAttribute('id');ghost.classList.add('pghost');ghost.style.cssText='left:'+pl.offsetLeft+'px;top:'+pl.offsetTop+'px;width:'+pl.offsetWidth+'px;height:'+pl.offsetHeight+'px';binder.appendChild(ghost)}
 screen=next;paint();
 const back=document.createElement('section');back.className='page pl face back'+(sp?'':' blank');back.innerHTML=sp?pl.innerHTML:'';
 fl.append(front,back);binder.appendChild(fl);
 if(st)front.querySelector('.inner').scrollTop=st;
 if(sp)pl.classList.add('hold');
 const cast=document.createElement('div');cast.className='cast';pr.appendChild(cast);
 return new Promise(res=>{
  const end=()=>{fl.remove();ghost&&ghost.remove();cast.remove();pl.classList.remove('hold');binder.classList.remove('turning');turning=false;res()};
  fl.addEventListener('animationend',e=>{if(e.target===fl)end()});
  setTimeout(()=>{if(turning)end()},2600);
  requestAnimationFrame(()=>requestAnimationFrame(()=>fl.classList.add('go')));
 })
}
function swap(next){screen=next;paint();pr.classList.remove('fade-in');pl.classList.remove('fade-in');void pr.offsetWidth;pr.classList.add('fade-in');if(mq.matches)pl.classList.add('fade-in');scrollTo(0,0)}

/* ---------- questions ---------- */
function all(sel){return document.querySelectorAll(sel)}
function renderQ(anim){
 cur=Math.max(0,Math.min(44,cur));const qi=ORDER[cur],nA=ans.filter(Boolean).length;
 all('[data-qt]').forEach(el=>{el.textContent=Q[qi][1];if(anim!==false){el.classList.remove('in');void el.offsetWidth;el.classList.add('in')}});
 all('[data-scale]').forEach(el=>el.innerHTML=SCALE.map(([v,t])=>'<button class="'+(v==='3'?'mid ':'')+(ans[qi]==v?'sel':'')+'" data-v="'+v+'" aria-label="'+v+' '+t+'"'+(ans[qi]==v?' aria-pressed="true"':'')+'><b>'+v+'</b><small>'+t+'</small></button>').join(''));
 all('[data-fill]').forEach(el=>el.style.width=(nA/45*100)+'%');
 all('[data-pin]').forEach(el=>{el.style.left=Math.max(4,Math.min(96,nA/45*100))+'%';el.textContent=nA+' / 45'});
 all('[data-qno]').forEach(el=>el.innerHTML=String(cur+1).padStart(2,'0')+'<small>/45</small>');
 all('[data-qc]').forEach(el=>el.textContent='Q '+String(cur+1).padStart(2,'0')+' / 45');
 all('#b-done').forEach(el=>el.style.display=ans.every(Boolean)?'inline-flex':'none');
}
const nextGap=()=>ORDER.findIndex(q=>!ans[q]);
function pick(v){if(busy||done||turning)return;ans[ORDER[cur]]=v;renderQ(false);busy=true;
 setTimeout(()=>{busy=false;const gap=nextGap();
  if(gap===-1){finish();return}
  if(cur<44)cur++;else{cur=gap;all('[data-hint]').forEach(el=>el.textContent='건너뛴 문항이 있어요. 이 문항에 답하면 결과가 나와요.')}
  renderQ()},240)}
function prev(){if(busy||turning)return;if(cur>0){cur--;renderQ()}else swap('info')}

/* ---------- finish & save ---------- */
function finish(){if(done)return;const gap=nextGap();if(gap!==-1){cur=gap;renderQ();return}done=true;
 RES={id:Date.now().toString(36)+Math.random().toString(36).slice(2,6),at:new Date().toISOString(),name:who.name,answers:ans.slice()};
 const sc=score(RES.answers);new Image().src=LOOK_IMG(look,sc.main);
 linkState='';save();fast=false;
 setTimeout(()=>turn('result').then(()=>{const i=pr.querySelector('.inner');if(i)i.scrollTop=0;scrollTo(0,0)}),120);
}
async function save(){
 try{const res=await api({action:'save',r:{id:RES.id,name:RES.name,answers:RES.answers}});
  if(res&&res.ok){RES.id=res.id;RES.k=res.k;history.replaceState(null,'','?id='+encodeURIComponent(res.id)+'&k='+encodeURIComponent(res.k));linkState='ok'}else linkState='fail';
 }catch(e){linkState='fail'}
 all('[data-ls]').forEach(el=>el.textContent=linkMsg());
}
async function load(id,k){
 binder.classList.remove('closed');screen='loading';paint();
 try{const res=await api({action:'get',id:id,k:k});
  if(res&&res.ok&&res.r){RES=Object.assign({},res.r,{k:k});if(RES.gender==='m'||RES.gender==='w')look=RES.gender;linkState='ok';fast=true;screen='result';paint();return}
 }catch(e){}
 screen='missing';paint();
}

/* ---------- events ---------- */
function chk(){const n=$('#f-name'),a=$('#f-agree'),b=$('#b-start');if(n&&a&&b)b.disabled=!(n.value.trim()&&a.checked)}
document.addEventListener('input',e=>{if(e.target.id==='f-name'){who.name=e.target.value;chk()}});
document.addEventListener('change',e=>{if(e.target.id==='f-agree')chk()});
document.addEventListener('keydown',e=>{
 if(screen==='q'&&/^[1-5]$/.test(e.key)&&!e.metaKey&&!e.ctrlKey){pick(+e.key)}
 if(screen==='info'&&e.key==='Enter'&&e.target.id==='f-name'){const b=$('#b-start');if(b&&!b.disabled)b.click()}
});
document.addEventListener('click',async e=>{
 const v=e.target.closest('[data-v]');if(v){pick(+v.dataset.v);return}
 const gb=e.target.closest('[data-g]');if(gb){look=gb.dataset.g;try{localStorage.setItem('lookin-g',look)}catch(_){}
  const main=score(RES.answers).main;all('[data-look]').forEach(im=>{im.classList.remove('ok');im.src=LOOK_IMG(look,main);im.alt=T[main].en+' 코디 예시 ('+(look==='m'?'남성':'여성')+')'});
  all('[data-g]').forEach(x=>x.classList.toggle('on',x.dataset.g===look));all('[data-items]').forEach(x=>x.innerHTML=itemsHTML(main));return}
 const a=e.target.closest('[data-act]');if(!a)return;const act=a.dataset.act;
 if(act==='open'){turn('info').then(()=>{const n=$('#f-name');if(n&&mq.matches)n.focus({preventScroll:true})})}
 else if(act==='start'){who.name=($('#f-name').value||'').trim().slice(0,30);if(!who.name)return;cur=0;done=false;swap('q')}
 else if(act==='prev')prev();
 else if(act==='finish')finish();
 else if(act==='copy'){if(!RES||!RES.k){toast(linkState==='fail'?'링크 저장에 실패했어요. 화면을 캡처해 주세요.':'링크를 만드는 중이에요. 잠시 후 다시 눌러 주세요.');return}
  const url=location.origin+location.pathname+'?id='+encodeURIComponent(RES.id)+'&k='+encodeURIComponent(RES.k);
  try{await navigator.clipboard.writeText(url);toast('결과 링크를 복사했어요.')}catch(_){prompt('이 링크를 복사해 두세요',url)}}
 else if(act==='print')window.print();
 else if(act==='restart'){history.replaceState(null,'',location.pathname);RES=null;done=false;cur=0;ans=new Array(45).fill(0);fast=false;screen='cover';paint();scrollTo(0,0)}
});
mq.addEventListener('change',()=>{if(!turning)paint()});
document.addEventListener('scroll',e=>{const t=e.target;if(t&&t.classList&&t.classList.contains('rR'))t.classList.toggle('scrolled',t.scrollTop>24)},true);

/* ---------- boot ---------- */
(function(){const p=new URLSearchParams(location.search);const id=p.get('id'),k=p.get('k');
 if(id&&k)load(id,k);else{screen='cover';paint()}})();
