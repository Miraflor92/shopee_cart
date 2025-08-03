# 🛒 Carrinho de Compras - Estilo Shopee

## 🎯 Objetivo

Criar um carrinho de compras baseado no modelo da Shopee, onde é possível armazenar itens e fazer o cálculo de sub-itens automaticamente.

---

## 🧠 Domínio da aplicação

- **Carrinho de compras**

## 🧱 Entidades representadas

- `cart.js`: representa o carrinho e gerencia os itens, valores e total.
- `item.js`: representa cada item adicionado ao carrinho, com nome, preço, quantidade, etc.

---

## 🚀 Passo a passo do desenvolvimento

1. **Planejamento e estruturação das entidades**
   - Defini as duas entidades principais: `Carrinho` e `Item`.
   - Criei os arquivos `cart.js` e `item.js` separadamente para manter o código modularizado.

2. **Implementação da classe `Item`**
   - Adicionei propriedades como nome, preço e quantidade.
   - Incluí um método para calcular o subtotal individual de cada item.

3. **Implementação da classe `Carrinho`**
   - Criei um array interno para armazenar os itens.
   - Adicionei métodos para adicionar e remover itens.
   - Implementei a lógica para calcular o valor total do carrinho dinamicamente.

4. **Testes locais com Node.js**
   - Importeis os arquivos e fiz testes com diferentes produtos simulando uma compra.
   - Verifiquei o comportamento do carrinho ao adicionar e remover itens.

5. **Melhorias**
   - Adicionei validações básicas para evitar entrada de dados inválidos.
   - Planejo futuramente criar uma interface visual com HTML/CSS para testes no navegador.

---

## 🔗 Links úteis

- [Documentação oficial do Node.js](https://nodejs.org/en/docs)
- [MDN - Classes em JavaScript](https://developer.mozilla.org/pt-BR/docs/Web/JavaScript/Reference/Classes)
- [Como usar módulos no Node.js](https://developer.mozilla.org/pt-BR/docs/Web/JavaScript/Guide/Modules)
- [Guia GitHub para iniciantes](https://docs.github.com/pt/get-started/quickstart/hello-world)

---

## 📦 Como executar o projeto

```bash
# Clonar o repositório
git clone https://github.com/seu-usuario/seu-repo.git

# Entrar na pasta do projeto
cd seu-repo

# Rodar o código
node index.js
