// Fat arrow function
const cart = () => {
    console.log("fat arrow function - 1 working")
}

// Fat arrow function with one parameter
const follow = val=>{
    console.log(val+2)
    console.log("fat arrow function - 3 working")
}
follow(10)

// Fat arrow function with two parameter
const follow2 = (val1,val2)=>{
    console.log(val1*val2)
    console.log("fat arrow function - 4 working")
}
follow2(10,2)

// Fat arrow function with implicit return 
const obj = ()=>50*2
console.log(obj()+1)

// to implicit return an object
const func=()=>({name:"ramesh",age:90,social:{
    facebook:{
        username:"ramesh1234",
        password:"aunti_no_1",
    }
}})
console.log(func().social.facebook.username)

const variable = 10;

//function to filter even numbers 

