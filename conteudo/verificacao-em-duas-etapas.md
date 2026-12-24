---
titulo: Verificação em duas etapas
grupo: Contas e segurança
ordem: 1
resumo: Proteja a conta do administrador
frase: O administrador digita a senha e depois um código de 6 dígitos que aparece no celular. O painel chama isso de 2FA.
busca: 2fa autenticacao dois fatores google authenticator codigo celular qr code otp token
antigos: 2fa-seguranca
---

## Passos

### Instale o aplicativo no celular
Baixe o Google Authenticator na Play Store ou na App Store. É nele que o código de 6 dígitos vai aparecer.

### Entre no painel pela primeira vez
Se a sua conta de administrador ainda não tem o código configurado, o painel abre a tela Configuração 2FA Obrigatória logo depois do login.

Enquanto você não terminar essa tela, o painel administrativo não abre.

### Escaneie o QR Code
No aplicativo, toque em + e escolha Escanear código QR. Aponte a câmera para o quadrado que está na tela do painel.

Se a câmera não ler, use o Código Manual que aparece na mesma tela. O botão Copiar copia esse código.

### Confirme o código
Digite os 6 dígitos que o aplicativo mostra e clique em Verificar e Ativar 2FA.

O código muda a cada 30 segundos, então use o que está na tela do celular naquele momento.

### Entre das próximas vezes
Depois do usuário e da senha, o painel abre a tela Verificação 2FA. Digite o código do aplicativo e clique em Verificar.

### Veja a situação da sua conta
No menu do painel, abra Configurações e clique em Autenticação 2FA. O quadro Status do 2FA mostra se está ativo, e o quadro Tentativas Recentes lista os últimos usos do código.

Se não aparecer no menu, o módulo está desligado ou sua conta não tem permissão.

### Guarde o código secreto
Na mesma tela, copie o Código secreto (backup) e guarde em um lugar seguro. Você precisa dele se perder o acesso ao Google Authenticator.

## Dúvidas comuns

### O jogador também usa a verificação em duas etapas?
Não. O código é pedido só das contas de administrador.

### Vou trocar de celular. O que faço?
Antes de sair do celular antigo, abra Autenticação 2FA e clique em Remover 2FA Completamente. Depois configure de novo no celular novo.

### Qual a diferença entre Desativar 2FA e Remover 2FA Completamente?
Desativar 2FA deixa de pedir o código no login, e o painel mostra um aviso recomendando ativar de novo. Remover 2FA Completamente apaga o código, e no próximo login o painel pede uma nova configuração.

### O painel diz que o código é inválido. E agora?
Espere o aplicativo mostrar um código novo e digite esse. Confira também se a data e a hora do celular estão certas.
