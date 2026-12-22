import {DatabaseSync} from 'node:sqlite'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import worker from '../dist/server/index.js'
const sqlite=new DatabaseSync(':memory:')
sqlite.exec(fs.readFileSync('drizzle/0000_sessions.sql','utf8'))
const DB={prepare(sql){return {bind(...args){const stmt=sqlite.prepare(sql);return {first:()=>stmt.get(...args),run:()=>stmt.run(...args)}}}},batch:stmts=>stmts.map(s=>s.run())}
const root='https://example.test'
const request=(path,options={})=>worker.fetch(new Request(root+path,options),{DB})
const headers={origin:root,'x-rk-client':'1','content-type':'application/json','cf-connecting-ip':'192.0.2.1'}
const post=(path,body,modify={})=>request('/api/'+path,{method:'POST',headers:{...headers,...modify},body:JSON.stringify(body)})
assert.equal((await worker.fetch(new Request('http://example.test/'),{DB})).status,308)
for(const path of ['/.env','/.env.local','/admin','/admin/orders','/worker/index.js','/.git/config'])assert.equal((await request(path)).status,404)
assert.equal((await request('/')).status,200)
const session=await post('session',{})
assert.equal(session.status,200)
assert.equal(session.headers.has('set-cookie'),false)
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
headers['cf-connecting-ip']='192.0.2.2'
sqlite.exec('DELETE FROM rk_limits')
for(let n=0;n<10;n++)assert.equal((await post('order',data)).status,200)
assert.equal((await post('order',data)).status,429)
sqlite.exec('UPDATE rk_sessions SET expires=0')
assert.equal((await post('order',data)).status,401)
const renewed=await post('session',{})
assert.equal(renewed.status,200)
const fresh=(await renewed.json()).csrf
assert.notEqual(fresh,headers['x-csrf-token'])
assert.equal((await post('order',data,{'x-csrf-token':fresh})).status,200)
assert.equal((await post('reserve',reserve,{'x-csrf-token':fresh})).status,200)
assert.equal((await post('session',{}, {origin:'https://other.test'})).status,403)
assert.equal((await post('order',data,{'x-csrf-token':'a'.repeat(64)})).status,401)
assert.equal((await worker.fetch(new Request(root+'/api/order',{method:'POST'}),{})).status,503)
console.log('OK HTTPS, private paths, cookie-free session, expiration, CSRF, rate limits, Pix, order, reservation, failures')

// Segunda a domingo, usando a data local de chegada.
for(let day=0;day<7;day++){
 const d=new Date('2099-01-05T12:00:00Z')
 d.setUTCDate(d.getUTCDate()+day)
 const date=d.toISOString().slice(0,10)
 const madrugada=[0,1,6].includes(d.getUTCDay())
 sqlite.exec('DELETE FROM rk_limits')
 headers['x-csrf-token']=fresh
 for(const [time,valid] of [['00:00',madrugada],['00:59',madrugada],['01:00',false],['17:59',false],['18:00',true],['23:59',true]]){
   assert.equal((await post('reserve',{...reserve,date,time})).status,valid?200:400,date+' '+time)
 }
}
console.log('OK 42 verificações de horários')
