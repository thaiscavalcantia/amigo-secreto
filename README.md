# 🎁 Amigo Secreto (Console)

Projeto simples em **JavaScript** para treinar lógica de programação.

---

## Funcionalidades
- Adicionar amigos a uma lista
- Mostrar a lista no console
- Sortear um amigo secreto de forma aleatória
- Validar entradas (não permite nome vazio)

---

## Exemplo de uso

> Aqui mostramos como utilizar as funções do programa no console.  
> Observação: o `js` após as três crases é apenas para **formatar o código como JavaScript** no GitHub (cores e melhor leitura). Não faz parte do código que você executa.

```js
// Adiciona nomes à lista
adicionar("Ana");      // Adiciona Ana
adicionar("Carlos");   // Adiciona Carlos
adicionar("Beatriz");  // Adiciona Beatriz

// Mostra todos os nomes adicionados
mostrarLista();
// Saída esperada no console:
// Lista de amigos:
// 1 - Ana
// 2 - Carlos
// 3 - Beatriz

// Sorteia um amigo secreto aleatoriamente
sortear();
// Saída esperada no console (exemplo):
// O amigo secreto é: Carlos
