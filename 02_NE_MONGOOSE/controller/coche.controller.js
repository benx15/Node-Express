const express = require("express")
const mongoose = require("mongoose")
const ruta = express.Router()
const cdao = require("../model/coche.models")
const coches = require("../bbdd/coche.bbdd")

// carga inicial bbdd todas las fun async

//service se traga el try catch

const insertOne= async (req,res) => { 
    try{
        const coche = req.body;
        const cocheNuevo= new cdao(coche);
        const result = await cocheNuevo.save();
        return res.status(201).send(result)
    }catch(err){
        console.error("Error en insertOne de coche" , err)
        return res.status(500).json({mensaje: "Error interno"})
    }

}

const findByGreaterThan= async (req,res) => {
    result = await cdao.find({marca: {$gt: req.params.precio}});
    return res.status(200).send(result)
}

const findAll = async (req,res) => {
    result = await cdao.find();
    return res.status(200).send(result)
}

const findByMarca = async (req,res) => {
    result = await cdao.find({marca: req.params.marca});
    return res.status(200).send(result)
}

const cargaInicial = async (req, res) => {
    cdao.insertMany(coches)
    return res.status(201).send("Carga finalizada")
}

const findById = async (req,res) => {
   try {
    result = await cdao.findById(req.params.id);
   }catch{
    return res.status(404).send("NO existe id")
   }
   return res.status(200).send(result)
}

//en un principio te devuleve el antiguo
// hay una manera de comprobar el id mogoose
const updateOne = async (req,res) => {
    try{
        const coche = req.body;
        const cocheActualizado = await cdao.findByIdAndUpdate(req.params.id, coche, {new: true, runValidators: true})
        if(!cocheActualizado){
            return res.status(404).send("Coche no existe")
        }
        return res.status(200).send(cocheActualizado)

    }catch(err){
        console.error("Error en updateOne de coche" , err)
        return res.status(500).json({mensaje: "Error interno"})
    }
}

const deleteOne = async (req,res) => {
    try{
        if(!mogoose.Types.ObjectId.isValid(req.params.id))
            return res.status(400).send("Id invalido")
        const cocheEliminado = await cdao.findByIdAndDelete(req.params.id)
        if(!cocheEliminado){
            return res.status(404).send("Coche no existe")
        }
        return res.status(200).send("Eliminado correctamente")

    }catch(err){
        console.error("Error en deleteOne de coche" , err)
        return res.status(500).json({mensaje: "Error interno"})
    }
}
// run validators para el validar
module.exports= {cargaInicial , findAll, findByMarca, findByGreaterThan , findById, insertOne, updateOne , deleteOne}