import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Inicio.css';
<link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@400;700&display=swap" rel="stylesheet"></link>

function Inicio() {
    const navigate = useNavigate();
    const [currentSlide, setCurrentSlide] = useState(0);
    const slides = ["loja 1.jpg", "loja 2.jpg", "loja 3.jpg", "loja 4.jpg"];

    const nextSlider = () => {
        setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
    };

    const prevSlider = () => {
        setCurrentSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
    };

    return (
        <div className="inicio-container">
            <h2 style={{ textAlign: 'center' }}>Quem somos?</h2>
            <p>Somos uma empresa com atendimento rápido e eficaz, possuimos o necessário para entregar a melhor experiência ao cliente!</p>
            <p>Com mais de 15 anos no mercado, o iFome está pronta para oferecer os melhores pratos, bebidas, encomendas e delivery para você!</p>
            <hr />
            
            <div className="demonstracao-imgs">
                <img src={"hamburguer.jpg"} alt="demonstração" width="507" />
                <img src={"pizza.jpg"} alt="demonstração" width="500" style={{ marginLeft: '200px' }} />
            </div>
            
            <p style={{ textAlign: 'center' }}>Essas e mais delícias você só encontra aqui! Venha e aproveite as nossas ofertas.</p>
            <hr />

            <h2 style={{ textAlign: 'center', marginTop: '50px' }}>Nossas lojas</h2>
            <div className="container-slider">
                <button id="prev-button" onClick={prevSlider}>
                    <img src={"/arrowwhite.png"} alt="Voltar" />
                </button>
                
                <div className="container-images">
                    {slides.map((imgNome, index) => (
                        <img 
                            key={index}
                            src={`${imgNome}`}
                            alt={`Loja ${index + 1}`} 
                            className={`slider ${index === currentSlide ? 'on' : ''}`} 
                        />
                    ))}
                </div>

                <button id="next-button" onClick={nextSlider}>
                    <img src={"/arrowwhite.png"} alt="Próximo" />
                </button>
            </div>

            <h2>Eai, gostou? Não perca tempo e faça já seu pedido!</h2>
            <div className="gostou">
                <button id="btnPedido" onClick={() => navigate('/cardapio')}>
                    Fazer pedido
                </button>
            </div>
            <hr />

            <footer>
                <h2 style={{ paddingTop: '5%' }}>CONTATO</h2>
                <p>Número contato/WhatsApp: (41) 99980-9061</p>
                <p>Email: alexandrecamargo@employer.com.br</p>
                <hr style={{ paddingTop: '3%' }} />
                <p style={{ paddingTop: '3%' }}>© todos os direitos desta empresa estão devidamente reservados pelo Alexandre.</p>
                <hr style={{ paddingTop: '3%' }} />
            </footer>
        </div>
    );
}

export default Inicio;