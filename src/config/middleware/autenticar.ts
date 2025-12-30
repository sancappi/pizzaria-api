import {Request, Response, NextFunction} from "express";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";

dotenv.config();

declare global {
    namespace Express {
        interface Request {
            user?: {
                id: string;
                perfil: string;
            }
        }
    }
}

export const s = process.env.JWT_SECRET as string;

export const aut = async(req: Request, res: Response, 
    next: NextFunction): Promise<void> => {
        const token = req.cookies.token;

        if (!token) {
            res.status(401).json({message: "Acesso negado."});
            return;
        }

        try {
            const dados = jwt.verify(token, s) as {
                id:string,
                perfil: string
            }
            req.user = dados;
            next();
        } catch(e) {
            console.error(e);
            res.status(401).json({message: "Token inválido."});
        };
};