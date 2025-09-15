const express = require("express");
const { use } = require("react");

const app = express();
const user =[{
    name: "john",
    kidneys:[{
        healthy: false
    }]
}];

app.use(express.json());

app.get("/",function(req,res){
    const johnKidneys = user[0].kidneys;
    const numberOfKidneys = johnKidneys.length;
    let number0fHealthyKidneys = 0;

    for (let i = 0; i<johnKidneys.length; i++) {
        if (johnKidneys [i]. healthy) {
            number0fHealthyKidneys = number0fHealthyKidneys + 1;
        }
    }
    const numberOfUnhealthyKidneys = numberOfKidneys - number0fHealthyKidneys;
    res. json ({
            numberOfKidneys,
            number0fHealthyKidneys,
            numberOfUnhealthyKidneys
    })

app.post("/",function(req,res){
    const isHealthy = req.body.isHealthy;
    user[0].kidneys.push({
        healthy: isHealthy
    })
    res.json({
        msg:"done"
    })
})

app.put("/",function(req,res){
    for(let i=0; i<user[0].kidneys.length;i++){
        user[0].kidneys[i].healthy=true;
    }
})
res.json({})
})

app.delete("/",function(req,res){
    const newKidneys=[];
    for(let i=0; i<user[0].kidneys.length;i++){
        if(user[0].kidneys[i].healthy){
            newKidneys.push({
                healthy: true
            })
        }
        
    }
    user[0].kidneys= newKidneys;
    res.json({
        msg:"done"
    })
})



app.listen(3000);
















// const app = express();

// function sum(n){
//     let ans = 0;
//     for(let i=1; i<=n; i++){
//         ans = ans+i;
//     }
//     return ans;
// }

// app.get("/",function(req,res){
//     const n = req.query.n;
//     const ans= sum(n);
//     res.send("hii,you ans is :"+ans)
// })

// app.listen(3000);