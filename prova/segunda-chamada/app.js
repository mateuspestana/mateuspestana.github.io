// Segunda chamada da A1: prova objetiva no navegador.
// O gabarito fica cifrado em chave.js e só é aberto com a senha digitada no envio.
// Isto é uma barreira para site estático, não autenticação no servidor.

const NOTA_MAXIMA = 10;
const LETRAS = ["A", "B", "C", "D", "E"];
const STORAGE_KEY = "fgv-segunda-chamada-a1-v1";
const THEME_STORAGE_KEY = "fgv-prova-browser-theme-v1";
const TEMAS = ["editorial", "cybersyn", "pink", "hacker", "win98", "arcade", "caderno", "solarized", "gameboy", "bauhaus", "gugoucolabi", "dracula"];

// Textos com `crases` viram <code> na página e continuam como código no .md.
const QUESTOES = [
  {
    n: 1,
    pontos: 0.7,
    enunciado: [
      { p: "Um profissional de comunicação digital deseja analisar uma base de dados contendo 10 mil publicações de uma rede social, organizadas em linhas e colunas. Qual biblioteca Python é especialmente adequada para a manipulação e análise desses dados?" },
    ],
    opcoes: ["Playwright.", "Pandas.", "BeautifulSoup.", "FastAPI.", "Git."],
  },
  {
    n: 2,
    pontos: 0.7,
    enunciado: [{ p: "No desenvolvimento de um projeto de análise de dados, qual é a principal finalidade do Git?" }],
    opcoes: [
      "Criar gráficos interativos.",
      "Executar consultas em bancos de dados.",
      "Extrair automaticamente informações de redes sociais.",
      "Registrar e gerenciar diferentes versões dos arquivos de um projeto.",
      "Corrigir automaticamente erros de programação.",
    ],
  },
  {
    n: 3,
    pontos: 0.7,
    enunciado: [{ p: "Um pesquisador deseja coletar informações disponíveis em páginas da internet de maneira automatizada, evitando copiá-las manualmente. Essa técnica é denominada:" }],
    opcoes: ["Web scraping.", "Machine learning.", "Data visualization.", "Versionamento.", "Regressão linear."],
  },
  {
    n: 4,
    pontos: 0.7,
    enunciado: [{ p: "Uma publicação no Instagram recebeu 800 curtidas, 150 comentários e 50 compartilhamentos. Considerando que o total de interações corresponde à soma dessas três métricas, quantas interações a publicação recebeu?" }],
    opcoes: ["800.", "850.", "950.", "1.050.", "1.000."],
  },
  {
    n: 5,
    pontos: 0.7,
    enunciado: [
      { p: "Considere o seguinte código em Python:" },
      { code: 'import pandas as pd\ndf = pd.read_csv("publicacoes.csv")\ndf.head()' },
      { p: "Qual é a finalidade da última linha?" },
    ],
    opcoes: [
      "Excluir as primeiras cinco observações da base.",
      "Calcular a média das colunas numéricas.",
      "Exibir, por padrão, as primeiras cinco linhas da base.",
      "Identificar automaticamente valores ausentes.",
      "Ordenar a base em ordem decrescente.",
    ],
  },
  {
    n: 6,
    pontos: 0.9,
    enunciado: [
      { p: "Um analista coletou informações sobre quatro perfis de uma rede social:" },
      { table: { head: ["Perfil", "Seguidores", "Interações"], rows: [["A", "100.000", "5.000"], ["B", "20.000", "2.000"], ["C", "50.000", "4.000"], ["D", "200.000", "8.000"]] } },
      { p: "Considerando que a taxa de engajamento seja calculada pela divisão do número de interações pelo número de seguidores, multiplicada por 100, qual alternativa apresenta a interpretação correta?" },
    ],
    opcoes: [
      "O perfil D possui a maior taxa de engajamento, pois apresenta o maior número absoluto de interações.",
      "O perfil B possui a maior taxa de engajamento, apesar de apresentar o menor número de seguidores.",
      "O perfil A possui uma taxa de engajamento de 10%.",
      "Os perfis A e C possuem a mesma taxa de engajamento.",
      "O perfil D possui a segunda maior taxa de engajamento.",
    ],
  },
  {
    n: 7,
    pontos: 0.9,
    enunciado: [
      { p: "Considere a seguinte base de dados, armazenada em um DataFrame denominado `df`:" },
      { table: { head: ["publicacao", "plataforma", "curtidas"], rows: [["1", "Instagram", "100"], ["2", "Instagram", "300"], ["3", "TikTok", "400"], ["4", "TikTok", "600"], ["5", "Instagram", "200"]] } },
      { p: "Um analista executa o seguinte código:" },
      { code: 'df.groupby("plataforma")["curtidas"].mean()' },
      { p: "Qual será o resultado?" },
    ],
    opcoes: [
      "Instagram: 600; TikTok: 1.000.",
      "Instagram: 300; TikTok: 500.",
      "Instagram: 3; TikTok: 2.",
      "Instagram: 200; TikTok: 500.",
      "Instagram: 200; TikTok: 400.",
    ],
  },
  {
    n: 8,
    pontos: 0.9,
    enunciado: [
      { p: "Um pesquisador coletou informações de uma página utilizando `requests` e `BeautifulSoup`. Entretanto, ao executar seu código, percebeu que determinados dados não estavam presentes no HTML recebido, embora estivessem normalmente visíveis quando acessava a página pelo navegador. Qual das alternativas apresenta a explicação e a solução mais adequadas?" },
    ],
    opcoes: [
      "Os dados podem ser carregados dinamicamente por JavaScript; uma ferramenta como Playwright pode executar a página em um navegador e permitir a extração desses elementos.",
      "O Pandas não reconhece determinados elementos HTML; a solução é substituir o formato CSV pelo formato JSON.",
      "O Git não registrou corretamente os dados; a solução é executar um novo commit.",
      "O problema decorre necessariamente de uma falha na conexão com a internet; repetir a requisição sempre resolverá o problema.",
      "A biblioteca BeautifulSoup só permite extrair dados numéricos; a solução é utilizar NumPy para extrair textos.",
    ],
  },
  {
    n: 9,
    pontos: 1.9,
    enunciado: [
      { p: "Um pesquisador deseja desenvolver um modelo de aprendizado de máquina capaz de prever o número de interações que uma publicação receberá nas primeiras 24 horas após sua postagem. Para isso, dispõe das seguintes variáveis:" },
      {
        list: [
          "`seguidores`: número de seguidores no momento da postagem;",
          "`horario`: horário da postagem;",
          "`duracao`: duração do vídeo em segundos;",
          "`curtidas_24h`: curtidas recebidas após 24 horas;",
          "`comentarios_24h`: comentários recebidos após 24 horas;",
          "`compartilhamentos_24h`: compartilhamentos recebidos após 24 horas;",
          "`interacoes_24h`: soma de curtidas, comentários e compartilhamentos após 24 horas.",
        ],
      },
      { p: "O pesquisador deseja realizar a previsão antes de a publicação ser disponibilizada. Qual estratégia metodológica é mais adequada?" },
    ],
    opcoes: [
      "Utilizar todas as variáveis disponíveis como preditoras, exceto `interacoes_24h`, pois quanto maior o número de variáveis, necessariamente melhor será o modelo.",
      "Utilizar apenas `curtidas_24h`, `comentarios_24h` e `compartilhamentos_24h`, pois são as variáveis mais fortemente associadas ao resultado.",
      "Utilizar `interacoes_24h` simultaneamente como variável preditora e variável dependente.",
      "Utilizar todas as variáveis disponíveis e avaliar o desempenho do modelo exclusivamente nos dados utilizados para seu treinamento.",
      "Utilizar `seguidores`, `horario` e `duracao` como variáveis preditoras, definir `interacoes_24h` como variável dependente e avaliar o modelo em dados não utilizados durante seu treinamento.",
    ],
  },
  {
    n: 10,
    pontos: 1.9,
    enunciado: [
      { p: "Um analista deseja desenvolver um modelo de regressão linear para prever o número de visualizações de publicações em redes sociais. Para isso, utiliza a biblioteca scikit-learn e executa o seguinte código:" },
      {
        code: [
          "from sklearn.model_selection import train_test_split",
          "from sklearn.linear_model import LinearRegression",
          "",
          'X = df[["seguidores", "duracao", "horario"]]',
          'y = df["visualizacoes"]',
          "",
          "X_train, X_test, y_train, y_test = train_test_split(",
          "    X, y, test_size=0.2, random_state=42",
          ")",
          "",
          "modelo = LinearRegression()",
          "modelo.fit(X_train, y_train)",
          "previsoes = modelo.predict(X_test)",
          "resultado = modelo.score(X_test, y_test)",
        ].join("\n"),
      },
      { p: "Considerando os métodos utilizados e as etapas de desenvolvimento do modelo, assinale a alternativa correta." },
    ],
    opcoes: [
      "O método `fit()` realiza as previsões do modelo, enquanto o método `predict()` ajusta os coeficientes da regressão linear.",
      "O parâmetro `random_state=42` garante que o modelo apresente o mesmo desempenho independentemente da base de dados utilizada.",
      "O método `fit()` ajusta os parâmetros do modelo utilizando os dados de treinamento; `predict()` gera previsões para novas observações; e `score()`, nesse contexto, retorna o coeficiente de determinação (R²) nos dados de teste.",
      "O método `score()` retorna a proporção de previsões exatamente corretas, independentemente de o modelo ser de regressão ou de classificação.",
      "O método `predict()` atualiza os coeficientes do modelo a partir dos dados de teste, permitindo que ele aprenda continuamente durante a avaliação.",
    ],
  },
];

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => [...document.querySelectorAll(selector)];

let estado = { name: "", studentId: "", iniciado_em: null, respostas: {}, enviado_em: null, respostas_enviadas: null };
let gabarito = null;

// ---------- utilidades ----------
function escapar(texto) {
  return String(texto).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
}
const inline = (texto) => escapar(texto).replace(/`([^`]+)`/g, "<code>$1</code>");
const formatarPontos = (valor) => valor.toLocaleString("pt-BR", { minimumFractionDigits: 1, maximumFractionDigits: 1 });
const rotuloPontos = (valor) => `${formatarPontos(valor)} ponto${valor >= 2 ? "s" : ""}`;
const formatarData = (iso) => new Date(iso).toLocaleString("pt-BR", { dateStyle: "short", timeStyle: "short" });
const slug = (texto) => String(texto).normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-zA-Z0-9]+/g, "-").replace(/^-|-$/g, "").toLowerCase();

function lerEstado() {
  try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || "null"); } catch { return null; }
}
function salvarEstado() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(estado)); } catch { /* navegador sem armazenamento: segue sem rascunho */ }
}

function applyTheme(theme, { persist = false } = {}) {
  const tema = TEMAS.includes(theme) ? theme : "editorial";
  document.documentElement.dataset.theme = tema;
  $("#theme-select").value = tema;
  if (persist) { try { localStorage.setItem(THEME_STORAGE_KEY, tema); } catch { /* ignora */ } }
}

// ---------- renderização das questões ----------
function renderBloco(bloco) {
  if (bloco.p) return `<p>${inline(bloco.p)}</p>`;
  if (bloco.code) return `<div class="code-cell sc-code"><div class="code-head"><span>PYTHON</span></div><pre><code>${escapar(bloco.code)}</code></pre></div>`;
  if (bloco.list) return `<ul>${bloco.list.map((item) => `<li>${inline(item)}</li>`).join("")}</ul>`;
  if (bloco.table) {
    const { head, rows } = bloco.table;
    return `<div class="sc-table-wrap"><table class="sc-table"><thead><tr>${head.map((h) => `<th scope="col">${escapar(h)}</th>`).join("")}</tr></thead><tbody>${rows.map((r) => `<tr>${r.map((c) => `<td>${escapar(c)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
  }
  return "";
}

function renderQuestoes() {
  $("#questions").innerHTML = QUESTOES.map((q) => `
    <article class="sc-question" id="questao-${q.n}" data-questao="${q.n}">
      <div class="markdown-cell sc-statement">
        <p class="section-kicker">Questão ${q.n} · ${rotuloPontos(q.pontos)}<span class="sc-verdict" aria-live="polite"></span></p>
        ${q.enunciado.map(renderBloco).join("")}
      </div>
      <fieldset class="answer-cell sc-options">
        <legend class="sc-legend">Alternativas da questão ${q.n}</legend>
        ${q.opcoes.map((texto, i) => {
          const letra = LETRAS[i];
          return `<label class="sc-option" data-letra="${letra}">
            <input type="radio" name="q${q.n}" value="${letra}" />
            <span class="sc-letter" aria-hidden="true">${letra}</span>
            <span class="sc-option-text">${inline(texto)}</span>
            <span class="sc-tag" aria-hidden="true"></span>
          </label>`;
        }).join("")}
        <div class="sc-comment" hidden></div>
      </fieldset>
    </article>`).join("");
}

function aplicarRespostasNaTela(respostas) {
  for (const q of QUESTOES) {
    const letra = respostas[q.n];
    $$(`input[name="q${q.n}"]`).forEach((input) => { input.checked = input.value === letra; });
  }
}

function atualizarProgresso() {
  const total = QUESTOES.length;
  const respondidas = QUESTOES.filter((q) => estado.respostas[q.n]).length;
  const status = $("#progress-status");
  if (estado.enviado_em) {
    status.textContent = gabarito
      ? `Prova enviada em ${formatarData(estado.enviado_em)}. As respostas estão travadas.`
      : `Prova enviada em ${formatarData(estado.enviado_em)}. As respostas estão travadas; para ver o resultado de novo, use “Ver resultado” e a senha.`;
    status.className = "runtime-status ready";
    return;
  }
  const faltam = QUESTOES.filter((q) => !estado.respostas[q.n]).map((q) => q.n);
  status.textContent = faltam.length
    ? `${respondidas} de ${total} questões respondidas. Em branco: ${faltam.join(", ")}. As respostas são salvas automaticamente neste navegador.`
    : `Todas as ${total} questões respondidas. Confira com calma e, quando estiver tudo certo, aperte “Enviar prova”.`;
  status.className = `runtime-status ${faltam.length ? "" : "ready"}`;
}

function travarProva() {
  $$(".sc-options input").forEach((input) => { input.disabled = true; });
  document.body.classList.add("sc-locked");
  const rotulo = gabarito ? "" : "Ver resultado";
  for (const id of ["#submit-button", "#submit-button-bottom"]) {
    const botao = $(id);
    botao.hidden = Boolean(gabarito);
    botao.textContent = rotulo;
  }
  $("#md-button").hidden = !gabarito;
}

// ---------- correção ----------
function corrigir() {
  const respostas = estado.respostas_enviadas || estado.respostas;
  const itens = QUESTOES.map((q) => {
    const marcada = respostas[q.n] || null;
    const correta = gabarito.respostas[q.n];
    const acertou = marcada === correta;
    return { q, marcada, correta, acertou, obtido: acertou ? q.pontos : 0 };
  });
  const nota = Math.round(itens.reduce((soma, item) => soma + item.obtido, 0) * 10) / 10;
  return { itens, nota, acertos: itens.filter((item) => item.acertou).length };
}

function mostrarResultado() {
  const { itens, nota, acertos } = corrigir();

  $("#result").innerHTML = `
    <div class="markdown-cell sc-result-card">
      <p class="section-kicker">Resultado da segunda chamada</p>
      <h2 id="result-title" tabindex="-1">Nota <strong class="sc-grade">${formatarPontos(nota)}</strong> <span class="sc-grade-max">de ${formatarPontos(NOTA_MAXIMA)}</span></h2>
      <p class="sc-result-meta">${escapar(estado.name)} · Matrícula ${escapar(estado.studentId)} · enviada em ${formatarData(estado.enviado_em)}</p>
      <p><strong>${acertos} de ${QUESTOES.length} questões certas.</strong> O gabarito comentado foi baixado em <code>.md</code> (se o navegador bloquear o download, use o botão “Baixar gabarito .md”). Role a página para ver o comentário de cada questão.</p>
      <div class="sc-table-wrap">
        <table class="sc-table sc-summary">
          <thead><tr><th scope="col">Questão</th><th scope="col">Valor</th><th scope="col">Sua resposta</th><th scope="col">Correta</th><th scope="col">Pontos</th></tr></thead>
          <tbody>${itens.map((item) => `<tr class="${item.acertou ? "sc-row-ok" : "sc-row-wrong"}">
            <td><a href="#questao-${item.q.n}">${item.q.n}</a></td>
            <td>${formatarPontos(item.q.pontos)}</td>
            <td>${item.marcada || "em branco"}</td>
            <td>${item.correta}</td>
            <td>${item.acertou ? "✓ " : "✗ "}${formatarPontos(item.obtido)}</td>
          </tr>`).join("")}</tbody>
          <tfoot><tr><th scope="row" colspan="4">Total</th><td><strong>${formatarPontos(nota)}</strong></td></tr></tfoot>
        </table>
      </div>
    </div>`;
  $("#result").hidden = false;

  for (const item of itens) {
    const artigo = $(`#questao-${item.q.n}`);
    artigo.classList.add(item.acertou ? "sc-ok" : "sc-wrong");
    artigo.querySelector(".sc-verdict").textContent = item.acertou ? " · ✓ acertou" : item.marcada ? " · ✗ errou" : " · ✗ em branco";
    artigo.querySelectorAll(".sc-option").forEach((opcao) => {
      const letra = opcao.dataset.letra;
      const tag = opcao.querySelector(".sc-tag");
      opcao.classList.toggle("sc-is-correct", letra === item.correta);
      opcao.classList.toggle("sc-is-wrong-pick", letra === item.marcada && !item.acertou);
      tag.textContent = letra === item.correta ? "✓ Correta" : letra === item.marcada ? "✗ Sua resposta" : "";
    });
    const comentario = artigo.querySelector(".sc-comment");
    comentario.innerHTML = `<p><strong>Comentário.</strong> ${inline(gabarito.comentarios[item.q.n])}</p>`;
    comentario.hidden = false;
  }
  // O botão de envio some depois do envio; o foco vai para o título do resultado.
  $("#result-title").focus({ preventScroll: true });
  $("#result").scrollIntoView({ behavior: "smooth", block: "start" });
}

// ---------- gabarito em Markdown ----------
function blocoMarkdown(bloco) {
  if (bloco.p) return bloco.p;
  if (bloco.code) return "```python\n" + bloco.code + "\n```";
  if (bloco.list) return bloco.list.map((item) => `- ${item}`).join("\n");
  if (bloco.table) {
    const { head, rows } = bloco.table;
    return [`| ${head.join(" | ")} |`, `| ${head.map(() => "---").join(" | ")} |`, ...rows.map((r) => `| ${r.join(" | ")} |`)].join("\n");
  }
  return "";
}

function gerarMarkdown() {
  const { itens, nota, acertos } = corrigir();
  const linhas = [
    "# Gabarito comentado: Segunda chamada A1",
    "",
    "Extração e Análise de Dados · FGV · Prof. Matheus C. Pestana",
    "",
    `- **Nome:** ${estado.name}`,
    `- **Matrícula:** ${estado.studentId}`,
    `- **Enviada em:** ${formatarData(estado.enviado_em)}`,
    `- **Nota:** ${formatarPontos(nota)} de ${formatarPontos(NOTA_MAXIMA)} (${acertos} de ${QUESTOES.length} questões certas)`,
    "",
    "## Resumo",
    "",
    "| Questão | Valor | Sua resposta | Correta | Pontos |",
    "| --- | --- | --- | --- | --- |",
    ...itens.map((item) => `| ${item.q.n} | ${formatarPontos(item.q.pontos)} | ${item.marcada || "em branco"} | ${item.correta} | ${item.acertou ? "✓" : "✗"} ${formatarPontos(item.obtido)} |`),
    `| **Total** | ${formatarPontos(NOTA_MAXIMA)} | | | **${formatarPontos(nota)}** |`,
    "",
    "## Questões",
  ];
  for (const item of itens) {
    const { q } = item;
    linhas.push(
      "",
      `### Questão ${q.n} (${rotuloPontos(q.pontos)}) ${item.acertou ? "✓" : "✗"}`,
      "",
      q.enunciado.map(blocoMarkdown).join("\n\n"),
      "",
      ...q.opcoes.map((texto, i) => {
        const letra = LETRAS[i];
        const marca = letra === item.correta ? " **← correta**" : letra === item.marcada ? " ← sua resposta" : "";
        return `- **${letra})** ${texto}${marca}`;
      }),
      "",
      `**Sua resposta:** ${item.marcada || "em branco"} · **Correta:** ${item.correta} · **Pontos:** ${formatarPontos(item.obtido)}`,
      "",
      `**Comentário.** ${gabarito.comentarios[q.n]}`,
    );
  }
  linhas.push("");
  return linhas.join("\n");
}

function baixarMarkdown() {
  const blob = new Blob([gerarMarkdown()], { type: "text/markdown;charset=utf-8" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = `gabarito-segunda-chamada-a1-${slug(estado.studentId) || "aluno"}.md`;
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(link.href), 4000);
}

// ---------- senha e decifragem ----------
const deBase64 = (texto) => Uint8Array.from(atob(texto), (c) => c.charCodeAt(0));

async function abrirGabarito(senha) {
  const pacote = window.SEGUNDA_CHAMADA_CHAVE;
  const base = await crypto.subtle.importKey("raw", new TextEncoder().encode(senha), "PBKDF2", false, ["deriveKey"]);
  const chave = await crypto.subtle.deriveKey(
    { name: "PBKDF2", salt: deBase64(pacote.salt), iterations: pacote.iteracoes, hash: "SHA-256" },
    base,
    { name: "AES-GCM", length: 256 },
    false,
    ["decrypt"],
  );
  const claro = await crypto.subtle.decrypt({ name: "AES-GCM", iv: deBase64(pacote.iv) }, chave, deBase64(pacote.dados));
  return JSON.parse(new TextDecoder().decode(claro));
}

function abrirDialogo() {
  const emBranco = QUESTOES.filter((q) => !estado.respostas[q.n]).map((q) => q.n);
  const aviso = $("#blank-warning");
  const jaEnviada = Boolean(estado.enviado_em);
  aviso.hidden = jaEnviada || emBranco.length === 0;
  aviso.textContent = emBranco.length === 1
    ? `Atenção: a questão ${emBranco[0]} está em branco.`
    : `Atenção: ${emBranco.length} questões estão em branco (${emBranco.join(", ")}).`;
  $("#password-title").textContent = jaEnviada ? "Senha para ver o resultado" : "Senha para enviar";
  $("#confirm-button").textContent = jaEnviada ? "Ver resultado →" : "Enviar e ver resultado →";
  $(".sc-dialog-note").hidden = jaEnviada;
  $("#password-error").hidden = true;
  $("#submit-password").value = "";
  $("#password-dialog").showModal();
  $("#submit-password").focus();
}

async function confirmarEnvio(event) {
  event.preventDefault();
  const botao = $("#confirm-button");
  const senha = $("#submit-password").value;
  botao.disabled = true;
  try {
    gabarito = await abrirGabarito(senha);
  } catch {
    $("#password-error").hidden = false;
    $("#submit-password").value = "";
    $("#submit-password").focus();
    botao.disabled = false;
    return;
  }
  botao.disabled = false;
  $("#password-dialog").close();

  const primeiroEnvio = !estado.enviado_em;
  if (primeiroEnvio) {
    estado.enviado_em = new Date().toISOString();
    estado.respostas_enviadas = { ...estado.respostas };
    salvarEstado();
  }
  aplicarRespostasNaTela(estado.respostas_enviadas);
  travarProva();
  atualizarProgresso();
  mostrarResultado();
  if (primeiroEnvio) baixarMarkdown();
}

// ---------- fluxo da página ----------
function abrirProva() {
  $("#identification").hidden = true;
  $("#workspace").hidden = false;
  $("#student-label").textContent = `${estado.name} · Matrícula ${estado.studentId}`;
  renderQuestoes();
  aplicarRespostasNaTela(estado.respostas_enviadas || estado.respostas);
  if (estado.enviado_em) travarProva();
  atualizarProgresso();
}

$("#student-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const name = $("#student-name").value.trim();
  const studentId = $("#student-id").value.trim();
  if (!name || !studentId) return;
  const anterior = lerEstado();
  const mesmaPessoa = anterior && anterior.studentId === studentId;
  estado = mesmaPessoa
    ? { ...anterior, name }
    : { name, studentId, iniciado_em: new Date().toISOString(), respostas: {}, enviado_em: null, respostas_enviadas: null };
  salvarEstado();
  abrirProva();
});

$("#questions").addEventListener("change", (event) => {
  const input = event.target;
  if (!input.matches('input[type="radio"]') || estado.enviado_em) return;
  estado.respostas[Number(input.name.slice(1))] = input.value;
  salvarEstado();
  atualizarProgresso();
});

$("#submit-button").addEventListener("click", abrirDialogo);
$("#submit-button-bottom").addEventListener("click", abrirDialogo);
$("#cancel-button").addEventListener("click", () => $("#password-dialog").close());
$("#password-form").addEventListener("submit", confirmarEnvio);
$("#md-button").addEventListener("click", baixarMarkdown);
$("#theme-select").addEventListener("change", (event) => applyTheme(event.currentTarget.value, { persist: true }));

window.addEventListener("beforeunload", (event) => {
  if (!$("#workspace").hidden && !estado.enviado_em && Object.keys(estado.respostas).length) {
    event.preventDefault();
  }
});

const temaSalvo = (() => { try { return localStorage.getItem(THEME_STORAGE_KEY); } catch { return null; } })();
applyTheme(temaSalvo || document.documentElement.dataset.theme);

const salvo = lerEstado();
if (salvo) {
  $("#student-name").value = salvo.name || "";
  $("#student-id").value = salvo.studentId || "";
}
