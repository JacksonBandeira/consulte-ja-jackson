import React, { useState } from 'react';

const BarraPesquisa = ({ onSearch }) => {
  const [barcode, setBarcode] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (barcode.trim()) {
      onSearch(barcode);
      setBarcode('');
    }
  };

  const handleKeyPress = (e) => {
    // Handle barcode scanner input (usually ends with Enter key)
    if (e.key === 'Enter') {
      handleSubmit(e);
    }
  };

  return (
    <div className="search-bar my-4 p-4">
      <form onSubmit={handleSubmit} className="flex gap-2">
        <input
          type="text"
          value={barcode}
          onChange={(e) => setBarcode(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder="Digite ou escaneie o código de barras"
          className="flex-1 p-2 border rounded"
          autoFocus
        />
        <button 
          type="submit" 
          className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
        >
          Buscar
        </button>
      </form>
    </div>
  );
};

export default BarraPesquisa;