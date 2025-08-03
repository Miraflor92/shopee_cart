import * as cartService from "./services/cart.js";
import createItem from "./services/item.js";


const mycart = [];
const myWhishList = [];

console.log ("Welcome😁 to the your Shopee cart🛒!!");

const item1 = await createItem("FunkoPop Pikachu", 149.99, 1);
const item2 = await createItem("FunkoPop Bulbasaur", 129.99, 4);

await cartService.addItem(mycart,item1);
await cartService.addItem(mycart,item2);

await cartService.removeItem(mycart, item1);
await cartService.displaycart(mycart);

//await cartService.deleteItem(mycart, item1.name);


await cartService.calculateTotal(mycart);
