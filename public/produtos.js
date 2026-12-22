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
