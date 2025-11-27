import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import BookComments from '../components/BookComments';
import './BookDetailPage.css';

export default function BookDetailPage() {
    const { id } = useParams(); // Pega o ID do livro da URL
    const [book, setBook] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadBookDetails();
    }, [id]);

    const loadBookDetails = async () => {
        try {
            // Buscar detalhes do livro da API
            const response = await fetch(`http://localhost:4000/livros/${id}`);
            if (response.ok) {
                const data = await response.json();
                setBook(data);
            }
            setLoading(false);
        } catch (error) {
            console.error('Erro ao carregar livro:', error);
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <div className="loading-container">
                <p>Carregando...</p>
            </div>
        );
    }

    if (!book) {
        return (
            <div className="error-container">
                <p>Livro não encontrado</p>
            </div>
        );
    }

    return (
        <div className="book-detail-page">
            {/* Informações do Livro */}
            <div className="book-info-section">
                <div className="book-container">
                    <div className="book-cover">
                        <img
                            src={book.coverImage || '/placeholder-book.jpg'}
                            alt={book.titulo}
                        />
                    </div>

                    <div className="book-details">
                        <h1 className="book-title">{book.titulo}</h1>
                        <p className="book-author">por {book.autor}</p>

                        <div className="book-meta">
                            <div className="meta-item">
                                <span className="meta-label">Ano:</span>
                                <span className="meta-value">{book.ano_lancamento}</span>
                            </div>
                            <div className="meta-item">
                                <span className="meta-label">País:</span>
                                <span className="meta-value">{book.Pais}</span>
                            </div>
                            <div className="meta-item">
                                <span className="meta-label">Páginas:</span>
                                <span className="meta-value">{book.paginas}</span>
                            </div>
                            <div className="meta-item">
                                <span className="meta-label">Editora:</span>
                                <span className="meta-value">{book.editora}</span>
                            </div>
                        </div>

                        <div className="book-description">
                            <h3>Sobre o livro</h3>
                            <p>{book.descricao_livro}</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Sistema de Comentários */}
            <div className="comments-section">
                <BookComments bookId={id} />
            </div>
        </div>
    );
}
