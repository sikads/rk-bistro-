# RK Bistrô na Vercel

Use a raiz que contém package.json e vercel.json. Selecione Other e mantenha os comandos do vercel.json. Use Node 24 para npm test. O build recria lib/server.mjs a partir dos scripts do catálogo e dos arquivos de lib listados em scripts/build.mjs. Edite os originais.

Confira public/config.js, public/produtos.js e a chave Pix de lib/merchant.js antes de publicar. A chave é exibida aos pagadores. Não inclua credenciais no repositório.

O cookie de sessão seguro dura 30 minutos. Os limites de requisições são locais a cada instância e reiniciam com ela. Pedidos e reservas geram mensagens para envio pelo cliente no WhatsApp. Não há armazenamento de pedidos, confirmação de mesa ou verificação automática de pagamento. Confira o pedido e o crédito em conta.
