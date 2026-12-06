
const perguntas = [
    {
        pergunta: "Qual é o nome completo de Saejima?",
        respostas: [
            "Kazuma Saejima",
            "Taiga Saejima",
            "Goro Saejima",
            "Ryuji Saejima"
        ],
        correta: 1
    },
    {
        pergunta: "Qual é a relação entre Saejima e Goro Majima?",
        respostas: [
            "Inimigos",
            "Primos",
            "Irmãos juramentados",
            "Rivais de infância"
        ],
        correta: 2
    },
    {
        pergunta: "A qual organização Saejima está associado?",
        respostas: [
            "Omi Alliance",
            "Tojo Clan",
            "Daidoji",
            "Ueno Seiwa"
        ],
        correta: 1
    },
    {
        pergunta: "Em qual cidade grande parte da história de Yakuza acontece?",
        respostas: [
            "Osaka",
            "Kyoto",
            "Tokyo (Kamurocho)",
            "Yokohama"
        ],
        correta: 2
    },
    {
        pergunta: "Em qual jogo Saejima fez sua estreia na série?",
        respostas: [
            "Yakuza 0",
            "Yakuza 3",
            "Yakuza 4",
            "Yakuza 5"
        ],
        correta: 2
    },
    {
        pergunta: "Quem são as maiores tsunderes? KKKKK",
        respostas: [
            "Marcelinho e Shadowzinho",
            "Nenhum dos dois"
        ],
        correta: 0
    }
];


// =====================================
// ELEMENTOS E VARIÁVEIS
// =====================================

let perguntaAtual = 0;
let pontuacao = 0;
let respondeu = false;

const intro = document.getElementById("intro");
const quiz = document.getElementById("quiz");
const scoreScreen = document.getElementById("scoreScreen");
const final = document.getElementById("final");

const startBtn = document.getElementById("startBtn");
const nextBtn = document.getElementById("nextBtn");
const continueBtn = document.getElementById("continueBtn");

const question = document.getElementById("question");
const answers = document.getElementById("answers");
const feedback = document.getElementById("feedback");

const questionNumber = document.getElementById("questionNumber");
const progressBar = document.getElementById("progressBar");


// =====================================
// TROCAR DE TELA
// =====================================

function mostrarTela(tela) {

    document.querySelectorAll(".screen").forEach(screen => {
        screen.classList.remove("active");
    });

    tela.classList.add("active");
}


// =====================================
// INICIAR DESAFIO
// =====================================

startBtn.addEventListener("click", () => {

    mostrarTela(quiz);

    mostrarPergunta();

});


// =====================================
// MOSTRAR PERGUNTAS
// =====================================

function mostrarPergunta() {

    respondeu = false;

    nextBtn.disabled = true;

    feedback.textContent = "";

    answers.innerHTML = "";

    const atual = perguntas[perguntaAtual];

    question.textContent = atual.pergunta;

    questionNumber.textContent =
        `0${perguntaAtual + 1} / 0${perguntas.length}`;

    progressBar.style.width =
        `${((perguntaAtual + 1) / perguntas.length) * 100}%`;

    atual.respostas.forEach((resposta, indice) => {

        const botao = document.createElement("button");

        botao.classList.add("answer");

        botao.textContent =
            `${String.fromCharCode(65 + indice)} — ${resposta}`;

        botao.addEventListener("click", () => {
            selecionarResposta(indice);
        });

        answers.appendChild(botao);

    });
}


// =====================================
// SELECIONAR RESPOSTA
// =====================================

function selecionarResposta(indice) {

    if (respondeu) return;

    respondeu = true;

    const correta = perguntas[perguntaAtual].correta;

    const botoes = document.querySelectorAll(".answer");

    botoes.forEach((botao, i) => {

        botao.disabled = true;

        if (i === correta) {
            botao.classList.add("correct");
        }

        if (i === indice && indice !== correta) {
            botao.classList.add("wrong");
        }

    });

    if (indice === correta) {

        pontuacao++;

        feedback.textContent =
            "RESPOSTA CORRETA! RESPEITO, KYODAI.";

    } else {

        feedback.textContent =
            "RESPOSTA INCORRETA! CONTINUE EM FRENTE.";

    }

    nextBtn.disabled = false;

}


// =====================================
// PRÓXIMA PERGUNTA
// =====================================

nextBtn.addEventListener("click", () => {

    perguntaAtual++;

    if (perguntaAtual < perguntas.length) {

        mostrarPergunta();

    } else {

        mostrarTela(scoreScreen);

        mostrarPontuacao();

    }

});


// =====================================
// RESULTADO FINAL DO QUIZ
// =====================================

function mostrarPontuacao() {

    document.getElementById("scoreValue").textContent =
        `${pontuacao} / ${perguntas.length}`;

    const rank = document.getElementById("scoreRank");

    const message = document.getElementById("scoreMessage");

    if (pontuacao === 6) {

        rank.textContent = "RANKING: LENDA DA YAKUZA";

        message.textContent =
            "Impressionante! Você conhece Saejima como poucos. Um verdadeiro kyodai!";

    } else if (pontuacao >= 4) {

        rank.textContent = "RANKING: KYODAI";

        message.textContent =
            "Muito bem! Você demonstrou conhecer bastante sobre esse universo.";

    } else if (pontuacao >= 2) {

        rank.textContent = "RANKING: MEMBRO DO CLÃ";

        message.textContent =
            "Você ainda tem muito a aprender, mas está no caminho certo!";

    } else {

        rank.textContent = "RANKING: INICIANTE";

        message.textContent =
            "Parece que está na hora de jogar mais Yakuza, kyodai!";

    }

}


// =====================================
// CONTINUAR PARA A SURPRESA
// =====================================

continueBtn.addEventListener("click", () => {

    mostrarTela(final);

});


// =====================================
// CAIXA DE PRESENTE
// =====================================

const giftBox = document.getElementById("giftBox");

const giftHint = document.getElementById("giftHint");

const reveal = document.getElementById("reveal");

const mensagem = `
Hoje é o seu dia, então aproveite cada momento
como se fosse uma batalha decisiva em Kamurocho.

Que sua jornada seja repleta de conquistas,
lealdade, respeito e muita força para enfrentar
qualquer desafio que aparecer no caminho.

Nunca se esqueça: um verdadeiro homem não é
definido pela força dos seus punhos, mas pela
força do seu coração.

Continue seguindo em frente, kyodai!

E nunca se esqueça, Fefe...
até os lendários precisam de um dia de descanso.
`;


giftBox.addEventListener("click", () => {

    iniciarFogos();

    giftBox.classList.add("opened");

    giftHint.textContent = "A SURPRESA ESTÁ CHEGANDO...";

    setTimeout(() => {

        giftBox.style.display = "none";

        giftHint.style.display = "none";

        reveal.classList.add("show");

        escreverMensagem();

    }, 1000);

});


// =====================================
// EFEITO MÁQUINA DE ESCREVER
// =====================================

function escreverMensagem() {

    const elemento =
        document.getElementById("birthdayMessage");

    let indice = 0;

    elemento.textContent = "";

    const intervalo = setInterval(() => {

        elemento.textContent += mensagem.charAt(indice);

        indice++;

        if (indice >= mensagem.length) {

            clearInterval(intervalo);

        }

    }, 35);

}


// =====================================
// FOGOS DE ARTIFÍCIO
// =====================================

const canvas = document.getElementById("fireworks");

const ctx = canvas.getContext("2d");

let particulas = [];

let fogosAtivos = false;

let animacaoFogos = null;


function ajustarCanvas() {

    const dpr = window.devicePixelRatio || 1;

    canvas.width = window.innerWidth * dpr;

    canvas.height = window.innerHeight * dpr;

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

}

window.addEventListener("resize", ajustarCanvas);

ajustarCanvas();


// CRIAR EXPLOSÕES

function criarExplosao(x, y) {

    const quantidade = 75;

    const cor = Math.random() * 360;

    for (let i = 0; i < quantidade; i++) {

        const angulo = Math.random() * Math.PI * 2;

        const velocidade = Math.random() * 5 + 1.5;

        particulas.push({

            x: x,
            y: y,

            vx: Math.cos(angulo) * velocidade,

            vy: Math.sin(angulo) * velocidade,

            vida: 1,

            tamanho: Math.random() * 3 + 1,

            cor: cor

        });

    }

}


// DESENHAR FOGOS

function desenharFogos() {

    ctx.clearRect(
        0,
        0,
        window.innerWidth,
        window.innerHeight
    );

    for (let i = particulas.length - 1; i >= 0; i--) {

        const p = particulas[i];

        p.x += p.vx;

        p.y += p.vy;

        p.vy += 0.035;

        p.vx *= 0.99;

        p.vy *= 0.99;

        p.vida -= 0.012;

        ctx.beginPath();

        ctx.arc(
            p.x,
            p.y,
            p.tamanho,
            0,
            Math.PI * 2
        );

        ctx.fillStyle =
            `hsla(${p.cor}, 100%, 65%, ${p.vida})`;

        ctx.shadowBlur = 12;

        ctx.shadowColor =
            `hsl(${p.cor}, 100%, 65%)`;

        ctx.fill();

        if (p.vida <= 0) {

            particulas.splice(i, 1);

        }

    }

    ctx.shadowBlur = 0;

    if (fogosAtivos || particulas.length > 0) {

        animacaoFogos =
            requestAnimationFrame(desenharFogos);

    } else {

        animacaoFogos = null;

        ctx.clearRect(
            0,
            0,
            window.innerWidth,
            window.innerHeight
        );

    }

}


// INICIAR COMEMORAÇÃO

function iniciarFogos() {

    if (fogosAtivos) return;

    fogosAtivos = true;

    if (!animacaoFogos) {
        desenharFogos();
    }

    for (let i = 0; i < 5; i++) {

        criarExplosao(
            Math.random() * window.innerWidth,
            Math.random() * (window.innerHeight * 0.65)
        );

    }

    const intervalo = setInterval(() => {

        criarExplosao(
            Math.random() * window.innerWidth,
            Math.random() * (window.innerHeight * 0.65)
        );

    }, 450);

    setTimeout(() => {

        clearInterval(intervalo);

        fogosAtivos = false;

    }, 7000);

}


// =====================================
// ABERTURA CINEMATOGRÁFICA
// =====================================

const loadingScreen =
    document.getElementById("loadingScreen");

const loadingProgress =
    document.getElementById("loadingProgress");

const loadingStatus =
    document.getElementById("loadingStatus");

let progresso = 0;

const mensagensCarregamento = [

    "INICIALIZANDO SISTEMA...",

    "CONECTANDO AO TOJO CLAN...",

    "VERIFICANDO IDENTIDADE...",

    "PREPARANDO DESAFIO...",

    "ACESSO AUTORIZADO!"

];


const carregamento = setInterval(() => {

    progresso += 1;

    loadingProgress.style.width = progresso + "%";

    if (progresso === 20) {

        loadingStatus.textContent =
            mensagensCarregamento[1];

    }

    if (progresso === 45) {

        loadingStatus.textContent =
            mensagensCarregamento[2];

    }

    if (progresso === 70) {

        loadingStatus.textContent =
            mensagensCarregamento[3];

    }

    if (progresso === 100) {

        clearInterval(carregamento);

        loadingStatus.textContent =
            mensagensCarregamento[4];

        setTimeout(() => {

            loadingScreen.classList.add("finished");

        }, 800);

    }

}, 35);
