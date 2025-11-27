import React, { useState, useEffect } from 'react';
import { Send, MessageSquare, User, LogIn, Trash2, Star } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { getToken } from '../utils/auth';
import { useNavigate } from 'react-router-dom';
import './BookComments.css';

export default function BookComments({ bookId }) {
    const [comments, setComments] = useState([]);
    const [newComment, setNewComment] = useState('');
    const [rating, setRating] = useState(0);
    const [hoverRating, setHoverRating] = useState(0);
    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);

    // Usar o AuthContext para verificar autenticação
    const { profile, logout } = useAuth();
    const navigate = useNavigate();
    const isLoggedIn = !!profile;
    const currentUser = profile;

    // Carregar comentários
    useEffect(() => {
        loadComments();
    }, [bookId]);

    const loadComments = async () => {
        try {
            const response = await fetch(`http://localhost:4000/comentarios/livro/${bookId}`);
            if (response.ok) {
                const data = await response.json();
                setComments(data);
            }
            setLoading(false);
        } catch (error) {
            console.error('Erro ao carregar comentários:', error);
            setLoading(false);
        }
    };

    const handleLogin = () => {
        // Redirecionar para página de login
        navigate('/login');
    };

    const handleLogout = () => {
        logout();
    };

    const handleSubmitComment = async (e) => {
        e.preventDefault();
        if (!newComment.trim()) return;

        setSubmitting(true);

        try {
            const token = getToken();

            const response = await fetch('http://localhost:4000/comentarios/add', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify({
                    bookId,
                    text: newComment,
                    rating: rating > 0 ? rating : null
                })
            });

            if (response.ok) {
                const data = await response.json();
                setComments([data.comentario, ...comments]);
                setNewComment('');
                setRating(0);
            } else {
                alert('Erro ao enviar comentário');
            }
        } catch (error) {
            console.error('Erro ao enviar comentário:', error);
            alert('Erro ao enviar comentário');
        } finally {
            setSubmitting(false);
        }
    };

    const handleDeleteComment = async (commentId) => {
        if (!confirm('Tem certeza que deseja deletar este comentário?')) return;

        try {
            const token = getToken();

            const response = await fetch(`http://localhost:4000/comentarios/${commentId}`, {
                method: 'DELETE',
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            });

            if (response.ok) {
                setComments(comments.filter(c => c.id !== commentId));
            } else {
                alert('Erro ao deletar comentário');
            }
        } catch (error) {
            console.error('Erro ao deletar comentário:', error);
            alert('Erro ao deletar comentário');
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
            year: 'numeric'
        });
    };

    const renderStars = (rating, interactive = false, onHover = null, onClick = null) => {
        return (
            <div className="stars-container">
                {[1, 2, 3, 4, 5].map((star) => (
                    <Star
                        key={star}
                        className={`star ${interactive ? 'interactive' : ''} ${star <= (interactive ? (hoverRating || rating) : rating) ? 'filled' : ''
                            }`}
                        onMouseEnter={() => interactive && onHover && onHover(star)}
                        onMouseLeave={() => interactive && onHover && onHover(0)}
                        onClick={() => interactive && onClick && onClick(star)}
                    />
                ))}
            </div>
        );
    };

    return (
        <div className="book-comments-container">
            <div className="comments-wrapper">
                {/* Cabeçalho */}
                <div className="comments-header">
                    <div className="header-title">
                        <MessageSquare className="header-icon" />
                        <h2>Comentários</h2>
                    </div>
                    <p className="header-subtitle">Compartilhe sua opinião sobre este livro</p>
                </div>

                {/* Card de Autenticação */}
                <div className="auth-card">
                    {!isLoggedIn ? (
                        <div className="auth-content login-prompt">
                            <div className="auth-info">
                                <LogIn className="auth-icon" />
                                <p>Faça login para comentar</p>
                            </div>
                            <button onClick={handleLogin} className="btn btn-primary">
                                Fazer Login
                            </button>
                        </div>
                    ) : (
                        <div className="auth-content logged-in">
                            <div className="auth-info">
                                <User className="auth-icon" />
                                <p>Logado como <span className="user-name">{currentUser?.name}</span></p>
                            </div>
                            <button onClick={handleLogout} className="btn btn-secondary">
                                Sair
                            </button>
                        </div>
                    )}
                </div>

                {/* Formulário de Comentário */}
                {isLoggedIn && (
                    <div className="comment-form-card">
                        <form onSubmit={handleSubmitComment}>
                            <label className="form-label">Deixe seu comentário</label>

                            {/* Sistema de Avaliação por Estrelas */}
                            <div className="rating-section">
                                <span className="rating-label">Avaliação (opcional):</span>
                                {renderStars(rating, true, setHoverRating, setRating)}
                                {rating > 0 && (
                                    <span className="rating-text">{rating} de 5 estrelas</span>
                                )}
                            </div>

                            <textarea
                                value={newComment}
                                onChange={(e) => setNewComment(e.target.value)}
                                placeholder="O que você achou deste livro? Compartilhe sua opinião..."
                                className="comment-textarea"
                                rows="4"
                                disabled={submitting}
                            />

                            <div className="form-actions">
                                <button
                                    type="submit"
                                    disabled={!newComment.trim() || submitting}
                                    className="btn btn-primary btn-submit"
                                >
                                    <Send className="btn-icon" />
                                    {submitting ? 'Enviando...' : 'Enviar Comentário'}
                                </button>
                            </div>
                        </form>
                    </div>
                )}

                {/* Lista de Comentários */}
                <div className="comments-list">
                    <h3 className="comments-count">
                        {comments.length} {comments.length === 1 ? 'comentário' : 'comentários'}
                    </h3>

                    {loading ? (
                        <div className="empty-state">
                            <p>Carregando comentários...</p>
                        </div>
                    ) : comments.length === 0 ? (
                        <div className="empty-state">
                            <MessageSquare className="empty-icon" />
                            <p>Ainda não há comentários. Seja o primeiro a comentar!</p>
                        </div>
                    ) : (
                        comments.map((comment) => (
                            <div key={comment.id} className="comment-card">
                                <div className="comment-header">
                                    <div className="comment-user-info">
                                        <div className="user-avatar">
                                            <User className="avatar-icon" />
                                        </div>
                                        <div className="user-details">
                                            <p className="user-name">{comment.userName}</p>
                                            <p className="comment-date">{formatDate(comment.createdAt)}</p>
                                        </div>
                                    </div>
                                    {isLoggedIn && comment.userId === currentUser?.id && (
                                        <button
                                            onClick={() => handleDeleteComment(comment.id)}
                                            className="btn-delete"
                                            title="Deletar comentário"
                                        >
                                            <Trash2 className="delete-icon" />
                                        </button>
                                    )}
                                </div>

                                {comment.rating && (
                                    <div className="comment-rating">
                                        {renderStars(comment.rating)}
                                    </div>
                                )}

                                <p className="comment-text">{comment.text}</p>
                            </div>
                        ))
                    )}
                </div>
            </div>
        </div>
    );
}
