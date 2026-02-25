// type ChaiOrder = {
//     type:string,
//     size:number, 
//     sugar: number
// }
// function makeChai(order: ChaiOrder){
//     console.log(order)
// }

// function makeCoffee(order: ChaiOrder){
//     console.log(order)
// }

// type TeaRecipe = {
//     type:string,
//     size:number,
//     milk:number
// }

// class teaMaker implements TeaRecipe{
//     type= "patti"
//     size= 12
//     milk= 2
// }

// interface cupSize{
//     size: "small" | "large"
// }

// class chai implements cupSize{
//     size: "small" | "large" = "large"
// }

// type teaType = "Hot" | "Cold"

// function order (t:teaType){
//     console.log(t)
// }


// type baseChai = {teaLeaves: number}
// type extra = {sugar: number}

// type fullChai = baseChai & extra

// const cup:  fullChai ={
//     teaLeaves: 2,
//     sugar:3
// }

type User ={
    name: string,
    bio?: string
}

const u1: User = {
    name: "Abdullah"
}
const u2: User = {
    name: "Unknown",
    bio: "New User"
}

type Config = {
    readonly host: string,
    port: number
}

const cfg: Config = {
    host: "localhost",
    port: 8080
}

// cfg.host = "kyle"  // Error: Cannot assign to 'host' because it is a read-only property.
cfg.port = 3000  // Valid
