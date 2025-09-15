const express = require("express");

const app = express();

app.use(express.json());

app.post("/health-checkup", function (req,res){
    const kidneys = req.body.kidneys;
    const kidneyLength = kidneys.length;

    res.send("your have  " + kidneyLength + " kidneys")

});

app.use(function(err,req,res,next){
    res.json({
        msg: "sorry something is up with your server"
    })
})

app.listen(3000)
