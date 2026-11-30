import express from 'express';
import cors from 'cors';

import { produtosModel } from './src/models/produtosModel.js';

import login from "./src/routes/loginRoute.js";
import produtos from "./src/routes/produtosRoute.js";

const app = express()

app.use(express.json())
app.use(cors({
    origin: "*",
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
    credentials: true
}))

app.use("/login", login)
app.use("/cadastro", produtos)


app.use((req, res) => {
    res.status(404).json({message: "Not found"})
})

export default app