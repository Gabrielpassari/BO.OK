import React, { useState, useEffect } from 'react';
import { Send, MessageSquare, User, LogIn, Trash2 } from 'lucide-react';

export default function BookComments() {
  const [comments, setComments] = useState([]);
  const [newComment, setNewComment] = useState('');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const bookId = 'book-001'; // ID estático para a demonstração

  // Simular autenticação
  const mockUser = {
    id: 'user-123',
    name: 'João Silva'
  };

  // Carregar comentários do armazenamento
  useEffect(() => {
    loadComments();
    checkAuth();
  }, []);

  const loadComments = async () => {
    try {
      const result = await window.storage.get(`comments:${bookId}`);
      if (result) {
        setComments(JSON.parse(result.value));
      }
      setLoading(false);
    } catch (error) {
      console.log('Sem comentários anteriores');
      setLoading(false);
    }
  };

  const checkAuth = () => {
    // Verificar se há usuário logado
    const loggedInUser = localStorage.getItem('user');
    if (loggedInUser) {
      setIsLoggedIn(true);
      setCurrentUser(JSON.parse(loggedInUser));
    }
  };

  const handleLogin = () => {
    // Simular login - em produção, isso viria do seu sistema de autenticação
    localStorage.setItem('user', JSON.stringify(mockUser));
    setIsLoggedIn(true);
    setCurrentUser(mockUser);
  };

  const handleLogout = () => {
    localStorage.removeItem('user');
    setIsLoggedIn(false);
    setCurrentUser(null);
  };

  const handleSubmitComment = async (e) => {
    e.preventDefault();
    if (!newComment.trim()) return;

    const comment = {
      id: Date.now().toString(),
      bookId,
      userId: currentUser.id,
      userName: currentUser.name,
      text: newComment,
      timestamp: new Date().toISOString(),
      rating: 5
    };

    const updatedComments = [comment, ...comments];
    setComments(updatedComments);
    setNewComment('');

    // Salvar no armazenamento
    try {
      await window.storage.set(`comments:${bookId}`, JSON.stringify(updatedComments));
    } catch (error) {
      console.error('Erro ao salvar comentário:', error);
    }
  };

  const handleDeleteComment = async (commentId) => {
    const updatedComments = comments.filter(c => c.id !== commentId);
    setComments(updatedComments);

    try {
      await window.storage.set(`comments:${bookId}`, JSON.stringify(updatedComments));
    } catch (error) {
      console.error('Erro ao deletar comentário:', error);
    }
  };

  const formatDate = (timestamp) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffInSeconds = Math.floor((now - date) / 1000);

    if (diffInSeconds < 60) return 'agora mesmo';
    if (diffInSeconds < 3600) return `há ${Math.floor(diffInSeconds / 60)}m`;
    if (diffInSeconds < 86400) return `há ${Math.floor(diffInSeconds / 3600)}h`;

    return date.toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: '2-digit',
      year: '2-digit'
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 to-emerald-100 p-6">
      <div className="max-w-3xl mx-auto">
        {/* Cabeçalho */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <MessageSquare className="w-8 h-8 text-emerald-600" />
            <h1 className="text-3xl font-bold text-slate-900">Comentários do Livro</h1>
          </div>
          <p className="text-slate-600">Compartilhe sua opinião sobre este livro</p>
        </div>

        {/* Card de Autenticação */}
        <div className="bg-emerald-50 rounded-lg shadow-md p-6 mb-6">
          {!isLoggedIn ? (
            <div className="flex items-center justify-between p-4 bg-emerald-50 rounded-lg">
              <div className="flex items-center gap-3">
                <LogIn className="w-5 h-5 text-emerald-600" />
                <p className="text-slate-700">Faça login para comentar</p>
              </div>
              <button
                onClick={handleLogin}
                className="px-6 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors font-medium"
              >
                Fazer Login
              </button>
            </div>
          ) : (
            <div className="flex items-center justify-between p-4 bg-green-50 rounded-lg">
              <div className="flex items-center gap-3">
                <User className="w-5 h-5 text-green-600" />
                <p className="text-slate-700">Logado como <span className="font-semibold">{currentUser.name}</span></p>
              </div>
              <button
                onClick={handleLogout}
                className="px-6 py-2 bg-slate-300 text-slate-700 rounded-lg hover:bg-slate-400 transition-colors font-medium"
              >
                Sair
              </button>
            </div>
          )}
        </div>

        {/* Formulário de Comentário */}
        {isLoggedIn && (
          <div className="bg-white rounded-lg shadow-md p-6 mb-8">
            <label className="block text-sm font-semibold text-slate-700 mb-3">
              Deixe seu comentário
            </label>
            <textarea
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              placeholder="O que você achou deste livro? Compartilhe sua opinião..."
              className="w-full p-4 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent resize-none"
              rows="4"
            />
            <div className="mt-4 flex justify-end">
              <button
                onClick={handleSubmitComment}
                disabled={!newComment.trim()}
                className="flex items-center gap-2 px-6 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors font-medium disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Send className="w-4 h-4" />
                Enviar Comentário
              </button>
            </div>
          </div>
        )}

        {/* Lista de Comentários */}
        <div className="space-y-4">
          <h2 className="text-xl font-bold text-slate-900 mb-4">
            {comments.length} {comments.length === 1 ? 'comentário' : 'comentários'}
          </h2>

          {loading ? (
            <div className="bg-white rounded-lg shadow-md p-8 text-center">
              <p className="text-slate-600">Carregando comentários...</p>
            </div>
          ) : comments.length === 0 ? (
            <div className="bg-white rounded-lg shadow-md p-8 text-center">
              <MessageSquare className="w-12 h-12 text-slate-300 mx-auto mb-3" />
              <p className="text-slate-600">Ainda não há comentários. Seja o primeiro a comentar!</p>
            </div>
          ) : (
            comments.map((comment) => (
              <div key={comment.id} className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 bg-emerald-500 rounded-full flex items-center justify-center">
                        <User className="w-4 h-4 text-emerald-600" />
                      </div>
                      <div>
                        <p className="font-semibold text-slate-900">{comment.userName}</p>
                        <p className="text-xs text-slate-500">{formatDate(comment.timestamp)}</p>
                      </div>
                    </div>
                  </div>
                  {isLoggedIn && comment.userId === currentUser.id && (
                    <button
                      onClick={() => handleDeleteComment(comment.id)}
                      className="p-2 text-slate-400 hover:text-red-600 transition-colors"
                      title="Deletar comentário"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                </div>
                <p className="text-slate-700 leading-relaxed">{comment.text}</p>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}