import { Link } from 'react-router-dom';
import './Header.css';
function Header() {
  return (
    <header>
      <div className="cabeçalho">
        <h1>iFome</h1>
        <nav>
          <Link to="/">Início</Link>
          <Link to="/cardapio">Cardápio</Link>
          <Link to="/carrinho">Carrinho</Link>
        </nav>
        <hr />
      </div>
    </header>
  );
}

export default Header;