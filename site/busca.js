// Busca do site: só arquivo estático. O índice (busca.json) é feito pelo gerar.mjs.
(() => {
  const campo = document.getElementById('q');
  const caixa = document.getElementById('re');
  if (!campo || !caixa) return;

  const endereco = document.currentScript.dataset.indice;
  const LIGACAO = new Set('a o as os um uma uns umas de do da dos das no na nos nas em por para pra pro com que e ou eu meu minha como quero queria preciso fazer faco posso'.split(' '));
  const semAcento = (x) => x.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  let indice = null;
  let pedido = null;
  let marcado = -1;

  const carregar = () => pedido || (pedido = fetch(endereco).then((r) => {
    if (!r.ok) throw new Error(r.status);
    return r.json();
  }).then((d) => { indice = d; }).catch(() => { pedido = null; }));

  // "cupom" e "cupons" acham os dois, "item" e "itens" também
  const raiz = (p) => {
    if (p.length < 4) return p;
    if (p.endsWith('ns')) return p.slice(0, -2);
    if (p.endsWith('m')) return p.slice(0, -1);
    if (p.endsWith('oes')) return p.slice(0, -3);
    return p.endsWith('s') ? p.slice(0, -1) : p;
  };

  function procurar(texto) {
    const escritas = semAcento(texto).match(/[a-z0-9]+/g) || [];
    const uteis = escritas.filter((p) => !LIGACAO.has(p));
    const palavras = (uteis.length ? uteis : escritas).map(raiz);
    if (!palavras.length) return [];
    const nota = ([, titulo, , forte, resto]) => {
      const t = semAcento(titulo).split(/[^a-z0-9]+/);
      const f = forte.split(/[^a-z0-9]+/);
      const r = resto.split(' ');
      let soma = 0;
      for (const p of palavras) {
        const comeca = (lista) => lista.some((x) => x.startsWith(p));
        const n = comeca(t) ? 6 : comeca(f) ? 4 : comeca(r) ? 1 : 0;
        if (!n) return 0;
        soma += n;
      }
      return soma;
    };
    return indice.map((t, i) => [nota(t), i, t]).filter((x) => x[0]).sort((a, b) => b[0] - a[0] || a[1] - b[1]).slice(0, 6).map((x) => x[2]);
  }

  const fechar = () => { caixa.hidden = true; marcado = -1; campo.setAttribute('aria-expanded', 'false'); campo.removeAttribute('aria-activedescendant'); };
  const opcoes = () => [...caixa.querySelectorAll('a')];
  function marcar(i) {
    const l = opcoes();
    if (!l.length) return;
    marcado = (i + l.length) % l.length;
    l.forEach((a, n) => a.setAttribute('aria-selected', String(n === marcado)));
    campo.setAttribute('aria-activedescendant', l[marcado].id);
    l[marcado].scrollIntoView({ block: 'nearest' });
  }

  function mostrar() {
    const texto = campo.value.trim();
    if (!texto) return fechar();
    marcado = -1;
    campo.removeAttribute('aria-activedescendant');
    caixa.textContent = '';
    const achados = indice ? procurar(texto) : [];
    achados.forEach(([slug, titulo, resumo], n) => {
      const a = document.createElement('a');
      a.href = `/${slug}.html`;
      a.id = `re-${n}`;
      a.setAttribute('role', 'option');
      a.setAttribute('aria-selected', 'false');
      const s = document.createElement('small');
      s.textContent = resumo;
      a.append(titulo, s);
      caixa.append(a);
    });
    if (!achados.length) {
      const p = document.createElement('p');
      p.setAttribute('role', 'status');
      p.textContent = indice ? 'Nada com esse nome. Tente outra palavra.' : 'A busca não abriu. Atualize a página.';
      caixa.append(p);
    }
    caixa.hidden = false;
    campo.setAttribute('aria-expanded', 'true');
  }

  campo.addEventListener('focus', carregar);
  campo.addEventListener('input', () => carregar().then(mostrar));
  campo.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') { fechar(); return; }
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      if (caixa.hidden) return;
      e.preventDefault();
      marcar(marcado + (e.key === 'ArrowDown' ? 1 : marcado < 0 ? 0 : -1));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      carregar().then(() => {
        if (caixa.hidden) mostrar();
        const l = opcoes();
        (l[marcado] || l[0])?.click();
      });
    }
  });
  document.addEventListener('click', (e) => { if (!e.target.closest('.bu')) fechar(); });
  document.addEventListener('focusin', (e) => { if (!e.target.closest('.bu')) fechar(); });
})();
