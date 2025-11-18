// src/pages/Cadastro/index.jsx (ou Signup.jsx) - Versão Corrigida

import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

// ✅ 1. Importe os hooks de contexto
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';

// ❌ REMOVIDA: A importação direta de 'register'
// import { register } from '../../utils/auth';

export default function Signup() { // Renomeei para Signup para corresponder ao seu código
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [err, setErr] = useState('');
  const [loading, setLoading] = useState(false);
  const nav = useNavigate();
  
  // ✅ 2. Pega as funções e estados necessários dos contextos
  const { register } = useAuth(); 
  const { darkMode } = useTheme();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErr('');
    if (password.length < 6) {
      setErr('A senha deve ter pelo menos 6 caracteres.');
      return; // Impede o envio do formulário
    }
    setLoading(true);
    try {
      // ✅ 3. Usa a função 'register' do contexto
      await register({ name, email, password });
      nav('/'); // Navega para a home em caso de sucesso
    } catch (error) {
      setErr(error.message || 'Erro no cadastro');
    } finally {
      setLoading(false);
    }
  };

  return (
    // Aplicando seu estilo e a lógica do modo escuro
    <div className={`min-h-screen flex items-center justify-center p-4 ${darkMode ? 'bg-gray-900' : 'bg-gray-100'}`}>
      <div className={`w-full max-w-md p-8 border-2 rounded-xl shadow ${darkMode ? 'bg-gray-700 border-emerald-700' : 'bg-slate-50 border-emerald-500'}`}>
        <h2 className={`text-2xl font-bold mb-6 text-center ${darkMode ? 'text-emerald-300' : 'text-gray-800'}`}>Criar Nova Conta</h2>
        
        {err && <div className="mb-4 text-center text-red-500 bg-red-100 p-2 rounded-md">{err}</div>}
        
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className={`block text-sm font-medium mb-1 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Nome</label>
            <input 
              type="text"
              required
              value={name} 
              onChange={e => setName(e.target.value)} 
              className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-emerald-500 ${darkMode ? 'bg-gray-800 border-gray-600 text-white' : 'border-gray-300'}`} 
            />
          </div>
          <div>
            <label className={`block text-sm font-medium mb-1 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Email</label>
            <input 
              type="email" 
              required 
              value={email} 
              onChange={e => setEmail(e.target.value)}
              className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-emerald-500 ${darkMode ? 'bg-gray-800 border-gray-600 text-white' : 'border-gray-300'}`} 
            />
          </div>
          <div>
            <label className={`block text-sm font-medium mb-1 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Senha</label>
            <input 
              type="password" 
              required 
              value={password} 
              onChange={e => setPassword(e.target.value)}
              className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-emerald-500 ${darkMode ? 'bg-gray-800 border-gray-600 text-white' : 'border-gray-300'}`} 
            />
          </div>
          <button 
            type="submit" 
            disabled={loading}
            className="w-full py-2 bg-emerald-600 text-white font-semibold rounded-md hover:bg-emerald-700 disabled:bg-emerald-400 disabled:cursor-not-allowed"
          >
            {loading ? 'Criando...' : 'Criar conta'}
          </button>
        </form>

        <p className={`mt-6 text-sm text-center ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
          Já tem uma conta? <Link to="/login" className="font-medium text-emerald-500 hover:underline">Faça o login</Link>
        </p>
      </div>
    </div>
  );
}
