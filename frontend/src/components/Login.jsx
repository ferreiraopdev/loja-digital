import { useState } from "react"
import "./cssComponents/login.scss"
import { URL } from "../utils/url.js";
import { useNavigate } from "react-router-dom"

const Login = () => {
    const [email, setEmail] = useState("");
    const [senha, setSenha] = useState("");
    const [error, setError] = useState("");

    const navigate = useNavigate()

    const handleSubmit = async (e) => {
        e.preventDefault()

        try {
            const res = await fetch(`${URL}/login`, {
                headers: {
                    "Content-Type": "application/json"
                },
                method: "POST",
                body: JSON.stringify({
                    email,
                    senha
                })
            })

            if (!res.ok) {
                const date = await res.json()
                setError(date.message)
                throw new Error(`${res.status} Error`)
            }

            navigate("/")
        } catch (error) {
            console.log(error)
        }
    }
    return (
        <main className="caixa-login">
            <div className='caixa-imagem'>
                <h1>JarviStore</h1>
                <div className="caixa-anuncio">
                    <p style={{background: 'var(--bgcolor)', color: 'var(--fontcolor)', padding: '0.5rem 1rem', fontWeight: '700', borderRadius: '12px', fontSize: '0.7rem'}}>PROGRAMAÇÃO PARA VIVEM BEM</p>
                    <h1 style={{fontWeight: '100', lineHeight: '5rem', letterSpacing: '0.1rem'}}>O essencial transforma o seu código.</h1>
                    <p>Peças com propósito. Uma gestão mais simples</p>
                </div>
            </div>
            <form onSubmit={(e) => handleSubmit(e)} className='caixa-formulario'>
                <button style={{background: 'none', border: 'none', color: 'var(--fontcolor)'}}>← Voltar para loja</button>
                <div className="caixa-adm">
                    <p style={{fontSize: '0.9rem'}}>ÁREA ADMINISTRATIVA</p>
                    <div style={{marginBottom: '1rem'}}>
                        <h1 style={{lineHeight: '4rem'}}>Bem-vindo de volta.</h1>
                        <p>Acesse sua conta para cuidar de cada detalhe da loja</p>
                    </div>
                    <div className="caixa-input">
                        <p>E-mail</p>
                        <input type="text" onChange={(e) => setEmail(e.target.value)} placeholder='Digite seu e-mail aqui' />
                    </div>
                    <div className="caixa-input">
                        <p>Senha</p>
                        <input type="password" onChange={(e) => setSenha(e.target.value)} placeholder='Digte sua senha aqui' />
                    </div>
                    <button type="submit" style={{marginTop: '1rem'}}>Entrar no painel</button>
                    <p style={{textAlign: 'center', textDecoration: 'underline'}}>{error}</p>
                </div>
                <p style={{ margin: '0 auto' }}>acesso restrito a administradores autorizados</p>
            </form>
        </ main>
    )
}

export default Login