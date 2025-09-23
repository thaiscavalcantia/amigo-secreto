// Lista para guardar os nomes
let amigos = [];

// Função para adicionar um amigo
function adicionar(nome) {
  if (nome === "") {
    console.log("Digite um nome válido!");
  } else {
    amigos.push(nome);
    console.log(nome + " foi adicionado à lista.");
  }
}

// Função para mostrar a lista de amigos
function mostrarLista() {
  console.log("Lista de amigos:");
  for (let i = 0; i < amigos.length; i++) {
    console.log((i + 1) + " - " + amigos[i]);
  }
}

// Função para sortear amigo secreto
function sortear() {
  if (amigos.length === 0) {
    console.log("A lista está vazia!");
  } else {
    let indice = Math.floor(Math.random() * amigos.length);
    let sorteado = amigos[indice];
    console.log("O amigo secreto é: " + sorteado);
  }
}
