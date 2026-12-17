/* backend: Vercel Serverless Function + Neon Postgres */
const API_URL=/vercel\.app$|^localhost$|^127\./.test(location.hostname)?'/api/lookin':'https://lookin-lilac.vercel.app/api/lookin';
async function api(body){
 if(window.LOOKIN_MOCK)return window.LOOKIN_MOCK(body);
 const r=await fetch(API_URL,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(body)});
 if(!r.ok)throw new Error('http '+r.status);return r.json();
}
