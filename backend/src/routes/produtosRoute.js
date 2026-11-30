import { Router } from "express";
import { cadastroProdutos } from "../controllers/pordutosController.js";

const router = Router()

router.post("", cadastroProdutos)

export default router;