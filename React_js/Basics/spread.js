function arr(){
var state = [1,2,3,'ram','sita']
// X state.pop()  [UI update nahi hoga] 
console.log("updated state:- ",state)

var copy = [...state]
copy.pop()
console.log("updated array of copy:-",copy)
}  

function obj(){
var state = {name:'Ram',age:'24',class:'11'}
// X state.pop()  [UI update nahi hoga] 
console.log("state before copy:- ",state)

var copy = {...state}
copy.class = "5"
console.log("state after copy:-",copy)
}  

function dest_object(){
    var person = {name:"ram",age:"25",email:"xyz@gmail.com"}
    let{age}=person   
    console.log("after destructuring ",person)
}
dest_object()
const calculate = 