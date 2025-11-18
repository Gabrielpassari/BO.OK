// src/pages/Perfil.jsx (ou onde seu componente estiver)

import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';

// Hooks e componentes necessários
import { useTheme } from '../../context/ThemeContext';
import { useAuth } from '../../context/AuthContext'; // Essencial para pegar dados do usuário e token
import Footer from '../components/Footer'; // Ajuste o caminho se necessário
import logo from '../../assets/logo.png';
import logodark from '../../assets/logodark.png';

// ✅ Importe a imagem de perfil pré-selecionada
import profilePic from '../../assets/fotoperfil.png'; // Crie/mova sua imagem para esta pasta
import profilepicdark from '../../assets/fotoperfildark.png'; // Imagem de perfil para o modo dark

// --- Componente para a Aba "Livros Adicionados" ---
const LivrosTab = () => {
  const [livros, setLivros] = useState([]);
  const [loading, setLoading] = useState(true);
  const { token } = useAuth(); // Pega o token para fazer a requisição autenticada
  const navigate = useNavigate();

  useEffect(() => {
    // Função para buscar os livros do usuário na API
    const fetchMeusLivros = async () => {
      if (!token) {
        setLoading(false);
        return;
      }
      try {
        // Chama a nova rota do backend
        const response = await fetch('http://localhost:4000/livros/meus-livros', {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        } );
        if (!response.ok) throw new Error('Falha ao buscar livros.');
        
        const data = await response.json();
        setLivros(data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchMeusLivros();
  }, [token]); // Roda o efeito sempre que o token mudar

  if (loading) {
    return <p className="mt-4">Carregando seus livros...</p>;
  }

  if (livros.length === 0) {
    return (
      <>
          

        <p>Você ainda não adicionou nenhum livro...</p>
        <button 
          onClick={() => navigate('/livros/add')} // Navega para a página de adicionar livro
          className="mt-2 px-4 py-2 bg-emerald-500 text-white rounded hover:bg-emerald-600 transition duration-200"
        >
          Adicionar livro
        </button>
      </>
    );
  }

  // Renderiza a lista de livros
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
      {livros.map(livro => (
        <Link 
          to={`/livros/${livro.id}`} // Link para a página de detalhes que sua namorada está fazendo
          key={livro.id} 
          className="block p-4 bg-white dark:bg-gray-800 rounded-lg shadow-md hover:shadow-lg hover:-translate-y-1 transition-all"
        >
          <h3 className="font-bold text-lg text-gray-900 dark:text-emerald-300 truncate">{livro.titulo}</h3>
          <p className="text-gray-600 dark:text-gray-400">por {livro.autor}</p>
          <p className="text-sm text-gray-500 mt-2">Adicionado em: {new Date(livro.createdAt).toLocaleDateString()}</p>
        </Link>
      ))}
    </div>
  );
};


// --- Componente Principal do Perfil ---
export default function Perfil() {
    const { darkMode } = useTheme();
    const { profile, logout } = useAuth(); // Pega o perfil e a função de logout do contexto
    const [activeTab, setActiveTab] = useState('Livros Adicionados');

    const handleTabClick = (tabName) => {
        setActiveTab(tabName);
    };

    const getTabClasses = (tabName) => {
        const base = `cursor-pointer transition-all duration-300 ease-in-out pb-2 border-b-4`;
        const active = `font-bold ${darkMode ? 'border-emerald-500 text-emerald-500' : 'border-emerald-500 text-emerald-500'}`;
        const inactive = `font-semibold ${darkMode ? 'border-transparent text-emerald-500 hover:border-emerald-700' : 'border-transparent text-emerald-300 hover:border-emerald-500'}`;
        return `${base} ${activeTab === tabName ? active : inactive}`;
    };

    // Se o perfil ainda não carregou, exibe uma mensagem
    if (!profile) {
        return <div>Carregando perfil...</div>;
    }

    return (
        <div className={`${darkMode ? 'bg-gray-700' : 'bg-white'}`}>
            <header className={`pl-50 pr-50 bg-emerald-500 p-6 justify-between items-center gap-20 flex ${darkMode ? 'dark-mode bg-gray-700' : ''}`}>
                <Link to="/">
                    <img src={darkMode ? logodark : logo} alt="logo" className="w-20" />
                </Link>
                <button onClick={logout} className={`flex items-center gap-2 rounded-md py-2 px-3 cursor-pointer ${darkMode ? 'text-emerald-300 border-emerald-300 border' : 'bg-white text-emerald-500'}`}title="Sair da conta">
                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-log-out"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" x2="9" y1="12" y2="12"/></svg>Sair
                </button>
            </header>

            <section className={`border-t-2 border-b-2 ${darkMode ? 'capadark border-t-emerald-500 border-b-emerald-500' : 'capa border-t-white border-b-white'}`}></section>
            
            <div className={`flex justify-between ${darkMode ? '' : 'bg-emerald-500'}`}>
                {/* ✅ FOTO DE PERFIL PRÉ-SELECIONADA */}
                <div className={`-mt-16 ml-20 w-32 h-32 rounded-full border-4 overflow-hidden ${darkMode ? 'border-emerald-500' : 'border-white'}`}>
                    <img src={`${darkMode ? profilePic : profilepicdark}`} alt="Foto de perfil" className="w-full h-full object-cover" />
                </div>
                <div>
                    <button className={`mt-5 mr-20 px-4 py-2 rounded font-semibold border-2 ${darkMode ? 'bg-emerald-500 text-gray-700' : 'bg-emerald-500 text-white border-white'}`}>Editar Perfil</button>
                </div>
            </div>

            <div className={`flex justify-between ${darkMode ? 'border-b-2 border-b-emerald-500' : 'bg-emerald-500'}`}>
                <div>
                    {/* ✅ NOME DE USUÁRIO VINDO DO CONTEXTO */}
                    <h1 className={`text-3xl font-bold mt-5 ml-20 ${darkMode ? 'text-emerald-500' : 'text-white'}`}>{profile.name}</h1>
                    <p className={`mt-5 mb-5 ml-20 ${darkMode ? 'text-emerald-700' : 'text-emerald-100'}`}>APFs // Ingressou em {new Date(profile.createdAt ).toLocaleDateString('pt-BR', { month: 'long', year: 'numeric' })}</p>
                </div>
                <div>
                    <p className={`mr-20 mt-5 p-5 rounded-xl ${darkMode ? 'bg-gray-800 text-emerald-700' : 'bg-emerald-400 text-emerald-100'}`}>Bio do usuário: uma breve descrição sobre ele.</p>
                </div>
            </div>

            <div>
                <div className={`flex justify-around text-2xl font-semibold pt-10 ${darkMode ? 'text-emerald-500' : 'text-emerald-300'}`}>
                    <h1 className={getTabClasses('Reviews')} onClick={() => handleTabClick('Reviews')}>Reviews</h1>
                    <h1 className={getTabClasses('Comentários')} onClick={() => handleTabClick('Comentários')}>Comentários</h1>
                    <h1 className={getTabClasses('Livros Adicionados')} onClick={() => handleTabClick('Livros Adicionados')}>Livros Adicionados</h1>
                </div>
                <hr className={`ml-20 mr-20 ${darkMode ? 'border-emerald-500' : 'border-emerald-300'}`}/>

                <div className="px-20 pb-10">
                    {/* ✅ RENDERIZAÇÃO DINÂMICA DO CONTEÚDO DAS ABAS */}
                    {activeTab === 'Reviews' && <p className="mt-4">Você ainda não tem reviews adicionadas...</p>}
                    {activeTab === 'Comentários' && <p className="mt-4">Você ainda não tem comentários adicionados...</p>}
                    {activeTab === 'Livros Adicionados' && <LivrosTab />}
                </div>
            </div>

            <Footer/>
        </div>
    );
};
