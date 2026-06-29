import React, { useState } from 'react';
import dadosLivros from './data/livros.json';

function App() {
  const [busca, setBusca] = useState('');
  const [favoritos, setFavoritos] = useState([]);
  const [filtroCategoria, setFiltroCategoria] = useState('todos');

  const alternarFavorito = (id) => {
    if (favoritos.includes(id)) {
      setFavoritos(favoritos.filter(idFav => idFav !== id));
    } else {
      setFavoritos([...favoritos, id]);
    }
  };

  const livrosFiltrados = dadosLivros.filter((livro) => {
    const edwardLendoMente = 
      livro.titulo.toLowerCase().includes(busca.toLowerCase()) ||
      livro.genero.toLowerCase().includes(busca.toLowerCase());

    if (!edwardLendoMente) return false;

    if (filtroCategoria === 'favoritos') {
      return favoritos.includes(livro.id);
    }
    if (filtroCategoria === 'principal') {
      return livro.id >= 1 && livro.id <= 4;
    }
    if (filtroCategoria === 'spinoffs') {
      return livro.id > 4;
    }

    return true;
  });

  return (
    <div className="container-app">
      <header className="cabecalho-app">
        <div className="area-logo">
          <h1>The Twilight Saga</h1>
        </div>
        <p className="subtitulo">Biblioteca Digital • Todos os Livros da Saga</p>
        
        <div className="container-busca">
          <input
            type="text"
            placeholder="Procurar livro ou segredo dos Cullen..."
            value={busca}
            onChange={(e) => setBusca(e.target.value)}
            className="input-busca"
          />
        </div>

        <div className="botoes-filtro">
          <button 
            className={`btn-filtro ${filtroCategoria === 'todos' ? 'brilhando-no-sol' : ''}`}
            onClick={() => setFiltroCategoria('todos')}
          >
            Todos
          </button>
          <button 
            className={`btn-filtro ${filtroCategoria === 'principal' ? 'brilhando-no-sol' : ''}`}
            onClick={() => setFiltroCategoria('principal')}
          >
            Saga Principal
          </button>
          <button 
            className={`btn-filtro ${filtroCategoria === 'spinoffs' ? 'brilhando-no-sol' : ''}`}
            onClick={() => setFiltroCategoria('spinoffs')}
          >
            Spin-offs & Guias
          </button>
          <button 
            className={`btn-filtro ${filtroCategoria === 'favoritos' ? 'brilhando-no-sol' : ''}`}
            onClick={() => setFiltroCategoria('favoritos')}
          >
            Favoritos ♥ ({favoritos.length})
          </button>
        </div>
      </header>

      <main className="grade-catalogo">
        {livrosFiltrados.length > 0 ? (
          livrosFiltrados.map((livro) => {
            const ehFavorito = favoritos.includes(livro.id);
            return (
              <div key={livro.id} className="cartao-livro">
                <button 
                  className={`selo-favorito ${ehFavorito ? 'sangue-bom' : ''}`}
                  onClick={() => alternarFavorito(livro.id)}
                  title={ehFavorito ? "Remover dos favoritos" : "Adicionar aos favoritos"}
                >
                  {ehFavorito ? '❤️' : '🤍'}
                </button>

                <div className="embrulho-capa-livro">
                  <img src={livro.capa} alt={`Capa de ${livro.titulo}`} className="capa-livro" />
                </div>
                <div className="info-livro">
                  <span className="genero-livro">{livro.genero}</span>
                  <h2 className="titulo-livro">{livro.titulo}</h2>
                  <div className="detalhes-livro">
                    <p><strong>Autor:</strong> {livro.autor}</p>
                    <p><strong>Publicação:</strong> {livro.ano}</p>
                  </div>
                  <button className="botao-ler" onClick={() => alert(`Abrindo o leitor para: ${livro.titulo}...`)}>
                    Ler Agora
                  </button>
                </div>
              </div>
            );
          })
        ) : (
          <p className="sem-resultados">Os Volturis sumiram com este livro da biblioteca...</p>
        )}
      </main>

      <footer className="rodape-app">
        <p>"E assim o leão se apaixonou pelo cordeiro..."</p>
        <p>Feito Por: Vitoria Carlosso</p>
      </footer>
    </div>
  );
}

export default App;