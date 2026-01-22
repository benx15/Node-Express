const express = require("express")
const ruta = express.Router()
const cocheController = require("../controller/coche.controller")


ruta.get("/cargaInicial" , cocheController.cargaInicial )
ruta.get("/", cocheController.findAll)
ruta.get("/marca/:marca", cocheController.findByMarca)
ruta.get("/precio/:precio", cocheController.findByGreaterThan)
ruta.get("/id/:id", cocheController.findById)
ruta.post("/", cocheController.insertOne)
ruta.put("/:id", cocheController.updateOne)
ruta.delete("/:id", cocheController.deleteOne)




module.exports=ruta