export const efetuarLogin = (req, res) => {
    const {email, senha} = req.body
    if (!email || !senha) {
        return res.status(400).json({ message: "Os campos acima são obrigatórios!" })
    }

    try {
        if (email !== "admin@email.com" || senha !== "adm123@") {
            return res.status(400).json({ message: "Credências inválidas!" })
        }

        res.status(200).json({ message: "Login realizado com sucesso!" })
    } catch (error) {
        console.log(error)
        res.status(500).json({ message: "Erro interno no servidor" })
    }
}