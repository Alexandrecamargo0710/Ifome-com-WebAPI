import React, { useEffect, useState } from 'react'; 
import { Link } from 'react-router-dom';
import api from "../../services/api";
import './Cardapio.css';

function Cardapio() {
    const produtosFixos = [
        { id: 1, nome: "Burger Bacon", preco: 32.90, desc: "Blend bovino 180g, queijo cheddar, bacon crocante e molho especial.", img: "hamburguer.jpg" },
        { id: 2, nome: "Pizza tradicional", preco: 45.90, desc: "Calabresa, Frango, Mussarela, 4 queijos, etc.", img: "pizza.jpg" },
        { id: 3, nome: "Combo Especial", preco: 24.99, desc: "Acompanha batata frita média (300g) e refrigerante geladinho.", img: "batata-e-refri.jpg" },
        { id: 4, nome: "MilkShake", preco: 17.50, desc: "Chocolate, Morango, Baunilha e Misto", img: "milkshake.jpg" },
        { id: 5, nome: "Coca-cola", preco: 10.99, desc: "Coca-cola de 2L", img: "coca-cola-2l.jpg" },
        { id: 6, nome: "Combo de molhos", preco: 5.90, desc: "Ketchup, Mostarda, Maionese e Alho", img: "molhos.jpg" },
        { id: 7, nome: "Batata Frita", preco: 19.99, desc: "500g de batata frita", img: "batata-frita.jpg" },
        { id: 8, nome: "Cerveja", preco: 4.49, desc: "lata (300ml)", img: "cerveja.jpg" },
        { id: 9, nome: "Hot Dog gourmet", preco: 19.99, desc: "Salsicha caseira, farofa, purê e molho especial", img: "hot-dog.jpg" },
        { id: 10, nome: "Onion Rings", preco: 20.00, desc: "500g de anéis de cebola", img: "onion-rings.jpg" },
        { id: 11, nome: "Chá gelado", preco: 4.89, desc: "Chá matte gelado (300ml)", img: "cha-gelado.png" },
        { id: 12, nome: "Petit Gateau", preco: 15.00, desc: "Sabor Chocolate", img: "petit-gateau.jpg" },
    ];

    const [produtosBD, setProdutosBD] = useState([]);

    useEffect(() => {
        api.get('/produtos')
            .then(res => setProdutosBD(res.data))
            .catch(err => console.error("Erro ao carregar itens do banco:", err));
    }, []);

    const cardapioCompleto = [...produtosFixos, ...produtosBD];

    const adicionarAoCarrinho = (produto) => {
        let carrinho = JSON.parse(localStorage.getItem("carrinho")) || [];
        const index = carrinho.findIndex(item => item.nome === produto.nome);

        if (index !== -1) {
            carrinho[index].quantidade += 1;
        } else {
            carrinho.push({ ...produto, desc: produto.desc || produto.descricao, quantidade: 1 });
        }

        localStorage.setItem("carrinho", JSON.stringify(carrinho));
        alert(`${produto.nome} adicionado!`);
    };

    return (
        <main>
            <h2 style={{ textAlign: 'center', marginTop: '30px' }}>Nosso Cardápio</h2>
            
            <div className="container-cardapio">
                {cardapioCompleto.map((produto, index) => (
                    <div className="card-produto" key={produto.id || index}>
                        <div className='img-container'>
                            <img 
                                style={{width: '65%', height: '65%', objectFit: 'cover'}} 
                                src={produto.img?.startsWith('http') ? produto.img : `/${produto.img}`} 
                                alt={produto.nome} 
                            />
                        </div>
                        <div className="info">
                            <h3>{produto.nome}</h3>
                            <p>{produto.desc || produto.descricao}</p>
                            <span className="preco">R$ {Number(produto.preco).toFixed(2).replace('.', ',')}</span>
                            <button 
                                className="btn-add" 
                                onClick={() => adicionarAoCarrinho(produto)}
                            >
                                Adicionar
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            <div style={{ textAlign: 'center', margin: '40px' }}>
                <Link to="/" style={{ color: 'white', textDecoration: 'none' }}>← Voltar para a Home</Link>
            </div>
        </main>
    );
}

export default Cardapio;