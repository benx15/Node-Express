const express = require("express")
const mongoose = require("mongoose")
const ruta = express.Router()
const vdao = require("../model/venta.models")
const cdao = require("../model/coche.models")
const udao = require("../model/usuario.models")
/* const usuario = require("../bbdd/usuario.bddd")*/

class VentaController{
    async registro(req,res){
            try{
               const usuarioVenta = await udao.findById(req.body.idUsuario);
                if(!usuarioVenta)
                    return res.status(404).send("No existe usuario");
               const cocheVenta = await cdao.findById(req.body.idCoche);
                if(!cocheVenta
                )
                    return res.status(404).send("Coche no existe");
                if(cocheVenta.isVendido == true)
                    return res.status(400).send("Este coche esta vendido")

                const ventaNueva= new vdao({
                    usuario: {_id : usuarioVenta._id},
                    coche: {_id: cocheVenta._id},   
                    precio: req.body.precio
                });
                const resultVenta = await ventaNueva.save();
                cocheVenta.isVendido = true;
                const resultCoche= await cocheVenta.save();
                return res.status(201).json({mensaje: "venta registrada" ,resultVenta});
            }catch(err){
                console.error("Error al crear usuario", err);
                return res.status(500).json({mensaje: "Error general, ver consola"})    
            }
        }
}

module.exports = new VentaController();