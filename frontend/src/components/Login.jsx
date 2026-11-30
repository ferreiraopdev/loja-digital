import "./cssComponents/login.scss"

const Login = () => {
    return (
        <main className="caixa-login">
            <div className='caixa-imagem'>
                <h1>JarviStore</h1>
                <div className="caixa-anuncio">
                    <p className="contraste-fundo" style={{padding: '0.5rem 1rem', fontWeight: '700', borderRadius: '12px', fontSize: '0.7rem'}}>PROGRAMAÇÃO PARA VIVEM BEM</p>
                    <h1 style={{fontWeight: '100', lineHeight: '5rem', letterSpacing: '0.1rem'}}>O essencial transforma o seu código.</h1>
                    <p>Peças com propósito. Uma gestão mais simples</p>
                </div>
            </div>
            <div className='caixa-formulario'>
                <button style={{background: 'none', border: 'none', color: 'var(--fontcolor)'}}>← Voltar para loja</button>
                <div className="caixa-adm">
                    <p style={{fontSize: '0.9rem'}}>ÁREA ADMINISTRATIVA</p>
                    <div style={{marginBottom: '1rem'}}>
                        <h1 style={{lineHeight: '4rem'}}>Bem-vindo de volta.</h1>
                        <p>Acesse sua conta para cuidar de cada detalhe da loja</p>
                    </div>
                    <div className="caixa-input">
                        <p>E-mail</p>
                        <input type="text" placeholder='Digite seu e-mail aqui' />
                    </div>
                    <div className="caixa-input">
                        <p>Senha</p>
                        <input type="password" placeholder='Digte sua senha aqui' />
                    </div>
                    <button style={{marginTop: '1rem'}}>Entrar no painel</button>
                </div>
                <p style={{ margin: '0 auto' }}>acesso restrito a administradores autorizados</p>
            </div>
        </ main>
    )
}

export default Login