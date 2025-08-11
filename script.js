const caixaPrincipal = document.querySelector(".caixa-principal");
const caixaPerguntas = document.querySelector(".caixa-perguntas");
const caixaAlternativas = document.querySelector(".caixa-alternativas");
const caixaResultado = document.querySelector(".caixa-resultado");
const textoResultado = document.querySelector(".texto-resultado");

const perguntas = [

        {
        enunciado: "Até que ponto a desigualdade social é resultado de escolhas individuais ou de um sistema estruturado para favorecer alguns grupos?",
        alternativas: [
            {
                texto: "É principalmente consequência das oportunidades (ou falta delas) que o sistema oferece.",
                afirmacao: "As questões apresentadas mostram que tanto o futebol quanto os problemas sociais refletem muito mais do que aparentam na superfície: revelam estruturas, comportamentos e valores profundamente enraizados na sociedade. Ao refletirmos sobre desigualdade, identidade cultural, papel da mídia e equilíbrio entre lucro e acesso, percebemos que a transformação depende de escolhas conscientes — seja dentro de um estádio, no debate público ou nas políticas que adotamos. Mais do que respostas prontas, essas perguntas nos convidam a enxergar o contexto, reconhecer responsabilidades e agir de forma crítica para construir uma realidade mais justa e equilibrada."
            },
            {
                texto: " Depende mais das escolhas e esforços individuais de cada pessoa.",
                afirmacao: "As questões apresentadas mostram que tanto o futebol quanto os problemas sociais refletem muito mais do que aparentam na superfície: revelam estruturas, comportamentos e valores profundamente enraizados na sociedade. Ao refletirmos sobre desigualdade, identidade cultural, papel da mídia e equilíbrio entre lucro e acesso, percebemos que a transformação depende de escolhas conscientes — seja dentro de um estádio, no debate público ou nas políticas que adotamos. Mais do que respostas prontas, essas perguntas nos convidam a enxergar o contexto, reconhecer responsabilidades e agir de forma crítica para construir uma realidade mais justa e equilibrada."
            }
        ]
    },
    {
        enunciado: "Como as redes sociais influenciam a percepção que temos sobre problemas sociais?",
        alternativas: [
            {
                texto: "Ampliam a consciência e mobilizam para mudanças positivas.",
                afirmacao: ""
            },
            {
                texto: "Distortem a realidade e alimentam discursos polarizados.",
                afirmacao: ""
            }
        ]
    },
    {
        enunciado: "A criminalidade deve ser combatida prioritariamente com mais repressão ou com mais políticas de prevenção?",
        alternativas: [
            {
                texto: "Com prevenção, investindo em educação, emprego e inclusão social.",
                afirmacao: ""
            },
            {
                texto: "Com mais leis rígidas, policiamento e punições severas.",
                afirmacao: ""
            }
        ]
    },
    {
        enunciado: "Até que ponto a mídia molda a forma como enxergamos a pobreza?",
        alternativas: [
            {
                texto: "Pode humanizar e mostrar as causas reais do problema.",
                afirmacao: ""
            },
            {
                texto: " Muitas vezes reforça estereótipos e narrativas preconceituosas.",
                afirmacao: ""
            }
        ]
    },
];


let atual = 0;
let perguntaAtual;
let historiaFinal = "";

function mostraPergunta() {
    if (atual >= perguntas.length) {
        mostraResultado();
        return;
    }
    perguntaAtual = perguntas[atual];
    caixaPerguntas.textContent = perguntaAtual.enunciado;
    caixaAlternativas.textContent = "";
    mostraAlternativas();
}

function mostraAlternativas(){
    for(const alternativa of perguntaAtual.alternativas) {
        const botaoAlternativas = document.createElement("button");
        botaoAlternativas.textContent = alternativa.texto;
        botaoAlternativas.addEventListener("click", () => respostaSelecionada(alternativa));
        caixaAlternativas.appendChild(botaoAlternativas);
    }
}

function respostaSelecionada(opcaoSelecionada) {
    const afirmacoes = opcaoSelecionada.afirmacao;
    historiaFinal += afirmacoes + " ";
    atual++;
    mostraPergunta();
}

function mostraResultado() {
    caixaPerguntas.textContent = "";
    textoResultado.textContent = historiaFinal;
    caixaAlternativas.textContent = "";
}

mostraPergunta();