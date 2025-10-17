let listaNumerosSorteados = [];
let numeroLimite = 100;
let numeroSecreto = gerarNumeroAleatorio();
let tentativas = 1;

function exibirTextoNaTela(tag, texto){
    let campo = document.querySelector(tag);
    campo.innerHTML = texto;
    responsiveVoice.speak(texto, 'Brazilian Portuguese Female', {rate: 1.2});
}

function exibirMensagemInicial() {
    exibirTextoNaTela('h1', 'Jogo do número secreto');
    exibirTextoNaTela('p', 'Escolha um número entre 1 e 100');
}

exibirMensagemInicial();

function verificarChute() {
    let chute = document.querySelector('input').value;
    if (chute == numeroSecreto){
        exibirTextoNaTela('h1', 'Acertou!');
        let palavraTentativa = tentativas > 1 ? 'tentativas' : 'tentativa';
        let mensagemTentativas = `Parabéns, você descobriu o número secreto com ${tentativas} ${palavraTentativa}!`;
        exibirTextoNaTela('p', mensagemTentativas);  
        document.getElementById('reiniciar').removeAttribute('disabled');
    } else {
        if(chute > numeroSecreto){
            exibirTextoNaTela('p', 'O número secreto é menor');
        } else{
            exibirTextoNaTela('p', 'O número secreto é maior');
        }
        // tentativas = tentativas + 1;
        tentativas++;
        limparCampo();
    }
}

function gerarNumeroAleatorio() {
    let numeroEscolhido = parseInt(Math.random() * numeroLimite + 1);
    let quantidadeElementosNaLista =  listaNumerosSorteados.length;
    if (quantidadeElementosNaLista == numeroLimite){
        listaNumerosSorteados = [];
    }
    if(listaNumerosSorteados.includes(numeroEscolhido)){
        return gerarNumeroAleatorio();
    } else {
        listaNumerosSorteados.push(numeroEscolhido);
        console.log(listaNumerosSorteados);
        return numeroEscolhido;
    }
}

function limparCampo() {
    chute = document.querySelector('input');
    chute.value = ''; 
}

function reiniciarJogo(){
    numeroSecreto = gerarNumeroAleatorio();
    limparCampo();
    tentativas = 1;
    exibirMensagemInicial();
    document.getElementById('reiniciar').setAttribute('disabled', true)
}
// function controle() {
//     console.log('O botão foi clicado!')
// }

// function alerta() {
//     alert('Eu amo JS')
// }

// function prom() {
//     cidade = prompt('Insira uma cidade: ')
//     alert(`Estive em ${cidade} e lembrei de você <3`)
// }

// function somar() {
//     let numero1 = parseInt(prompt('Insira um número: '))
//     let numero2 = parseInt(prompt('Insira mais um número: '))
//     resultado = numero1 + numero2
//     alert(resultado)
// }
// let nota1 = 7;
// let nota2 = 6;
// let nota3 = 3;
// let nota4 = 5;

// function calcularMedia(nota1, nota2, nota3, nota4){
//     let media = (nota1 * nota2 * nota3 * nota4) / 4;
//     return media;
// }

// function verificarAprovacao(media) {
//     return media >= 5 ? "Aprovado" : "Reprovado";
// }
