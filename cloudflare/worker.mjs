import {systemPrompt} from './profile.mjs';
import {asksRbcChronology, rbcCareerAnswer} from './rbc-career.mjs';

const allowedOrigin = 'https://aditya-raninga.github.io';
const model = '@cf/meta/llama-3.3-70b-instruct-fp8-fast';

export default {
  async fetch(request, env) {
    const origin = request.headers.get('Origin');
    const headers = {
      'Content-Type':'application/json',
      'Cache-Control':'no-store',
      'Access-Control-Allow-Origin':allowedOrigin,
      'Vary':'Origin'
    };
    const json = (body,status=200) => Response.json(body,{status,headers});
    if (origin !== allowedOrigin) return json({error:'Please use the profile website.'},403);
    if (request.method === 'OPTIONS') return new Response(null,{status:204,headers:{
      ...headers,'Access-Control-Allow-Methods':'POST, OPTIONS','Access-Control-Allow-Headers':'Content-Type','Access-Control-Max-Age':'86400'
    }});
    if (new URL(request.url).pathname !== '/chat') return json({error:'Not found'},404);
    if (request.method !== 'POST') return json({error:'Method not allowed'},405);
    if (!request.headers.get('Content-Type')?.startsWith('application/json')) return json({error:'JSON required'},415);
    if (Number(request.headers.get('Content-Length')) > 16000) return json({error:'Message too large'},413);
    let body;
    try {
      // Read incrementally so a chunked request has the same bound as a sized one.
      const reader = request.body?.getReader();
      if (!reader) return json({error:'Question required'},400);
      const chunks = [];
      let length = 0;
      while (true) {
        const {value,done} = await reader.read();
        if (done) break;
        length += value.byteLength;
        if (length > 16000) {await reader.cancel(); return json({error:'Message too large'},413);}
        chunks.push(value);
      }
      const bytes = new Uint8Array(length);
      let offset = 0;
      for (const chunk of chunks) {bytes.set(chunk,offset);offset += chunk.length;}
      body = JSON.parse(new TextDecoder().decode(bytes));
    } catch {return json({error:'Invalid request'},400);}
    if (typeof body?.question !== 'string' || !body.question.trim() || body.question.length > 1200) {
      return json({error:'Ask a question up to 1,200 characters.'},400);
    }
    const ip = request.headers.get('CF-Connecting-IP') || 'unknown';
    const limit = await env.CHAT_LIMIT.limit({key:ip});
    if (!limit.success) return json({error:'Please wait a minute before asking another question.'},429);
    if (/\brbc\b|royal bank/i.test(body.question)
      && /why|reason|decid|motiv/i.test(body.question)
      && /full[ -]?time|\bfte\b|permanent|offer|hir|convert/i.test(body.question)) {
      return json({answer:rbcCareerAnswer + '\n\nFor the context behind the full-time offer, let’s discuss that directly at raningaaditya@gmail.com.'});
    }
    if (asksRbcChronology(body.question)) return json({answer:rbcCareerAnswer});
    const history = Array.isArray(body.history) ? body.history.slice(-4) : [];
    const messages = [{role:'system',content:systemPrompt}];
    for (const turn of history) {
      if (typeof turn?.question === 'string' && typeof turn?.answer === 'string') {
        messages.push({role:'user',content:turn.question.slice(0,1200)},{role:'assistant',content:turn.answer.slice(0,1800)});
      }
    }
    messages.push({role:'user',content:body.question.trim()});
    try {
      const result = await env.AI.run(model,{messages,temperature:0.3,max_tokens:400});
      if (!result.response?.trim()) throw new Error('Empty reply');
      return json({answer:result.response.trim().replace(/\u2014/g,', ')});
    } catch {
      return json({error:'AI is temporarily unavailable or today’s free allowance has been reached. Please try again later.'},503);
    }
  }
};
