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
