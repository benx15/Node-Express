const mongoose = require("mongoose")


// populate info extra esto es referenciado
const ventaSchema = new mongoose.Schema({
    coche:{
        type: mongoose.Schema.Types.ObjectId,
        ref: "coche",
        required: true
    },

    usuario: {
        type:mongoose.Schema.Types.ObjectId,
        ref: "usuario",
        required: true
    },
    precio:Number

},
{
    versionKey:false,
    timestamps:true
})

const Venta = mongoose.model("venta", ventaSchema);

module.exports = Venta;