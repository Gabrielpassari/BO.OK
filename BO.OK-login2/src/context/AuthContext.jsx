import React, { createContext, useState, useEffect, useContext } from 'react';
import * as auth from '../utils/auth'; // ✅ Importa TODAS as funções do seu arquivo auth.js
import { useTheme } from './ThemeContext'; // Você já tem um contexto de tema, vamos seguir o padrão

// 1. Criar o Contexto
const AuthContext = createContext(null);

// 2. Criar o Provedor (o componente que vai gerenciar os dados)
export function AuthProvider({ children }) {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true); // Estado para saber se ainda estamos carregando o perfil

  useEffect(() => {
    // Função para carregar o perfil do usuário ao iniciar a app
    async function loadProfile() {
      const token = auth.getToken();
      if (token) {
        try {
          const userProfile = await auth.getProfile();
          setProfile(userProfile); // Salva o perfil no estado
        } catch (error) {
          console.error("Falha ao buscar perfil, token inválido?", error);
          auth.logout(); // Limpa o token inválido
          setProfile(null);
        }
      }
      setLoading(false); // Termina o carregamento
    }

    loadProfile();
  }, []);

  // Função de logout que atualiza o estado
  const handleLogout = () => {
    auth.logout();
    setProfile(null);
    // Opcional: redirecionar para a página de login
    // window.location.href = '/login';
  };

  // O valor que será compartilhado com todos os componentes filhos
  const value = {
    profile,
    loading,
    login: auth.login, // Passando a função de login original
    register: auth.register, // Passando a função de registro
    logout: handleLogout, // Usando nossa função de logout que limpa o estado
  };

  // Não renderiza nada até que o perfil inicial seja carregado
  if (loading) {
    return <div>Carregando...</div>; // Ou um componente de spinner/loading
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

// 3. Criar um Hook customizado para facilitar o uso do contexto
export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth deve ser usado dentro de um AuthProvider');
  }
  return context;
}