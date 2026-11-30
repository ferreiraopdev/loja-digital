import { Router } from "express";
import { efetuarLogin } from "../controllers/loginController.js";

const router = Router()

router.post("", efetuarLogin)

export default router;