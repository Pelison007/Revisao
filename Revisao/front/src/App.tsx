import React from 'react';
import ListarLivros from './Componentes/Livro/ListarLivros';
import { BrowserRouter, Link, Route, Routes } from 'react-router-dom';
import CadastrarLivro from './Componentes/Livro/CadastrarLivro';
import AlterarLivro from './Componentes/Livro/AlterarLivro';

function App() {
  return (
    <BrowserRouter>
      <div className="App">
          <nav>
              <ul>
                  <li>
                      <Link to="/">Lista de Produtos</Link>
                  </li>
                  <li>
                      <Link to="/livro/cadastrar">Cadastro de Produto</Link>
                  </li>
              </ul>
          </nav>
          <Routes>
              <Route path="/" element={<ListarLivros />} />
              <Route path="/livro/cadastrar" element={<CadastrarLivro />} />
              <Route path="/livro/alterar/:id" element={<AlterarLivro />} />
          </Routes>
      </div>
    </BrowserRouter>        
  );
}

export default App;
