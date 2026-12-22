import fs from 'node:fs'
const files=['public/config.js','public/produtos.js','public/carrinho.js','lib/merchant.js','lib/pix.js','lib/routes.js']
fs.writeFileSync('lib/server.mjs',files.map(f=>fs.readFileSync(f,'utf8')).join('\n;\n'))
await import('../lib/server.mjs')
fs.accessSync('public/index.html')
