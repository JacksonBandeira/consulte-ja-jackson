import React from 'react';

const ExibicaoProduto = ({ produto }) => {
  if (!produto) {
    return null;
  }

  return (
    <div className="product-display p-4 border rounded shadow-lg">
      {produto.imagem && (
        <div className="product-image mb-4">
          <img 
            src={produto.imagem || produto.image} 
            alt={produto.nome || produto.name} 
            className="max-w-full h-auto mx-auto"
          />
        </div>
      )}
      <div className="product-info">
        <h2 className="text-xl font-bold mb-2">{produto.nome || produto.name}</h2>
        <p className="text-gray-600 mb-2">{produto.descricao || produto.description}</p>
        <p className="text-lg font-bold text-green-600">
          Preço: R$ {(produto.preco || produto.price)?.toFixed(2)}
        </p>
      </div>
    </div>
  );
};

export default ExibicaoProduto;