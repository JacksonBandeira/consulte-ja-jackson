import React, { useState } from 'react';
import './App.css';
import Cabecalho from './components/Cabecalho';
import BarraPesquisa from './components/BarraPesquisa';
import ExibicaoProduto from './components/ExibicaoProduto';
import Historico from './components/Historico';
import MenuLateral from './components/MenuLateral';
import { searchProduct, addProduct, updateProduct } from './services/api';

function App() {
  const [produto, setProduto] = useState(null);
  const [historicoPesquisa, setHistoricoPesquisa] = useState(() => {
    const saved = localStorage.getItem('historicoPesquisa');
    return saved ? JSON.parse(saved) : [];
  });

  const handleSearch = async (barcode) => {
    try {
      const produtoEncontrado = await searchProduct(barcode);

      setProduto(produtoEncontrado);

      // Adicionar ao histórico
      const novoHistorico = [
        { barcode, produto: produtoEncontrado },
        ...historicoPesquisa.slice(0, 9) // Manter apenas as últimas 10 pesquisas
      ];
      setHistoricoPesquisa(novoHistorico);
      localStorage.setItem('historicoPesquisa', JSON.stringify(novoHistorico));
    } catch (error) {
      console.error('Erro ao buscar produto:', error);
      alert('Erro ao buscar o produto. Tente novamente.');
    }
  };

  const handleAddProduct = async (product) => {
    const added = await addProduct(product);
    // mostrar o produto adicionado
    setProduto(added);
    return added;
  };

  const handleUpdateProduct = async (barcode, updates) => {
    const updated = await updateProduct(barcode, updates);
    setProduto(updated);
    return updated;
  };

  const [mostrarHistorico, setMostrarHistorico] = useState(false);

  const abrirHistorico = () => setMostrarHistorico(true);
  const fecharHistorico = () => setMostrarHistorico(false);

  return (
    <div className="App max-w-4xl mx-auto px-4">
      <Cabecalho />
      <MenuLateral onAddProduct={handleAddProduct} onUpdateProduct={handleUpdateProduct} />
      <main>
        <BarraPesquisa onSearch={handleSearch} />
        <ExibicaoProduto produto={produto} />
        {/* O histórico agora é acessado via botão flutuante */}
      </main>

      {/* Botão flutuante para abrir o histórico */}
      <button
        className="history-toggle"
        onClick={abrirHistorico}
        aria-label="Abrir histórico de consultas"
      >
        Histórico
        {historicoPesquisa && historicoPesquisa.length > 0 && (
          <span className="history-count">{historicoPesquisa.length}</span>
        )}
      </button>

      {/* Drawer / popup do histórico */}
      {mostrarHistorico && (
        <div className="history-drawer" role="dialog" aria-label="Histórico de consultas">
          <div className="history-drawer-header">
            <button className="history-close" onClick={fecharHistorico} aria-label="Fechar">×</button>
          </div>
          <div className="history-drawer-body">
            <Historico
              pesquisas={historicoPesquisa}
              aoSelecionar={(codigo) => {
                handleSearch(codigo);
                fecharHistorico();
              }}
            />
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
