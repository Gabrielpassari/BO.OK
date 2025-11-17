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
    <div className="bg-gray-100 min-h-screen">
      <Header />
      <main className="container mx-auto mt-10 px-4">
        <div className="max-w-2xl mx-auto bg-white p-8 rounded-lg shadow-md">
          <h1 className="text-2xl font-bold text-gray-800 mb-6">Adicionar Novo Livro</h1>
          {error && <p className="text-red-500 bg-red-100 p-3 rounded-md mb-4">{error}</p>}
          
          <form onSubmit={handleSubmit}>
            {/* Campo Título */}
            <div className="mb-4">
              <label htmlFor="titulo" className="block text-gray-700 font-semibold mb-2">Título</label>
              <input type="text" name="titulo" value={formData.titulo} onChange={handleChange} className="w-full px-3 py-2 border rounded-md" required />
            </div>
            {/* Campo Autor */}
            <div className="mb-4">
              <label htmlFor="autor" className="block text-gray-700 font-semibold mb-2">Autor</label>
              <input type="text" name="autor" value={formData.autor} onChange={handleChange} className="w-full px-3 py-2 border rounded-md" required />
            </div>
            {/* Adicione os outros campos aqui, seguindo o mesmo padrão */}
            <div className="mb-4">
              <label htmlFor="paginas" className="block text-gray-700 font-semibold mb-2">Nº de Páginas</label>
              <input type="number" name="paginas" value={formData.paginas} onChange={handleChange} className="w-full px-3 py-2 border rounded-md" />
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