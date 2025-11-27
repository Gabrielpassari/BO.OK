import React from 'react';
import BookComments from '../components/BookComments';

export default function TestComments() {
  // Você pode substituir este ID pelo ID real de um livro
  const bookId = 1;

  return (
    <div>
      <BookComments bookId={bookId} />
    </div>
  );
}