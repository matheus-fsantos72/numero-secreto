let listaDeNumeroSorteados = [];
let numeroLimite = 10;
let numeroSecreto = geraNumeroAletorio();
let tentativas = 1;



function exibirMensagemNaTela(tag, texto)
{
    let campo = document.querySelector(tag);
    campo.innerHTML = texto;
    responsiveVoice.speak(texto,'Brazilian Portuguese Female', {rate:1.2});
}

function mensagemInicial()
{
    exibirMensagemNaTela('h1', 'Jogo Bom');
    exibirMensagemNaTela('p', 'Escolha um número 1 a 10');
}

mensagemInicial();

function verificarChute()
{

    let chute = document.querySelector('input').value;
    
    if (chute == numeroSecreto)
    {
        exibirMensagemNaTela('h1','Acertou!');
        let palavraTentativa = tentativas > 1 ? 'tentativas' : 'tentativa';
        let mensagemTentativas = `Você descobriu o número secreto com ${tentativas} ${palavraTentativa}!`;
        exibirMensagemNaTela('p',mensagemTentativas);
        document.getElementById('reiniciar').removeAttribute('disabled');
    }
    else
    {
        if(chute > numeroSecreto)
        {
            exibirMensagemNaTela('p','O número secreto é menor');
        }
        else
        {
            exibirMensagemNaTela('p','O número secreto é maior');
        }
        tentativas++;
        limparCampo();
    }
}

function geraNumeroAletorio()
{
    let numeroEscolhido = parseInt(Math.random() * numeroLimite + 1);
    let quantidadeDeElementosNaLista = listaDeNumeroSorteados.length;
    if(quantidadeDeElementosNaLista == numeroLimite)
    {
        listaDeNumeroSorteados = [];
    }
    if (listaDeNumeroSorteados.includes(numeroEscolhido))
        {
            return geraNumeroAletorio();
        }
        else
        {
            listaDeNumeroSorteados.push(numeroEscolhido);
            console.log(listaDeNumeroSorteados);
            return numeroEscolhido;
        }
}

function limparCampo()
{
    chute = document.querySelector('input');
    chute.value = '';
}

function reiniciarJogo()
{
    numeroSecreto = geraNumeroAletorio();
    limparCampo();
    tentativas = 1;

    mensagemInicial();
    document.getElementById('reiniciar').setAttribute('disabled',true);
}