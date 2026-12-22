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
