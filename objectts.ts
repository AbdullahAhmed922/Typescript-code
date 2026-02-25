// let tea: {
//     type: string;
//     size: number;
//     sugar: number
// }

// tea = {
//     type: "Green Tea",
//     size: 13,
//     sugar: 2
// }

// type tea = {
//     name: string,
//     size: number,
//     sugar: string[]   
// }

// const myTea: tea = {
//     name: "black tea ",
//     size: 12,
//     sugar: ["less sugar", "more sugar"]
// }

// type cup = {
//     size: string
// }
// let smallcup: cup = {
//     size: "200ml"
// }
// let bigcup= {
//     size: "500ml",
//     material: "plastic"
// }
// smallcup = bigcup;

// type brew = {
//     brewTime: number
// }
// const coffee = {brewTime: 4,beans: "arabica"}
// const chaiBrew:brew = coffee

// type chai ={
//     name: string,
//     price: number,
//     isHot: boolean
// }

// const updateChai =(updates: Partial<chai>) =>{
//     console.log("Updating chai...", updates)
// }

// updateChai({price:30})

// type chaiOrder = {
//     name?:string;
//     quantity?: number
// }

// const placeOrder = (order: Required<chaiOrder>) => {
//     console.log("Order Placed", order)
// }
// placeOrder({
//     name: "Masala Chai",
//     quantity: 2
// })

// type chai = {
//     name:string,
//     price: number,
//     isHot: boolean,
//     size: string[]
// }

// type basicChai = Pick<chai,"name" | "price">
// const chaiinfo:basicChai={
//     name: "ginger chai",
//     price:25
// }

// type newChai = {
//     name:string,
//     price: number,
//     isHot: boolean,
//     size: string[]
// }

// type PublicChai = Omit<newChai,"isHot">