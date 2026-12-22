# RK Bistrô

A aplicação requer Worker ES Modules com HTTPS e banco D1 vinculado como DB. Não publique a pasta public separadamente. O checkout e as reservas exigem o servidor.

Use Node 24 e Bash. Execute npm test e npm run validate. O build incorpora os arquivos públicos permitidos no Worker. Aplique drizzle/0000_sessions.sql antes do primeiro uso do banco. Em Sites, a publicação aplica essa migração. Em outra hospedagem, configure o Worker dist/server/index.js e o binding DB.

Edite o catálogo em public/produtos.js e os dados comerciais em public/config.js. Ao reordenar produtos, troque a versão da chave de carrinho em public/app.js. Ajuste a chave de recebimento em worker/merchant.js. Ela será exibida ao pagador. Nunca inclua senhas, tokens ou arquivos .env no código. Use o gerenciador de segredos da hospedagem para credenciais futuras.

A biblioteca local qrcode-generator 2.0.4 está em public/qrcode.js e tem licença MIT. Não há dependências de produção instaladas por npm.

A sessão anônima expira em 30 minutos. O banco guarda apenas identificadores de sessão em hash, limites e prazos de expiração. As linhas expiradas são removidas ao criar outra sessão. O navegador mantém o token CSRF apenas na memória da página. O restaurante não emite cookies de sessão. Não há cadastro de usuários, senhas nem painel administrativo. A identidade e os cookies da plataforma são geridos pelo provedor.

O limite por minuto é de 60 chamadas de API e 20 solicitações de sessão por IP, com bloqueio temporário depois de 5 erros. Cada sessão admite 10 submissões por minuto. Os recursos estáticos têm limite local por instância. Sem o IP fornecido pela plataforma, o limite de IP é compartilhado. Pedidos aceitam até 60 linhas, 99 unidades por linha e reservas até 200 pessoas. Revise esses parâmetros de acordo com o volume do restaurante.

A aplicação não armazena pedidos, não realiza cobrança bancária automática e não autentica mensagens. O cliente pode editar o texto no WhatsApp. Confira os itens e os valores no cardápio e o crédito na conta antes de liberar o pedido.
# Rk-Bistro
# Rk-Bistro
# Rk-Bistro
# Rk-Bistro
# Rk-Bistro
