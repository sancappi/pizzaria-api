import { Request, Response } from "express";
import { Usuarios } from "../models/usuarios.js";
import bcrypt from "bcrypt";
//import dadosCliente from "../dados/dadosCliente.js";

const cadastrar = async (req: Request, res: Response): Promise<void> => { //cadastro inicial para permitir acesso ao perfil e cadastro do cartao
  const {nome, email, senha, perfil} = req.body;

  try {
    const emailUsuario = await Usuarios.findOne({email});
    if (emailUsuario) {
      res.status(409).json({message: "E-mail já cadastrado."});
      return;
    }
    const slt = 10;
    const senhaH = await bcrypt.hash(senha, slt);
    const usuario = new Usuarios({
      nome: nome,
      email: email,
      senha: senhaH,
      perfil: perfil
    });
    await usuario.save();
    res.status(204).json({message: "Sucesso!"});
  } catch(e) {
    console.error(e);
    res.status(500).json({message: "Erro interno do servidor."});
  }
};

const deletar = async (req: Request, res: Response): Promise<void> => {
  const id = req.user?.id;
  try {
    const usuario = await Usuarios.findById(id);
    if (!usuario) {
      res.status(401).json({message: "Usuário não cadastrado."});
      return;
    }
    await Usuarios.findByIdAndDelete(id);
  } catch(e) {
    console.error(e);
    res.status(500).json({message: "Erro interno do servidor."});
  }
};

const atualizarDados = async (req: Request, res: Response): Promise<void> => {
  const id = req.user?.id;
  const {nome, email, senha} = req.body;

  if (!nome || !email || !senha) {
    res.status(400).json({message: "Dados incompletos."});
    return;
  }
  try {
    await Usuarios.findByIdAndUpdate(id, {
      nome, email, senha
    });
    res.status(204).json({message: "Sucesso!"});
  } catch(e) {
    console.error(e);
    res.status(500).json({message: "Erro interno do servidor."});
  };
};

const cadastrarCartao = async (req: Request, res: Response): Promise<void> => {

};

const atualizarCartao = async (req: Request, res: Response): Promise<void> => {

};

const excluirCartao = async (req: Request, res: Response): Promise<void> => {

};

export default {
  cadastrar,
  deletar,
  atualizarDados,
  cadastrarCartao,
  atualizarCartao,
  excluirCartao
};