const express = require("express")
const mongoose = require("mongoose")
const app = express()
const bodyParser = require("body-parser")
const rutaCoches = require("./routes/coche.routes")
const rutaUsuarios = require("./routes/usuario.routes")
const rutaVentas = require("./routes/venta.routes")

//Middleware
app.use(express.json())
app.use(bodyParser.urlencoded({extended:true}))
app.use("/api/coches", rutaCoches)
app.use("/api/usuarios", rutaUsuarios)
app.use("/api/ventas" , rutaVentas)

app.get("/", (req,res) => {
    res.status(200).send("OK")
})

//aqui cadena conexion atlas en lugar de 27017
mongoose.connect("mongodb://127.0.0.1:27017/bbdd-coches-2526")
.then(() =>console.log("Mongodb conectado"))
.catch(() => console.log("mongodb NOO conectado"))

//servidor
app.listen(3000, () => console.log("Node arrancado por el puerto 3000"))

