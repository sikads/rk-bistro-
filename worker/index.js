const secureHeaders={
 'Cache-Control':'private, no-store',
 'Strict-Transport-Security':'max-age=31536000',
 'Referrer-Policy':'no-referrer',
 'X-Content-Type-Options':'nosniff',
 'X-Frame-Options':'DENY',
 'Permissions-Policy':'camera=(), microphone=(), geolocation=(), payment=()',
 'Content-Security-Policy':"default-src 'none'; script-src 'self'; style-src 'self'; img-src 'self'; connect-src 'self'; frame-src https://maps.google.com https://www.google.com; frame-ancestors 'none'; base-uri 'none'; object-src 'none'; form-action 'none'; upgrade-insecure-requests"
}
function reply(data,status=200,extra={}){
 return Response.json(data,{status,headers:{...secureHeaders,...extra}})
}
const invalid=()=>reply({error:'Confira os dados informados.'},400)
const forbidden=()=>reply({error:'Acesso negado.'},403)
const limited=()=>reply({error:'Muitas tentativas. Aguarde um minuto.'},429,{'Retry-After':'60'})
const notFound=()=>reply({error:'Não encontrado.'},404)
const hex=bytes=>Array.from(new Uint8Array(bytes),v=>v.toString(16).padStart(2,'0')).join('')
const digest=async v=>hex(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(v)))
const cache=new Map()
// Limite local de entrada. Os limites das APIs são compartilhados no D1.
function burst(ip,now){
 const slot=Math.floor(now/60)
 let record=cache.get(ip)
 if(record?.slot!==slot){
   if(cache.size>=4096)cache.delete(cache.keys().next().value)
   record={slot,count:0}
   cache.set(ip,record)
 }
 return ++record.count<=360
}
async function allowed(db,id,limit,now){
 const row=await db.prepare(`INSERT INTO rk_limits(id,hits,expires) VALUES (?,1,?)
 ON CONFLICT(id) DO UPDATE SET hits=CASE WHEN expires<=? THEN 1 ELSE hits+1 END,
 expires=CASE WHEN expires<=? THEN excluded.expires ELSE expires END RETURNING hits`).bind(id,now+60,now,now).first()
 return row.hits<=limit
}
async function openSession(db,now){
 const csrf=hex(crypto.getRandomValues(new Uint8Array(32)))
 await db.batch([
   db.prepare('DELETE FROM rk_sessions WHERE expires<=?').bind(now),
   db.prepare('DELETE FROM rk_limits WHERE expires<=?').bind(now),
   db.prepare('INSERT INTO rk_sessions(id,expires) VALUES (?,?)').bind(await digest('csrf-v2:'+csrf),now+1800)
 ])
 return reply({csrf})
}
const shape=(obj,keys)=>obj&&typeof obj==='object'&&!Array.isArray(obj)&&Object.keys(obj).length===keys.length&&keys.every(k=>Object.hasOwn(obj,k))
const clean=(s,max)=>typeof s==='string'&&s.length<=max&&s.trim().length>0&&textoPedido(s)===s&&s.isWellFormed()
const nameOK=s=>clean(s,90)&&/\p{L}/u.test(s)
function reserve(data,now){
 if(!shape(data,['name','phone','date','time','people'])||!nameOK(data.name)||!clean(data.phone,24)||!/^\+?[0-9() .-]+$/.test(data.phone)||!/^\d{10,13}$/.test(data.phone.replace(/\D/g,'')))return null
 if(!Number.isInteger(data.people)||data.people<1||data.people>200||!clean(data.date,10)||!clean(data.time,5)||!/^\d{4}-\d\d-\d\d$/.test(data.date)||!/^([01]\d|2[0-3]):[0-5]\d$/.test(data.time)||!horarioAberto(data.date,data.time))return null
 const local=data.date+'T'+data.time
 const when=Date.parse(local+':00Z')
 if(!Number.isFinite(when)||new Date(when).toISOString().slice(0,16)!==local||when+10800000<=now*1000)return null
 return {message:['Olá! Gostaria de solicitar uma reserva no '+loja.nome+'.','Nome: '+data.name,'Telefone: '+data.phone,'Data: '+data.date.split('-').reverse().join('/'),'Horário: '+data.time,'Pessoas: '+data.people].join('\n')}
}
const reais=c=>(c/100).toLocaleString('pt-BR',{style:'currency',currency:'BRL'})
function order(data){
 if(!shape(data,['name','mode','address','payment','items'])||!nameOK(data.name)||!['Entrega','Retirada'].includes(data.mode)||!['Pix','Cartão','Dinheiro'].includes(data.payment))return null
 const delivery=data.mode==='Entrega'
 if(delivery?(!clean(data.address,240)||data.address.length<5):data.address!=='')return null
 if(!Array.isArray(data.items)||data.items.length<1||data.items.length>60)return null
 const lines=[]
 let subtotal=0
 for(const item of data.items){
   if(!shape(item,['id','qty','flavors','added','comment'])||item.qty>99||typeof item.comment!=='string'||!item.comment.isWellFormed()||textoPedido(item.comment)!==item.comment)return null
   const line=calcularLinha(item)
   if(!line)return null
   const amount=Math.round(line.unit*100)*line.qty
   subtotal+=amount
   lines.push(line.qty+'x '+produtos[line.id][0]+' — '+reais(amount)+(line.note?' ('+line.note+')':''))
 }
 const fee=delivery?Math.round(loja.taxaEntrega*100):0,cents=subtotal+fee
 if(!Number.isSafeInteger(cents)||cents<=0)return null
 const pix=data.payment==='Pix'
 const message=[pix?'Olá! Envio o comprovante Pix para conferência do pedido.':'Olá! Gostaria de confirmar este pedido.',...lines,'Subtotal: '+reais(subtotal),delivery?'Entrega: '+reais(fee):'Retirada gratuita','Total: '+reais(cents),'Nome: '+data.name,delivery?'Endereço: '+data.address:'','Pagamento: '+data.payment].filter(Boolean).join('\n')
 return {message,cents,...(pix?{key:chavePix,code:brCode(chavePix,loja.nome,loja.cidade.split(',')[0],cents)}:{})}
}
async function readJSON(req){
 if(!req.body||Number(req.headers.get('content-length'))>24576)return null
 const reader=req.body.getReader(),bytes=new Uint8Array(24576)
 let length=0
 while(true){
   const {done,value}=await reader.read()
   if(done)break
   if(length+value.length>bytes.length){await reader.cancel();return null}
   bytes.set(value,length);length+=value.length
 }
 try{return JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(bytes.subarray(0,length)))}catch{return null}
}
async function api(req,url,db,now,ip){
 const path=url.pathname
 const client=await digest('ip:'+ip)
 if(!await allowed(db,'api:'+client,60,now))return limited()
 const blocked=await db.prepare('SELECT hits FROM rk_limits WHERE id=? AND expires>?').bind('fail:'+client,now).first()
 if(blocked?.hits>=5)return limited()
 const fail=async response=>await allowed(db,'fail:'+client,5,now)?response:limited()
 if(!['/api/session','/api/order','/api/reserve'].includes(path))return fail(notFound())
 if(req.method!=='POST')return fail(reply({error:'Método inválido.'},405,{Allow:'POST'}))
 const h=req.headers
 if(url.search||h.get('origin')!==url.origin||(h.has('sec-fetch-site')&&h.get('sec-fetch-site')!=='same-origin')||h.get('x-rk-client')!=='1')return fail(forbidden())
 if(h.get('content-type')?.split(';')[0].trim().toLowerCase()!=='application/json')return fail(reply({error:'Envie JSON.'},415))
 if(path==='/api/session'){
   if(!await allowed(db,'start:'+client,20,now))return limited()
   if(!shape(await readJSON(req),[]))return fail(invalid())
   return openSession(db,now)
 }
 const token=h.get('x-csrf-token')
 if(!token||!/^[a-f0-9]{64}$/.test(token))return fail(forbidden())
 const id=await digest('csrf-v2:'+token)
 const current=await db.prepare('SELECT id FROM rk_sessions WHERE id=? AND expires>?').bind(id,now).first()
 if(!current)return fail(reply({error:'Sessão expirada.'},401))
 if(!await allowed(db,'post:'+current.id,10,now))return limited()
 const data=await readJSON(req)
 const result=path==='/api/order'?order(data):reserve(data,now)
 return result?reply(result):fail(invalid())
}
async function route(req,env){
 const url=new URL(req.url),now=Math.floor(Date.now()/1000)
 if(url.protocol!=='https:'){
   if(!['GET','HEAD'].includes(req.method))return forbidden()
   url.protocol='https:'
   return new Response(null,{status:308,headers:{...secureHeaders,Location:url.href}})
 }
 const ip=req.headers.get('CF-Connecting-IP')||'shared'
 if(!burst(ip,now))return limited()
 if(url.pathname.startsWith('/api/'))return api(req,url,env.DB,now,ip)
 const path=url.pathname==='/'?'/index.html':url.pathname
 if(!Object.hasOwn(files,path)||!['GET','HEAD'].includes(req.method))return notFound()
 const ext=path.split('.').pop(),type={css:'text/css',js:'text/javascript',html:'text/html',webp:'image/webp',txt:'text/plain'}[ext]
 const headers={...secureHeaders,'Content-Type':type+(ext==='webp'?'':'; charset=utf-8')}
 if(ext==='webp')headers['Cache-Control']='private, max-age=3600'
 let body=null
 if(req.method==='GET')body=ext==='webp'?Uint8Array.from(atob(files[path]),x=>x.charCodeAt(0)):files[path]
 return new Response(body,{headers})
}
export default {async fetch(request,env){
 try{return await route(request,env)}catch{return reply({error:'Serviço temporariamente indisponível.'},503)}
}}
