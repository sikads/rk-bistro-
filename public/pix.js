'use strict'
function showPix({cents,code,key}){ if($('#payload').value===code)return
 $('#payload').value=code
 $('#pixStatus').textContent=''
 $('#pixAmount').textContent=money(cents/100)
 $('#pixKey').textContent=key
 const qr=qrcode(0,'M')
 qr.addData(code,'Byte')
 qr.make()
 $('#qr').innerHTML=qr.createSvgTag({cellSize:5,margin:20,scalable:true,title:'Pix de '+money(cents/100)})
}
async function copyPix(){
 const input=$('#payload'),code=input.value
 let copied=false
 try{await navigator.clipboard.writeText(code);copied=true}
 catch{
   input.focus();input.select();input.setSelectionRange(0,code.length)
   try{copied=document.execCommand('copy')}catch{}
 }
 if(input.value===code)$('#pixStatus').textContent=copied?'Código copiado. Cole no app do seu banco.':'Selecione o código acima e toque em Copiar.'
}
