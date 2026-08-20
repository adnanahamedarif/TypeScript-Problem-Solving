type User ={
    name:string
    age:number
    city:string
}

const formatUserProfile=(user:User ):string=>{
    return `${user.name} is ${user.age} years old and lives in ${user.city}.`


}


console.log(formatUserProfile({
        name:"Adnan",
        age:25,
        city:"Dhaka"
    }
    
));