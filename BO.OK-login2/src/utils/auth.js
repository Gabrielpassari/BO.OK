// src/utils/auth.js (Versão Correta e Limpa)

// ✅ A única coisa que este arquivo deve fazer é se comunicar com a API.

// const API = import.meta.env.VITE_API_URL || 'http://localhost:4000';

// src/utils/auth.js

// A URL base do seu servidor backend.
const API = 'http://localhost:4000';

/**
 * Envia os dados de login para a API.
 * Salva o token no localStorage em caso de sucesso.
 */
export async function login({ email, password } ) {
  const res = await fetch(`${API}/api/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password })
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || 'Erro no login');
  
  localStorage.setItem('token', data.token);
  return data;
}

/**
 * Envia os dados de cadastro para a API.
 * Salva o token no localStorage em caso de sucesso.
 */
export async function register({ name, email, password }) {
  const res = await fetch(`${API}/api/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name, email, password })
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || 'Erro no cadastro');

  localStorage.setItem('token', data.token);
  return data;
}

/**
 * Remove o token do localStorage para fazer logout.
 */
export function logout() {
  localStorage.removeItem('token');
}

/**
 * Pega o token salvo no localStorage.
 */
export function getToken() {
  return localStorage.getItem('token');
}

/**
 * Busca os dados do perfil do usuário na API usando o token.
 */
export async function getProfile() {
  const token = getToken();
  if (!token) throw new Error('Nenhum token encontrado.');
  
  const res = await fetch(`${API}/api/profile`, {
    headers: { Authorization: `Bearer ${token}` }
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || 'Não autorizado');
  
  return data;
}

