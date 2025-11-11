import React, { useState } from 'react';
import { searchProduct } from '../services/api';

const EditarProduto = ({ onUpdate, onClose }) => {
  const [barcode, setBarcode] = useState('');
  const [produto, setProduto] = useState(null);
  const [nome, setNome] = useState('');
  const [descricao, setDescricao] = useState('');
  const [imagem, setImagem] = useState('');

  const handleBuscar = async () => {
    if (!barcode) return alert('Digite o código de barras');
    try {
      const p = await searchProduct(barcode);
      setProduto(p);
      setNome(p.nome || p.name || '');
      setDescricao(p.descricao || p.description || '');
      setImagem(p.imagem || p.image || '');
    } catch (err) {
      console.error(err);
      alert('Erro ao buscar produto');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!barcode) return alert('Código de Barras obrigatório');
    try {
      const updated = await onUpdate(barcode, { nome, descricao, imagem });
      alert('Produto atualizado com sucesso');
      if (onClose) onClose();
    } catch (err) {
      console.error(err);
      alert('Erro ao atualizar produto: ' + err.message);
    }
  };

  return (
    <div>
      <h4 className="font-bold mb-2">Editar produto</h4>
      <div className="mb-2">
        <label className="block mb-1">Código de Barras</label>
        <div className="flex gap-2">
          <input value={barcode} onChange={e=>setBarcode(e.target.value)} className="flex-1 p-2 border rounded" />
          <button type="button" onClick={handleBuscar} className="bg-blue-600 text-white px-3 py-2 rounded">Buscar</button>
        </div>
      </div>

      {produto && (
        <form onSubmit={handleSubmit} className="card p-2">
          <label className="block mb-1">Nome</label>
          <input value={nome} onChange={e=>setNome(e.target.value)} className="w-full p-2 mb-2 border rounded" />

          <label className="block mb-1">Descrição</label>
          <textarea value={descricao} onChange={e=>setDescricao(e.target.value)} className="w-full p-2 mb-2 border rounded" />

          <label className="block mb-1">Imagem (URL)</label>
          <input value={imagem} onChange={e=>setImagem(e.target.value)} className="w-full p-2 mb-2 border rounded" />

          <div className="flex gap-2">
            <button type="submit" className="bg-green-600 text-white px-3 py-2 rounded">Salvar alterações</button>
            <button type="button" onClick={onClose} className="bg-gray-200 px-3 py-2 rounded">Cancelar</button>
          </div>
        </form>
      )}
    </div>
  );
};

export default EditarProduto;
