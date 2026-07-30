const express = require('express')
const app = express()
const mongoClient = require ('mongodb').MongoClient
const client = new mongoClient('mongodb://localhost:27017/')
client.connect()
.then(()=>{
    console.log("Connection success");
    
})
.catch((error)=>{
    console.log(error);
    
})

const database = client.db('DHARMI')
const collection = database.collection('user')


app.get('/', async(req , res)=>{
    const allData = await collection.find().toArray() 

    res.render('index.ejs', {allData})
})

app.get('/createData', async(req,res)=>{
    const data = req.query

    await collection.insertOne(data)

    res.redirect('/')
})

app.get('/deleteData/:id',(req,res)=>{
    const id = req.params.id

    res.redirect('/')
})



app.listen(3000)