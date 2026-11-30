import {produtosModel} from "../models/produtosModel.js";

export const cadastroProdutos = async (req, res) => {
    const {nome, quantidade} = req.body
    const imagem = req.file ? req.file.filename : null

    if (!nome || !quantidade || !imagem) {
        return res.status(400).json({ message: "Os campos acima são obrigatórios!" })
    }

    try {
        const novoProduto = {
            nome,
            quantidade,
            imagem
        }

        await produtosModel.create(novoProduto)

        res.status(201).json({ message: "Produto cadastrado com sucesso! ", novoProduto})
    } catch (error) {
        console.log(error)
        res.status(500).json({ message: "Erro interno no servidor" })
    }
}