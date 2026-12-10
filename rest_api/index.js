const express = require('express');
const routes = require('./routes');
const mongoose = require("mongoose")
const bodyParser = require("body-parser") 
const cors = require("cors")
//conectar a mongoDB

mongoose.Promise =global.Promise
mongoose.connect("mongodb://localhost/rest-api")
.then(()=>console.log("Conecxion exitosa a mongoDB"))
.catch(error =>console.log("Error en la conexion:" + (error)))


// crear y levantar el servidor
const app = express();
app.use(bodyParser.json())
app.use(bodyParser.urlencoded({extended:true}))
app.use(cors())
app.use((request, response, next) => {
    response.header('Access-Control-Allow-Origin', '*')
    next()
})
app.use('/', routes());
app.use(express.static('uploads'))
app.listen(5000,() =>{
    console.log("Servidor corriendo en el puerto 5000")
})
