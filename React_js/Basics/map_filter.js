function map(){
    var array = [1,2,3,4,5,6,7]
    var ans = array.map(elem => elem<5?elem+5:elem)
    console.log(ans)
}
function filter(){
    var obj = [{name:"harsh",age:"18",sex:"M"},
        {name:"ram",age:"28",sex:"M"},
        {name:"aishwarya",age:"18",sex:"FM"},
        {name:"champakali",age:"18",sex:"FM"}]
    var ans2 = obj.filter(elem => elem.age === "18" && elem.sex ==="FM")
    console.log(ans2)
}
filter()