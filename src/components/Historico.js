import React from 'react';

const Historico = ({ pesquisas, aoSelecionar }) => {
  return (
    <div className="history-container mt-4 p-4 border rounded">
      <h3 className="text-lg font-bold mb-2">Histórico de Consultas</h3>
      <div className="history-list">
        {(!pesquisas || pesquisas.length === 0) && (
          <div className="p-2 text-sm text-gray-600">Nenhuma consulta realizada ainda.</div>
        )}
        {pesquisas && pesquisas.map((pesquisa, index) => (
          <div
            key={index}
            onClick={() => aoSelecionar(pesquisa.barcode)}
            className="history-item p-2 hover:bg-gray-100 cursor-pointer border-b"
          >
            <p className="font-medium">{pesquisa.produto?.nome || pesquisa.produto?.name || 'Produto'}</p>
            <p className="text-sm text-gray-600">Código: {pesquisa.barcode}</p>
            <p className="text-sm text-green-600">
              {typeof (pesquisa.produto?.preco) === 'number' && ("R$ " + (pesquisa.produto.preco).toFixed(2))}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Historico;