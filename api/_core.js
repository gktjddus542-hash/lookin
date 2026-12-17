// LOOK-IN MOOD FILE API core: same actions as the old Apps Script backend, stored in Neon Postgres.
// (files starting with "_" inside /api are not deployed as separate Vercel functions)
import { randomUUID, timingSafeEqual, createHash } from 'node:crypto';

const NAMES={1:'01 THE PURIST',2:'02 THE WARM',3:'03 THE SHARP',4:'04 THE POET',5:'05 THE OBSERVER',6:'06 THE KEEPER',7:'07 THE PLAYER',8:'08 THE ICON',9:'09 THE EASE'};
const TONES=['','SP-L','SP-B','SP-T','SU-L','SU-M','SU-T','AU-M','AU-D','AU-T','WI-B','WI-D','WI-T'];
const GENDERS=['','w','m'];
const STATUSES=['신규','연락함','체형 분석 예정','코디북 완료','보류','상담 예정','상담 완료'];

/* body analysis: "S" or "S60 N40" -> normalized "S60 N40" (sum 100), '' to clear, null if invalid */
export function body(v){
  const s=String(v||'').toUpperCase().trim();if(!s)return '';
  if(/^[SWN]$/.test(s))return s+'100';
  const o={S:0,W:0,N:0},K=['S','W','N'];let hit=false;
  s.replace(/([SWN])\s*:?\s*(\d{1,3})/g,(m,k,n)=>{o[k]=Math.min(100,Number(n));hit=true;return m;});
  const sum=o.S+o.W+o.N;if(!hit||!sum)return null;
  K.forEach(k=>{o[k]=Math.round(o[k]/sum*100);});
  const rank=K.filter(k=>o[k]>0).sort((a,b)=>o[b]-o[a]||K.indexOf(a)-K.indexOf(b));
  const d=100-(o.S+o.W+o.N);if(d)o[rank[0]]+=d;
  return rank.map(k=>k+o[k]).join(' ');
}
export function scores(a){
  const s={};for(let t=1;t<=9;t++){let x=0;for(let i=0;i<5;i++)x+=a[(t-1)*5+i];s[t]=Math.round((x-5)/20*100);}
  const rank=Object.keys(s).map(Number).sort((p,q)=>s[q]-s[p]);return{s,rank};
}
const key=()=>randomUUID().replace(/-/g,'').slice(0,14);
const clean=v=>String(v??'').trim().slice(0,60).replace(/^[=+\-@]/,"'$&");
const txt=v=>String(v??'').slice(0,2000).replace(/^[=+\-@]/,"'$&");
const answers=a=>a.map(v=>Math.min(5,Math.max(1,Number(v)||0)));
function pass(pw){
  const want=process.env.ADMIN_PASS||'';
  if(!want)throw new Error('server not configured');
  const h=x=>createHash('sha256').update(String(x)).digest();
  if(!pw||!timingSafeEqual(h(pw),h(want)))throw new Error('unauthorized');
}
function obj(x){
  const a=Array.isArray(x.answers)?x.answers:JSON.parse(x.answers||'[]');const sc=scores(a);
  return{id:String(x.id),at:new Date(x.created_at).toISOString(),name:x.name,status:x.status||'신규',memo:x.memo||'',answers:a,main:sc.rank[0],sub:sc.rank[1],
    body:x.body||'',tone:x.tone||'',gender:x.gender||'',comment:x.comment||'',k:x.k||''};
}

async function save(sql,r){
  if(!r||!Array.isArray(r.answers)||r.answers.length!==45)throw new Error('invalid');
  const a=answers(r.answers),name=clean(r.name);if(!name)throw new Error('invalid');
  const sc=scores(a),k=key();
  let id=String(r.id||'').replace(/[^a-z0-9]/gi,'').slice(0,24)||key().slice(0,10);
  for(let i=0;i<3;i++){
    const rows=await sql`insert into lookin_responses (id,k,name,answers,main_mood,sub_mood,scores)
      values (${id},${k},${name},${JSON.stringify(a)}::jsonb,${NAMES[sc.rank[0]]},${NAMES[sc.rank[1]]},${JSON.stringify(sc.s)}::jsonb)
      on conflict (id) do nothing returning id`;
    if(rows.length)return{ok:true,id,k};
    id=key().slice(0,10);
  }
  throw new Error('id conflict');
}
async function get(sql,id,k){
  if(!id||!k)return{ok:false};
  const rows=await sql`select * from lookin_responses where id=${String(id)} limit 1`;
  const x=rows[0];if(!x||!x.k||x.k!==String(k))return{ok:false};
  const o=obj(x);delete o.memo;delete o.status;delete o.k;return{ok:true,r:o};
}
async function list(sql){
  const rows=await sql`select * from lookin_responses order by created_at desc`;
  return rows.map(obj);
}
async function update(sql,id,f){
  const st=f.status!==undefined&&STATUSES.includes(f.status)?f.status:null;
  const memo=f.memo!==undefined?txt(f.memo):null;
  const bd=f.body!==undefined?body(f.body):null;
  const tone=f.tone!==undefined&&TONES.includes(f.tone)?f.tone:null;
  const gender=f.gender!==undefined&&GENDERS.includes(f.gender)?f.gender:null;
  const comment=f.comment!==undefined?txt(f.comment):null;
  const rows=await sql`update lookin_responses set status=coalesce(${st}::text,status), memo=coalesce(${memo}::text,memo),
    body=coalesce(${bd}::text,body), tone=coalesce(${tone}::text,tone), gender=coalesce(${gender}::text,gender),
    comment=coalesce(${comment}::text,comment), updated_at=now() where id=${String(id)} returning *`;
  return rows[0]?{ok:true,r:obj(rows[0])}:{ok:false,error:'not found'};
}
async function del(sql,id){
  const rows=await sql`delete from lookin_responses where id=${String(id)} returning id`;
  return rows.length>0;
}
/* one-time migration from the old Google Sheet (admin only, idempotent upsert) */
async function importRows(sql,rows){
  if(!Array.isArray(rows))throw new Error('invalid');let n=0;
  for(const r of rows){
    if(!r||!r.id||!Array.isArray(r.answers)||r.answers.length!==45)continue;
    const a=answers(r.answers),sc=scores(a);
    await sql`insert into lookin_responses (id,k,created_at,name,answers,main_mood,sub_mood,scores,status,memo,body,tone,gender,comment)
      values (${String(r.id)},${String(r.k||key())},${r.at||new Date().toISOString()}::timestamptz,${clean(r.name)||'-'},${JSON.stringify(a)}::jsonb,
        ${NAMES[sc.rank[0]]},${NAMES[sc.rank[1]]},${JSON.stringify(sc.s)}::jsonb,${STATUSES.includes(r.status)?r.status:'신규'},${txt(r.memo)},
        ${body(r.body)||''},${TONES.includes(r.tone)?r.tone:''},${GENDERS.includes(r.gender)?r.gender:''},${txt(r.comment)})
      on conflict (id) do update set k=excluded.k,created_at=excluded.created_at,name=excluded.name,answers=excluded.answers,
        main_mood=excluded.main_mood,sub_mood=excluded.sub_mood,scores=excluded.scores,status=excluded.status,memo=excluded.memo,
        body=excluded.body,tone=excluded.tone,gender=excluded.gender,comment=excluded.comment,updated_at=now()`;
    n++;
  }
  return{ok:true,n};
}

function send(res,o,code=200){
  res.statusCode=code;res.setHeader('Content-Type','application/json; charset=utf-8');res.end(JSON.stringify(o));
}
function readBody(req){
  return new Promise((ok,no)=>{let d='';req.on('data',c=>{d+=c;if(d.length>2e5){no(new Error('too large'));req.destroy();}});req.on('end',()=>ok(d));req.on('error',no);});
}

export function makeHandler(getSql){
  let ready=null;
  const init=sql=>ready??=(async()=>{
    await sql`create table if not exists lookin_responses (
      id text primary key, k text not null, created_at timestamptz not null default now(), name text not null,
      answers jsonb not null, main_mood text not null default '', sub_mood text not null default '', scores jsonb,
      status text not null default '신규', memo text not null default '', body text not null default '',
      tone text not null default '', gender text not null default '', comment text not null default '',
      updated_at timestamptz not null default now())`;
    await sql`create index if not exists lookin_responses_created_idx on lookin_responses (created_at desc)`;
  })().catch(e=>{ready=null;throw e;});

  return async function handler(req,res){
    res.setHeader('Access-Control-Allow-Origin','*');
    res.setHeader('Access-Control-Allow-Methods','GET, POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers','Content-Type');
    res.setHeader('Cache-Control','no-store');
    if(req.method==='OPTIONS'){res.statusCode=204;return res.end();}
    if(req.method==='GET')return send(res,{ok:true,service:'lookin-api'});
    if(req.method!=='POST')return send(res,{ok:false,error:'method'},405);
    let b;
    try{
      b=req.body;
      if(b==null)b=await readBody(req);
      if(Buffer.isBuffer(b))b=b.toString('utf8');
      if(typeof b==='string')b=JSON.parse(b||'{}');
      if(!b||typeof b!=='object')throw new Error('bad json');
    }catch(e){return send(res,{ok:false,error:'bad json'});}
    try{
      const sql=getSql();await init(sql);
      switch(b.action){
        case 'save':return send(res,await save(sql,b.r));
        case 'get':return send(res,await get(sql,b.id,b.k));
        case 'login':pass(b.pw);return send(res,{ok:true});
        case 'list':pass(b.pw);return send(res,{ok:true,rows:await list(sql)});
        case 'update':pass(b.pw);return send(res,await update(sql,b.id,b.f||{}));
        case 'delete':pass(b.pw);return send(res,{ok:await del(sql,b.id)});
        case 'import':pass(b.pw);return send(res,await importRows(sql,b.rows));
      }
      return send(res,{ok:false,error:'unknown action'});
    }catch(err){return send(res,{ok:false,error:String(err&&err.message||err)});}
  };
}
