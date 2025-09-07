//O principal objetivo deste desafio é fortalecer suas habilidades em lógica de programação. Aqui você deverá desenvolver a lógica para resolver o problema.
let amigos = []
function adicionarAmigo() {
    const input = document.getElementById("amigo")
    const nome = input.value.trim()

    if (nome === '') {
        alert("Por favor, insira um nome")
        return
    }

    amigos.push(nome)
    mostrarAmigosNaLista()
    input.value = ''
}

function mostrarAmigosNaLista() {
    const lista = document.getElementById("listaAmigos")
    lista.innerHTML = ''
    for (let i=0; i < amigos.length; i++) {
        const li = document.createElement("li")
        li.textContent = amigos[i]
        lista.appendChild(li)
    }
}

function sortearAmigo() {
    if (amigos.length < 2) {
        alert("Adicione pelo menos dois amigos para sortear")
        return
    }
    const indice = Math.floor(Math.random() * amigos.length)
    const sorteado = amigos[indice]
    const resultado = document.getElementById("resultado")
    resultado.innerHTML = `<li>O amigo secreto sorteado foi: <strong>${sorteado}</strong></li>`
}