let a=1;
let intervalFunc = setInterval(()=>{
    if(a > 14){
        clearInterval(intervalFunc);
    }
    console.clear()
    console.log(a);
    a++
},1000)