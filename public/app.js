'use strict'
const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)]
const paths={
 close:'M5 5l14 14M19 5L5 19',
 star:'M12 2l3 6.4 7 1-5 5 1.2 7L12 18l-6.2 3.4 1.2-7-5-5 7-1Z',
 bag:'M4 7h16l1 14H3L4 7M8 9V6a4 4 0 018 0v3',
 menu:'M2 6h20M2 12h20M2 18h20',
 calendar:'M3 5h18v16H3zM7 3v4M17 3v4M3 10h18M8 14h1m3 0h1m3 0h1M8 17h1m3 0h1',
 search:'M18 10a8 8 0 11-16 0 8 8 0 0116 0M16 16l6 6',
 arrow:'M3 12h18m-7-7 7 7-7 7',
 wa:'M3 21l1.3-4.6A9.3 9.3 0 117.4 20.1ZM8 7q-2 2 1 6t7 4l1.5-2.3-3-1.6-1.4 1.2q-2.5-1-3.5-3.6l1-1.1L9 7Z'
}
const icon=k=>'<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="'+paths[k]+'"/></svg>'
all('[data-i]').forEach(i=>i.innerHTML=icon(i.dataset.i))
all('.prev,.next').forEach(b=>b.innerHTML=icon('arrow'))
Object.entries(loja.cores).forEach(([k,v])=>document.documentElement.style.setProperty('--'+k,v))
all('[data-t]').forEach(el=>el.textContent=loja[el.dataset.t])
all('.logo').forEach(el=>{let [a,...b]=loja.nome.split(' ');el.innerHTML=a+'<span>'+b.join(' ')+'</span>'})
const phone='55'+loja.telefone.replace(/\D/g,''), wa='https://wa.me/'+phone
$('#wa').href=wa
all('.tel').forEach(a=>{a.href='tel:+'+phone;a.textContent=loja.telefone})
all('.insta').forEach(a=>{a.href='https://instagram.com/'+loja.instagram;a.textContent='@'+loja.instagram})
const address=encodeURIComponent(loja.nome+', '+loja.endereco)
all('.maps').forEach(a=>a.href='https://www.google.com/maps/search/?api=1&query='+address)
$('iframe').src='https://maps.google.com/maps?q='+address+'&output=embed'
const menu=$('#menu'),nav=$('nav')
function toggle(on){nav.classList.toggle('open',on);menu.setAttribute('aria-expanded',on)}
menu.onclick=()=>toggle(!nav.classList.contains('open'))
document.addEventListener('click',e=>{if(!menu.contains(e.target))toggle(false)})
document.addEventListener('keydown',e=>{if(e.key==='Escape')toggle(false)})
function scrollPage(){
 $('header').classList.toggle('scrolled',scrollY>35)
 const links=all('nav a'), current=links.filter(a=>$(a.hash).getBoundingClientRect().top<=110).pop()
 links.forEach(a=>a.classList.toggle('active',a===current))
}
window.addEventListener('scroll',scrollPage,{passive:true});scrollPage()
const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('show');observer.unobserve(e.target)}}))
all('.block').forEach(el=>observer.observe(el))
function carousel(section,n,draw){
 let pos=0
 for(const dir of [-1,1])$(section+(dir===1?' .next':' .prev')).onclick=()=>{pos=(pos+n+dir)%n;draw(pos)}
 draw(0)
}
carousel('#inicio',3,i=>{
 const hero=$('.hero')
 const slide=[grupos['Hambúrgueres'][0],grupos.Pizzas[1],grupos.Combos[0]][i]
 hero.src='img/menu/'+slide[2]+'.webp'
 $('#featured').textContent=slide[0]
 $('#num').textContent='0'+(i+1)
 $('.line').style.setProperty('--progress',(i+1)*100/3+'%')
})
$('#rating').innerHTML='<span aria-hidden="true">'+icon('star').repeat(5)+'</span> '+loja.nota.toLocaleString('pt-BR')+'/5 · '+loja.avaliacoes+' avaliações no Google'
carousel('#avaliacoes',loja.comentarios.length,i=>$('blockquote').textContent=loja.comentarios[i])
const money=n=>n.toLocaleString('pt-BR',{style:'currency',currency:'BRL'})
const norm=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase()
let category='Todos'
const search=$('.search input')
$('#fee').textContent=money(loja.taxaEntrega)
const categories=$('#categories')
function choose(c){
 category=c;categories.value=c;search.value='';render()
 $('.tools').scrollIntoView({block:'start',behavior:'instant'})
}
categories.onchange=()=>choose(categories.value)
$('#find').onclick=()=>{search.focus({preventScroll:true});search.scrollIntoView({block:'center'})}
for(const c of ['Todos',...Object.keys(grupos)]){
 categories.add(new Option(c==='Todos'?'Todas as categorias':c,c))
 const b=document.createElement('button')
 b.textContent=c
 b.onclick=()=>choose(c)
 $('#filters').append(b)
}

function render(){
 all('#filters button').forEach(b=>b.setAttribute('aria-pressed',b.textContent===category))
 const query=norm(search.value.trim())
 $('#cards').innerHTML=Object.keys(grupos).map(group=>{
 if(category!=='Todos'&&category!==group)return ''
 const list=produtos.map(([name,cat,price,desc,img],i)=>{
 if(cat!==group)return ''
 const pizza=cat==='Pizzas'
 const matched=pizza?sabores.flat().filter(s=>query&&norm(s).includes(query)):[]
 if(!norm(name+' '+desc+' '+cat).includes(query)&&!matched.length)return ''
 const lead=matched.length?'Sabores encontrados: '+matched.join(', '):desc
 return `<article>
 <div><img loading="lazy" src="img/menu/${img}.webp" alt="${name}"></div>
 <section><h3>${name}</h3><p>${lead}</p>
 <div class="bar"><b>${pizza?'<small>A partir de</small>':''}${money(price)}</b><button class="gold" data-id="${i}" aria-label="Escolher ${name} por ${money(price)}">+</button></div></section></article>`
 }).join('')
 return list?'<h3 class="group">'+group+'</h3>'+list:''
 }).join('')||'<p>Nenhum item encontrado. Tente outra busca ou categoria.</p>'
 all('[data-id]').forEach(b=>b.onclick=()=>customize(+b.dataset.id))
}
search.oninput=render;render()
const item=$('#item'),cart=$('#cart'),checkout=$('#checkout'),key='rk-bistro-v3'
let basket=[]
try{
 basket=restaurarCarrinho(localStorage.getItem(key))
 localStorage.removeItem('rk-bistro-v2')
}catch{}
const qty=n=>'<div class="qty"><button type="button" aria-label="Diminuir">−</button><b>'+n+'</b><button type="button" aria-label="Aumentar">+</button></div>'
function customize(id){
 const [name,cat,price,desc,img]=produtos[id],pizza=cat==='Pizzas'
 let n=1,unit=price,selection
 const options=opcionais[cat]||{}
 const flavors=pizza?sabores.flatMap((set,tier)=>set.map(s=>[s,precosPizza[img][tier]])):[]
 const selectFlavor=title=>`<label>${title}<select><option value="">Escolha o sabor</option>${flavors.map(([s,v])=>`<option value="${s}" data-price="${v}">${s} · ${money(v)}</option>`).join('')}</select></label>`
 item.innerHTML=`<div class="bar"><h3>${name}</h3><button class="close" aria-label="Fechar">${icon('close')}</button></div>
 <img class="dish" src="img/menu/${img}.webp" alt="${name}">
 <p>${desc}</p>
 ${pizza?selectFlavor('Primeiro sabor')+selectFlavor('Segundo sabor (opcional)')+'<p>Para dois sabores, vale o maior preço.</p>':''}
 ${Object.keys(options).length?`<details><summary>${pizza?'Bordas e adicionais':'Adicionais'}</summary>${Object.entries(options).map(([s,v])=>`<label><input type="checkbox" value="${s}">${s}<b>+ ${money(v)}</b></label>`).join('')}</details>`:''}
 <label>Observações<textarea maxlength="180" placeholder="Escreva seu pedido especial"></textarea></label>
 <div class="bar orderline">${qty(n)}<button class="gold"></button></div>`
 const update=()=>{
 const [first,second]=all('#item select')
 if(pizza){
 second.disabled=!first.value
 if(second.value===first.value||!first.value)second.value=''
 for(const o of second.options)o.disabled=!!o.value&&o.value===first.value
 }
 const chosen=all('#item option:checked').filter(o=>o.value)
 const added=all('#item input:checked').map(i=>i.value)
 selection=calcularLinha({id,qty:n,flavors:chosen.map(o=>o.value),added,comment:$('textarea').value})
 unit=selection?.unit??price
 $('#item .qty b').textContent=n
 $('#item .gold').disabled=!selection
 $('#item .gold').textContent=pizza&&!first.value?'Escolha o sabor':'Adicionar · '+money(n*unit)
 $('#item .qty button').disabled=n===1
 }
 item.oninput=update;item.onchange=update
 $('#item .close').onclick=()=>item.close()
 all('#item .qty button').forEach((b,i)=>b.onclick=()=>{n+=i?1:-1;update()})
 $('#item .gold').onclick=()=>{
 update()
 if(!selection)return
 const line=basket.find(x=>x.id===id&&x.note===selection.note&&x.unit===selection.unit)
 if(line)line.qty+=n;else basket.push(selection)
 item.close();sync()
 }
 update();item.showModal();item.scrollTop=0
}
let totalCents=0
function sync(){
 checkout.querySelector('.manualOrder')?.remove()
 if(!checkout.inert)checkout.querySelector('[role=status]').textContent=''
 basket=basket.map(calcularLinha).filter(Boolean)
 try{localStorage.setItem(key,JSON.stringify(basket.map(({id,qty,flavors,added,comment})=>({id,qty,flavors,added,comment}))))}catch{}
 $('#orderLabel').textContent=basket.length?'Carrinho':'Fazer pedido';$('#count').hidden=!basket.length;$('#count').textContent=basket.reduce((a,x)=>a+x.qty,0)
 checkout.hidden=!basket.length
 $('#rows').innerHTML=basket.length?'':'<p>Seu carrinho está vazio.</p>'
 basket.forEach((x,i)=>{
 const row=document.createElement('div')
 row.innerHTML='<b></b><p></p><div class="bar">'+qty(x.qty)+'<button>Remover</button></div>'
 row.firstChild.textContent=produtos[x.id][0]+' · '+money(x.qty*x.unit)
 row.querySelector('p').textContent=x.note
 row.querySelectorAll('button').forEach((b,j)=>b.onclick=()=>{
 if(j===2||(j===0&&x.qty===1))basket.splice(i,1);else x.qty+=j?1:-1
 sync()
 })
 $('#rows').append(row)
 })
 const delivery=checkout.elements['Opção'].value==='Entrega',input=checkout.elements['Endereço']
 input.disabled=input.parentElement.hidden=!delivery
 const subtotal=basket.reduce((a,x)=>a+x.qty*Math.round(x.unit*100),0)/100
 const fee=delivery?loja.taxaEntrega:0
 $('#sum').textContent='Subtotal · '+money(subtotal)+'\n'+(delivery?'Entrega · '+money(fee):'Retirada gratuita')+'\nTotal · '+money(subtotal+fee)
 totalCents=basket.length?Math.round((subtotal+fee)*100):0
}
sync();checkout.onchange=sync
$('#copyPix').onclick=copyPix
$('#payload').onclick=e=>e.target.select()
$('#pedido').onclick=()=>basket.length?cart.showModal():$('#cardapio').scrollIntoView()
$('#cart .close').onclick=$('#more').onclick=()=>cart.close()
const payment=$('#payment')
let csrf='',receiptMessage=''
function whatsapp(message){
 const link=new URL(wa)
 link.searchParams.set('text',message)
 location.assign(link.href)
}
async function requestAPI(path,payload,retry=true){
 if(path!=='session'&&!csrf)csrf=(await requestAPI('session',{})).csrf
 const etapa={order:'Pedido',session:'Sessão',reserve:'Reserva'}[path]
 let res
 const controller=new AbortController()
 const timer=setTimeout(()=>controller.abort(),10000)
 try{
 res=await fetch('/api/'+path,{
   method:'POST',credentials:'same-origin',mode:'same-origin',referrerPolicy:'same-origin',redirect:'error',cache:'no-store',
   headers:{'Content-Type':'application/json','X-RK-Client':'1','X-CSRF-Token':csrf},
   body:JSON.stringify(payload),signal:controller.signal
 })
 }catch{

   throw Error(etapa+' sem conexão com o servidor. Verifique a internet e tente novamente.')
 }finally{clearTimeout(timer)}
 if(retry&&res.status===401){
   csrf=''
   return requestAPI(path,payload,false)
 }
 if(res.status===429)throw Error('Muitas tentativas. Aguarde um minuto e tente novamente.')
 if(res.status===400)throw Error('Confira os dados e tente novamente.')
 if(res.status===401){csrf='';throw Error('Sessão indisponível (401). Permita os cookies deste site e tente novamente.')}
 if(res.status===403){csrf='';throw Error('Não foi possível validar a sessão. Tente novamente.')}
 if(!res.ok)throw Error(etapa+' indisponível ('+res.status+'). Tente novamente em instantes.')
 const data=await res.json().catch(()=>null)
 if(!data||(path==='session'?!/^[a-f0-9]{64}$/.test(data.csrf):typeof data.message!=='string'))throw Error(etapa+' recebeu uma resposta inválida. Atualize a página.')
 return data
}
function offerManualOrder(status){
 const button=document.createElement('button')
 button.type='button'
 button.className='gold manualOrder'
 button.textContent='Continuar pelo WhatsApp'
 button.style.width='100%'
 button.style.gridColumn='1 / -1'
 button.onclick=()=>{
   if(!checkout.reportValidity()||!basket.length)return
   const fields=new FormData(checkout)
   const mode=fields.get('Opção')
   const lines=basket.map(row=>row.qty+'x '+produtos[row.id][0]+(row.note?' ('+row.note+')':''))
   whatsapp(['Olá! Não consegui finalizar pelo site. Pode confirmar a disponibilidade e o total antes do pagamento?',
    ...lines,'Nome: '+textoPedido(fields.get('Nome')),mode==='Entrega'?'Entrega: '+textoPedido(fields.get('Endereço')):'Retirada',
    'Forma de pagamento desejada: '+fields.get('Pagamento')].join('\n'))
 }
 $('#finalize').before(button)
 requestAnimationFrame(()=>{if(button.isConnected)button.scrollIntoView({block:'center'})})
}
async function submitValidated(form,task){
 const status=form.querySelector('[role=status]')
 if(form.inert)return
 form.inert=true
 status.textContent='Aguarde…'
 try{await task();status.textContent=''}
 catch(e){
   status.textContent=e instanceof TypeError?'Falha ao abrir a próxima etapa. Tente novamente.':e.message
   if(form===checkout&&cart.open&&basket.length&&!/Muitas tentativas|Confira os dados|valor mudou/.test(status.textContent)){
     status.textContent='Seu pedido ainda não foi enviado. Envie a mensagem no WhatsApp e aguarde a confirmação do valor antes de pagar.'
     offerManualOrder(status)
   }
 }
 finally{form.inert=false}
}
$('#editOrder').onclick=$('#payment .close').onclick=()=>payment.close()
payment.onclose=()=>{
 $('#payload').value=''
 $('#qr').replaceChildren()
 $('#pixStatus').textContent=''
 receiptMessage=''
}
checkout.oninput=()=>{checkout.querySelector('.manualOrder')?.remove();checkout.querySelector('[role=status]').textContent=''}
checkout.onsubmit=e=>{
 e.preventDefault()
 sync()
 if(!basket.length)return
 const data=new FormData(checkout)
 const body={
   name:data.get('Nome').trim(),mode:data.get('Opção'),address:(data.get('Endereço')||'').trim(),
   payment:data.get('Pagamento'),items:basket.map(({id,qty,flavors,added,comment})=>({id,qty,flavors,added,comment}))
 }
 const snapshot=JSON.stringify(basket)
 submitValidated(checkout,async()=>{
   const result=await requestAPI('order',body)
   if(!cart.open||snapshot!==JSON.stringify(basket))return
   if(result.cents!==totalCents)throw Error('O valor mudou. Atualize a página e confira o pedido.')
   if(body.payment!=='Pix')return whatsapp(result.message)
   receiptMessage=result.message
   showPix(result)
   payment.showModal()
   payment.scrollTop=0
 })
}
$('#finish').onclick=()=>{if(receiptMessage)whatsapp(receiptMessage)}
const r=$('#reserve'),date=r.elements.Data,time=r.elements['Horário']
const now=()=>new Date(Date.now()-10800000).toISOString()
date.min=now().slice(0,10)
r.oninput=()=>time.setCustomValidity('')
r.onsubmit=e=>{
 e.preventDefault()
 if(date.value+'T'+time.value<=now().slice(0,16)){time.setCustomValidity('Escolha uma data e um horário futuros.');time.reportValidity();return}
 if(!horarioAberto(date.value,time.value)){
   const end=fechamentoAnterior(date.value)
   time.setCustomValidity(end==='00:00'?'Nesse dia, escolha um horário das 18:00 às 23:59.':'Nesse dia, escolha entre 00:00 e 00:59 ou entre 18:00 e 23:59.')
   time.reportValidity()
   return
 }
 const data=new FormData(r)
 submitValidated(r,async()=>{
   const result=await requestAPI('reserve',{name:data.get('Nome').trim(),phone:data.get('Telefone').trim(),date:date.value,time:time.value,people:Number(data.get('Pessoas'))})
   whatsapp(result.message)
 })
}
const visibleSection=new IntersectionObserver(entries=>{for(const e of entries)e.target.classList.toggle('inview',e.isIntersecting)})
for(const section of all('#cardapio,#reservas'))visibleSection.observe(section)
