//quais açoes o meu carrinho pode fazer

//CASOS DE USO
// ✅->adicionar item
async function addItem(userCart, item) {
  userCart.push(item)
}

// ✅->calcular total item
async function calculateTotal(userCart) {
    console.log ("\n Shopee 🛒cart total is: ");
  const result = userCart.reduce((total, item) => total + item.subtotal(), 0);
    console.log(`\n 💴 Total: ${result}`);
}

// ✅->deletar item
async function deleteItem(userCart, name) {
  const index = userCart.findIndex((item) => item.name === name);
  if (index !== -1) {
    userCart.splice(index, 1);

  }
}

// ❌->remover item - diminui um item
async function removeItem(userCart, item) {
    
    //1-encontrar o indice do item
    const indexFound = userCart.findIndex((p) => p.name === item.name);
    
    //2- caso nao encontre o item
    if (indexFound === -1) {
        console.log("item nao encontrado");
        return;
    }

    //3- caso o item for >1 subtrair um item, = 1 deletar o item
    if (userCart[indexFound].quantity >1){
        userCart[indexFound].quantity -=1;
        return}

    if (userCart[indexFound].quantity ===1) {
        userCart.splice(indexFound, 1);
        return
    }
    }

// ✅->Mostrar itens do carrinho
async function displaycart(userCart){
    console.log("\n Shopee cart🛒!");
    userCart.forEach((item, index) => {
        console.log(`\n 📍 ${index + 1}. ${item.name} - R$ ${item.price} | ${item.quantity}  | Subtotal 💵 R$ ${item.subtotal()}`);
        
    });
}

export { 
    addItem, 
    calculateTotal, 
    deleteItem, 
    removeItem,
    displaycart 
};