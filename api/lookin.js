// POST /api/lookin  (Vercel Serverless Function, Neon Postgres)
import { neon } from '@neondatabase/serverless';
import { makeHandler } from './_core.js';

let sql=null;
export default makeHandler(()=>{
  if(!sql){
    const url=process.env.DATABASE_URL||process.env.POSTGRES_URL;
    if(!url)throw new Error('server not configured');
    sql=neon(url);
  }
  return sql;
});
