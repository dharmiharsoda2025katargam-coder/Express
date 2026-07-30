var express = require('express');
var router = express.Router();

let IC = require('../controller/index')

/* GET home page. */
router.get('/', IC.viewPage);
router.post('/createData' , IC.createData)
router.get('/deleteData/:id' , IC.deleteData)
router.get('/editData/:id' , IC.updateData)
module.exports = router;
