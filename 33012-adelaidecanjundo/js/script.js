/* =========================================================================
   PITÉU DE TODA MESA — script.js
   Lógica de interação do site. Depende de data.js estar carregado antes
   (contém o array `receitas` e `culturaGastronomica`).
   Este ficheiro é único e partilhado por todas as páginas: cada função
   verifica se os elementos existem antes de correr, por isso é seguro
   incluir <script src="js/script.js"></script> em qualquer página.
   ========================================================================= */

document.addEventListener("DOMContentLoaded", () => {
  atualizarAnoRodape();
  configurarMenuMovel();
  configurarModoEscuro();
  configurarSlideHero();
  configurarPesquisaHero();
  configurarCategoriasHome();
  configurarPaginaReceitas();
  configurarPrateleira();
  configurarPaginaReceitaIndividual();
  configurarFAQ();
  configurarCarrossel();
  configurarGaleria();
  configurarFormularioNewsletter();
  configurarFormularioContacto();
  configurarCulturaGastronomica();
});

/* ---------- utilidades ---------- */

function atualizarAnoRodape() {
  const alvo = document.querySelector("[data-ano-atual]");
  if (alvo) alvo.textContent = new Date().getFullYear();
}

function normalizarTexto(texto) {
  return texto
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

/* ---------- menu móvel ---------- */

function configurarMenuMovel() {
  const botao = document.querySelector(".hamburguer");
  const nav = document.querySelector(".nav-principal");
  if (!botao || !nav) return;

  botao.addEventListener("click", () => {
    const aberto = nav.classList.toggle("aberta");
    botao.setAttribute("aria-expanded", aberto ? "true" : "false");
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => nav.classList.remove("aberta"));
  });
}

/* ---------- modo escuro ---------- */

function configurarModoEscuro() {
  const botao = document.querySelector("[data-botao-tema]");
  const raiz = document.documentElement;
  const guardado = localStorage.getItem("piteu-tema");

  if (guardado === "escuro") {
    raiz.setAttribute("data-tema", "escuro");
  }
  atualizarIconeTema(botao);

  if (!botao) return;

  botao.addEventListener("click", () => {
    const atual = raiz.getAttribute("data-tema") === "escuro" ? "claro" : "escuro";
    if (atual === "escuro") {
      raiz.setAttribute("data-tema", "escuro");
    } else {
      raiz.removeAttribute("data-tema");
    }
    localStorage.setItem("piteu-tema", atual);
    atualizarIconeTema(botao);
  });
}

function atualizarIconeTema(botao) {
  if (!botao) return;
  const escuro = document.documentElement.getAttribute("data-tema") === "escuro";
  botao.textContent = escuro ? "☀️" : "🌙";
  botao.setAttribute("aria-label", escuro ? "Ativar modo claro" : "Ativar modo escuro");
}

/* ---------- pesquisa no hero da homepage ---------- */
/* ---------- Slide automático do Hero ---------- */

function configurarSlideHero() {

  const slides = document.querySelectorAll(".hero-slide");

  if (!slides.length) return;

  let atual = 0;

  slides[0].classList.add("ativo");

  setInterval(() => {

    slides[atual].classList.remove("ativo");

    atual++;

    if (atual >= slides.length) {
      atual = 0;
    }

    slides[atual].classList.add("ativo");

  }, 7000);

}
function configurarPesquisaHero() {
  const formulario = document.querySelector("[data-form-pesquisa-hero]");
  if (!formulario) return;

  formulario.addEventListener("submit", (evento) => {
    evento.preventDefault();
    const termo = formulario.querySelector("input").value.trim();
    const destino = termo
      ? `receitas.html?pesquisa=${encodeURIComponent(termo)}`
      : "receitas.html";
    window.location.href = destino;
  });
}

/* ---------- cartões de categoria na homepage ---------- */

function configurarCategoriasHome() {
  document.querySelectorAll("[data-categoria-link]").forEach((cartao) => {
    cartao.addEventListener("click", () => {
      const categoria = cartao.getAttribute("data-categoria-link");
      window.location.href = `receitas.html?categoria=${encodeURIComponent(categoria)}`;
    });
  });
}

/* ---------- página "Receitas" (pesquisa + filtros) ---------- */

function configurarPaginaReceitas() {
  const grelha = document.querySelector("[data-grelha-receitas]");
  if (!grelha || typeof receitas === "undefined") return;

  const campoPesquisa = document.querySelector("[data-pesquisa-receitas]");
  const filtroCategoria = document.querySelector("[data-filtro-categoria]");
  const filtroRegiao = document.querySelector("[data-filtro-regiao]");
  const contagem = document.querySelector("[data-contagem-receitas]");

  const parametros = new URLSearchParams(window.location.search);
  const pesquisaInicial = parametros.get("pesquisa") || "";
  const categoriaInicial = parametros.get("categoria") || "";

  if (campoPesquisa) campoPesquisa.value = pesquisaInicial;
  if (filtroCategoria && categoriaInicial) filtroCategoria.value = categoriaInicial;

  // preencher opções de região dinamicamente
  if (filtroRegiao) {
    const regioes = [...new Set(receitas.map((r) => r.regiao))].sort();
    regioes.forEach((regiao) => {
      const opcao = document.createElement("option");
      opcao.value = regiao;
      opcao.textContent = regiao;
      filtroRegiao.appendChild(opcao);
    });
  }

  function renderizar() {
    const termo = normalizarTexto(campoPesquisa ? campoPesquisa.value : "");
    const categoria = filtroCategoria ? filtroCategoria.value : "";
    const regiao = filtroRegiao ? filtroRegiao.value : "";

    const filtradas = receitas.filter((r) => {
      const combinaTermo = !termo || normalizarTexto(r.nome).includes(termo) ||
        r.ingredientes.some((i) => normalizarTexto(i).includes(termo));
      const combinaCategoria = !categoria || r.categoria === categoria;
      const combinaRegiao = !regiao || r.regiao === regiao;
      return combinaTermo && combinaCategoria && combinaRegiao;
    });

    grelha.innerHTML = filtradas.map(cartaoReceitaHTML).join("") ||
      `<p class="prateleira__vazio">Nenhuma receita encontrada. Tenta outro termo ou ingrediente.</p>`;

    if (contagem) {
      contagem.textContent = `${filtradas.length} receita${filtradas.length === 1 ? "" : "s"} encontrada${filtradas.length === 1 ? "" : "s"}`;
    }
  }

  [campoPesquisa, filtroCategoria, filtroRegiao].forEach((el) => {
    if (el) el.addEventListener("input", renderizar);
  });

  renderizar();
}

function cartaoReceitaHTML(receita) {
  return `
    <a class="cartao-receita" href="receita.html?id=${encodeURIComponent(receita.id)}">
      <div class="cartao-receita__img">
      <img  src= "${receita.imagem}" alt= "${receita.nome}">
      </div>
      <span class="cartao-receita__regiao">${receita.regiao}</span>
      <div class="cartao-receita__corpo">
        <h3>${receita.nome}</h3>
        <div class="cartao-receita__meta">
          <span>⏱ ${receita.tempo}</span>
          <span>📊 ${receita.dificuldade}</span>
        </div>
      </div>
    </a>`;
}

/* ---------- "O que tenho em casa?" — feature estrela ---------- */

function configurarPrateleira() {
  const lista = document.querySelector("[data-lista-ingredientes]");
  const resultados = document.querySelector("[data-resultados-prateleira]");
  if (!lista || !resultados || typeof receitas === "undefined") return;

  // construir lista única de ingredientes a partir dos dados
  const todosIngredientes = [...new Set(receitas.flatMap((r) => r.ingredientes))].sort();
  const selecionados = new Set();

  lista.innerHTML = todosIngredientes
    .map((ing) => `<button type="button" class="etiqueta-ingrediente" data-ingrediente="${ing}">${ing}</button>`)
    .join("");

  lista.addEventListener("click", (evento) => {
    const botao = evento.target.closest("[data-ingrediente]");
    if (!botao) return;
    const ingrediente = botao.getAttribute("data-ingrediente");
    if (selecionados.has(ingrediente)) {
      selecionados.delete(ingrediente);
      botao.classList.remove("selecionada");
    } else {
      selecionados.add(ingrediente);
      botao.classList.add("selecionada");
    }
    renderizarPrateleira();
  });

  function renderizarPrateleira() {
    if (selecionados.size === 0) {
      resultados.innerHTML = `<div class="prateleira__vazio">Seleciona alguns ingredientes que tens em casa para ver o que podes cozinhar. 🧺</div>`;
      return;
    }

    const escolhidos = [...selecionados];

    const completas = receitas.filter((r) =>
      r.ingredientes.every((i) => escolhidos.includes(i))
    );

    const parciais = receitas.filter((r) => {
      if (completas.includes(r)) return false;
      const faltam = r.ingredientes.filter((i) => !escolhidos.includes(i));
      return faltam.length > 0 && faltam.length <= 2;
    });

    function blocoReceitas(titulo, lista, crachaClasse, crachaTexto) {
      if (lista.length === 0) return "";
      return `
        <h3>${titulo}</h3>
        <div class="grelha grelha--3">
          ${lista.map((r) => {
            const faltam = r.ingredientes.filter((i) => !escolhidos.includes(i));
            return `
              <a class="cartao-receita" href="receita.html?id=${encodeURIComponent(r.id)}">
                <div class="cartao-receita__img">${r.icone}</div>
                <div class="cartao-receita__corpo">
                  <h3>${r.nome}</h3>
                  <span class="crachá ${crachaClasse}">${crachaTexto}${faltam.length ? `: ${faltam.join(", ")}` : ""}</span>
                </div>
              </a>`;
          }).join("")}
        </div>`;
    }

    resultados.innerHTML =
      blocoReceitas("✔ Completas com o que tens", completas, "crachá--completo", "✔ completo") +
      blocoReceitas("⚠️ Quase lá", parciais, "crachá--parcial", "⚠️ falta") ||
      `<div class="prateleira__vazio">Ainda não há receitas com estes ingredientes. Tenta juntar mais alguns. 🧺</div>`;
  }

  renderizarPrateleira();
}

/* ---------- página de receita individual ---------- */

function configurarPaginaReceitaIndividual() {
  const contentor = document.querySelector("[data-receita-detalhe]");
  if (!contentor || typeof receitas === "undefined") return;

  const parametros = new URLSearchParams(window.location.search);
  const id = parametros.get("id");
  const receita = receitas.find((r) => r.id === id) || receitas[0];

  document.title = `${receita.nome} — Pitéu de toda mesa`;

  contentor.innerHTML = `
    <div class="receita-cabecalho">
      <div>
        <p class="migalhas"><a href="index.html">Início</a> / <a href="receitas.html">Receitas</a> / ${receita.nome}</p>
        <span class="rotulo">${receita.regiao}</span>
        <h1>${receita.nome}</h1>
        <p>${receita.descricao}</p>
        <div class="receita-meta-grid">
          <div class="receita-meta-item">Tempo<strong>${receita.tempo}</strong></div>
          <div class="receita-meta-item">Dificuldade<strong>${receita.dificuldade}</strong></div>
          <div class="receita-meta-item">Categoria<strong>${receita.categoria}</strong></div>
        </div>
      </div>
      <div class="receita-visual">${receita.icone}</div>
    </div>

    <div class="seccao">
      <div class="grelha grelha--2">
        <div>
          <h2>Ingredientes</h2>
          <ul class="lista-ingredientes">
            ${receita.ingredientes.map((i) => `<li>🧺 ${i}</li>`).join("")}
          </ul>
          ${receita.substituicoes.length ? `
            <div class="caixa-substituicao">
              <strong>Substituições possíveis</strong>
              <ul>
                ${receita.substituicoes.map((s) => `<li>Sem ${s.falta}? ${s.alternativa}.</li>`).join("")}
              </ul>
            </div>` : ""}
        </div>
        <div>
          <h2>Modo de preparo</h2>
          <ol class="passos-preparo">
            ${receita.passos.map((p) => `<li>${p}</li>`).join("")}
          </ol>
        </div>
      </div>
    </div>
  `;

  // sugestões relacionadas (mesma categoria)
  const sugestoesEl = document.querySelector("[data-sugestoes-receita]");
  if (sugestoesEl) {
    const relacionadas = receitas
      .filter((r) => r.categoria === receita.categoria && r.id !== receita.id)
      .slice(0, 3);
    sugestoesEl.innerHTML = relacionadas.map(cartaoReceitaHTML).join("");
  }
}

/* ---------- cultura gastronómica ---------- */

function configurarCulturaGastronomica() {
  const contentor = document.querySelector("[data-cultura-lista]");
  if (!contentor || typeof culturaGastronomica === "undefined") return;

  contentor.innerHTML = culturaGastronomica.map((item) => `
    <div class="cartao">
      <span class="rotulo">Tradição</span>
      <h3>${item.prato}</h3>
      <p>${item.contexto}</p>
    </div>
  `).join("");
}

/* ---------- FAQ (accordion) ---------- */

function configurarFAQ() {
  document.querySelectorAll(".faq-item").forEach((item) => {
    const pergunta = item.querySelector(".faq-pergunta");
    const resposta = item.querySelector(".faq-resposta");
    if (!pergunta || !resposta) return;

    pergunta.addEventListener("click", () => {
      const jaAberto = item.classList.contains("aberto");

      document.querySelectorAll(".faq-item.aberto").forEach((outro) => {
        outro.classList.remove("aberto");
        outro.querySelector(".faq-resposta").style.maxHeight = null;
        outro.querySelector(".faq-pergunta").setAttribute("aria-expanded", "false");
      });

      if (!jaAberto) {
        item.classList.add("aberto");
        resposta.style.maxHeight = resposta.scrollHeight + "px";
        pergunta.setAttribute("aria-expanded", "true");
      }
    });
  });
}

/* ---------- carrossel genérico (usado em testemunhos, etc.) ---------- */

function configurarCarrossel() {
  document.querySelectorAll("[data-carrossel]").forEach((carrossel) => {
    const pista = carrossel.querySelector(".carrossel__pista");
    const slides = [...carrossel.querySelectorAll(".carrossel__slide")];
    const pontosContentor = carrossel.querySelector("[data-carrossel-pontos]");
    if (!pista || slides.length === 0) return;

    let indice = 0;

    if (pontosContentor) {
      pontosContentor.innerHTML = slides
        .map((_, i) => `<button type="button" class="carrossel__ponto${i === 0 ? " ativo" : ""}" aria-label="Ir para o slide ${i + 1}"></button>`)
        .join("");
    }
    const pontos = pontosContentor ? [...pontosContentor.querySelectorAll(".carrossel__ponto")] : [];

    function irPara(novoIndice) {
      indice = (novoIndice + slides.length) % slides.length;
      pista.style.transform = `translateX(-${indice * 100}%)`;
      pontos.forEach((p, i) => p.classList.toggle("ativo", i === indice));
    }

    carrossel.querySelector(".carrossel__seta--esq")?.addEventListener("click", () => irPara(indice - 1));
    carrossel.querySelector(".carrossel__seta--dir")?.addEventListener("click", () => irPara(indice + 1));
    pontos.forEach((ponto, i) => ponto.addEventListener("click", () => irPara(i)));

    // avanço automático suave
    let auto = setInterval(() => irPara(indice + 1), 6000);
    carrossel.addEventListener("mouseenter", () => clearInterval(auto));
    carrossel.addEventListener("mouseleave", () => {
      auto = setInterval(() => irPara(indice + 1), 6000);
    });
  });
}

/* ---------- galeria + lightbox ---------- */

function configurarGaleria() {
  const galeria = document.querySelector("[data-galeria]");
  const lightbox = document.querySelector("[data-lightbox]");
  if (!galeria || !lightbox) return;

  const legenda = lightbox.querySelector("[data-lightbox-legenda]");
  const icone = lightbox.querySelector("[data-lightbox-icone]");

  galeria.querySelectorAll(".galeria-item").forEach((item) => {
    item.addEventListener("click", () => {
      if (legenda) legenda.textContent = item.getAttribute("data-legenda") || "";
      if (icone) icone.textContent = item.getAttribute("data-icone") || "🍽️";
      lightbox.classList.add("aberta");
    });
  });

  lightbox.querySelector(".lightbox__fechar")?.addEventListener("click", () => {
    lightbox.classList.remove("aberta");
  });
  lightbox.addEventListener("click", (evento) => {
    if (evento.target === lightbox) lightbox.classList.remove("aberta");
  });
  document.addEventListener("keydown", (evento) => {
    if (evento.key === "Escape") lightbox.classList.remove("aberta");
  });
}

/* ---------- formulário de newsletter (rodapé) ---------- */

function configurarFormularioNewsletter() {
  document.querySelectorAll("[data-form-newsletter]").forEach((formulario) => {
    formulario.addEventListener("submit", (evento) => {
      evento.preventDefault();
      const mensagem = formulario.querySelector("[data-mensagem-newsletter]");
      const email = formulario.querySelector("input[type='email']").value.trim();
      if (!email) return;
      if (mensagem) {
        mensagem.textContent = `Obrigado! Vais receber novidades em ${email}.`;
        mensagem.style.color = "var(--cor-dende)";
      }
      formulario.reset();
    });
  });
}

/* ---------- formulário de contacto ---------- */

function configurarFormularioContacto() {
  const formulario = document.querySelector("[data-form-contacto]");
  if (!formulario) return;

  formulario.addEventListener("submit", (evento) => {
    evento.preventDefault();
    const mensagem = document.querySelector("[data-mensagem-contacto]");
    if (mensagem) {
      mensagem.textContent = "Mensagem enviada com sucesso! A nossa equipa responde em breve.";
      mensagem.style.color = "var(--cor-folha)";
    }
    formulario.reset();
  });
}
