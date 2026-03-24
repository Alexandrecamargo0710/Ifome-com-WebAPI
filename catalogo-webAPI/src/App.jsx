import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Inicio from './pages/Inicio/inicio';
import Cardapio from './pages/cardapio/Cardapio';
import Carrinho from './pages/Carrinho/Carrinho';
import Header from './components/Header';
import ListaProdutos from './components/ListaProdutos';

function App() {
  return (
    <Router>
      <Header />
      <div className="App">
        <Routes>
          <Route path="/" element={<Inicio />} />
          <Route path="/cardapio" element={<Cardapio />} />
          <Route path="/carrinho" element={<Carrinho />} />
          <Route path="/admin/produtos" element={<ListaProdutos />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;