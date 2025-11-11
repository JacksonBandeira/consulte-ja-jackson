import React from 'react';

const Cabecalho = () => {
  return (
    <header className="bg-primary text-white p-4 text-center">
      <img 
        src="/Assets/consulteja.png" 
        alt="ConsulteJá Logo" 
        className="logo"
        style={{ maxWidth: '500px', height: 'auto', marginBottom: '10px' }}
      />
      <p className="text-sm">Consulta rápida de produtos por código de barras</p>
    </header>
  );
};

export default Cabecalho;