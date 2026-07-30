const express = require('express')
const app = express()
const fs = require('fs')


let setData = []


const readFile = fs.readFileSync('data.json', 'utf-8')

if(readFile != '')
{
    setData = JSON.parse(readFile)
}

app.get('/' , (req , res)=>{
    res.render('index.ejs', {data : setData})
})

app.listen(3000, ()=>{
    console.log("server start");
    
})