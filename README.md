# Tutoriais do GameCP

Site público de tutoriais do **GameCP**, o painel da DevsBR para servidores de RF Online.

Endereço: [devsbr-org.github.io](https://devsbr-org.github.io)

## Como funciona

- `conteudo/`: um arquivo de texto por tutorial.
- `gerar.mjs`: lê os textos e escreve as páginas `.html` da raiz, o índice da busca e o mapa do site.
- `site/`: visual, busca, fonte e imagens.

As páginas `.html` são geradas. Para mudar um texto, edite o arquivo em `conteudo/` e gere de novo.

## Ver no computador

Só precisa do [Node.js](https://nodejs.org). Na pasta do projeto:

```bash
node gerar.mjs --ver
```

Abra `http://localhost:4000`.

## Criar ou mudar um tutorial

```
---
titulo: Pack Guild
grupo: Recompensas
ordem: 1
resumo: Dê um pacote para uma guild inteira
frase: Texto que aparece embaixo do título.
busca: presente kit guilda
antigos: endereco-antigo
video: site/video/pack-guild.mp4
capa: site/video/pack-guild.webp
---

## Passos

### Título do passo
Onde clicar.

Um detalhe útil.

## Dúvidas comuns

### Pergunta?
Resposta.
```

- `busca`: palavras que a pessoa digitaria e que não estão no texto.
- `antigos`, `video` e `capa` são opcionais. O vídeo é horizontal (16:9). Cada endereço antigo leva para o tutorial.
- O gerador para com um aviso se faltar algum campo, arquivo de vídeo ou se um link estiver quebrado.

## Publicar

O GitHub Pages publica os arquivos da `main` como estão. Gere as páginas antes do commit.

Fonte: [Onest](https://github.com/googlefonts/onest), licença SIL Open Font (`site/fonte/OFL.txt`).
