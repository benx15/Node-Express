const mongoose = require("mongoose")

//es como el arroba entity
const cocheSchema = new mongoose.Schema({
    marca: {
        type: String,
        required: true
    },
    modelo: {
        type: String,
        required: true
    },
    precio: Number,
    anio: {
        type: Number,
        required: true,
        min:2000
    },
    isVendido:{
        type: Boolean,
        default: false
    },
    extras: {
       type: [String]
    }
},
{
    versionKey:false,
    timestamps:true
})

const Coche = mongoose.model("coche" , cocheSchema) //coche referencia modelo luego lo pone en plural coche asociado a cocheSchema 

module.exports = Coche

// si aparece select false no viene 
