// Gera o site: lê conteudo/*.md e escreve os .html na raiz, o índice da busca e um .json por tutorial (site/tutorial).
// Uso: node gerar.mjs          gera tudo
//      node gerar.mjs --ver    gera e abre em http://localhost:4000
import { readFileSync, writeFileSync, readdirSync, existsSync, mkdirSync, rmSync, statSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { createServer } from 'node:http';
import { dirname, join, extname, normalize, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const RAIZ = dirname(fileURLToPath(import.meta.url));
const SITE = 'https://devsbr-org.github.io';
const WHATSAPP = 'https://wa.me/5512981945280';
const MARCA = '<!-- gerado por gerar.mjs -->';

const GRUPOS = ['Primeiros passos', 'Contas e segurança', 'Recompensas', 'Economia', 'Loja e vendas', 'Personagens', 'Ferramentas'];
const COMUNS = [
  ['Quero presentear uma guild', 'pack-guild'],
  ['Quero ajudar quem está começando', 'novo-jogador'],
  ['Quero mandar um item para um jogador', 'enviar-itens'],
  ['Quero colocar Cash numa conta', 'cash-e-premium'],
  ['Quero criar um cupom', 'cupons'],
  ['Quero saber o que houve com um item', 'historico'],
];
const ORDEM = ['instalar-e-ativar', 'devsbr-sync', 'administradores', 'configurar-o-painel'];
const SUGESTOES = ['pack-guild', 'cupons', 'devsbr-sync'];

// ---------- leitura dos textos ----------
const esc = (x) => x.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const linha = (x) => esc(x).replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, '<a class="lk" href="$2">$1</a>');
const semLink = (x) => x.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1');
const semAcento = (x) => x.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const erro = (m) => { throw new Error(m); };

function blocos(texto, onde) {
  return texto.split(/^### /m).slice(1).map((b) => {
    const [titulo, ...resto] = b.split('\n');
    const paragrafos = resto.join('\n').trim().split(/\n\s*\n/).map((p) => p.replace(/\s*\n\s*/g, ' ').trim()).filter(Boolean);
    if (!paragrafos.length) erro(`${onde}: "${titulo}" está sem texto`);
    return { titulo: titulo.trim(), paragrafos };
  });
}

function ler(arquivo) {
  const slug = arquivo.replace(/\.md$/, '');
  const texto = readFileSync(join(RAIZ, 'conteudo', arquivo), 'utf8').replace(/^\uFEFF/, '').replace(/\r\n/g, '\n');
  const m = texto.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/) || erro(`${arquivo}: falta o cabeçalho`);
  const t = { slug, antigos: '', busca: '', video: '', capa: '' };
  for (const l of m[1].split('\n')) {
    const i = l.indexOf(':');
    if (i > 0) t[l.slice(0, i).trim()] = l.slice(i + 1).trim();
  }
  for (const campo of ['titulo', 'grupo', 'ordem', 'resumo', 'frase']) if (!t[campo]) erro(`${arquivo}: falta "${campo}"`);
  if (!GRUPOS.includes(t.grupo)) erro(`${arquivo}: grupo desconhecido "${t.grupo}"`);
  const [passos, duvidas = ''] = m[2].split(/^## Dúvidas comuns$/m);
  if (!/^## Passos$/m.test(passos)) erro(`${arquivo}: falta "## Passos"`);
  t.passos = blocos(passos, arquivo);
  t.duvidas = blocos(duvidas, arquivo);
  t.antigos = t.antigos.split(',').map((x) => x.trim()).filter(Boolean);
  for (const f of [t.video, t.capa]) if (f && !existsSync(join(RAIZ, f))) erro(`${arquivo}: não achei o arquivo ${f}`);
  return t;
}

const todos = readdirSync(join(RAIZ, 'conteudo')).filter((f) => f.endsWith('.md')).map(ler);
const grupos = GRUPOS.map((g) => [g, todos.filter((t) => t.grupo === g).sort((a, b) => a.ordem - b.ordem)]);
const por = (slug) => todos.find((t) => t.slug === slug) || erro(`Tutorial "${slug}" não existe`);

// ---------- peças ----------
const ICONES = { seta: 'M5 12h14M13 6l6 6-6 6', lupa: 'M11 4a7 7 0 100 14 7 7 0 000-14zM20 20l-4-4' };
const icone = (n) => `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${ICONES[n]}"/></svg>`;
const link = (t, dentro) => `<a href="${t.slug}.html">${dentro || esc(t.titulo)}</a>`;
const versao = (f) => createHash('sha1').update(readFileSync(join(RAIZ, f))).digest('hex').slice(0, 8);

const busca = (dica) => `<div class="bu" role="search">${icone('lupa')}<input id="q" type="search" placeholder="${esc(dica)}" aria-label="Buscar tutorial" autocomplete="off" role="combobox" aria-expanded="false" aria-controls="re" aria-autocomplete="list"><div class="re" id="re" role="listbox" aria-label="Tutoriais encontrados" hidden></div></div>`;

function pagina({ arquivo, titulo, descricao, corpo }) {
  const url = `${SITE}/${arquivo === 'index.html' ? '' : arquivo}`;
  return `<!DOCTYPE html>
${MARCA}
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(titulo)}</title>
<meta name="description" content="${esc(descricao)}">
<link rel="canonical" href="${url}">
<meta name="theme-color" content="#0b2a33">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Tutoriais GameCP">
<meta property="og:locale" content="pt_BR">
<meta property="og:title" content="${esc(titulo)}">
<meta property="og:description" content="${esc(descricao)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${SITE}/site/img/compartilhar.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="DevsBR: tutoriais do GameCP">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/site/img/icone.svg" type="image/svg+xml">
<link rel="icon" href="/site/img/favicon-32.png" sizes="32x32" type="image/png">
<link rel="apple-touch-icon" href="/site/img/icone-180.png">
<link rel="preload" href="/site/fonte/onest.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/site/site.css?v=${versao('site/site.css')}">
<script src="/site/busca.js?v=${versao('site/busca.js')}" data-indice="/site/busca.json?v=${versao('site/busca.json')}" defer></script>
</head>
<body>
<a class="pular" href="#conteudo">Pular para o conteúdo</a>
${corpo}
<footer><div class="w"><img src="/site/img/logo-escuro.svg" alt="DevsBR" width="133" height="34"><p>Não achou o que procurava? Fale com a DevsBR no <a href="${WHATSAPP}">WhatsApp (12) 98194-5280</a>.</p><a class="bt" href="${arquivo === 'index.html' ? '#conteudo' : './'}">Voltar ao início</a></div></footer>
</body>
</html>
`;
}

// ---------- páginas ----------
const inicio = () => pagina({
  arquivo: 'index.html',
  titulo: 'Tutoriais do GameCP | DevsBR',
  descricao: 'Passo a passo simples do GameCP, o painel para servidores de RF Online. Escreva o que você quer fazer e veja onde clicar.',
  corpo: `<header class="t1"><div class="w"><a class="lg" href="./"><img src="/site/img/logo-escuro.svg" alt="DevsBR, início" width="125" height="32"></a><nav aria-label="Principal">${link(por('instalar-e-ativar'), 'Começar')}<a href="#todos">Todos os tutoriais</a></nav></div></header>
<main id="conteudo" tabindex="-1">
<section class="h1"><div class="w"><div class="tx"><h1>O que você quer fazer no GameCP?</h1><p>Escreva do seu jeito. O passo a passo explica onde clicar.</p>${busca('Ex.: dar item, senha, talic')}<div class="sg">${SUGESTOES.map((s) => link(por(s))).join('')}</div></div><div class="rec"><div class="tela"><img src="/site/img/armadura.webp" alt="Tela do GameCP montando uma armadura" width="600" height="1026"></div></div></div></section>
<section class="sec w"><h2>Os pedidos mais comuns</h2><div class="quer">${COMUNS.map(([a, s]) => link(por(s), `<span>${esc(a)}<small>${esc(por(s).titulo)}</small></span>${icone('seta')}`)).join('')}</div></section>
<section class="ini"><div class="w"><h2>Acabou de comprar? Siga nesta ordem</h2><ol>${ORDEM.map((s) => `<li>${link(por(s))}<p class="s">${esc(por(s).resumo)}</p></li>`).join('')}</ol></div></section>
<section class="sec w" id="todos"><h2>Todos os tutoriais</h2><div class="tds">${grupos.map(([g, l]) => `<section><h3>${esc(g)}</h3>${l.map((t) => link(t, esc(t.titulo) + (t.video ? '<span class="vd">Vídeo</span>' : ''))).join('')}</section>`).join('')}</div></section>
</main>`,
});

const TIPO_VIDEO = { '.mp4': 'video/mp4', '.webm': 'video/webm' };
const tutorial = (t) => pagina({
  arquivo: `${t.slug}.html`,
  titulo: `${t.titulo} | Tutoriais GameCP`,
  descricao: semLink(t.frase),
  corpo: `<header class="t1"><div class="w"><a class="lg" href="./"><img src="/site/img/logo-escuro.svg" alt="DevsBR, início" width="125" height="32"></a><div class="bt1">${busca('Buscar tutorial')}</div></div></header>
<main class="w" id="conteudo" tabindex="-1"><div class="gd"><div class="cab"><p class="cr"><a href="./">Início</a> / ${esc(t.grupo)}</p><h1>${esc(t.titulo)}</h1><p class="sub">${linha(t.frase)}</p></div>${t.video ? `<aside class="vl" aria-label="Vídeo"><video controls playsinline preload="metadata"${t.capa ? ` poster="/${esc(t.capa)}"` : ''}><source src="/${esc(t.video)}" type="${TIPO_VIDEO[extname(t.video)] || 'video/mp4'}"></video><p>Prefere assistir? O vídeo mostra o mesmo passo a passo.</p></aside>` : ''}<div class="tx2"><ol class="ps">${t.passos.map((p) => `<li><div><h2>${esc(p.titulo)}</h2>${p.paragrafos.map((x) => `<p>${linha(x)}</p>`).join('')}</div></li>`).join('')}</ol>${t.duvidas.length ? `<section class="duv"><h2>Dúvidas comuns</h2>${t.duvidas.map((d) => `<details><summary>${esc(d.titulo)}</summary>${d.paragrafos.map((x) => `<p>${linha(x)}</p>`).join('')}</details>`).join('')}</section>` : ''}</div></div></main>`,
});

const naoAchou = () => pagina({
  arquivo: '404.html',
  titulo: 'Página não encontrada | Tutoriais GameCP',
  descricao: 'Esta página não existe. Busque o tutorial que você precisa.',
  corpo: `<header class="t1"><div class="w"><a class="lg" href="/"><img src="/site/img/logo-escuro.svg" alt="DevsBR, início" width="125" height="32"></a><div class="bt1">${busca('Buscar tutorial')}</div></div></header>
<main class="w" id="conteudo" tabindex="-1"><div class="gd"><div class="cab"><h1>Esta página não existe</h1><p class="sub">Escreva na busca o que você quer fazer ou <a class="lk" href="/">veja todos os tutoriais</a>.</p></div></div></main>`,
}).replace('href="./">Voltar', 'href="/">Voltar');

const desvio = (t) => `<!DOCTYPE html>
${MARCA}
<html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(t.titulo)} | Tutoriais GameCP</title>
<meta name="robots" content="noindex"><link rel="canonical" href="${SITE}/${t.slug}.html">
<meta http-equiv="refresh" content="0; url=/${t.slug}.html"><link rel="icon" href="/site/img/icone.svg"></head>
<body><p>Este tutorial mudou de endereço: <a href="/${t.slug}.html">${esc(t.titulo)}</a>.</p></body></html>
`;

// ---------- gravação ----------
function gerar() {
  // Cada tutorial: endereço, título, resumo e as palavras (título e apelidos pesam mais que o texto).
  const indice = grupos.flatMap(([, l]) => l).map((t) => [
    t.slug, t.titulo, t.resumo,
    semAcento(`${t.titulo} ${t.busca}`),
    [...new Set(semAcento(semLink([t.grupo, t.resumo, t.frase, ...[...t.passos, ...t.duvidas].flatMap((b) => [b.titulo, ...b.paragrafos])].join(' '))).match(/[a-z0-9]{2,}/g))].join(' '),
  ]);
  writeFileSync(join(RAIZ, 'site/busca.json'), JSON.stringify(indice));

  const saida = new Map([['index.html', inicio()], ['404.html', naoAchou()]]);
  const por1 = (nome, html) => (saida.has(nome) ? erro(`${nome} apareceu duas vezes`) : saida.set(nome, html));
  for (const t of todos) por1(`${t.slug}.html`, tutorial(t));
  for (const t of todos) for (const a of t.antigos) por1(`${a}.html`, desvio(t));

  // Link para tutorial que não existe para tudo, em vez de ir ao ar quebrado.
  for (const [nome, html] of saida) for (const [, alvo] of html.matchAll(/href="\/?([\w-]+\.html)"/g)) if (!saida.has(alvo)) erro(`${nome}: link quebrado para ${alvo}`);

  for (const f of readdirSync(RAIZ)) if (f.endsWith('.html') && !saida.has(f) && readFileSync(join(RAIZ, f), 'utf8').includes(MARCA)) rmSync(join(RAIZ, f));
  for (const [nome, html] of saida) writeFileSync(join(RAIZ, nome), html);

  // Um arquivo por tutorial, para o botão Tutorial do GameCP. Os textos vão como em conteudo/, com link no formato [texto](pagina.html).
  const pasta = join(RAIZ, 'site/tutorial');
  mkdirSync(pasta, { recursive: true });
  for (const f of readdirSync(pasta)) if (f.endsWith('.json') && !todos.some((t) => `${t.slug}.json` === f)) rmSync(join(pasta, f));
  for (const { slug, titulo, frase, passos, duvidas, video, capa } of todos) writeFileSync(join(pasta, `${slug}.json`), JSON.stringify({ titulo, frase, passos, duvidas, video, capa }));

  const mapa = ['', ...grupos.flatMap(([, l]) => l).map((t) => `${t.slug}.html`)];
  writeFileSync(join(RAIZ, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${mapa.map((u) => `<url><loc>${SITE}/${u}</loc></url>`).join('\n')}\n</urlset>\n`);
  console.log(`${todos.length} tutoriais, ${todos.flatMap((t) => t.antigos).length} endereços antigos, ${todos.filter((t) => t.video).length} com vídeo.`);
}

gerar();

// ---------- ver no computador ----------
if (process.argv.includes('--ver')) {
  const TIPOS = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.webp': 'image/webp', '.woff2': 'font/woff2', '.mp4': 'video/mp4', '.webm': 'video/webm', '.xml': 'application/xml' };
  createServer((req, res) => {
    let p = normalize(join(RAIZ, decodeURIComponent(req.url.split('?')[0])));
    let codigo = 200;
    if (p !== RAIZ && !p.startsWith(RAIZ + sep)) p = join(RAIZ, '404.html');
    if (existsSync(p) && statSync(p).isDirectory()) p = join(p, 'index.html');
    if (!existsSync(p) && existsSync(`${p}.html`)) p += '.html'; // o GitHub Pages também abre sem .html
    if (!existsSync(p)) { codigo = 404; p = join(RAIZ, '404.html'); }
    const corpo = readFileSync(p);
    const faixa = /^bytes=(\d+)-(\d*)$/.exec(req.headers.range || '');
    const cab = { 'Content-Type': TIPOS[extname(p)] || 'application/octet-stream', 'Accept-Ranges': 'bytes', 'Cache-Control': 'no-store' };
    if (faixa) {
      const de = +faixa[1], ate = faixa[2] ? Math.min(+faixa[2], corpo.length - 1) : corpo.length - 1;
      res.writeHead(206, { ...cab, 'Content-Range': `bytes ${de}-${ate}/${corpo.length}` });
      return res.end(corpo.subarray(de, ate + 1));
    }
    res.writeHead(codigo, cab);
    res.end(corpo);
  }).listen(4000, '127.0.0.1', () => console.log('Abra http://localhost:4000 (Ctrl+C para fechar)'));
}
