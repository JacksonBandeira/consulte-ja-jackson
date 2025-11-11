import React, { useState } from 'react';

const CadastrarProduto = ({ onAdd, onClose }) => {
  const [barcode, setBarcode] = useState('');
  const [nome, setNome] = useState('');
  const [descricao, setDescricao] = useState('');
  const [imagem, setImagem] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!barcode) {
      alert('Código de Barras é obrigatório');
      return;
    }
    try {
      const produto = await onAdd({ barcode, nome, descricao, imagem });
      alert('Produto cadastrado com sucesso');
      // limpar campos
      setBarcode(''); setNome(''); setDescricao(''); setImagem('');
      if (onClose) onClose();
    } catch (err) {
      console.error(err);
      alert('Erro ao cadastrar produto: ' + err.message);
    }
  };

  return (
    <form className="card p-4" onSubmit={handleSubmit}>
      <h4 className="font-bold mb-4">Cadastrar novo produto</h4>

      <div className="form-grid">
        <div className="form-field">
          <label className="block mb-1">Código de Barras</label>
          <input value={barcode} onChange={e=>setBarcode(e.target.value)} className="w-full p-2 mb-2 border rounded" />
        </div>

        <div className="form-field">
          <label className="block mb-1">Nome</label>
          <input value={nome} onChange={e=>setNome(e.target.value)} className="w-full p-2 mb-2 border rounded" />
        </div>

        <div className="form-field form-full">
          <label className="block mb-1">Descrição</label>
          <textarea value={descricao} onChange={e=>setDescricao(e.target.value)} className="w-full p-2 mb-2 border rounded" rows={4} />
        </div>

        <div className="form-field">
          <label className="block mb-1">Imagem (URL)</label>
          <input value={imagem} onChange={e=>setImagem(e.target.value)} className="w-full p-2 mb-2 border rounded" />
        </div>

        <div className="form-field preview-box">
          <label className="block mb-1">Pré-visualização</label>
          {imagem ? (
            // eslint-disable-next-line jsx-a11y/img-redundant-alt
            <img src={imagem} alt={`Imagem do produto`} className="preview-img" onError={(e)=>{e.target.src='https://via.placeholder.com/200?text=Sem+Imagem'}} />
          ) : (
            <div className="preview-placeholder">Nenhuma imagem</div>
          )}
        </div>
      </div>

      <div className="form-actions mt-3 text-right">
        <button type="submit" className="bg-green-600 text-white px-4 py-2 rounded mr-2">Salvar</button>
        <button type="button" onClick={onClose} className="bg-gray-200 px-4 py-2 rounded">Cancelar</button>
      </div>
    </form>
  );
};

export default CadastrarProduto;
