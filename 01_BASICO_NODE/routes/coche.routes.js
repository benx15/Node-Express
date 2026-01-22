const express = require("express")

const ruta = express.Router()

let coches = [
    {_id: 0, marca: "Renoult", modelo:"R4", año:1968},
    {_id: 1, marca: "Renoult", modelo:"R5", año:1972},
    {_id: 2, marca: "Seat", modelo:"600-0", año:1968},
    {_id: 3, marca: "Seat", modelo:"500-0", año:1971}
]
ruta.get("/" , (req,res) => {
    res.status(200).send(coches)
})

ruta.get("/marca/:marca" , (req,res) => {
    let cochesBusqueda = coches.filter(coche => coche.marca === req.params.marca)
    res.status(200).send(cochesBusqueda)
})

ruta.get("/:id" , (req,res) => {
    let coche = coches.find(coche => coche._id == req.params.id)
    if(!coche){
        res.status(400).send("Coche NOOO existe")
    }else{
        res.status(200).send(coche)
    }
})

module.exports=ruta