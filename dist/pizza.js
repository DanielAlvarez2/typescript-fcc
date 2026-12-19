let nextPizzaId = 1;
const menu = [
    { id: nextPizzaId++, name: 'Margherita', price: 8 },
    { id: nextPizzaId++, name: 'Pepproni', price: 10 },
    { id: nextPizzaId++, name: 'Hawaiian', price: 10 },
    { id: nextPizzaId++, name: 'Veggie', price: 9 },
];
addNewPizza({ id: nextPizzaId++, name: 'Chicken Bacon Ranch', price: 12 });
addNewPizza({ id: nextPizzaId++, name: 'BBQ Chicken', price: 12 });
addNewPizza({ id: nextPizzaId++, name: 'Spicy Sausage', price: 11 });
let cashInRegister = 100;
const orderQueue = [];
let nextOrderId = 1;
export function getPizzaDetail(identifier) {
    if (typeof identifier == 'string') {
        return menu.find(pizza => pizza.name.toLowerCase() == identifier.toLowerCase());
    }
    else if (typeof identifier == 'number') {
        return menu.find(pizza => pizza.id == identifier);
    }
    else {
        throw new TypeError('Parameter "identifier" must be either a string or a number');
    }
}
function addNewPizza(pizzaObj) {
    menu.push(pizzaObj);
}
function placeOrder(pizzaName) {
    const selectedPizza = menu.find(pizzaObj => pizzaObj.name === pizzaName);
    if (!selectedPizza) {
        console.error(`${pizzaName} does not exist in the menu`);
        return;
    }
    cashInRegister += selectedPizza.price;
    const newOrder = { id: nextOrderId++, pizza: selectedPizza, status: 'ordered' };
    orderQueue.push(newOrder);
    return newOrder;
}
function completeOrder(orderId) {
    const order = orderQueue.find(order => order.id === orderId);
    if (!order) {
        console.error(`Order ID:${orderId} not found`);
        return;
    }
    order.status = 'completed';
    return order;
}
placeOrder('Chicken Bacon Ranch');
completeOrder(1);
console.log('Menu:', menu);
console.log('$', cashInRegister);
console.log('Order Queue:', orderQueue);
