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
const TAGS='<div class="tags">'+tag(['PRODUCT','LOOK-IN','CODE','MOOD'],'LKV · MF-045','lookin-product')+tag(['FILE','No.','AW'],'COORDI BOOK','lookin-file','t2')+'</div>';
function toast(t){const el=$('#toast');el.textContent=t;el.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(()=>el.classList.remove('on'),2200)}
const dateOf=r=>new Date(r.at||Date.now()).toLocaleDateString('ko-KR');
const noOf=r=>String(r.id||'').slice(-6).toUpperCase()||'------';

/* ---------- screens: L = left page, R = right page, M = single page ---------- */
const view={
cover(){const R='<div class="inner cover">'+TAGS+'<div class="strip mono"><span>FILE 01 / 01</span></div>'+
 '<div style="height:70px;flex:none"></div>'+
 '<div class="call"><div><q>“MOOD”</q><span>Inner Image</span></div><div><q>“VIBE”</q><span>Your Aura</span></div><div><q>“LOOK”</q><span>Coordi Book</span></div></div>'+
 '<div class="fig" role="img" aria-label="LOOK-IN 룩 이미지"></div>'+
 '<h1 class="wide title">LOOK-IN PROJECT</h1>'+
 '<p class="lede">룩은 체형과 외관만으로 완성되지 않습니다.<br>당신이 가진 무드와 바이브가 전체 룩을 만듭니다.<br>45개의 문장으로 나의 내적인 이미지를 먼저 찾아보세요.</p>'+
 '<div class="cta"><button class="btn" data-act="open">Open the file <span>→</span></button></div>'+
 '<div class="foot"><span>LOOKIVE</span><span>MOOD FILE · 45Q · 6MIN</span></div></div>';return{R:R,M:R}},
info(){const steps='<ol class="steps">'+
 '<li><span class="no">01</span><div><b class="wide">Mood file</b><em>45문항 · 약 6분</em><p>9가지 무드 중 나의 메인·서브 무드를 찾아요.</p></div></li>'+
 '<li><span class="no">02</span><div><b class="wide">Body analysis</b><em>스트레이트 · 웨이브 · 내추럴</em><p>룩카이브가 체형을 분석해 세 가지 골격의 비율로 기록해요.</p></div></li>'+
 '<li><span class="no">03</span><div><b class="wide">Coordi book</b><em>무드 × 체형</em><p>무드와 체형을 합친 나만의 코디북 한 장을 같은 링크로 받아요.</p></div></li></ol>';
 const L='<div class="inner how">'+TAGS+'<p class="kick">FILE 00 · HOW IT WORKS</p><h2 class="wide h2">3 steps<br>to your look</h2>'+steps+
 '<p class="disc">이 검사는 성격을 판정하는 진단이 아니라 나만의 룩을 찾는 출발점이에요.</p><div class="foot"><span>LOOKIVE</span><span>LOOK-IN PROJECT</span></div></div>';
 const form='<p class="kick">STEP 00 · FITTING CARD</p><h2 class="wide h2">Who\'s<br>in the file?</h2>'+
 '<div class="nametag"><label for="f-name">NAME · 이름</label><input id="f-name" placeholder="홍길동" autocomplete="name" maxlength="30" value="'+esc(who.name)+'"><div class="bars">'+bc('nametag',40)+'</div></div>'+
 '<label class="agree"><input type="checkbox" id="f-agree"><span>개인정보 수집·이용에 동의합니다. (필수)<br>이름과 문항 응답을 결과 안내와 코디북 제작에만 사용합니다.</span></label>'+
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
result(){return moodView()},
book(){return bookView()}
};

function row(k,v,cls){return '<div class="row"><span class="k">'+k+'</span><span class="v '+(cls||'')+'">'+v+'</span></div>'}
function sw(c,label){return '<span class="swatch"><i style="background:'+c+'"></i><small>'+(label||c)+'</small></span>'}
function lum(c){const n=parseInt(c.slice(1),16);return (0.299*(n>>16)+0.587*((n>>8)&255)+0.114*(n&255))/255}

/* ---------- 1) mood file (right after the test): no coordi image ---------- */
function trackHTML(ready){const st=(no,en,kr,on)=>'<li class="'+(on?'on':'')+'"><span class="mono">'+no+'</span><b class="wide">'+en+'</b><em>'+kr+'</em></li>';
 return '<ol class="track">'+st('01','Mood file','무드 분석 완료',true)+st('02','Body analysis',ready?'체형 분석 완료':'체형 분석 대기',ready)+st('03','Coordi book',ready?'코디북 완성':'체형 분석 후 공개',ready)+'</ol>'}
function moodCard(m,ready){
 return '<div class="inner mc">'+
  '<p class="kick">MOOD FILE · '+m.code+'</p>'+
  '<div class="mc-head"><span class="wide mc-no">'+m.code+'</span><div><b class="wide">'+m.en+'</b><em>'+m.kr+' · '+m.mood+'</em></div></div>'+
  '<div class="mc-pal">'+m.pal.map(c=>'<span style="background:'+c+'"><small class="mono" style="color:'+(lum(c)>.55?'#111':'#f3f3f1')+'">'+c+'</small></span>').join('')+'</div>'+
  '<div class="mc-kw">'+m.kw.map(k=>'<em class="chip">'+k+'</em>').join('')+'</div>'+
  '<div class="mc-track"><p class="lab">YOUR LOOK-IN FILE</p>'+trackHTML(ready)+
  '<p class="mc-note">'+(ready?'체형 분석이 끝나 무드와 체형을 합친 코디북이 완성됐어요.':'체형 분석이 끝나면 이 자리에 무드와 체형에 맞춘 코디 한 장이 채워져요.')+'</p></div>'+
  '<div class="foot"><span>LOOKIVE</span><span>LOOK-IN PROJECT</span></div></div>'}
function moodView(){
 const r=RES,sc=score(r.answers),m=T[sc.main],sb=T[sc.sub],no=noOf(r),ready=!!parseBody(r.body);let d=0;const D=ms=>' style="--d:'+(d=ms)+'ms"';
 const bars=sc.rank.map((x,i)=>'<div class="rk '+(x===sc.main?'on':x===sc.sub?'sub':'')+'"><span>'+T[x].code+'</span><b>'+T[x].en.replace('THE ','')+'</b><em><i style="--w:'+Math.max(sc.s[x],3)+'%;--d:'+(250+i*90)+'ms"></i></em><span class="v">'+sc.s[x]+'</span></div>').join('');
 let h='<div class="r-tags"><div class="tags">'+tag(['LOOK-IN','FILE','No.'],no,'no'+no)+tag(['MOOD',m.code],dateOf(r),m.en,'t2')+'</div></div>'+
 '<div class="strip mono"><span>MOOD FILE</span></div>'+
 '<div class="reading rv"'+D(0)+'><p class="lab">READING YOUR FILE · 9 MOODS</p>'+bars+'</div>'+
 '<div class="r-call rv"'+D(1250)+'><div><q>'+m.en.replace('THE ','')+'</q><span>Main Mood</span></div><div><q>'+sb.en.replace('THE ','')+'</q><span>Sub Mood</span></div><div><q>'+esc(r.name)+'</q><span>Fitting for</span></div></div>'+
 '<h1 class="wide r-title rv"'+D(1400)+'>'+m.en+'</h1><p class="r-kr rv"'+D(1700)+'>'+m.kr+' · '+m.line+'</p>';
 h+='<section class="sec rv"'+D(1950)+'><div class="sec-h"><span class="mono">01</span><b class="wide">Mood</b><em>'+m.kr+' / '+sb.kr+'</em></div>'+
  row('MOOD',m.mood,'strong')+row('KEYWORD',m.kw.map(k=>'<em class="chip">'+k+'</em>').join(''))+
  row('PALETTE','<span class="sw">'+m.pal.map(c=>sw(c)).join('')+'</span>')+row('SILHOUETTE',m.sil)+row('LESS OF',m.avoid)+
  row('BLEND','<b>'+m.en+'</b> 위에 <b>'+sb.en+'</b>의 결이 겹쳐 있어요. 베이스는 '+m.kw[0]+', 포인트 한 가지는 '+sb.kw[0]+'로 가져가 보세요.')+'</section>';
 if(ready)h+='<section class="next ready rv"'+D(2100)+'><p class="lab">COORDI BOOK · READY</p><p class="q">체형 분석이 끝났어요.<br class="dk"> 무드와 체형을 합친 코디북을 펼쳐 보세요.</p><button class="btn kr" data-act="book">코디북 펼치기 →</button></section>';
 else h+='<section class="next rv"'+D(2100)+'><p class="lab">NEXT · BODY ANALYSIS</p><p class="q">체형 분석이 끝나면,<br class="dk"> 이 링크에서 나만의 코디북 한 장이 완성돼요.</p>'+trackHTML(false)+'<p class="linkstate" data-ls>'+linkMsg()+'</p></section>';
 h+='<div class="ask rv"'+D(2250)+'><p class="lab">ASK YOURSELF</p><p class="q">'+m.ask+'</p></div>'+
  '<div class="r-cta rv"'+D(2350)+'>'+(ready?'<button class="btn kr" data-act="book">코디북 보기 →</button><button class="btn ghost kr" data-act="copy">결과 링크 복사</button>':'<button class="btn kr" data-act="copy">결과 링크 복사</button>')+
  '<a class="btn ghost kr" href="'+KAKAO+'" target="_blank" rel="noopener">룩카이브 카카오 채널</a><button class="btn ghost kr" data-act="restart">처음으로</button></div>'+
  '<p class="disc rv"'+D(2450)+'>이 결과는 나의 무드를 찾아가는 출발점이에요. 성격을 판정하거나 진단하는 검사가 아닙니다.</p><div class="foot"><span>LOOKIVE</span><span>LOOK-IN PROJECT</span></div>';
 const R='<div class="inner rR">'+h+'</div>';
 return{L:moodCard(m,ready),R:R,M:R}
}
function linkMsg(){return linkState==='ok'?'결과 링크가 만들어졌어요. ‘결과 링크 복사’로 저장해 두면 체형 분석 후 같은 링크에서 코디북을 볼 수 있어요.':linkState==='fail'?'링크 저장에 실패했어요. 이 화면을 캡처해 두거나 잠시 후 새로고침 없이 다시 시도해 주세요.':'결과 링크를 만드는 중이에요…'}

/* ---------- 2) coordi book (after the body analysis is entered) ---------- */
function bookData(){const r=RES,sc=score(r.answers),bp=parseBody(r.body),fixed=r.gender==='m'||r.gender==='w';
 return{r:r,sc:sc,m:T[sc.main],bp:bp,B:BODY[bp.main],S2:bp.sub?BODY[bp.sub]:null,t:TONES[r.tone]||null,g:fixed?r.gender:look,fixed:fixed}}
function bookLine(x){return x.m.kr+'의 '+x.m.adj+' 무드를 '+x.B.kr+' 실루엣으로'+(x.S2?', '+x.S2.kr+'의 '+x.S2.mixObj+' 한 겹 더해 입어요.':' 입어요.')+(x.t?' 컬러는 '+x.t.kr+' 톤에 맞췄어요.':'')}
function ratioBar(bp){return '<div class="ratio" aria-label="체형 비율">'+bp.rank.map(k=>'<i class="r-'+k+'" style="flex:'+bp.r[k]+'"><span>'+(bp.r[k]>=25?BODY[k].en:k)+' '+bp.r[k]+'</span></i>').join('')+'</div>'}
function itemsLI(items){return items.map((it,i)=>'<li><small class="mono">0'+(i+1)+'</small><span>'+it+'</span></li>').join('')}
function bookFig(x,cls){
 return '<figure class="look '+(cls||'')+'">'+(x.fixed?'':'<div class="gtog" role="group" aria-label="코디 성별"><button data-g="w" class="'+(x.g==='w'?'on':'')+'">WOMEN</button><button data-g="m" class="'+(x.g==='m'?'on':'')+'">MEN</button></div>')+
 '<img data-look src="'+BOOK_IMG(x.g,x.sc.main,x.bp.main)+'" alt="'+x.m.en+' × '+x.B.en+' 코디 예시" onload="this.classList.add(\'ok\')">'+
 '<figcaption class="mono"><span>LOOK '+x.m.code+' · '+x.m.en.replace('THE ','')+' × '+x.B.en+'</span><span>AI 생성 코디 예시</span></figcaption></figure>'}
function bookView(){
 const x=bookData(),r=x.r,m=x.m,bp=x.bp,B=x.B,S2=x.S2,t=x.t,no=noOf(r),items=OUTFIT[x.sc.main][bp.main][x.g];let d=0;const D=ms=>' style="--d:'+(d=ms)+'ms"';
 const pal=t?RECIPE[x.sc.main].map((k,i)=>sw(t.c[k],ROLE[i])).join(''):m.pal.map(c=>sw(c)).join('');
 let h='<div class="r-tags"><div class="tags">'+tag(['LOOK-IN','BOOK','No.'],no,'bk'+no)+tag(['MOOD '+m.code,'BODY '+bp.main],dateOf(r),'b'+bp.str,'t2')+'</div></div>'+
 '<div class="strip mono"><span>COORDI BOOK</span></div>'+
 '<p class="kick b-kick rv"'+D(0)+'>LOOK-IN COORDI BOOK · FOR '+esc(r.name)+'</p>'+
 '<h1 class="wide b-title rv"'+D(120)+'>'+m.en.replace('THE ','')+'<i>×</i>'+B.en+'</h1>'+
 '<p class="b-kr rv"'+D(240)+'>'+esc(r.name)+'님의 코디북 · '+m.kr+' 무드 × '+bodyLabel(bp)+'</p>'+
 '<section class="formula rv"'+D(360)+'><p class="lab">YOUR LOOK FORMULA</p><div class="fx'+(t?'':' two')+'">'+
  '<div><span>MOOD</span><b class="wide">'+m.en.replace('THE ','')+'</b><em>'+m.kr+' · '+m.kw.join(' · ')+'</em></div><i>×</i>'+
  '<div><span>BODY</span><b class="wide">'+B.en+'</b><em>'+bodyLabel(bp)+'</em></div>'+
  (t?'<i>×</i><div><span>COLOR</span><b class="wide">'+t.en+'</b><em>'+t.kr+'</em></div>':'')+
 '</div>'+ratioBar(bp)+'<p class="fx-line">'+bookLine(x)+'</p></section>'+
 '<div class="rv"'+D(460)+'>'+bookFig(x,'m')+'</div>'+
 '<section class="sec rv"'+D(560)+'><div class="sec-h"><span class="mono">01</span><b class="wide">The look</b><em>'+m.kr+' × '+B.kr+'</em></div><ol class="look-items">'+itemsLI(items)+'</ol></section>'+
 '<section class="sec rv"'+D(680)+'><div class="sec-h"><span class="mono">02</span><b class="wide">How to wear</b><em>'+bodyLabel(bp)+'</em></div>'+
  row(B.en,'<b>'+TIP[x.sc.main][bp.main]+'</b>')+(S2?row('+ '+S2.en+' '+bp.r[bp.sub],S2.mix):'')+
  row('BEST FIT',B.good)+row('FABRIC',B.fabric)+'</section>'+
 '<section class="sec rv"'+D(800)+'><div class="sec-h"><span class="mono">03</span><b class="wide">Palette</b><em>'+(t?t.kr+' 톤':m.kr+' 무드')+'</em></div>'+
  row('COLORS','<span class="sw">'+pal+'</span>'+(t?'<small class="sub">BASE와 MAIN을 넓게, POINT는 작은 면적에.</small>':''))+
  row('LESS OF',m.avoid+' · '+B.less)+'</section>';
 if(r.comment)h+='<section class="sec rv"'+D(900)+'><div class="sec-h"><span class="mono">04</span><b class="wide">Note</b><em>FROM LOOKIVE</em></div><p class="note">'+esc(r.comment)+'</p></section>';
 h+='<div class="r-cta rv"'+D(980)+'><button class="btn kr" data-act="print">코디북 저장 (PDF)</button><button class="btn ghost kr" data-act="mood">← 무드 분석 보기</button><button class="btn ghost kr" data-act="copy">링크 복사</button></div>'+
 '<p class="disc rv"'+D(1040)+'>코디 이미지는 AI로 만든 예시예요. 같은 핏과 소재를 기준으로 가진 옷이나 비슷한 아이템을 골라 보세요.</p><div class="foot"><span>LOOKIVE</span><span>LOOK-IN COORDI BOOK</span></div>';
 const R='<div class="inner rR bk">'+h+'</div>';
 return{L:'<div class="inner rL">'+bookFig(x)+'</div>',R:R,M:R}
}
/* one A4 page for print / PDF */
function sheetHTML(){
 const x=bookData(),r=x.r,m=x.m,bp=x.bp,B=x.B,S2=x.S2,t=x.t,items=OUTFIT[x.sc.main][bp.main][x.g];
 const pal=t?RECIPE[x.sc.main].map((k,i)=>[t.c[k],ROLE[i]]):m.pal.map(c=>[c,c]);
 return '<div class="sh">'+
 '<header class="sh-h"><b class="wide">LOOK-IN COORDI BOOK</b><span class="mono">No.'+noOf(r)+' · '+dateOf(r)+'</span></header>'+
 '<div class="sh-t"><p class="mono">FOR '+esc(r.name)+'</p><h1 class="wide">'+m.en.replace('THE ','')+' <i>×</i> '+B.en+'</h1><p>'+m.kr+' 무드 × '+bodyLabel(bp)+(t?' × '+t.kr:'')+'</p></div>'+
 '<div class="sh-g"><div class="sh-l"><figure><img src="'+BOOK_IMG(x.g,x.sc.main,bp.main)+'" alt=""><figcaption class="mono"><span>LOOK '+m.code+' · '+m.en.replace('THE ','')+' × '+B.en+'</span><span>AI 생성 코디 예시</span></figcaption></figure>'+
 '<div class="sh-fx"><p class="lab">YOUR LOOK FORMULA</p><p>'+bookLine(x)+'</p>'+ratioBar(bp)+'</div>'+
 '<div class="sh-p">'+pal.map(p=>'<span><i style="background:'+p[0]+'"></i>'+p[1]+'</span>').join('')+'</div></div>'+
 '<div class="sh-i"><h3 class="wide">The look</h3><ol>'+itemsLI(items)+'</ol>'+
 '<h3 class="wide">How to wear</h3><p class="tip">'+TIP[x.sc.main][bp.main]+'</p>'+(S2?'<p class="mix">+ '+S2.kr+' '+bp.r[bp.sub]+' · '+S2.mix+'</p>':'')+
 '<dl><dt>BEST FIT</dt><dd>'+B.good+'</dd><dt>FABRIC</dt><dd>'+B.fabric+'</dd><dt>POINT</dt><dd>'+B.point+'</dd><dt>MOOD</dt><dd>'+m.sil+'</dd><dt>LESS OF</dt><dd>'+m.avoid+' · '+B.less+'</dd></dl>'+
 (r.comment?'<h3 class="wide">Note</h3><p class="note">'+esc(r.comment)+'</p>':'')+
 '</div></div>'+
 '<footer class="sh-f"><span class="wide">LOOKIVE</span><span>LOOK-IN PROJECT · 코디 이미지는 AI로 만든 예시예요.</span></footer></div>'}
function renderSheet(){let s=$('#sheet');const on=screen==='book'&&!!RES&&!!parseBody(RES.body);document.body.classList.toggle('has-sheet',on);if(!on){if(s)s.innerHTML='';return}
 if(!s){s=document.createElement('div');s.id='sheet';s.className='sheet';document.body.appendChild(s)}s.innerHTML=sheetHTML()}

/* ---------- paint & turn ---------- */
function paint(){
 const v=view[screen]();const sp=mq.matches;
 binder.classList.toggle('closed',screen==='cover');
 if(sp){pl.innerHTML=v.L||'<div class="inner"></div>';pr.innerHTML=v.R}else{pl.innerHTML='';pr.innerHTML=v.M}
 binder.classList.toggle('fast',fast);
 if(screen==='q')renderQ(false);
 if(screen==='info')chk();
 renderSheet();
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
/* turn one page back: the left page lifts and lands on the right */
function turnBack(next){
 if(reduce||turning||!mq.matches){swap(next);return Promise.resolve()}
 turning=true;binder.classList.add('turning');
 const gst=pr.querySelector('.inner')?pr.querySelector('.inner').scrollTop:0;const ghost=pr.cloneNode(true);ghost.removeAttribute('id');ghost.classList.add('pghost');
 ghost.style.cssText='left:'+pr.offsetLeft+'px;top:'+pr.offsetTop+'px;width:'+pr.offsetWidth+'px;height:'+pr.offsetHeight+'px';
 const oldL=pl.innerHTML;
 screen=next;paint();
 binder.appendChild(ghost);if(gst)ghost.querySelector('.inner').scrollTop=gst;
 const fl=document.createElement('div');fl.className='flipper rev';
 fl.style.cssText='left:'+pr.offsetLeft+'px;top:'+pr.offsetTop+'px;width:'+pr.offsetWidth+'px;height:'+pr.offsetHeight+'px';
 const front=pr.cloneNode(true);front.removeAttribute('id');front.classList.add('face','front');
 const back=document.createElement('section');back.className='page pl face back';back.innerHTML=oldL;
 fl.append(front,back);binder.appendChild(fl);pr.classList.add('hold');const cast=document.createElement('div');cast.className='cast rev';pl.appendChild(cast);
 return new Promise(res=>{
  const end=()=>{fl.remove();ghost.remove();cast.remove();pr.classList.remove('hold');binder.classList.remove('turning');turning=false;res()};
  fl.addEventListener('animationend',e=>{if(e.target===fl)end()});
  setTimeout(()=>{if(turning)end()},2600);
  requestAnimationFrame(()=>requestAnimationFrame(()=>fl.classList.add('goback')));
 })
}
function swap(next){screen=next;paint();pr.classList.remove('fade-in');pl.classList.remove('fade-in');void pr.offsetWidth;pr.classList.add('fade-in');if(mq.matches)pl.classList.add('fade-in');scrollTo(0,0)}
function topOfPage(){const i=pr.querySelector('.inner');if(i)i.scrollTop=0;scrollTo(0,0)}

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
 RES={id:Date.now().toString(36)+Math.random().toString(36).slice(2,6),at:new Date().toISOString(),name:who.name,answers:ans.slice(),body:'',tone:'',gender:'',comment:''};
 linkState='';save();fast=false;
 setTimeout(()=>turn('result').then(topOfPage),120);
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
  if(res&&res.ok&&res.r){RES=Object.assign({},res.r,{k:k});if(RES.gender==='m'||RES.gender==='w')look=RES.gender;linkState='ok';fast=true;screen=parseBody(RES.body)?'book':'result';paint();return}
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
  if(screen==='book'){const i=pr.querySelector('.inner'),st=i?i.scrollTop:0;fast=true;paint();const j=pr.querySelector('.inner');if(j)j.scrollTop=st}return}
 const a=e.target.closest('[data-act]');if(!a)return;const act=a.dataset.act;
 if(act==='open'){turn('info').then(()=>{const n=$('#f-name');if(n&&mq.matches)n.focus({preventScroll:true})})}
 else if(act==='start'){who.name=($('#f-name').value||'').trim().slice(0,30);if(!who.name)return;cur=0;done=false;swap('q')}
 else if(act==='prev')prev();
 else if(act==='finish')finish();
 else if(act==='book'){if(!RES||!parseBody(RES.body))return;fast=false;turn('book').then(topOfPage)}
 else if(act==='mood'){fast=true;turnBack('result').then(topOfPage)}
 else if(act==='copy'){if(!RES||!RES.k){toast(linkState==='fail'?'링크 저장에 실패했어요. 화면을 캡처해 주세요.':'링크를 만드는 중이에요. 잠시 후 다시 눌러 주세요.');return}
  const url=location.origin+location.pathname+'?id='+encodeURIComponent(RES.id)+'&k='+encodeURIComponent(RES.k);
  try{await navigator.clipboard.writeText(url);toast('결과 링크를 복사했어요.')}catch(_){prompt('이 링크를 복사해 두세요',url)}}
 else if(act==='print'){renderSheet();const im=document.querySelector('#sheet img');if(im&&!im.complete)await new Promise(r=>{im.onload=im.onerror=r;setTimeout(r,3000)});window.print()}
 else if(act==='restart'){history.replaceState(null,'',location.pathname);RES=null;done=false;cur=0;ans=new Array(45).fill(0);fast=false;screen='cover';paint();scrollTo(0,0)}
});
mq.addEventListener('change',()=>{if(!turning)paint()});
document.addEventListener('scroll',e=>{const t=e.target;if(t&&t.classList&&t.classList.contains('rR'))t.classList.toggle('scrolled',t.scrollTop>24)},true);

/* ---------- boot ---------- */
(function(){const p=new URLSearchParams(location.search);const id=p.get('id'),k=p.get('k');
 if(id&&k)load(id,k);else{screen='cover';paint()}})();
