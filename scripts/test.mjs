import assert from 'node:assert/strict'
const root='https://example.test'
async function request(path,options){
 const handler=(await import('../api/'+path.split('/').pop()+'.js')).default
 return handler.fetch(new Request(root+path,options))
}
const headers={origin:root,'x-rk-client':'1','content-type':'application/json','x-real-ip':'192.0.2.1'}
const post=(path,body,modify={})=>request('/api/'+path,{method:'POST',headers:{...headers,...modify},body:JSON.stringify(body)})
const session=await post('session',{})
assert.equal(session.status,200)
headers.cookie=session.headers.get('set-cookie').split(';')[0]
assert.equal(session.headers.get('cache-control'),'private, no-store')
headers['x-csrf-token']=(await session.json()).csrf
const entry={id:0,qty:1,flavors:[],added:[],comment:''}
const data={name:'Teste',mode:'Entrega',address:'Rua do teste 5',payment:'Pix',items:[entry]}
const good=await post('order',data)
assert.equal(good.status,200)
const result=await good.json()
assert.equal(result.cents,4300)
assert(result.code.includes('540543.00'))
assert.equal((await post('order',{...data,items:[{...entry,id:13,flavors:['Calabresa','Nordestina'],added:['Borda de catupiry']}]})).status,200)
const reserve={name:'Teste',phone:'86999999999',date:'2099-02-28',time:'19:00',people:3}
assert.equal((await post('reserve',reserve)).status,200)
assert.equal((await post('reserve',{...reserve,date:'2099-02-30'})).status,400)
assert.equal((await post('order',data,{'x-csrf-token':''})).status,403)
assert.equal((await post('order',data,{origin:'https://other.test'})).status,403)
assert.equal((await post('order',{...data,items:[{...entry,unit:1}]})).status,400)
assert.equal((await post('order',{...data,items:[{...entry,qty:-1}]})).status,400)
assert.equal((await post('order',data)).status,429)

headers['x-real-ip']='192.0.2.2'
assert.equal((await post('order',data,{cookie:''})).status,401)
console.log('OK: sessão, pedido, Pix, reserva, validação e limites')
for(const [i,[origin,site,ref,status]] of [
 [null,'same-origin',null,200],['null','same-origin',null,200],
 [null,null,root+'/menu',200],[null,null,null,403],
 ['null',null,null,403],[root,'cross-site',null,403],
 ['https://other.test','same-origin',null,403],[null,null,root+'.evil.test/',403]
].entries()){
 const h=new Headers(headers)
 h.set('x-real-ip','192.0.2.'+(10+i))
 for(const [k,v] of Object.entries({origin,'sec-fetch-site':site,referer:ref}))v===null?h.delete(k):h.set(k,v)
 const start=await request('/api/session',{method:'POST',headers:h,body:'{}'})
 assert.equal(start.status,status)
 if(status===200){
   h.set('cookie',start.headers.get('set-cookie').split(';')[0])
   h.set('x-csrf-token',(await start.json()).csrf)
   assert.equal((await request('/api/order',{method:'POST',headers:h,body:JSON.stringify(data)})).status,200)
 }
}
console.log('OK: origens de navegadores móveis e recusas de origem externa')
