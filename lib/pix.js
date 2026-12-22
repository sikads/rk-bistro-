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
