interface Chai {
    flavor: string
    price: number
}

const masala: Chai = {
    flavor: "masala",
    price: 20
}

interface Milktea{
    flavor: string
    price: number
}
const cup: Milktea = {
    flavor: "milk", 
    price: 15                       

}


interface ChaiRating{
    [flavor: string]: number
}

const ratings: ChaiRating = {
    "masala": 4.5,
    "ginger": 4.0,
}
interface A {a: string}
interface B {b: string}

interface C extends A,B{}