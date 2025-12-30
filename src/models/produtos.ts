import mongoose from "mongoose";

const produtos = new mongoose.Schema({
  codigo: {
    type: String,
    required: true,
    unique: true
  },
  nome: { //substituir nome por titulo
    type: String,
    required: true
  },
  descricao: {
    type: String
  },
  preco: {
    type: Number,
    required: true
  },
  categoria: {
    type: String,
    required: true
  },
  imagem: {
    type: Buffer,
    require: true
  }
}, { collection: "Produtos" });

export const Produtos = mongoose.model("Produtos", produtos);