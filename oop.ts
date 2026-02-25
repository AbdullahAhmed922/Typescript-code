// class chai {
//     flavour: string;
    

//     // constructor(flavour: string,price:number){
//     //     this.flavour = flavour
//     //     this.price = price
//     // }
//     constructor(flavour: string){
//         this.flavour = flavour 
//         console.log(this)
//     }
// }
// const masalaChai = new chai("mango")
// masalaChai.flavour = "Masala"

// Access Modifiers
class chai{
    public flavour:string = "Masala"

    private secretIngredient: string = "Ginger"

    reveal(){
         return this.secretIngredient
    }
    
    protected shopNmae = "Chai Point"

}

class shopName {
    protected shopName = "Chai Point"
}
                        
class branch extends shopName {
    
}