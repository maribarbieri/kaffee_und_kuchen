const formulario = document.getElementById("form-contato");

const resultado = document.getElementById("mensagem-status");

const campoNome = document.getElementById("nome");

const campoEmail = document.getElementById("email");

const campoMensagem = document.getElementById("mensagem");

const contadorCaracteres = document.getElementById("contador-caracteres");


formulario.addEventListener("submit", function(event) {
    event.preventDefault();

    const nomeDigitado = campoNome.value.trim();

    const emailDigitado = campoEmail.value.trim();

    const textoDigitado = campoMensagem.value.trim();

    if (nomeDigitado === ""){
        resultado.textContent="Por favor, insira seu nome.";}
    else if (emailDigitado === "" || !campoEmail.checkValidity()) {
        resultado.textContent="Por favor, insira um endereço de e-mail válido.";}
    else if (textoDigitado === ""){
        resultado.textContent="Por favor, digite seu texto.";}
    else {
        resultado.textContent = "Obrigado, " + nomeDigitado + "! Sua mensagem foi enviada.";
        formulario.reset();
        contadorCaracteres.textContent = "0 caracteres";
    }
});

campoMensagem.addEventListener("input", function() {
    const quantidadeCaracteres = campoMensagem.value.length;
    contadorCaracteres.textContent = quantidadeCaracteres + " caracteres";

});


