/* backend: Google Apps Script web app (responses saved to Google Sheets) */
const API_URL='https://script.google.com/macros/s/AKfycbyhJKWIVMPb9e-el5aej-HfnstvPjibDMfaDxH6oudrYxmEmHK0eYHarDLSTLGeVu3g/exec';
async function api(body){
 if(window.LOOKIN_MOCK)return window.LOOKIN_MOCK(body);
 const r=await fetch(API_URL,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(body)});
 if(!r.ok)throw new Error('http '+r.status);return r.json();
}
