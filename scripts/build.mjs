import fs from 'node:fs'
const read=path=>fs.readFileSync(path,'utf8')
const names=['index.html','estilo.css','config.js','produtos.js','app.js','carrinho.js','pix.js','qrcode.js','LICENSE-qrcode.txt']
const bundle={}
for(const path of names)bundle['/'+path]=read('public/'+path)
for(const path of fs.readdirSync('public/img',{recursive:true})){
 if(!/^(menu\/)?[a-zA-Z0-9-]+\.webp$/.test(path))continue
 const src='public/img/'+path
 if(!fs.lstatSync(src).isFile())throw Error('Formato de imagem inválido')
 bundle['/img/'+path]=fs.readFileSync(src).toString('base64')
}
const code=['public/config.js','public/produtos.js','public/carrinho.js','worker/merchant.js','worker/pix.js','worker/index.js'].map(read).join('\n;\n')
fs.rmSync('dist',{recursive:true,force:true})
fs.mkdirSync('dist/server',{recursive:true})
fs.mkdirSync('dist/.openai')
fs.copyFileSync('.openai/hosting.json','dist/.openai/hosting.json')
fs.writeFileSync('dist/server/index.js',code+'\nconst files='+JSON.stringify(bundle)+';\n')
