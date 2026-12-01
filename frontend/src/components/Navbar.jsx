import { Link } from "react-router-dom"
import "./cssComponents/navbar.scss"

const Navbar = () => {
    return (
        <nav className="nav-loja">
            <div className="logo-abas">
                <h1>buyCode</h1>
                <div className="abas">
                    <Link>Loja</Link>
                    <Link>Nossa essência</Link>
                    <Link>Contato</Link>
                </div>
            </div>
            <div className="adm-carrinho">
                <Link>Área administrativa</Link>
                <button>Carrinho</button>
            </div>
        </nav>
    )
}

export default Navbar