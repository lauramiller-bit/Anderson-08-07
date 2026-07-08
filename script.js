// =========================
// EXERCÍCIO 1 - DARK MODE
// =========================

const btnDark = document.getElementById("btnDark");

btnDark.addEventListener("click", function () {
    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
        btnDark.textContent = "Desativar Modo Escuro";
    } else {
        btnDark.textContent = "Ativar Modo Escuro";
    }
});

// =========================
// EXERCÍCIO 2 - ACORDEÃO
// =========================

const titulos = document.querySelectorAll(".titulo");

titulos.forEach(function (titulo) {
    titulo.addEventListener("click", function () {

        const texto = this.nextElementSibling;

        if (texto.style.display === "block") {
            texto.style.display = "none";
        } else {
            texto.style.display = "block";
        }

    });
});

// =========================
// EXERCÍCIO 3 - FILTRO
// =========================

const pesquisa = document.getElementById("pesquisa");
const produtos = document.querySelectorAll(".produto");

pesquisa.addEventListener("input", function () {

    const valor = pesquisa.value.toLowerCase();

    produtos.forEach(function (produto) {

        const nome = produto.textContent.toLowerCase();

        if (nome.includes(valor)) {
            produto.style.display = "block";
        } else {
            produto.style.display = "none";
        }

    });

});

// =========================
// EXERCÍCIO 4 - TABELA
// =========================

const linhas = document.querySelectorAll("tbody tr");

linhas.forEach(function (linha) {

    linha.addEventListener("click", function () {

        linhas.forEach(function (item) {
            item.classList.remove("selected");
        });

        this.classList.add("selected");

    });

});

// =========================
// EXERCÍCIO 5 - CONTADOR
// =========================

const comentario = document.getElementById("comentario");
const contador = document.getElementById("contador");
const enviar = document.getElementById("enviar");

comentario.addEventListener("input", function () {

    const total = comentario.value.length;

    contador.textContent = total + " / 200 caracteres";

    if (total > 200) {

        contador.style.color = "red";
        enviar.disabled = true;

    } else {

        contador.style.color = "green";
        enviar.disabled = false;

    }

});

// =========================
// EXERCÍCIO 6 - PLAYER
// =========================

const video = document.getElementById("video");

document.getElementById("play").addEventListener("click", function () {
    video.play();
});

document.getElementById("pause").addEventListener("click", function () {
    video.pause();
});

document.getElementById("volume").addEventListener("click", function () {

    if (video.volume === 1) {
        video.volume = 0.3;
    } else {
        video.volume = 1;
    }

});

video.addEventListener("ended", function () {
    alert("Vídeo finalizado!");
});

// =========================
// EXERCÍCIO 7 - TO DO
// =========================

const novaTarefa = document.getElementById("novaTarefa");
const adicionar = document.getElementById("adicionar");
const lista = document.getElementById("lista");

adicionar.addEventListener("click", function (event) {

    event.preventDefault();

    if (novaTarefa.value.trim() === "") {
        return;
    }

    const li = document.createElement("li");

    li.textContent = novaTarefa.value;

    lista.appendChild(li);

    novaTarefa.value = "";

});

// =========================
// EXERCÍCIO 8 - PROGRESSO
// =========================

const barra = document.getElementById("barraProgresso");

window.addEventListener("scroll", function () {

    const altura =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;

    const porcentagem =
        (window.scrollY / altura) * 100;

    barra.style.width = porcentagem + "%";

});

// =========================
// EXERCÍCIO 9 - SENHA
// =========================

const senha = document.getElementById("senha");
const mensagem = document.getElementById("mensagemSenha");

senha.addEventListener("input", function () {

    if (senha.value.length >= 8) {

        mensagem.textContent = "Comprimento aceito!";
        mensagem.style.color = "green";

    } else {

        mensagem.textContent = "Senha muito curta!";
        mensagem.style.color = "red";

    }

});

// =========================
// EXERCÍCIO 10 - REMOVER CARD
// =========================

const fechar = document.querySelectorAll(".fechar");

fechar.forEach(function (botao) {

    botao.addEventListener("click", function () {

        this.parentElement.remove();

    });

});