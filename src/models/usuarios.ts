import mongoose from "mongoose";

const usuarios = new mongoose.Schema({
    nome: {
        type: String,
        required: true
    }, 
    email: {
        type: String,
        required: true,
        unique: true
    },
    senha: {
        type: String,
        required: true
    }, 
    perfil: {
        type: String,
        enum: ["cliente", "gerente"],
        required: true
    }
}, {collection: "Usuarios"});

export const Usuarios = mongoose.model("Usuarios", usuarios);