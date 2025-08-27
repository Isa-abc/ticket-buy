function comprar() {
    let tipoIngresso = document.getElementById('tipo-ingresso');
    let qtd = document.getElementById('qtd').value;

    if (tipoIngresso.value == 'pista') {
        ingressoPista(qtd);
    } else if (tipoIngresso.value == 'superior') {
        ingressoSuperior(qtd);
    } else {
        ingressoInferior(qtd);
    }
}

function ingressoPista(qtd) {
    let qtdPista = parseInt(document.getElementById('qtd-pista').textContent);
    if (qtd > qtdPista) {
        alert('Não há mais ingressos para a Pista!!');
    } else {
        qtdPista = qtdPista - qtd;
        document.getElementById('qtd-pista').textContent = qtdPista;
        alert('Compra realizada com sucesso!');
    }
}

function ingressoSuperior(qtd) {
    let qtdSuperior = parseInt(document.getElementById('qtd-superior').textContent);
    if (qtd > qtdSuperior) {
        alert('Não há mais ingressos para a o Piso Superior!');
    } else {
        qtdSuperior = qtdSuperior - qtd;
        document.getElementById('qtd-superior').textContent = qtdSuperior;
        alert('Compra realizada com sucesso!');
    }
}

function ingressoInferior(qtd) {
    let qtdInferior = parseInt(document.getElementById('qtd-inferior').textContent);
    if (qtd > qtdInferior) {
        alert('Não há mais ingressos para a o Piso Inferior!');
    } else {
        qtdInferior = qtdInferior - qtd;
        document.getElementById('qtd-inferior').textContent = qtdInferior;
        alert('Compra realizada com sucesso!');
    }
}

// Funcionando corretamente!
// O problema que estava acontecendo ontem era que lá emcima na função comprar(), não havia o .value, então não
// estava sendo encontrado o valor da quantidade de ingressos que precisávamos.

// Nessa aula, você aprendeu como:
// Utilizar a função parseInt no JavaScript, para converter um valor do tipo String para um número inteiro;

// Escrever o código de funcionalidades em funções separadas;

// Utilizar um bloco condicional para determinar qual função deve ser chamada, de acordo com o valor armazenado em uma variável.