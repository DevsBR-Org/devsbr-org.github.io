---
titulo: DevsBR Sync
grupo: Primeiros passos
ordem: 3
resumo: Ligue o painel ao servidor do jogo
frase: O DevsBR Sync é o programa que fica junto do servidor do jogo e liga ele ao seu GameCP.
busca: sincronizar programa conectar banco sql conexao firewall porta serial licenca nao entrega item offline desligado versao espera minutos sair do jogo liberar conta
---

## Passos

### Instale o programa
Peça o instalador à DevsBR e abra no computador onde o servidor do jogo roda. Siga a instalação e abra o DevsBR Sync pelo atalho.

### Digite o endereço do seu GameCP
Em Endereço do seu GameCP, coloque o endereço do seu painel, como seuservidor.gamecp.com.br, e clique em Conectar.

Se a DevsBR passou um serial, clique em Tenho um serial.

### Envie o código para a DevsBR
O programa mostra um código. Passe para o suporte da DevsBR, que autoriza a ligação. A tela muda sozinha quando for liberado.

O mesmo código aparece no painel, em Configurações, DevsBR Sync. O pedido vale por 24 horas.

### Confira os bancos do jogo
No programa, abra Banco e configuração. Ele procura os bancos do jogo sozinho e mostra Conectado e detectado automaticamente quando dá certo.

Se achar mais de um, ele pergunta qual é o do jogo. Clique no certo. Se não achar, clique em Detectar de novo.

### Ligue as entregas
Na mesma tela, ligue Ativar entregas pelo DevsBR Sync. É isso que permite ao painel colocar itens no jogo.

Ligue também a chave Ligar a API ao abrir o programa. Assim você não precisa iniciar à mão toda vez.

### Inicie o servidor
Abra Painel no programa e clique em Iniciar servidor. Se o Windows pedir permissão para liberar a porta, aceite.

Em Serviços, API precisa mostrar Online, Firewall do Windows precisa mostrar Liberado e Banco (ODBC) precisa mostrar Conectado.

### Confira no GameCP
No menu do painel, abra Configurações e clique em DevsBR Sync. O Estado aparece como Ligado, com a data do Último sinal.

Só o Admin vê essa tela.

## Dúvidas comuns

### Posso fechar o programa?
Pode fechar a janela: ele continua funcionando perto do relógio do Windows. O que não pode é parar o servidor ou desligar o computador.

### O DevsBR Sync parou. Quem consegue entrar no painel?
O administrador entra normalmente, com a senha e o código de 6 dígitos. O jogador só entra quando a conexão voltar.

Em alguns servidores, um aviso aparece no lugar do login enquanto não há conexão. Se você é administrador, clique em Sou administrador, embaixo do aviso.

### Quanto tempo a conta leva para liberar depois que o jogador sai do jogo?
Cerca de 1 minuto, com o DevsBR Sync ligado e na versão 2.0.37 ou mais nova. Se o painel não conseguir confirmar a saída, a espera é de até 12 minutos.

Para ver a versão, abra Configurações no painel, clique em DevsBR Sync e olhe o campo Versão.

### Troquei de computador. E agora?
Instale o programa no novo e conecte com o mesmo endereço. A troca de máquina é liberada pela DevsBR, então envie o código que aparecer.

### O programa se atualiza sozinho?
Sim, se você deixar. Na primeira vez que abre, ele pergunta. Depois dá para mudar em Banco e configuração, na opção Atualizar sozinho.

### O Estado mostra Sem sinal há mais de 24 h. O que faço?
Veja se o computador está ligado, abra o DevsBR Sync e clique em Iniciar servidor. Se continuar, fale com a DevsBR.
