let listaDeNumerosAleatorios = [];
let possibilidadeMaximaDeNumeros = 1000
let numerosecreto = gerarNumero();
let tentativas = 1;

function exibirTextoNaTela(tag, texto){
    let campo = document.querySelector(tag);
    campo.innerHTML = texto;
    if ('speechSynthesis' in window) {
        let utterance = new SpeechSynthesisUtterance(texto);
        utterance.lang = 'pt-BR'; 
        utterance.rate = 1.2; 
        window.speechSynthesis.speak(utterance); 
    } else {
        console.log("Web Speech API não suportada neste navegador.");
    }
}
function mensagemInicial(){
    exibirTextoNaTela("h1", "jogo do numero secreto");
    exibirTextoNaTela("p", `escolha um sumero de 1 até ${possibilidadeMaximaDeNumeros}`);
}
mensagemInicial()

function verificarChute(){
    let chute = document.querySelector("input").value;
    if (chute == numerosecreto){
        exibirTextoNaTela("h1", "acertou, ahh miseravi");
        let palavraTentativa = tentativas == 1 ? "tentativa" : "tentativas";
        let mensagemTentaivas = `Você acertou com ${tentativas} ${palavraTentativa}`;
        exibirTextoNaTela("p", mensagemTentaivas);
        document.getElementById("reiniciar").removeAttribute("disabled");
    } else {
        if (chute < numerosecreto){
            exibirTextoNaTela("p", "Hmm... Um pouco mais");
        } else{
            exibirTextoNaTela("p", `o numero secreto é menor do que ${chute}`);
        }
        tentativas++;
        limparCampo();
        if (tentativas == 5){
            exibirTextoNaTela("h1", "Fala 300, fala 300")
        }

    }
}


function limparCampo(){
    chute = document.querySelector("input");
    chute.value = " ";
}

function gerarNumero() {
    let numeroEscolhido = parseInt(Math.random() * `${possibilidadeMaximaDeNumeros}` + 1);
    let quantidadeDeNumeroNaLista = listaDeNumerosAleatorios.length;
    if (quantidadeDeNumeroNaLista == `${possibilidadeMaximaDeNumeros}`) {
        listaDeNumerosAleatorios = [ ]
    }
    if (listaDeNumerosAleatorios.includes(numeroEscolhido)){
        return gerarNumero();
    } else {
        listaDeNumerosAleatorios.push(numeroEscolhido);
        console.log (listaDeNumerosAleatorios)
        return numeroEscolhido;
    }
}

function reiniciarJogo (){
    numerosecreto = gerarNumero();
    limparCampo();
    tentativas = 1;
    mensagemInicial();
    document.getElementById("reiniciar").setAttribute("disabled", true); 
}
