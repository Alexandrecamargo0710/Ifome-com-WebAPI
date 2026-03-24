import React, { useEffect, useState } from 'react';
import api from '../services/api';

export default function ListaProdutos() {
  const [produtos, setProdutos] = useState([]);
  const [nome, setNome] = useState("");
  const [preco, setPreco] = useState("");
  const [descricao, setDescricao] = useState("");
  const [img, setImg] = useState("");

  const carregarProdutos = () => {
    api.get('/produtos')
      .then(res => setProdutos(res.data))
      .catch(err => console.error("Erro ao carregar:", err));
  };

  useEffect(() => { 
    carregarProdutos(); 
  }, []);

  const salvarProduto = async () => {
    if (!nome || !preco) return alert("Preencha nome e preço!");

    const novoItem = { 
      nome, 
      preco: parseFloat(preco), 
      descricao,
      img 
    };

    try {
      await api.post('/produtos', novoItem);
      setNome(""); 
      setPreco(""); 
      setDescricao("");
      setImg(""); 
      carregarProdutos();
    } catch (err) { 
      console.error("Erro ao salvar:", err); 
    }
  };

  const excluirProduto = async (id) => {
    if (window.confirm("Deseja realmente excluir este item?")) {
      try {
        await api.delete(`/produtos/${id}`);
        carregarProdutos();
      } catch (err) {
        console.error("Erro ao excluir:", err);
      }
    }
  };

  return (
    <div style={{ padding: '40px 20px', color: 'white', backgroundColor: '#0d1117', minHeight: '100vh', fontFamily: 'sans-serif' }}>
      <h2 style={{ textAlign: 'center', marginBottom: '30px' }}>Gerenciar Cardápio</h2>
      
      <div style={formContainer}>
        <input style={inputStyle} placeholder="Nome do produto" value={nome} onChange={e => setNome(e.target.value)} />
        <input style={inputStyle} placeholder="Preço" type="number" value={preco} onChange={e => setPreco(e.target.value)} />
        <input style={inputStyle} placeholder="URL da Imagem (ex: burger.jpg)" value={img} onChange={e => setImg(e.target.value)} />
        <textarea style={{ ...inputStyle, height: '80px', resize: 'none' }} placeholder="Descrição do item..." value={descricao} onChange={e => setDescricao(e.target.value)} />
        
        <button onClick={salvarProduto} style={btnSalvarStyle}>
          SALVAR NO CARDÁPIO
        </button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '20px' }}>
        {produtos.map(p => (
          <div key={p.id} style={cardStyle}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <h4 style={{ margin: 0, fontSize: '1.3rem', color: '#00ff88' }}>{p.nome}</h4>
              <span style={{ fontWeight: 'bold', color: '#fff' }}>R$ {Number(p.preco).toFixed(2)}</span>
            </div>
            
            <p style={{ color: '#8b949e', margin: '15px 0', fontSize: '0.95rem', flexGrow: 1 }}>
              {p.descricao || "Sem descrição informada."}
            </p>
            
            <div style={{ textAlign: 'right' }}>
              <button onClick={() => excluirProduto(p.id)} style={btnExcluir}>
                Remover Item
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

const formContainer = { display: 'flex', flexDirection: 'column', gap: '15px', maxWidth: '450px', margin: '0 auto 50px auto', background: '#161b22', padding: '30px', borderRadius: '12px', border: '1px solid #30363d' };
const inputStyle = { padding: '12px', borderRadius: '6px', border: '1px solid #30363d', backgroundColor: '#0d1117', color: 'white', outline: 'none' };
const btnSalvarStyle = { backgroundColor: '#00ff88', color: '#000', fontWeight: 'bold', padding: '12px', cursor: 'pointer', border: 'none', borderRadius: '6px', transition: '0.2s' };
const cardStyle = { background: '#161b22', border: '1px solid #30363d', padding: '20px', borderRadius: '12px', display: 'flex', flexDirection: 'column', minHeight: '160px' };
const btnExcluir = { background: 'none', border: 'none', color: '#f85149', cursor: 'pointer', fontWeight: '600', fontSize: '0.85rem', padding: '5px' };