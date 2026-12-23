/* =========================================================
   DADOS — edite aqui para mudar habilidades e projetos
   ========================================================= */
const GH = "https://github.com/euzebio-oliveira/";
const ICON = (n) => `./assets/img/skills/${n}.svg`;

const habilidades = [
  { titulo: "Linguagens", icone: '<path d="M16 18l6-6-6-6M8 6l-6 6 6 6"/>',
    itens: [["Java", "java"], ["JavaScript", "javascript"], ["TypeScript", "typescript"], ["Python", "python"], ["C++", "cplusplus"], ["HTML", "html5"], ["CSS", "css3"]] },
  { titulo: "Frameworks e plataformas", icone: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
    itens: [["Spring Boot", "spring"], ["Angular", "angular"], ["React", "react"], ["Node.js", "nodejs"], ["Android", "android"], ["Vite", "vitejs"]] },
  { titulo: "Banco de dados", icone: '<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/>',
    itens: [["PostgreSQL", "postgresql"], ["MySQL", "mysql"], ["SQLite", "sqlite"]] },
  { titulo: "Ferramentas", icone: '<path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.4-.6-.6-2.4z"/>',
    itens: [["Git", "git"], ["GitHub", "github", true], ["Docker", "docker"], ["Vercel", "vercel", true], ["VS Code", "vscode"], ["Android Studio", "androidstudio"], ["IntelliJ", "intellij"]] },
];

const projetos = [
  { nome: "SIGEI", tipo: "TCC · Full stack", badge: "Destaque", img: "sigei.webp",
    resumo: "Plataforma que reúne as informações das escolas indígenas do Acre: mapa público e área administrativa.",
    texto: "Sistema de Gerenciamento Escolar Indígena, desenvolvido como Trabalho de Conclusão de Curso no IFAC. Centraliza localização, povos, aldeias, terras indígenas, matrículas, equipes e infraestrutura das escolas indígenas do Acre, com histórico por ano.",
    pontos: ["Mapa público com as escolas georreferenciadas, busca por nome ou código INEP e filtros", "Área administrativa com dashboard de matrículas, infraestrutura e escolas por município", "Cadastro de escola em sete etapas, com fotos e histórico anual retroativo", "Back-end em Spring Boot, front-end em Angular e banco PostgreSQL com Docker"],
    tech: ["Java", "Spring Boot", "Angular", "PostgreSQL", "Docker"], repo: "SIGEI", live: "https://sigei-coral.vercel.app" },
  { nome: "Saúde Fácil", tipo: "App Android", icon: "android", cor: ["#6f4e37", "#a3b18a"],
    resumo: "App que mostra as unidades de saúde de Rio Branco no mapa e traça a rota até elas.",
    texto: "Aplicativo Android nativo (Java + layouts XML) para encontrar hospitais, UPAs e postos de saúde em Rio Branco (AC).",
    pontos: ["Telefones de emergência (SAMU, Bombeiros, Polícia, CVV) na tela inicial", "Lista de unidades guardada em SQLite, com pesquisa", "Mapa com MapLibre + OpenStreetMap e localização em tempo real", "Rota de carro com distância e tempo estimado, recalculada se a pessoa sair do caminho"],
    tech: ["Java", "Android", "MapLibre", "SQLite"], repo: "Saude-facil-app" },
  { nome: "Slide8", tipo: "Jogo Android", icon: "android", cor: ["#4e3424", "#c8894f"],
    resumo: "Quebra-cabeça deslizante 3×3 com animações, cronômetro e contador de movimentos.",
    texto: "Jogo de quebra-cabeça de deslizar para Android, feito só com Java e Views nativas, sem AndroidX, Compose ou engines de jogo.",
    pontos: ["Peças arrastáveis com animações", "Cronômetro, contador de movimentos e indicador de progresso", "Celebração de vitória", "Funciona offline"],
    tech: ["Java", "Android SDK"], repo: "Slide8-game" },
  { nome: "Animes Burger", tipo: "Web app", img: "burger.webp",
    resumo: "Site de hamburgueria temática de animes, com front-end e back-end.",
    texto: "Projeto web de uma hamburgueria com temática de animes, dividido em front-end e back-end em JavaScript.",
    pontos: ["Front-end e back-end separados", "Cardápio e páginas temáticas"],
    tech: ["JavaScript", "Node.js", "CSS"], repo: "Animes-Burger" },
  { nome: "Monitor de Notícias com IA", tipo: "Automação · IA", icon: "python", cor: ["#2b1d14", "#d4a373"],
    resumo: "Coleta notícias do Google Alerts, analisa com IA local e gera relatório em PDF.",
    texto: "Ferramenta em Python que monitora notícias automaticamente a partir do Google Alerts (RSS), extrai o conteúdo, analisa com uma IA local e gera um relatório profissional.",
    pontos: ["Coleta via RSS e limpeza dos links do Google", "Extração do conteúdo das páginas", "Análise e classificação de risco (baixo, médio, alto) com Ollama", "Exportação em PDF formatado"],
    tech: ["Python", "Ollama", "BeautifulSoup", "ReportLab"], repo: "Resumo-de-dados-RSS-com-IA" },
  { nome: "Vocábulo", tipo: "Jogo web", badge: "Online", img: "palavra.webp",
    resumo: "Jogo de adivinhar a palavra do dia em seis tentativas, direto no navegador.",
    texto: "Jogo de palavras feito com JavaScript puro: o jogador tem seis tentativas para descobrir uma palavra de cinco letras.",
    pontos: ["Teclado virtual e físico", "Estatísticas e configurações", "Publicado no GitHub Pages"],
    tech: ["HTML", "CSS", "JavaScript"], repo: "Jogo-palavra-JS", live: "https://euzebio-oliveira.github.io/Jogo-palavra-JS/" },
  { nome: "Sett the Boss", tipo: "Site temático", badge: "Online", img: "sett.webp",
    resumo: "Site sobre o campeão Sett, com história, habilidades, builds e skins.",
    texto: "Site de várias páginas sobre o campeão Sett, de League of Legends.",
    pontos: ["Páginas de história, habilidades, builds e galeria de skins", "Menu responsivo", "Publicado no GitHub Pages"],
    tech: ["HTML", "CSS", "JavaScript"], repo: "Sett-the-Boss-", live: "https://euzebio-oliveira.github.io/Sett-the-Boss-/" },
  { nome: "Sistema de Biblioteca", tipo: "Java · POO", icon: "java", cor: ["#8b5a3c", "#e6c8a0"],
    resumo: "Cadastro de livros e leitores e controle de empréstimos e devoluções, em Java.",
    texto: "Aplicação de console para gerenciar uma biblioteca, construída com os conceitos de Programação Orientada a Objetos e um banco de dados em memória.",
    pontos: ["Cadastro, consulta, busca por autor e remoção de livros", "Cadastro e consulta de leitores por CPF", "Controle de empréstimos e devoluções", "Encapsulamento, construtores, métodos estáticos e organização em pacotes"],
    tech: ["Java", "POO"], repo: "Sistema-de-Biblioteca-em-Java-Atividade-POO" },
  { nome: "Pong em Python", tipo: "Jogo desktop", icon: "python", cor: ["#3a2a1f", "#9c6644"],
    resumo: "O clássico Pong para dois jogadores, com placar e histórico de partidas.",
    texto: "Versão do clássico Pong feita com pygame, para dois jogadores no mesmo teclado.",
    pontos: ["Controles W/S e setas", "Placar na tela", "Histórico de partidas salvo em arquivo"],
    tech: ["Python", "pygame"], repo: "jogo-pong-em-python" },
];

/* =========================================================
   RENDERIZAÇÃO
   ========================================================= */
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const arrow = '<svg viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';

$("#skills").innerHTML = habilidades.map(c => `
  <div class="skills-cat reveal">
    <h3><svg viewBox="0 0 24 24">${c.icone}</svg>${c.titulo}</h3>
    <div class="chips">${c.itens.map(([n, i, mono]) =>
      `<span class="chip"><img src="${ICON(i)}" alt=""${mono ? ' class="mono"' : ""}>${n}</span>`).join("")}</div>
  </div>`).join("");

const capa = p => p.img
  ? `<img src="./assets/img/projetos/${p.img}" alt="Tela do projeto ${p.nome}" loading="lazy">`
  : `<div class="cover" style="background:linear-gradient(135deg,${p.cor[0]},${p.cor[1]})"><img src="${ICON(p.icon)}" alt=""></div>`;

$("#track").innerHTML = projetos.map((p, i) => `
  <article class="card">
    <div class="card-img">${capa(p)}${p.badge ? `<span class="card-badge">${p.badge}</span>` : ""}</div>
    <div class="card-body">
      <h3>${p.nome}</h3>
      <p>${p.resumo}</p>
      <div class="tags">${p.tech.map(t => `<span>${t}</span>`).join("")}</div>
      <button class="card-more" data-i="${i}">Ver detalhes ${arrow}</button>
    </div>
  </article>`).join("");

/* Modal */
const modal = $("#modal");
$("#track").addEventListener("click", e => {
  const b = e.target.closest(".card-more"); if (!b) return;
  const p = projetos[b.dataset.i];
  $("#modal-body").innerHTML = `
    <div class="m-img">${capa(p)}</div>
    <div class="m-body">
      <span class="kind">${p.tipo}</span>
      <h3>${p.nome}</h3>
      <div class="tags">${p.tech.map(t => `<span>${t}</span>`).join("")}</div>
      <p>${p.texto}</p>
      <ul>${p.pontos.map(x => `<li>${x}</li>`).join("")}</ul>
      <div class="m-links">
        <a class="btn btn-primary" href="${GH + p.repo}" target="_blank" rel="noopener">Ver código</a>
        ${p.live ? `<a class="btn btn-outline" href="${p.live}" target="_blank" rel="noopener">Ver online</a>` : ""}
      </div>
    </div>`;
  modal.showModal();
});
$(".modal-close").onclick = () => modal.close();
modal.addEventListener("click", e => { if (e.target === modal) modal.close(); });

/* Carrossel */
const track = $("#track"), prev = $(".prev"), next = $(".next"), dots = $("#dots");
const perView = () => Math.max(1, Math.round(track.clientWidth / track.firstElementChild.getBoundingClientRect().width));
const pages = () => Math.ceil(projetos.length / perView());
function buildDots() {
  dots.innerHTML = Array.from({ length: pages() }, (_, i) => `<button aria-label="Página ${i + 1}" data-p="${i}"></button>`).join("");
  update();
}
function update() {
  const max = track.scrollWidth - track.clientWidth;
  prev.disabled = track.scrollLeft < 5;
  next.disabled = track.scrollLeft > max - 5;
  const page = max <= 0 ? 0 : Math.round(track.scrollLeft / max * (pages() - 1));
  $$("button", dots).forEach((d, i) => d.classList.toggle("on", i === page));
}
prev.onclick = () => track.scrollBy({ left: -track.clientWidth, behavior: "smooth" });
next.onclick = () => track.scrollBy({ left: track.clientWidth, behavior: "smooth" });
dots.onclick = e => { const d = e.target.closest("button"); if (d) track.scrollTo({ left: d.dataset.p * track.clientWidth, behavior: "smooth" }); };
track.addEventListener("scroll", () => requestAnimationFrame(update), { passive: true });
addEventListener("resize", buildDots);
buildDots();

/* Efeito de digitação */
const frases = ["Desenvolvedor Full Stack", "Desenvolvedor Android", "Graduando em Sistemas para Internet"];
const alvo = $("#digitando");
if (matchMedia("(prefers-reduced-motion: reduce)").matches) alvo.textContent = frases[0];
else (function loop(f = 0, c = 0, apagando = false) {
  const t = frases[f];
  alvo.textContent = t.slice(0, c);
  if (!apagando && c === t.length) return setTimeout(() => loop(f, c, true), 1800);
  if (apagando && c === 0) return setTimeout(() => loop((f + 1) % frases.length, 0, false), 300);
  setTimeout(() => loop(f, c + (apagando ? -1 : 1), apagando), apagando ? 45 : 90);
})();

/* Abas de qualificações */
$$(".tab").forEach(tab => tab.onclick = () => {
  $$(".tab").forEach(t => { t.classList.toggle("active", t === tab); t.setAttribute("aria-selected", t === tab); });
  $$(".timeline").forEach(tl => tl.classList.toggle("active", tl.id === tab.dataset.tab));
});

/* Menu mobile */
const menuBtn = $("#menu-btn"), links = $("#nav-links");
menuBtn.onclick = () => { const o = links.classList.toggle("open"); menuBtn.setAttribute("aria-expanded", o); };
$$("a", links).forEach(a => a.onclick = () => links.classList.remove("open"));

/* Voltar ao topo + link ativo no menu */
const topo = $("#topo");
topo.onclick = () => scrollTo({ top: 0, behavior: "smooth" });
const secoes = $$("main section");
addEventListener("scroll", () => {
  topo.classList.toggle("show", scrollY > 500);
  let atual = secoes[0].id;
  secoes.forEach(s => { if (scrollY >= s.offsetTop - 120) atual = s.id; });
  $$(".nav-links a").forEach(a => a.classList.toggle("active", a.getAttribute("href") === "#" + atual));
}, { passive: true });

/* Aparecer ao rolar */
const io = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
}), { threshold: .12 });
$$(".reveal").forEach(el => io.observe(el));

$("#ano").textContent = new Date().getFullYear();
