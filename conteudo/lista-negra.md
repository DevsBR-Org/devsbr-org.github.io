---
titulo: Lista negra
grupo: Loja e vendas
ordem: 5
resumo: Quem usou o item e pediu o dinheiro de volta
frase: Bloqueie quem compra, usa o item e pede o dinheiro de volta, e tenha as provas prontas para responder à contestação.
busca: reembolso estorno chargeback banido banidos golpe golpista contestação contestou devolução pix med fraude calote cpf bloqueado dossiê provas blacklist
video: site/video/lista-negra.mp4
capa: site/video/lista-negra.jpg
---

## Passos

### Entenda quem entra na lista
Entra na lista o jogador que comprou e pediu o dinheiro de volta sem falar com você: no banco dele, no Mercado Pago ou no cartão.

O CPF dele deixa de comprar em todos os servidores que usam o GameCP, e as contas ligadas a ele são banidas no seu servidor.

Devolução combinada não conta. Se ele falou com você e você devolveu, nada acontece com ele.

### Configure o aviso de contestação
No menu do painel, abra Configurações e clique em Configurações Gerais. No quadro Avisos de contestação, preencha Webhook do Discord e E-mails que recebem o aviso.

O webhook é um endereço que o próprio Discord cria: no canal que vai receber o aviso, abra Editar canal, Integrações, Webhooks. Para usar mais de um e-mail, separe por vírgula.

Clique em Salvar avisos e depois em Enviar teste, para ver se a mensagem chega.

### Veja o que acontece sozinho
Nos pagamentos por Sicredi e Mercado Pago feitos pelo DevsBR Payment, o GameCP percebe a contestação e o estorno e avisa você.

Se foi contestação, o jogador entra na lista e o dossiê de provas já é gerado.

Se foi você que devolveu pelo banco, o pedido mostra Devolução combinada e o jogador não é banido.

Às vezes o banco não diz quem pediu a devolução. Aí ninguém é banido, e o pedido pergunta: Foi você que devolveu? Clique em Sim, eu devolvi ou em Não, foi golpe.

### Marque o estorno no pedido
Se você recebeu uma contestação e o GameCP não percebeu, abra Loja, clique em Pedidos e entre no pedido com o botão Ver detalhes.

No quadro Antifraude, clique em Recebeu contestação? Marcar estorno. Em O que aconteceu?, escolha o motivo e clique em Marcar estorno.

O motivo Devolução combinada com o jogador (não bane) só marca o pedido. Os outros motivos põem o CPF na lista e banem as contas.

Confira bem o pedido antes, porque desmarcar depois não tira o CPF da lista.

### Consulte a Lista Negra
Abra Jogadores e clique em Lista Negra. Cada linha mostra o CPF com uma parte escondida, as contas, o motivo, a origem e a data.

Para procurar alguém, digite o login ou o CPF completo e clique em Buscar.

No topo aparecem os CPFs bloqueados na rede, quantos vieram deste servidor e quantas compras foram barradas.

### Abra o dossiê de provas
Na Lista Negra, clique em Dossiê na linha do jogador. O botão aparece só nos pedidos do seu servidor.

Também dá para abrir pelo pedido, em Ver dossiê de provas. Se ele ainda não existir, o botão é Gerar dossiê de provas.

O dossiê reúne a compra, o aceite dos termos, os IPs, a linha do tempo e os logins no jogo, quando o servidor tem esse registro. O aceite mostra a frase que o jogador marcou nos [termos da compra](termos-da-compra.html).

### Salve em PDF e responda à contestação
Com o dossiê aberto, clique em Salvar em PDF. Na janela de impressão do navegador, escolha Salvar como PDF.

Anexe o arquivo na resposta à contestação, no site do meio de pagamento, até a data que aparece lá. O arquivo tem dados pessoais do jogador, então use só para isso.

## Dúvidas comuns

### Por que o CPF do jogador está bloqueado se ele nunca comprou aqui?
A lista vale para todos os servidores que usam o GameCP. Se o estorno foi em outro servidor, ele também não compra no seu. Na Lista Negra, a coluna Origem mostra de onde veio.

### Consigo tirar um jogador da lista?
Não. Para o dono do servidor, a tela é só de consulta. Remover a marcação de estorno no pedido também não tira o CPF da lista.

### O bloqueio vale para o computador do jogador?
Depende da proteção do seu servidor. Quando ela registra o computador (HWID), as contas usadas na mesma máquina também entram.

### O dossiê garante que eu ganho a contestação?
Não. Ele junta as provas para você responder, mas quem decide é o banco ou o meio de pagamento.

### A contestação foi aberta. O jogador já está na lista?
Sim. Ele entra assim que o GameCP percebe a contestação, mesmo antes de o dinheiro voltar. Você recebe o aviso e responde com o dossiê.

### O jogador comprou errado. Posso devolver sem ele ser banido?
Pode. Devolva o valor no site do banco ou do meio de pagamento onde você recebeu. Se o pedido perguntar Foi você que devolveu?, clique em Sim, eu devolvi.

### Os jogadores conseguem ver a lista?
A DevsBR mantém uma página pública chamada Banidos. Nela, o CPF e o e-mail aparecem com uma parte escondida.

### Não vejo a Lista Negra ou o Dossiê. O que faço?
Sua conta precisa de permissão. Para a Lista Negra, é Ver em Contas de Jogadores. Para o dossiê, é Ver em Loja. Peça a um [administrador](administradores.html).
