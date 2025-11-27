# Sistema de Comentários - BO.OK

## 📚 Visão Geral

Sistema completo de comentários para o site de crítica de livros BO.OK, com autenticação, avaliação por estrelas e design moderno.

## ✨ Funcionalidades

- ✅ **Autenticação de Usuários**: Apenas usuários logados podem comentar
- ⭐ **Sistema de Avaliação**: Avaliação de 0 a 5 estrelas (opcional)
- 💬 **CRUD Completo**: Criar, ler e deletar comentários
- 🎨 **Design Premium**: Interface moderna com gradientes e animações
- 📱 **Responsivo**: Funciona perfeitamente em mobile e desktop
- ⚡ **Tempo Real**: Comentários aparecem instantaneamente após envio

## 🚀 Como Usar

### 1. Iniciar o Backend

```bash
node app.js
```

O servidor rodará em `http://localhost:4000`

### 2. Iniciar o Frontend

```bash
npm run dev
```

O frontend rodará em `http://localhost:5173`

### 3. Acessar a Página de Comentários

Navegue para: `http://localhost:5173/comentarios`

## 📝 Integração em Páginas de Livros

Para adicionar comentários em uma página específica de livro:

```jsx
import BookComments from '../components/BookComments';

function BookPage() {
  const bookId = 1; // ID do livro atual

  return (
    <div>
      {/* Conteúdo do livro */}
      <h1>Título do Livro</h1>
      
      {/* Sistema de Comentários */}
      <BookComments bookId={bookId} />
    </div>
  );
}
```

## 🔧 API Endpoints

### Buscar Comentários de um Livro
```
GET /comentarios/livro/:bookId
```

### Adicionar Comentário (requer autenticação)
```
POST /comentarios/add
Body: {
  "bookId": 1,
  "text": "Ótimo livro!",
  "rating": 5
}
Headers: {
  "Authorization": "Bearer <token>"
}
```

### Deletar Comentário (requer autenticação)
```
DELETE /comentarios/:id
Headers: {
  "Authorization": "Bearer <token>"
}
```

### Editar Comentário (requer autenticação)
```
PUT /comentarios/:id
Body: {
  "text": "Texto atualizado",
  "rating": 4
}
Headers: {
  "Authorization": "Bearer <token>"
}
```

### Contar Comentários
```
GET /comentarios/count/:bookId
```

## 🗄️ Estrutura do Banco de Dados

### Tabela: comentarios

| Campo | Tipo | Descrição |
|-------|------|-----------|
| id | INTEGER | ID único (auto-incremento) |
| bookId | INTEGER | ID do livro |
| userId | STRING | ID do usuário |
| userName | STRING | Nome do usuário |
| text | TEXT | Texto do comentário |
| rating | INTEGER | Avaliação (0-5, opcional) |
| createdAt | DATETIME | Data de criação |
| updatedAt | DATETIME | Data de atualização |

## 🎨 Personalização

### Cores

As cores principais estão definidas no CSS. Para personalizar:

```css
/* Gradiente principal */
background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);

/* Cor das estrelas */
color: #fbbf24;

/* Cor de sucesso */
color: #10b981;
```

### Animações

Todas as animações podem ser ajustadas no arquivo `BookComments.css`:

```css
@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
```

## 🔐 Autenticação

O sistema usa o token JWT armazenado no `localStorage`:

```javascript
const token = localStorage.getItem('token');
const user = localStorage.getItem('user');
```

Certifique-se de que seu sistema de login armazena:
- `token`: Token JWT
- `user`: Objeto JSON com `{ id, name }`

## 📱 Responsividade

O sistema é totalmente responsivo com breakpoints em:
- Desktop: > 768px
- Mobile: ≤ 768px

## 🐛 Troubleshooting

### Comentários não aparecem
- Verifique se o backend está rodando
- Verifique a URL da API no componente (deve ser `http://localhost:4000`)
- Verifique o console do navegador para erros

### Não consigo comentar
- Certifique-se de estar logado
- Verifique se o token está no localStorage
- Verifique se o middleware de autenticação está funcionando

### Erro ao deletar comentário
- Apenas o autor do comentário pode deletá-lo
- Verifique se o userId do comentário corresponde ao usuário logado

## 📦 Arquivos Criados

```
BO.OK/
├── models/
│   └── comentarios.js          # Modelo Sequelize
├── routes/
│   └── comentarios.js          # Rotas da API
├── src/
│   ├── components/
│   │   ├── BookComments.jsx    # Componente React
│   │   └── BookComments.css    # Estilos
│   └── pages/
│       └── testcoment.jsx      # Página de teste
└── app.js                       # Servidor (atualizado)
```

## 🎯 Próximos Passos

1. **Edição de Comentários**: Implementar UI para editar comentários
2. **Respostas**: Adicionar sistema de respostas aos comentários
3. **Moderação**: Sistema de moderação para administradores
4. **Notificações**: Notificar autores quando receberem comentários
5. **Ordenação**: Opções de ordenar por data, avaliação, etc.

## 💡 Dicas

- Use o componente em qualquer página passando apenas o `bookId`
- O sistema é independente e não interfere em outras partes do site
- Todos os comentários são armazenados no SQLite
- O design segue as melhores práticas de UX/UI modernas

---

Desenvolvido com ❤️ para BO.OK
