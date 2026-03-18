// ==========================
// ANIMAÇÃO AO CARREGAR
// ==========================

window.addEventListener("load", () => {
    document.body.style.opacity = "1";
});

document.body.style.opacity = "0";
document.body.style.transition = "0.5s";


// ==========================
// EFEITO NOS CARDS
// ==========================

const cards = document.querySelectorAll(".card");

cards.forEach(card => {
    card.addEventListener("mouseenter", () => {
        card.style.transform = "scale(1.03)";
    });

    card.addEventListener("mouseleave", () => {
        card.style.transform = "scale(1)";
    });
});


// ==========================
// SIMULAÇÃO DE CARRINHO
// ==========================

let carrinho = 0;

const botoes = document.querySelectorAll(".botao, .btn");

botoes.forEach(botao => {
    botao.addEventListener("click", () => {

        carrinho++;

        botao.innerText = "Adicionado ✔";
        botao.style.background = "#27ae60";

        setTimeout(() => {
            botao.innerText = "Adicionar";
            botao.style.background = "#e74c3c";
        }, 1500);

        console.log("Itens no carrinho:", carrinho);
    });
});


// ==========================
// ALERTA DE CONTATO (SUPORTE)
// ==========================

const contatos = document.querySelectorAll(".contato");

contatos.forEach(contato => {
    contato.addEventListener("click", () => {
        alert("Entrando em contato com o suporte...");
    });
});


// ==========================
// SCROLL SUAVE
// ==========================

document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener("click", function(e) {
        e.preventDefault();

        const destino = document.querySelector(this.getAttribute("href"));

        if(destino){
            destino.scrollIntoView({
                behavior: "smooth"
            });
        }
    });
});


// ==========================
// DESTAQUE NO MENU ATIVO AUTOMÁTICO
// ==========================

const links = document.querySelectorAll(".menu a");

links.forEach(link => {
    if(link.href === window.location.href){
        link.classList.add("ativo");
    }
});


// ==========================
// ANIMAÇÃO AO ROLAR (APARECER)
// ==========================

const elementos = document.querySelectorAll(".card, .item, .titulo");

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if(entry.isIntersecting){
            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";
        }
    });
});

elementos.forEach(el => {
    el.style.opacity = "0";
    el.style.transform = "translateY(30px)";
    el.style.transition = "0.5s";

    observer.observe(el);
});

