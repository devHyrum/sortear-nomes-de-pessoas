# Site para Sortear uma pessoa
O objetivo do site é adicionar pessoas na lista, e após isto, clicar no botão de sortear para obter um resultado.

### Tecnologias:
- Html
- CSS
- Javascript

### Funções existentes:
- ``adicionarAmigo`` : Valida se o campo esta preenchido corretamente, adiciona ao array o nome escrito e chama à função ``mostrarAmigosNaLista``
- ``mostrarAmigosNaLista``: Cada nome escrito, vai ser inserido para dentro da tag 'li'
- ``sortearAmigo``: Com a lista toda, usamos MathRandom para sortear o nome de acordo com o cumprimento da lista. E finalmente mostramos a pessoa sorteada dentro da tag 'li'