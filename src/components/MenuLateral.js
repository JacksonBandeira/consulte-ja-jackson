import React, { useState } from 'react';
import CadastrarProduto from './CadastrarProduto';
import EditarProduto from './EditarProduto';

const MenuLateral = ({ onAddProduct, onUpdateProduct }) => {
  const [open, setOpen] = useState(false);
  const [mode, setMode] = useState('');

  const abrir = (m) => { setMode(m); setOpen(true); };
  const fechar = () => { setOpen(false); setMode(''); };

  return (
    <div>
      <div className="menu-lateral">
        <button onClick={() => abrir('cadastrar')} className="menu-btn">Cadastrar novo produto</button>
        <button onClick={() => abrir('editar')} className="menu-btn">Editar produto</button>
      </div>

      {open && (
        <div className="menu-modal">
          <div className="menu-modal-content">
            <button className="menu-close" onClick={fechar}>×</button>
            {mode === 'cadastrar' && (
              <CadastrarProduto onAdd={onAddProduct} onClose={fechar} />
            )}
            {mode === 'editar' && (
              <EditarProduto onUpdate={onUpdateProduct} onClose={fechar} />
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default MenuLateral;
