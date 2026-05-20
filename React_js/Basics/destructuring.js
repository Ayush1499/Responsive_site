export function nested_obj(){
    var obj = {name:"Ayush sapra",
    social:{
        facebook:{
            live:{
                first:"Saurabh",
                second:"12"
            } 
        }
    }
}
const{first}=obj.social.facebook.live
console.log(first+1)
}
export function array(){
    var arr = [1,"amazing",function(){}]
    const[first,third]=arr
    console.log(third)
}
