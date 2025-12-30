import { Router } from "express";
import { aut } from "../config/middleware/autenticar.js";
import auth from "../controllers/entrar.js";
import cliente from "../controllers/cliente.js";
import produto from "../controllers/produto.js";
import multer from "multer";

const router = Router();
const storage = multer.memoryStorage();
const up = multer({storage});

router.post("/entrar", auth.entrar);
router.get("/sair", aut,  auth.sair);
router.post("/cadastrar", cliente.cadastrar);
router.delete("/deletar", aut, cliente.deletar);
router.post("/atualizarDados", aut, cliente.atualizarDados);

router.post("/adicionar", up.single("imagem"), produto.adicionar);
router.get("/buscar/:codigo", produto.buscar);

router.get("/listar/:categoria", produto.listar);
router.post("/listarDados", produto.listarDados);
router.delete("/excluir/:codigo", aut, produto.excluir);
router.post("/atualizar", aut, produto.atualizar);

export default router;