// try {
    
// } catch (error) {
//     if (error instanceof Error){
//         console.log(error.message)
//     }    
//     console.log("Error",error)
// }

const data:unknown = "Try"
const strData =data as string

type Role = "admin" | "user" | "superAdmin"
function redirectBasedOnRole(role:Role){
    if (role === "admin"){
        console.log("Redirect to admin dashboard")
        return
    }
    if (role === "user"){
        console.log("Redirect to user dashboard")
        return
    }
    role;
}

function neverreturn(): never{
    while(true){}
}