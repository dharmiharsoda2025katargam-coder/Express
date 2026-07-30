

// const { log } = require('console');

// const express = require('express')
// const app = express()
// const fs = require('fs')


// let allData = []
// let editid = null

// let readFile = fs.readFileSync('data.json' , 'utf-8')
// if(readFile != "")
// {
//     allData =JSON.parse(readFile)
// }
// app.get('/',(req, res)=>{
//     res.render('index.ejs',{allData , editData : null} )
// })

// app.get ('/createdata' , (req, res)=>{
//     const data = req.query;
//     console.log(data);
//     if(editid != null)
//     
//         allData[editid] = data
//         editid =  null
//     }
//     else
//     {
//         allData.push(data)
//     }
    
//     fs.writeFileSync('data.json', JSON.stringify(allData))

//     res.redirect('/')

// })


// app.get ('/deletedata/:id',(req,res)=>{
//     const id = req.params.id
//     allData.splice(id,1)
//     fs.writeFileSync('data.json' , JSON.stringify(allData))

//     res.redirect('/')
// })


// app.get ('/updatedata/:id', (req , res)=>{

//     editid = req.params.id
//     const editData = allData[editid]

//     res.render('index.ejs', {editData , allData})
    
    
// })
// app.listen(3000, () => {
//     console.log("Server Start");
// });

// project

const express = require('express')
const fs = require('fs');
const { json } = require('stream/consumers');
const app = express()


// const overview  = fs.readFileSync('./views/Overview.ejs', 'utf-8')
// const card = data.map((item)=>{
//     return item.productName;
// });
// console.log(card);


const fileRead = JSON.parse(fs.readFileSync('demo.json' , 'utf-8'))

console.log(fileRead);


app.get('/' , (req , res)=>{
    res.render("overview.ejs",{fileRead})
});

app.listen(3000 ,()=>{
    console.log("Server Started");
    
})