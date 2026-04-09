// Criando título (método simples)
const titulo = document.createElement('h1');
titulo.id = 'titulo';
titulo.innerText = 'Loja Virtual';

document.body.appendChild(titulo);

// Criando produto (método complexo)
const produto = document.createElement('div');

// Nome
const nome = document.createElement('h2');
nome.innerText = 'Bolsa de Crochê';

// Descrição
const descricao = document.createElement('p');
descricao.innerText = 'Bolsa artesanal feita à mão, perfeita para o dia a dia.';

// Preço
const preco = document.createElement('p');
preco.innerText = 'R$ 79,90';

// Adicionando elementos dentro do produto
produto.appendChild(nome);
produto.appendChild(descricao);
produto.appendChild(preco);

// Adicionando produto no body
document.body.appendChild(produto);