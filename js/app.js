(function () {
  'use strict';

  var dados = (typeof TUTORIAIS !== 'undefined' && Array.isArray(TUTORIAIS)) ? TUTORIAIS : [];

  var lista = document.getElementById('lista');
  var chipsEl = document.getElementById('chips');
  var campo = document.getElementById('campo-busca');
  var contagem = document.getElementById('contagem');
  var vazio = document.getElementById('vazio');
  var vazioTexto = document.getElementById('vazio-texto');
  var limparBtn = document.getElementById('limpar');
  var aviso = document.getElementById('aviso');

  var categoriaAtiva = 'Todas';
  var termo = '';
  var avisoTimer = null;

  // Mais recentes primeiro (datas AAAA-MM-DD ordenam corretamente como texto)
  var ordenados = dados.slice().sort(function (a, b) {
    return String(b.adicionado || '').localeCompare(String(a.adicionado || ''));
  });

  var iconeExterno =
    '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" ' +
    'stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<path d="M7 17L17 7M9 7h8v8"/></svg>';

  var iconeCopiar =
    '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" ' +
    'stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h10"/></svg>';

  function esc(valor) {
    return String(valor).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function semAcento(texto) {
    return String(texto).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  }

  function formatarData(iso) {
    if (!iso) return '';
    var partes = String(iso).split('-');
    return partes.length === 3 ? partes[2] + '/' + partes[1] + '/' + partes[0] : iso;
  }

  function plural(n) {
    return n === 1 ? '1 tutorial' : n + ' tutoriais';
  }

  function categorias() {
    var unicas = [];
    dados.forEach(function (t) {
      if (t.categoria && unicas.indexOf(t.categoria) === -1) unicas.push(t.categoria);
    });
    unicas.sort(function (a, b) { return a.localeCompare(b, 'pt-BR'); });
    return ['Todas'].concat(unicas);
  }

  function filtrados() {
    var partes = semAcento(termo).trim().split(/\s+/).filter(Boolean);
    return ordenados.filter(function (t) {
      if (categoriaAtiva !== 'Todas' && t.categoria !== categoriaAtiva) return false;
      if (!partes.length) return true;
      var alvo = semAcento([
        t.titulo || '',
        t.descricao || '',
        t.categoria || '',
        (t.ferramentas || []).join(' ')
      ].join(' '));
      return partes.every(function (p) { return alvo.indexOf(p) !== -1; });
    });
  }

  function criarFicha(t) {
    var article = document.createElement('article');
    article.className = 'ficha';

    var ferramentas = (t.ferramentas || []).map(function (f) {
      return '<li>' + esc(f) + '</li>';
    }).join('');

    article.innerHTML =
      '<span class="losango" aria-hidden="true"></span>' +
      '<div class="ficha-corpo">' +
        '<div class="ficha-topo">' +
          (t.categoria ? '<span class="tag">' + esc(t.categoria) + '</span>' : '') +
          (t.adicionado ? '<span class="data">Adicionado em ' + formatarData(t.adicionado) + '</span>' : '') +
        '</div>' +
        '<h3><a href="' + esc(t.link) + '" target="_blank" rel="noopener noreferrer">' +
          esc(t.titulo) + '</a></h3>' +
        (t.descricao ? '<p>' + esc(t.descricao) + '</p>' : '') +
        (ferramentas ? '<ul class="ferramentas" aria-label="Ferramentas usadas">' + ferramentas + '</ul>' : '') +
        '<div class="meta">' +
          (t.passos ? '<span>' + esc(t.passos) + ' passos</span>' : '') +
          (t.duracao ? '<span>' + esc(t.duracao) + '</span>' : '') +
        '</div>' +
      '</div>' +
      '<div class="acoes">' +
        '<a class="btn btn-primario" href="' + esc(t.link) + '" target="_blank" rel="noopener noreferrer" ' +
          'aria-label="Abrir tutorial: ' + esc(t.titulo) + '">Abrir tutorial ' + iconeExterno + '</a>' +
        '<button type="button" class="btn btn-secundario" data-link="' + esc(t.link) + '" ' +
          'aria-label="Copiar link do tutorial: ' + esc(t.titulo) + '">' + iconeCopiar + ' Copiar link</button>' +
      '</div>';

    return article;
  }

  function renderChips() {
    var lista_categorias = categorias();
    chipsEl.innerHTML = '';
    chipsEl.hidden = lista_categorias.length < 2;

    lista_categorias.forEach(function (cat) {
      var botao = document.createElement('button');
      botao.type = 'button';
      botao.className = 'chip';
      botao.textContent = cat;
      botao.setAttribute('aria-pressed', String(cat === categoriaAtiva));
      botao.addEventListener('click', function () {
        categoriaAtiva = cat;
        renderChips();
        renderLista();
      });
      chipsEl.appendChild(botao);
    });
  }

  function renderLista() {
    var itens = filtrados();

    lista.innerHTML = '';
    itens.forEach(function (t) { lista.appendChild(criarFicha(t)); });

    if (dados.length === 0) {
      contagem.textContent = '';
    } else if (itens.length === dados.length) {
      contagem.textContent = plural(dados.length);
    } else {
      contagem.textContent = 'Mostrando ' + itens.length + ' de ' + dados.length;
    }

    vazio.hidden = itens.length !== 0;
    if (dados.length === 0) {
      vazioTexto.textContent = 'Nenhum tutorial cadastrado ainda. Adicione o primeiro em js/tutoriais.js.';
      limparBtn.hidden = true;
    } else {
      vazioTexto.textContent = 'Nenhum tutorial encontrado para esta busca. Tente outra palavra ou limpe os filtros.';
      limparBtn.hidden = false;
    }
  }

  function mostrarAviso(mensagem) {
    aviso.textContent = mensagem;
    aviso.classList.add('visivel');
    clearTimeout(avisoTimer);
    avisoTimer = setTimeout(function () {
      aviso.classList.remove('visivel');
    }, 2200);
  }

  function copiarLink(url) {
    function copiarComFallback() {
      var area = document.createElement('textarea');
      area.value = url;
      area.setAttribute('readonly', '');
      area.style.position = 'fixed';
      area.style.opacity = '0';
      document.body.appendChild(area);
      area.select();
      var ok = false;
      try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
      area.remove();
      return ok;
    }

    var podeUsarClipboard = navigator.clipboard && window.isSecureContext;
    var promessa = podeUsarClipboard
      ? navigator.clipboard.writeText(url).then(function () { return true; }, function () { return copiarComFallback(); })
      : Promise.resolve(copiarComFallback());

    promessa.then(function (ok) {
      mostrarAviso(ok ? 'Link copiado' : 'Não foi possível copiar o link. Tente novamente.');
    });
  }

  // Eventos
  campo.addEventListener('input', function (e) {
    termo = e.target.value;
    renderLista();
  });

  limparBtn.addEventListener('click', function () {
    termo = '';
    campo.value = '';
    categoriaAtiva = 'Todas';
    renderChips();
    renderLista();
    campo.focus();
  });

  lista.addEventListener('click', function (e) {
    var botao = e.target.closest('[data-link]');
    if (botao) copiarLink(botao.getAttribute('data-link'));
  });

  // Inicialização
  renderChips();
  renderLista();
})();
