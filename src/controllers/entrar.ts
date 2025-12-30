import { Request, Response } from "express";
//import bcrypt from "bcrypt"
import jwt from "jsonwebtoken";
import dotenv from "dotenv";
//import { Usuarios } from "../models/usuarios.js";
import {s} from "../config/middleware/autenticar.js";

dotenv.config();

const entrar = async (req: Request, res: Response): Promise<void> => {
    const {email, senha} = req.body;
    try {
        //const usuario = await Usuarios.findOne({ email });
        const usuarios = [
            {
                id: 1,
                email: "gerente@gmail.com",
                senha: "gerente",
                perfil: "gerente"
            },
            {
                id: 2,
                email: "cliente@gmail.com",
                senha: "cliente",
                perfil: "cliente"
            }
        ]

        const usuario = usuarios.find(u => u.email === email);
        console.log("email encontrado", usuario);

        if (!usuario) {
            res.status(404).json({message: "E-mail não encontrado."});
            return;
        }

        //const senhaOk = await bcrypt.compare(senha, usuario.senha);

        if (senha !== usuario.senha) {
            res.status(409).json({ message: "Senha incorreta."});
            return;
        }
        const token = jwt.sign({id: usuario.id, perfil: usuario.perfil}, 
            s, {expiresIn: "1h"});

        res.cookie("token", token, {
            httpOnly: true,
            secure: false,
            sameSite: "strict",
            maxAge: 60 * 60 * 1000
        });

        if(usuario.perfil === "cliente") {
            res.status(200).json({perfil: "cliente"});
        } else if(usuario.perfil === "gerente"){
            console.log("usuario perfil igual a gerente")
            res.status(200).json({perfil:"gerente"});
        } else {
            res.status(404).json({message: "Tipo de perfil inválido."});
        }
    } catch(e) {
        console.error(e);
        res.status(500).json({message: "Erro interno do servidor."})
    }
};

const sair = async (req: Request, res: Response): Promise<void> => {
    try {
        res.clearCookie("token", {
            httpOnly: true,
            secure: false,
            sameSite: "strict"
        });
        res.status(204).json({message: "Sucesso!"})
    } catch(e) {
        console.error(e);
        res.status(500).json({message: "Erro interno do servidor."})
    }
};

export default {
    entrar,
    sair
};