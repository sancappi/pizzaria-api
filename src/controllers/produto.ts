import { Request, Response } from "express";
import { Produtos } from "../models/produtos.js";

export interface Item {
  id?: number;
  codigo: string;
  nome: string;
  descricao: string;
  preco: number;
  categoria: string;
  imagem: Buffer;
}

const adicionar = async (req: Request, res: Response): Promise<void> => {
  try {
    const { codigo, nome, descricao, preco, categoria } = req.body;
    
    const imagem = req.file?.buffer;

    const novoProduto = new Produtos({ codigo, nome, descricao, preco, categoria, imagem });
    
    await novoProduto.save();

    console.log("Produto salvo com sucesso:", novoProduto);
    res.status(201).json({ message: "Produto adicionado com sucesso." });
  } catch (e) {
    console.error(e);
    res.status(500).json({ message: "Erro ao adicionar produto." });
  }
};

const buscar = async (req: Request, res: Response): Promise<void> => {
  try {
    const codigo = req.params.codigo;
    const produto = await Produtos.findOne({ codigo });
    if (produto) {
      console.log(produto);
      res.status(200).json(produto);
    } else {
      res.status(404).json({ message: "Produto não encontrado." });
    }
  } catch (e) {
    console.error(e);
    res.status(500).json({ message: "Erro ao buscar produto." });
  }
};

const listar = async (req: Request, res: Response): Promise<void> => {
  try {
    const categoria = req.params.categoria;
    const produtos = await Produtos.find({ categoria });

    const produtosAdaptados= produtos.map(p => ({
      ...p,
      imagem: `data:image/jpeg;base64,${
          p.imagem? p.imagem.toString('base64'): null}`,
    }));

    res.status(200).json(produtosAdaptados);
  } catch (e) {
    console.error(e);
    res.status(500).json({ message: "Erro ao listar produtos." });
  }
};

const listarDados = async (req: Request, res: Response): Promise<void> => {
  try {
    const { categoria } = req.body;
    const produtos = await Produtos.find({ categoria });
    const produtosAdaptados= produtos.map(p => ({
      ...p,
      imagem: `data:image/jpeg;base64,${
          p.imagem? p.imagem.toString('base64'): null}`,
    }));
    res.status(200).json(produtosAdaptados);
  } catch (e) {
    console.error(e);
    res.status(500).json({ message: "Erro ao listar dados." });
  }
};

const excluir = async (req: Request, res: Response): Promise<void> => {
  try {
    const codigo = req.params.id;
    const result = await Produtos.findOneAndDelete({ codigo });
    if (result) {
      res.status(204).send();
    } else {
      res.status(404).json({ message: "Produto não encontrado." });
    }
  } catch (e) {
    console.error(e);
    res.status(500).json({ message: "Erro ao excluir produto." });
  }
};

const atualizar = async (req: Request, res: Response): Promise<void> => {
  try {
    const { codigo, nome, descricao, preco, categoria, imagem } = req.body;
    const result = await Produtos.findOneAndUpdate(
      { codigo },
      { nome, descricao, preco, categoria, imagem },
      { new: true }
    );
    if (result) {
      res.status(200).json({ message: "Produto atualizado." });
    } else {
      res.status(404).json({ message: "Produto não encontrado." });
    }
  } catch (e) {
    console.error(e);
    res.status(500).json({ message: "Erro ao atualizar produto." });
  }
};

export default {
  adicionar,
  listar,
  listarDados,
  buscar,
  excluir,
  atualizar
};