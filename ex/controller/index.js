
const USER = require('../model/index')

exports.viewPage = async(req, res, next) => {

    const allData = await USER.find()

    res.render('index', { allData , editData : null });
}

exports.createData = async(req , res) => {
    
    const data = req.body

    if(data.id != '')
    {
        await USER.findByIdAndUpdate(data.id , data)
    }
    else
    {
        await USER.create(data)
    }

    res.redirect('/')
}

exports.deleteData = async(req, res) => {
    const id = req.params.id

    await USER.findByIdAndDelete(id)

    res.redirect('/')
}

exports.updateData = async(req, res) => {
    const id = req.params.id
    const editData = await USER.findById(id)
    const allData = await USER.find()
    res.render('index' , {editData , allData})
}
