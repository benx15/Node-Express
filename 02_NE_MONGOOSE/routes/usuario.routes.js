const express = require("express")
const ruta = express.Router()
const usuarioController = require("../controller/usuario.controller")

ruta.get("/cargaInicial" , usuarioController.cargaInicial )
ruta.post("/login" , usuarioController.findByUsernameAndPassword)
ruta.get("/:id", usuarioController.findById)
ruta.post("/register", usuarioController.insertOne)
ruta.put("/:id", usuarioController.updateOne)
ruta.delete("/:id" , usuarioController.deleteOne)
module.exports=ruta