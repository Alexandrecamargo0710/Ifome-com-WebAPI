import { useState, useEffect } from 'react';
import './Carrinho.css';
<link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@400;700&display=swap" rel="stylesheet"></link>

function Carrinho() {
    const [itens, setItens] = useState([]);

    useEffect(() => {
        const dados = JSON.parse(localStorage.getItem("carrinho")) || [];
        setItens(dados);
    }, []);

    const atualizarStorage = (novosItens) => {
        setItens(novosItens);
        localStorage.setItem("carrinho", JSON.stringify(novosItens));
    };

    const alterarQtd = (index, valor) => {
        const novos = [...itens];
        novos[index].quantidade += valor;
        if (novos[index].quantidade <= 0) {
            const filtrados = novos.filter((_, i) => i !== index);
            atualizarStorage(filtrados);
        } else {
            atualizarStorage(novos);
        }
    };

    const total = itens.reduce((acc, i) => acc + (i.preco * i.quantidade), 0);

    const limparCarrinho = () => {
    if (window.confirm("Deseja remover todos os itens do carrinho?")) {
        atualizarStorage([]);
    }
};
    
    return (
        <div className="carrinho">
            <h1>Seu Carrinho</h1>
            {itens.length > 0 && (
    <button className='btn-limpar'
        onClick={limparCarrinho}>
        Esvaziar Carrinho
    </button>
)}
            <div className="lista-carrinho">
                {itens.map((item, index) => (
                    <div key={index} className="card-item-carrinho">
                        <div>
                            <h3>{item.nome}</h3>
                            <p>R$ {item.preco.toFixed(2).replace('.', ',')}</p>
                        </div>
                        <div className="controles-qtd">
                            <button className='btnMenos' onClick={() => alterarQtd(index, -1)}>-</button>
                            <span style={{padding: '5px'}}>{item.quantidade}</span>
                            <button className='btnMais' onClick={() => alterarQtd(index, 1)}>+</button>
                        </div>
                    </div>
                ))}
            </div>
            <h2>Total: R$ {total.toFixed(2).replace('.', ',')}</h2>
        </div>
    );
}

export default Carrinho;