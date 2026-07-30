const express = require('express')
const app = express()
const mysql = require('mysql')

const sql = mysql.createConnection({
    host : 'localhost',
    user : 'root',
    password : '',
    database :'user'
})
sql.connect((error)=>{
    if(error) throw error
    console.log("Connection Success");
    
})

app.get('/' ,(req , res)=>{

    var qry = `SELECT * FROM user`
    sql.query(qry,(error , data)=>{
        if (error) throw error
        console.log(data);
        res.render('index.ejs',{data , editData : null})
    })

     
})
app.get('/createData', (req , res)=>{
   const { id , name , age} = req.query

   var qry = ''

    if(id != '')
    {
        qry = `UPDATE user SET name='${name}' , age ='${age}' WHERE id ='${id}'`
    }
    else
    {
        
   var qry = `INSERT INTO user (name , age) VALUES ('${name}', '${age}')`
    }


   sql.query(qry , (error)=>{
    if (error) throw error
    console.log("success");
    
    })
    res.redirect('/')
}) 

app.get('/deleteData/:id',(req,res)=>{
    const id = req.params.id

    var qry = `DELETE FROM user WHERE id = '${id}'`

    sql.query(qry,(error)=>{
        if(error) throw error
        console.log("Data  delete Success");
         res.redirect('/')
    })
   
})

app.get('/editData/:id',(req,res)=>{
    const id = req.params.id

    const qryUpdateData = `SELECT * FROM user WHERE id = '${id}'`
    const allData = `SELECT * FROM user`

    sql.query(qryUpdateData, (error,editData)=>{
        sql.query(allData,(error,data)=>{
            if(error) throw error
            res.render('index.ejs',{editData : editData[0] , data})
        })
    })
})

app.listen(3000 ,()=>{
    console.log("server start");
    
})