
type Order = {
  id:number,
  pizza:Pizza,
  status: 'ordered' | 'completed',
}

type Pizza = {
  id:number,
  name:string,
  price:number
}
let nextPizzaId:number = 1
const menu:Pizza[] = [
  {id:nextPizzaId++,name:'Margherita',price:8},
  {id:nextPizzaId++,name:'Pepproni',price:10},
  {id:nextPizzaId++,name:'Hawaiian',price:10},
  {id:nextPizzaId++,name:'Veggie',price:9},
]
function addNewPizza(name:string,price:number):void{
  menu.push({id:nextPizzaId++,name,price})
}

addNewPizza('Chicken Bacon Ranch',12)
addNewPizza('BBQ Chicken',12)
addNewPizza('Spicy Sausage',11)

let cashInRegister = 100
const orderQueue:Order[] = []
let nextOrderId = 1

export function getPizzaDetail(identifier:string | number):Pizza | undefined{
  if(typeof identifier == 'string'){
    return menu.find(pizza=>pizza.name.toLowerCase() == identifier.toLowerCase())
  }else if(typeof identifier == 'number'){
    return menu.find(pizza=>pizza.id == identifier)
  }else{
    throw new TypeError('Parameter "identifier" must be either a string or a number')
  }
}


function placeOrder(pizzaName:string):Order | undefined{
  const selectedPizza = menu.find(pizzaObj=>pizzaObj.name === pizzaName)
  if(!selectedPizza){
    console.error(`${pizzaName} does not exist in the menu`)
    return
  }
  cashInRegister += selectedPizza.price
  const newOrder:Order = {id:nextOrderId++,pizza:selectedPizza, status:'ordered'}
  orderQueue.push(newOrder)
  return newOrder
}

function completeOrder(orderId:number):Order | undefined{
  const order = orderQueue.find(order=>order.id === orderId)
  if(!order){
    console.error(`Order ID:${orderId} not found`)
    return
  }
  order.status = 'completed'
  return order
}


placeOrder('Chicken Bacon Ranch')
completeOrder(1)

console.log('Menu:',menu)
console.log('$',cashInRegister)
console.log('Order Queue:', orderQueue)

