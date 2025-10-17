const express=require('express');
const app=express();
const port=3000;
const first=function(req,res,next){
    if(10<40){
        next();
    }
}
const second=function(req,res,next){
    if(10==20){
        next();
    }
}
const third=function(req,res,next){
    if(10>5){
        next();
    }
}
app.get('/About',first,(req,res)=>{
    res.send('In this company has different branches');
    })
app.get('/Branches',second,(req,res)=>{
    res.send('Hyderabad<br>Guntur<br>Mumbai');
    })
app.get('/Team',third,(req,res)=>{
    res.send('<center>Venkata reddy<br>Sathvik<br>Sohith</center>');
})
app.listen(port,()=>{
    console.log('Server is created');
})