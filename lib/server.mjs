const loja = {
 nome:'RK Bistrô', telefone:'(86) 99912-2080', instagram:'rk_bistro',
 endereco:'R. Erasmo Rocha, 321 - 275, Miguel Alves - PI, 64130-000',
 cidade:'Miguel Alves, PI', abertura:'18:00', fechamentoSemana:'00:00', fechamentoFim:'01:00', taxaEntrega:5,
 cores:{ouro:'#e5ba72', preto:'#100f0d', bege:'#faf6ee', branco:'#fff'},
 chef:'No Burguer Miguel Alves, a equipe combina o pão cajuína com cebola caramelizada, farofa de bacon e barbecue.',
 nota:3.8, avaliacoes:36,
 comentarios:['As pizzas se destacam pelo sabor.','Um ambiente acolhedor para reunir os amigos.','O atendimento é um dos pontos elogiados pelos visitantes.']
}

// A data da reserva é a data civil local, inclusive após meia-noite.
function fechamentoAnterior(data){
 const ontem=(new Date(data+'T12:00:00Z').getUTCDay()+6)%7
 return [5,6,0].includes(ontem)?loja.fechamentoFim:loja.fechamentoSemana
}
function horarioAberto(data,hora){
 return hora>=loja.abertura||hora<fechamentoAnterior(data)
}

;
// Cardápio do delivery.s6sistemas.com.br/nuvem/5
// Cada linha contém nome, preço em reais, arquivo de imagem e descrição opcional.
// Os arquivos com prefixo "i" são ilustrações geradas.
const grupos = {
'Hambúrgueres': [
 ['Burguer Miguel Alves',38,111,'Pão cajuína, blend bovino, alface, muçarela, cheddar, cebola caramelizada, farofa de bacon e barbecue.'],
 ['Burguer RK Barbeaire Bacon',31,109,'Pão cajuína, blend bovino, queijo, cheddar, bacon, molho especial e barbecue.'],
 ['Burguer RK Bistrô Filé',36,'i7','Pão cajuína, blend bovino, queijo, cheddar, cebola caramelizada e molho especial.'],
 ['Bauru',21,112,'Blend bovino, muçarela, presunto e molho RK.'],
 ['Duplo X Tudo',38,116,'Dois hambúrgueres, muçarela e presunto em dobro, dois ovos, bacon, batata palha, cheddar, calabresa e molho RK.'],
 ['Egg Bacon',27,114,'Blend bovino, bacon, muçarela, presunto, ovo e molho RK.'],
 ['Lanchão',23,113,'Blend bovino, muçarela, presunto, ovo e molho RK.'],
 ['X Tudo',30,115,'Blend bovino, muçarela, presunto, calabresa, ovo, bacon, batata palha, cheddar e molho RK.']
],
'Combos':[
 ['Combo Bistrô',60,107,'Dois baurus, fritas e refrigerante em lata.'],
 ['Combo Miguelito',47,106,'Um lanchão, fritas e refrigerante em lata.'],
 ['Combo Sertão',70,108,'Dois lanchões, fritas e refrigerante em lata.'],
 ['Combo Solteiro',37,105,'Um bauru, fritas e refrigerante em lata.']
],
'Pizzas':[['Pizza pequena',39,'P'],['Pizza grande',50,'G'],['Pizza gigante',55,'GG']],
'Pastéis':[
 ['Pastel à moda da casa',16,94,'Muçarela, presunto, frango e milho.'],
 ['Pastel Baiana',16,96,'Calabresa, catupiry e milho.'],
 ['Pastel de carne',12,92],['Pastel de frango',12,91],['Pastel de presunto',12,93],
 ['Pastel Eloah',16,98,'Calabresa, muçarela e orégano.'],
 ['Pastel Franbacon',18,103,'Muçarela, frango, bacon, azeitona e orégano.'],
 ['Pastel de frango com catupiry',16,99,'Frango desfiado e catupiry.'],
 ['Pastel misto',16,97,'Presunto, muçarela e orégano.'],
 ['Pastel Nordestina',16,95,'Carne de sol, cebola e azeitona.'],
 ['Pastel Nordestina Premium',18,101,'Carne de sol, cebola e cream cheese.'],
 ['Pastel RK Bistrô',18,100,'Carne, bacon, azeitona e orégano.'],
 ['Pastel Romeu e Julieta',18,102,'Muçarela, goiabada e flocos de arroz.'],
 ['Pastel Theo',18,104,'Muçarela e orégano.']
],
'Petiscos':[
 ['Batata frita completa',26,86,'Muçarela, cheddar, calabresa e bacon.'],
 ['Batata frita simples',20,2],['Bolinho de costela',30,214],
 ['Calabresa acebolada',34,'i8','Calabresa, cebola, farofa e vinagrete. 400 g.'],
 ['Filé com fritas e barbecue',50,87,'Filé, fritas e molho barbecue. 300 g.'],
 ['Frango com fritas',40,88,'Filé de frango, fritas, cebola e tomate.'],
 ['Molho verde',2.5,'i18'],['Tábua de frios',42,'i19'],['Torresmo',22,'i20'],['Torresmo pronto',27,'i21']
],
'Sorvetes':[['Milkshake',22,'i22']],
'Bebidas':[
 ['Água com gás',7,203],['Água mineral',6,143],['Água tônica',8,'i0'],['Aquarius Fresh',9,'i1'],['Cajuína',12,'i2'],['Coca lata',8,145],['Fanta uva lata',8,178],['Guaraná 1 litro',12,146],['Guaraná lata',8,175],['Monster Energy',18,'i3'],['Shot de limão',4,'i4'],['Vinho',35,'i5'],['Vinho',45,'i6']
],
'Sucos':[
 ['Adicional sucos',4,'i23'],['Suco de abacaxi com hortelã',12,'i24'],['Suco de abacaxi com hortelã · jarra',28,132],
 ['Suco de abacaxi com limão · copo',12,'i25'],['Suco de abacaxi com limão · jarra',28,'i26'],
 ['Suco de abacaxi · copo',10,'i27'],['Suco de abacaxi · jarra',20,'i28'],
 ['Suco de acerola · copo',10,'i29'],['Suco de acerola · jarra',20,'i30'],
 ['Suco de bacuri · copo',12,'i31'],['Suco de bacuri · jarra',28,'i32'],['Vitamina de bacuri',15,'i33'],
 ['Suco de goiaba · copo',12,125],['Suco de goiaba · jarra',28,'i34'],
 ['Suco de laranja · copo',12,'i35'],['Suco de laranja · jarra',28,134],
 ['Suco de limão · copo',12,'i36'],['Suco de limão · jarra',28,'i37'],
 ['Suco de maracujá · jarra',28,'i38'],['Suco de tamarindo · jarra',28,'i39'],
 ['Suco de uva · copo',10,'i40'],['Suco de uva · jarra',20,'i41']
],
'Cervejas':[
 ['Budweiser 330 ml',11.99,'i9'],['Budweiser 600 ml',15.99,'i10'],['Corona 300',11.99,'i11'],['Estella 330 ml',11.99,'i12'],['Estella 600 ml',17.99,'i13'],['Ice Cabaré',10.99,'i14'],['Spaten 330 ml',12.99,'i15'],['Spaten 600 ml',16.99,'i16'],['Stella 600 ml',17.99,'i17']
]}
const produtos=Object.entries(grupos).flatMap(([cat,rows])=>rows.map(([name,price,img,desc=''])=>[name,cat,price,cat==='Pizzas'?'Escolha até dois sabores e personalize a borda.':desc,img]))
const precosPizza={P:[39,42,49],G:[50,54,62],GG:[55,63,71]}
const sabores=[
 ['Calabresa','De frango','De frango com milho','Marguerita'],
 ['América','Baiana','Banana','Calabresa com catupiry','Calabresa com cheddar','Chocolate','De banana','Frango com catupiry','Mexicana','Mista','Moda da casa','Muçarela','Portuguesa','Romeu e Julieta'],
 ['Calabresa Premium','Da Rannyfa','Doce Piauí','Franbacon','Frango Filadélfia','Nordestina','Nordestina Especial']
]
const extras={'Calabresa':12,'Carne de sol':19,'Catupiry':10,'Cheddar':10,'Cream cheese':12,'Frango':10,'Molho temperado':2.5,'Ovo':7,'Presunto':12,'Queijo':12}
const bordas={'Borda de catupiry':16,'Borda de cheddar':16,'Borda de chocolate':18,'Borda de cream cheese':22,'Borda de muçarela':20}
const opcionais={'Pizzas':{...bordas,Bacon:12,Banana:10,...extras},'Hambúrgueres':extras,'Combos':extras,'Petiscos':extras,'Pastéis':{Bacon:12,...Object.fromEntries(Object.entries(extras).filter(([k])=>!['Ovo','Presunto','Calabresa'].includes(k)))}}

;
'use strict'
// Salve as escolhas e recalcule o valor usando somente o catálogo atual.
function textoPedido(value){
 return value.replace(/[\u0000-\u001f\u007f-\u009f\u2028-\u202e\u2066-\u2069]+/g,' ').trim()
}
function calcularLinha(row){
 if(!row||!Number.isInteger(row.id)||!produtos[row.id]||!Number.isSafeInteger(row.qty)||row.qty<1)return null
 const {id,qty,flavors,added,comment}=row
 const [,cat,price,,img]=produtos[id],pizza=cat==='Pizzas',options=opcionais[cat]||{}
 if(!Array.isArray(flavors)||!Array.isArray(added)||typeof comment!=='string'||comment.length>180)return null
 if(pizza?(flavors.length<1||flavors.length>2):flavors.length!==0)return null
 if(new Set(flavors).size!==flavors.length||new Set(added).size!==added.length)return null
 let cents=Math.round(price*100)
 for(const flavor of flavors){
   const tier=sabores.findIndex(group=>group.includes(flavor))
   if(tier<0)return null
   cents=Math.max(cents,Math.round(precosPizza[img][tier]*100))
 }
 for(const extra of added){
   if(typeof extra!=='string'||!Object.prototype.hasOwnProperty.call(options,extra))return null
   cents+=Math.round(options[extra]*100)
 }
 if(!Number.isSafeInteger(cents*qty)||cents*qty>999999999999)return null
 const clean=textoPedido(comment)
 const note=[flavors.join(' / '),...added,clean?'Obs. '+clean:''].filter(Boolean).join(' · ')
 return {id,qty,flavors,added,comment:clean,note,unit:cents/100}
}
function restaurarCarrinho(raw){
 try{
   const rows=JSON.parse(raw)
   return Array.isArray(rows)?rows.map(calcularLinha).filter(Boolean):[]
 }catch{return []}
}

;
const chavePix='bistrork373@gmail.com'

;
'use strict'
// BR Code estático. O código inclui apenas dados comerciais e o total em reais.
function brCode(key,name,city,cents){
 if(!Number.isSafeInteger(cents)||cents<1||cents>999999999999)throw Error('Total inválido')
 const field=(id,value)=>id+String(value.length).padStart(2,'0')+value
 const clean=(s,max)=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toUpperCase().replace(/[^A-Z0-9 ]/g,'').slice(0,max).trim()
 const merchant=field('00','br.gov.bcb.pix')+field('01',key.trim().toLowerCase())
 const base='000201'+field('26',merchant)+'520400005303986'+field('54',(cents/100).toFixed(2))+
 '5802BR'+field('59',clean(name,25))+field('60',clean(city,15))+'62070503***6304'
 let crc=0xffff
 for(const char of base){
   crc^=char.charCodeAt(0)<<8
   for(let n=0;n<8;n++)crc=((crc<<1)^((crc&0x8000)?0x1021:0))&0xffff
 }
 return base+crc.toString(16).toUpperCase().padStart(4,'0')
}

;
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

function hits(id,now,increment=true){
 let row=cache.get(id)
 if(!row||row.expires<=now){
   if(!increment)return 0
   if(cache.size>=16384)cache.delete(cache.keys().next().value)
   row={count:0,expires:now+60}
   cache.set(id,row)
 }
 return increment?++row.count:row.count
}
function openSession(){
 const csrf=hex(crypto.getRandomValues(new Uint8Array(32)))
 return reply({csrf},200,{'Set-Cookie':'__Host-rk='+csrf+'; Path=/; Max-Age=1800; Secure; HttpOnly; SameSite=Strict'})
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
async function api(req,url,now,ip){
 const path=url.pathname
 const client=await digest('ip:'+ip)

 if(hits('api:'+client,now)>60||hits('fail:'+client,now,false)>=5)return limited()
 const fail=response=>hits('fail:'+client,now)<=5?response:limited()
 if(!['/api/session','/api/order','/api/reserve'].includes(path))return fail(notFound())
 if(req.method!=='POST')return fail(reply({error:'Método inválido.'},405,{Allow:'POST'}))
 const h=req.headers
 if(url.search||h.get('origin')!==url.origin||(h.has('sec-fetch-site')&&h.get('sec-fetch-site')!=='same-origin')||h.get('x-rk-client')!=='1')return fail(forbidden())
 if(h.get('content-type')?.split(';')[0].trim().toLowerCase()!=='application/json')return fail(reply({error:'Envie JSON.'},415))
 if(path==='/api/session'){
   if(hits('start:'+client,now)>20)return limited()
   if(!shape(await readJSON(req),[]))return fail(invalid())
   return openSession()
 }
 const token=h.get('x-csrf-token')
 if(!token||!/^[a-f0-9]{64}$/.test(token))return fail(forbidden())

 const cookies=(h.get('cookie')||'').split(';').map(c=>c.trim())
 if(!cookies.includes('__Host-rk='+token))return fail(reply({error:'Sessão expirada.'},401))
 if(hits('post:'+await digest(token),now)>10)return limited()
 const data=await readJSON(req)
 const result=path==='/api/order'?order(data):reserve(data,now)
 return result?reply(result):fail(invalid())
}

export default {async fetch(req){
 try{
  const ip=req.headers.get('x-vercel-forwarded-for')||req.headers.get('x-real-ip')||'shared'
  return await api(req,new URL(req.url),Math.floor(Date.now()/1000),ip)
 }catch{return reply({error:'Serviço temporariamente indisponível.'},503)}
}}
