// src/pages/AddBookPage.jsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom'; // Para redirecionar após o sucesso
import Header from '../../components/Head'; // Incluindo o header

function AddBookPage() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    titulo: '',
    autor: '',
    paginas: '',
    // Adicione todos os outros campos do seu modelo aqui com valores iniciais vazios
    ano_lancamento: '',
    Pais: '',
    lingua_matris: '',
    duracao_leitura: '',
    editora: '',
    descricao_livro: '',
    novo_livro: false,
  });
  const [error, setError] = useState(null);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);

    try {
      const response = await fetch('http://localhost:4000/livros/add', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData ),
      });

      if (!response.ok) {
        throw new Error('Falha ao criar o livro. Tente novamente.');
      }
      
      // Se a resposta do backend for um redirect, o fetch não segue automaticamente.
      // Então, redirecionamos manualmente no frontend.
      navigate('/livros'); // Redireciona para a lista de livros

    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="bg-neutral-100 min-h-screen">
      <Header />
      <main className="container mx-auto mt-10 px-4">
        <div className="max-w-2xl mx-auto bg-white p-8 rounded-lg shadow-md">
          <h1 className="text-2xl font-bold text-gray-800 mb-6">Adicionar Novo Livro</h1>
          {error && <p className="text-red-500 bg-red-100 p-3 rounded-md mb-4">{error}</p>}
          
          <form onSubmit={handleSubmit}>
            {/* Campo Título */}
            <div className="mb-4">
              <label htmlFor="titulo" className="block text-gray-700 font-semibold mb-2">Título</label>
              <input type="text" name="titulo" value={formData.titulo} onChange={handleChange} className="w-full px-3 py-2 border border-green-500 rounded-md" required />
            </div>
            {/* Campo Autor */}
            <div className="mb-4">
              <label htmlFor="autor" className="block text-gray-700 font-semibold mb-2">Autor</label>
              <input type="text" name="autor" value={formData.autor} onChange={handleChange} className="w-full px-3 py-2 border border-green-500 rounded-md" required />
            </div>
            {/* Adicione os outros campos aqui, seguindo o mesmo padrão */}
            <div className="mb-4">
              <label htmlFor="paginas" className="block text-gray-700 font-semibold mb-2">Nº de Páginas</label>
              <input type="number" name="paginas" value={formData.paginas} onChange={handleChange} min="0"  className="w-full px-3 py-2 border border-green-500 rounded-md" />
            </div>
            {/*Ano de Lançamento*/}
            <div className="mb-4">
              <label htmlFor="ano_lancamento" className="block text-gray-700 font-semibold mb-2">Ano de Lançamento:</label>
              <input type="number" name="ano_lancamento" value={formData.ano_lancamento} onChange={handleChange} min="0" className="w-full px-3 py-2 border border-green-500 rounded-md" />
            </div>
            {/* País */}
            <div className="mb-4">
              <label htmlFor="Pais" className="block text-gray-700 font-semibold mb-2">País:</label>
              <input type="text" name="Pais" value={formData.Pais} onChange={handleChange} className="w-full px-3 py-2 border border-green-500 rounded-md" />
            </div>
            {/* Língua Materna */}
            <div className="mb-4">
              <label htmlFor="lingua_matris" className="block text-gray-700 font-semibold mb-2">Língua Materna:</label>
              <input type="text" name="lingua_matris" value={formData.lingua_matris} onChange={handleChange} className="w-full px-3 py-2 border border-green-500   rounded-md" />
            </div>
            {/* Duração da Leitura */}
            <div className="mb-4">
              <label htmlFor="duracao_leitura" className="block text-gray-700 font-semibold mb-2">Duração da Leitura (rápida, média, lenta):</label>
              <input type="text" name="duracao_leitura" value={formData.duracao_leitura} onChange={handleChange} className="w-full px-3 py-2 border border-green-500 rounded-md" />
            </div>  
            {/* Editora */}
            <div className="mb-4">
              <label htmlFor="editora" className="block text-gray-700 font-semibold mb-2">Editora:</label>            
              <input type="text" name="editora" value={formData.editora} onChange={handleChange} className="w-full px-3 py-2 border border-green-500 rounded-md" />
            </div>  
            {/* Descrição do Livro */}
            <div className="mb-4">
              <label htmlFor="descricao_livro" className="block text-gray-700 font-semibold mb-2">Descrição do Livro:</label>
              <textarea name="descricao_livro" value={formData.descricao_livro} onChange={handleChange} className="w-full px-3 py-2 border border-green-500  rounded-md" rows="4" />
            </div>
             {/* Novo Livro */}
            <div className="mb-6">
             <label htmlFor="novo_livro" className="flex items-center gap-3">
                <input 
                  type="checkbox" 
                  id="novo_livro" 
                  name="novo_livro" 
                  checked={formData.novo_livro} // O estado controla se está marcado
                  onChange={handleChange} // A mesma função 'handleChange' funciona aqui!
                  className="h-5 w-5 rounded text-indigo-600 focus:ring-emerald-500"
                />
                <span className="text-gray-700 font-semibold">Este livro é novo?</span>
                </label>
                </div>  
            
              <div className="text-right">
              <button type="submit" className="bg-emerald-500 text-white font-bold py-2 px-6 rounded-md hover:bg-emerald-700">
                Salvar Livro
              </button>
            </div>
          </form>
        </div>
      </main>
    </div>
  );
}

export default AddBookPage;