const menu =[
  {name:'Margherita',price:8},
  {name:'Pepperoni',price:10},
  {name:'Hawaiian',price:10},
  {name:'Veggie',price:9},
]
let cashInRegister = 100
const orderQueue = []
let nextOrderID = 1

function addNewPizza(pizzaObj){
  menu.push(pizzaObj)
}

addNewPizza({name:'Chicken Bacon Ranch',price:12})
addNewPizza({name:'BBQ Chicken',price:12})
addNewPizza({name:'Spicy Sausage',price:11})

function placeOrder(pizzaName){
  let newOrder
  for(let i=0;i<menu.length;i++){
    if(pizzaName == menu[i].name){
      newOrder = {ID:nextOrderID++,pizza:pizzaName,status:'ordered'}
      cashInRegister += menu[i].price
      orderQueue.push(newOrder)
      return newOrder
    }
  }
}


function completeOrder(orderID){
  const order = orderQueue.find(order=> order.ID == orderID)
  order.status = 'completed'
  return order
}

placeOrder('Chicken Bacon Ranch')
completeOrder(1)
console.log('Menu:')
console.log(menu)
console.log('$'+cashInRegister)
console.log(orderQueue)