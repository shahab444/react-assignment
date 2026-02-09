import React, { useState, useEffect } from 'react';

function Todos() {
  const [todos, setTodos] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [newTodo, setNewTodo] = useState("");
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all'); // 'all', 'completed', 'pending'
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    // Load favorites from localStorage
    const savedFavorites = JSON.parse(localStorage.getItem('todoFavorites')) || [];
    setFavorites(savedFavorites);
    
    fetch('https://jsonplaceholder.typicode.com/todos')
      .then(res => res.json())
      .then(data => {
        setTodos(data.slice(0, 20)); 
        setLoading(false);
      })
      .catch(error => {
        console.error('Error fetching todos:', error);
        setLoading(false);
      });
  }, []);

  // Save favorites to localStorage
  useEffect(() => {
    localStorage.setItem('todoFavorites', JSON.stringify(favorites));
  }, [favorites]);

  // Add new todo
  const handleAddTodo = (e) => {
    e.preventDefault();
    if (!newTodo.trim()) {
      alert('Please enter a todo title');
      return;
    }

    const newTodoItem = {
      id: Date.now(),
      title: newTodo,
      completed: false,
      userId: 1
    };

    setTodos([newTodoItem, ...todos]);
    setNewTodo("");
  };

  // Toggle todo completion
  const toggleTodo = (id) => {
    const newTodos = todos.map(todo => {
      if (todo.id === id) return { ...todo, completed: !todo.completed };
      return todo;
    });
    setTodos(newTodos);
  };

  // Toggle favorite
  const toggleFavorite = (id) => {
    if (favorites.includes(id)) {
      setFavorites(favorites.filter(favId => favId !== id));
    } else {
      setFavorites([...favorites, id]);
    }
  };

  // Delete todo
  const deleteTodo = (id) => {
    if (window.confirm('Are you sure you want to delete this todo?')) {
      setTodos(todos.filter(todo => todo.id !== id));
      // Remove from favorites if it was favorited
      if (favorites.includes(id)) {
        setFavorites(favorites.filter(favId => favId !== id));
      }
    }
  };

  // Filter todos based on search and filter type
  const filteredTodos = todos
    .filter(todo => {
      // Search filter
      if (!todo.title.toLowerCase().includes(searchTerm.toLowerCase())) return false;
      
      // Status filter
      if (filter === 'completed' && !todo.completed) return false;
      if (filter === 'pending' && todo.completed) return false;
      
      return true;
    })
    .sort((a, b) => {
      // Sort by favorite first
      if (favorites.includes(a.id) && !favorites.includes(b.id)) return -1;
      if (!favorites.includes(a.id) && favorites.includes(b.id)) return 1;
      return 0;
    });

  // Stats
  const completedCount = todos.filter(todo => todo.completed).length;
  const pendingCount = todos.length - completedCount;
  const favoriteCount = favorites.length;

  if (loading) {
    return (
      <div className="todos-loading">
        <div className="loading-spinner"></div>
        <p>Loading Todos...</p>
      </div>
    );
  }

  return (
    <div className="todos-container">
      <div className="todos-header">
        <div className="header-content">
          <h1 className="todos-title">
            <span className="title-icon">📋</span>
            Todo Manager
          </h1>
          <p className="todos-subtitle">Organize your tasks efficiently with SHAMOL</p>
        </div>
        
        {/* Stats Cards */}
        <div className="stats-container">
          <div className="stat-card">
            <div className="stat-icon total">📝</div>
            <div className="stat-content">
              <div className="stat-number">{todos.length}</div>
              <div className="stat-label">Total</div>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon completed">✅</div>
            <div className="stat-content">
              <div className="stat-number">{completedCount}</div>
              <div className="stat-label">Completed</div>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon pending">⏳</div>
            <div className="stat-content">
              <div className="stat-number">{pendingCount}</div>
              <div className="stat-label">Pending</div>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon favorite">⭐</div>
            <div className="stat-content">
              <div className="stat-number">{favoriteCount}</div>
              <div className="stat-label">Favorites</div>
            </div>
          </div>
        </div>
      </div>

      <div className="todos-content">
        {/* Add Todo Form */}
        <div className="add-todo-card">
          <h3 className="add-todo-title">
            <span className="add-icon">➕</span>
            Add New Todo
          </h3>
          <form onSubmit={handleAddTodo} className="add-todo-form">
            <div className="form-group">
              <input 
                type="text" 
                placeholder="What needs to be done?"
                value={newTodo}
                onChange={(e) => setNewTodo(e.target.value)}
                className="todo-input"
              />
              <button type="submit" className="add-btn">
                <span className="btn-icon">➕</span>
                Add Task
              </button>
            </div>
            <p className="form-hint">Press Enter or click Add Task to save</p>
          </form>
        </div>

        {/* Controls Section */}
        <div className="controls-section">
          {/* Search */}
          <div className="search-container">
            <div className="search-icon">🔍</div>
            <input
              type="text"
              placeholder="Search todos..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input"
            />
            {searchTerm && (
              <button 
                className="clear-search"
                onClick={() => setSearchTerm("")}
              >
                ✕
              </button>
            )}
          </div>

          {/* Filters */}
          <div className="filter-buttons">
            <button 
              className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
              onClick={() => setFilter('all')}
            >
              All ({todos.length})
            </button>
            <button 
              className={`filter-btn ${filter === 'pending' ? 'active' : ''}`}
              onClick={() => setFilter('pending')}
            >
              Pending ({pendingCount})
            </button>
            <button 
              className={`filter-btn ${filter === 'completed' ? 'active' : ''}`}
              onClick={() => setFilter('completed')}
            >
              Completed ({completedCount})
            </button>
          </div>
        </div>

        {/* Todos List */}
        <div className="todos-list">
          {filteredTodos.length === 0 ? (
            <div className="empty-state">
              <div className="empty-icon">📝</div>
              <h3>No todos found</h3>
              <p>Try changing your search or add a new todo</p>
            </div>
          ) : (
            filteredTodos.map(todo => (
              <div 
                key={todo.id} 
                className={`todo-item ${todo.completed ? 'completed' : ''} ${favorites.includes(todo.id) ? 'favorite' : ''}`}
              >
                <div className="todo-checkbox" onClick={() => toggleTodo(todo.id)}>
                  <div className={`checkbox ${todo.completed ? 'checked' : ''}`}>
                    {todo.completed && '✓'}
                  </div>
                </div>
                
                <div className="todo-content" onClick={() => toggleTodo(todo.id)}>
                  <h4 className="todo-title">{todo.title}</h4>
                  <div className="todo-meta">
                    <span className={`status ${todo.completed ? 'completed' : 'pending'}`}>
                      {todo.completed ? '✅ Completed' : '⏳ Pending'}
                    </span>
                    <span className="todo-id">ID: {todo.id}</span>
                  </div>
                </div>
                
                <div className="todo-actions">
                  <button 
                    className={`favorite-btn ${favorites.includes(todo.id) ? 'active' : ''}`}
                    onClick={() => toggleFavorite(todo.id)}
                    title={favorites.includes(todo.id) ? 'Remove from favorites' : 'Add to favorites'}
                  >
                    {favorites.includes(todo.id) ? '⭐' : '☆'}
                  </button>
                  <button 
                    className="delete-btn"
                    onClick={() => deleteTodo(todo.id)}
                    title="Delete todo"
                  >
                    🗑️
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer Info */}
        <div className="todos-footer">
          <div className="footer-stats">
            Showing {filteredTodos.length} of {todos.length} todos
            {searchTerm && ` matching "${searchTerm}"`}
          </div>
          <div className="footer-tips">
            <span className="tip">💡 Tip: Click on a todo to mark it complete</span>
            <span className="tip">⭐ Favorite important todos for quick access</span>
          </div>
        </div>
      </div>

      {/* STYLES */}
      <style>{`
        .todos-container {
          padding: 40px 20px;
          background: linear-gradient(135deg, #0f2027 0%, #203a43 50%, #2c5364 100%);
          min-height: calc(100vh - 70px);
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
        }

        .todos-loading {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          height: calc(100vh - 70px);
          color: white;
        }

        .loading-spinner {
          width: 50px;
          height: 50px;
          border: 4px solid rgba(255, 255, 255, 0.1);
          border-radius: 50%;
          border-top-color: #00b4db;
          animation: spin 1s linear infinite;
          margin-bottom: 20px;
        }

        @keyframes spin {
          to { transform: rotate(360deg); }
        }

        /* Header */
        .todos-header {
          max-width: 1200px;
          margin: 0 auto 40px;
          text-align: center;
        }

        .header-content {
          margin-bottom: 40px;
        }

        .todos-title {
          font-size: 3rem;
          font-weight: 800;
          background: linear-gradient(90deg, #00b4db, #00d4ff, #a8edea);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          margin-bottom: 10px;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 15px;
        }

        .title-icon {
          font-size: 2.5rem;
          filter: drop-shadow(0 2px 4px rgba(0,0,0,0.2));
        }

        .todos-subtitle {
          color: rgba(255, 255, 255, 0.8);
          font-size: 1.2rem;
          max-width: 600px;
          margin: 0 auto;
          line-height: 1.6;
        }

        /* Stats Cards */
        .stats-container {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 20px;
          max-width: 900px;
          margin: 0 auto;
        }

        .stat-card {
          background: rgba(255, 255, 255, 0.1);
          backdrop-filter: blur(10px);
          border: 1px solid rgba(255, 255, 255, 0.2);
          border-radius: 20px;
          padding: 25px;
          display: flex;
          align-items: center;
          gap: 20px;
          transition: all 0.3s ease;
        }

        .stat-card:hover {
          transform: translateY(-5px);
          background: rgba(255, 255, 255, 0.15);
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
        }

        .stat-icon {
          font-size: 40px;
          width: 70px;
          height: 70px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          background: rgba(255, 255, 255, 0.1);
        }

        .stat-icon.total { background: rgba(0, 180, 219, 0.3); }
        .stat-icon.completed { background: rgba(76, 217, 100, 0.3); }
        .stat-icon.pending { background: rgba(255, 193, 7, 0.3); }
        .stat-icon.favorite { background: rgba(255, 220, 0, 0.3); }

        .stat-content {
          flex: 1;
        }

        .stat-number {
          font-size: 2.5rem;
          font-weight: 800;
          color: white;
          line-height: 1;
          margin-bottom: 5px;
        }

        .stat-label {
          font-size: 0.9rem;
          color: rgba(255, 255, 255, 0.7);
          text-transform: uppercase;
          letter-spacing: 1px;
        }

        /* Content */
        .todos-content {
          max-width: 800px;
          margin: 0 auto;
        }

        /* Add Todo Card */
        .add-todo-card {
          background: rgba(255, 255, 255, 0.1);
          backdrop-filter: blur(10px);
          border: 1px solid rgba(255, 255, 255, 0.2);
          border-radius: 20px;
          padding: 30px;
          margin-bottom: 30px;
          box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
        }

        .add-todo-title {
          color: white;
          font-size: 1.5rem;
          margin-bottom: 20px;
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .add-icon {
          font-size: 1.8rem;
          color: #00d4ff;
        }

        .add-todo-form {
          margin-bottom: 10px;
        }

        .form-group {
          display: flex;
          gap: 10px;
          margin-bottom: 10px;
        }

        .todo-input {
          flex: 1;
          padding: 16px 20px;
          border: 2px solid rgba(0, 180, 219, 0.3);
          border-radius: 12px;
          background: rgba(255, 255, 255, 0.05);
          color: white;
          font-size: 16px;
          transition: all 0.3s ease;
        }

        .todo-input:focus {
          outline: none;
          border-color: #00b4db;
          box-shadow: 0 0 0 3px rgba(0, 180, 219, 0.1);
          background: rgba(255, 255, 255, 0.1);
        }

        .todo-input::placeholder {
          color: rgba(255, 255, 255, 0.5);
        }

        .add-btn {
          padding: 16px 30px;
          background: linear-gradient(135deg, #00b4db 0%, #0083b0 100%);
          color: white;
          border: none;
          border-radius: 12px;
          font-size: 16px;
          font-weight: 600;
          cursor: pointer;
          display: flex;
          align-items: center;
          gap: 8px;
          transition: all 0.3s ease;
          min-width: 140px;
          justify-content: center;
        }

        .add-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 6px 20px rgba(0, 180, 219, 0.4);
        }

        .form-hint {
          color: rgba(255, 255, 255, 0.6);
          font-size: 0.9rem;
          margin: 0;
        }

        /* Controls Section */
        .controls-section {
          display: flex;
          flex-wrap: wrap;
          gap: 20px;
          margin-bottom: 30px;
          align-items: center;
          justify-content: space-between;
        }

        .search-container {
          flex: 1;
          min-width: 300px;
          position: relative;
        }

        .search-icon {
          position: absolute;
          left: 15px;
          top: 50%;
          transform: translateY(-50%);
          color: rgba(255, 255, 255, 0.6);
          font-size: 18px;
        }

        .search-input {
          width: 100%;
          padding: 16px 20px 16px 45px;
          border: 2px solid rgba(255, 255, 255, 0.1);
          border-radius: 12px;
          background: rgba(255, 255, 255, 0.05);
          color: white;
          font-size: 16px;
          transition: all 0.3s ease;
        }

        .search-input:focus {
          outline: none;
          border-color: rgba(0, 180, 219, 0.5);
          background: rgba(255, 255, 255, 0.1);
        }

        .clear-search {
          position: absolute;
          right: 15px;
          top: 50%;
          transform: translateY(-50%);
          background: none;
          border: none;
          color: rgba(255, 255, 255, 0.6);
          font-size: 18px;
          cursor: pointer;
          padding: 0;
          width: 24px;
          height: 24px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .clear-search:hover {
          color: white;
        }

        .filter-buttons {
          display: flex;
          gap: 10px;
          flex-wrap: wrap;
        }

        .filter-btn {
          padding: 12px 24px;
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 8px;
          color: rgba(255, 255, 255, 0.8);
          font-size: 14px;
          font-weight: 500;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .filter-btn:hover {
          background: rgba(255, 255, 255, 0.1);
          color: white;
        }

        .filter-btn.active {
          background: linear-gradient(135deg, rgba(0, 180, 219, 0.3), rgba(0, 131, 176, 0.2));
          border-color: rgba(0, 212, 255, 0.3);
          color: white;
          font-weight: 600;
        }

        /* Todos List */
        .todos-list {
          background: rgba(255, 255, 255, 0.05);
          backdrop-filter: blur(10px);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 20px;
          padding: 20px;
          margin-bottom: 30px;
          min-height: 300px;
        }

        .todo-item {
          display: flex;
          align-items: center;
          padding: 20px;
          background: rgba(255, 255, 255, 0.05);
          border-radius: 15px;
          margin-bottom: 12px;
          transition: all 0.3s ease;
          border: 1px solid transparent;
        }

        .todo-item:hover {
          background: rgba(255, 255, 255, 0.08);
          border-color: rgba(0, 180, 219, 0.2);
          transform: translateY(-2px);
          box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
        }

        .todo-item.completed {
          background: rgba(76, 217, 100, 0.1);
          border-color: rgba(76, 217, 100, 0.2);
        }

        .todo-item.favorite {
          background: rgba(255, 220, 0, 0.1);
          border-color: rgba(255, 220, 0, 0.2);
        }

        .todo-item.completed.favorite {
          background: linear-gradient(135deg, rgba(76, 217, 100, 0.1), rgba(255, 220, 0, 0.1));
          border-color: rgba(255, 220, 0, 0.3);
        }

        .todo-checkbox {
          margin-right: 15px;
          cursor: pointer;
        }

        .checkbox {
          width: 28px;
          height: 28px;
          border: 2px solid rgba(255, 255, 255, 0.3);
          border-radius: 8px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          font-weight: bold;
          font-size: 16px;
          transition: all 0.3s ease;
        }

        .checkbox.checked {
          background: #4cd964;
          border-color: #4cd964;
          box-shadow: 0 0 10px rgba(76, 217, 100, 0.5);
        }

        .todo-content {
          flex: 1;
          cursor: pointer;
          min-width: 0; /* For text truncation */
        }

        .todo-title {
          color: white;
          font-size: 16px;
          font-weight: 500;
          margin: 0 0 8px 0;
          word-break: break-word;
        }

        .todo-item.completed .todo-title {
          color: rgba(255, 255, 255, 0.7);
          text-decoration: line-through;
        }

        .todo-meta {
          display: flex;
          gap: 15px;
          align-items: center;
        }

        .status {
          font-size: 12px;
          padding: 4px 10px;
          border-radius: 20px;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }

        .status.completed {
          background: rgba(76, 217, 100, 0.2);
          color: #4cd964;
        }

        .status.pending {
          background: rgba(255, 193, 7, 0.2);
          color: #ffc107;
        }

        .todo-id {
          color: rgba(255, 255, 255, 0.5);
          font-size: 12px;
        }

        .todo-actions {
          display: flex;
          gap: 8px;
        }

        .favorite-btn, .delete-btn {
          width: 36px;
          height: 36px;
          border-radius: 8px;
          border: 1px solid rgba(255, 255, 255, 0.1);
          background: rgba(255, 255, 255, 0.05);
          color: white;
          font-size: 16px;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.3s ease;
        }

        .favorite-btn:hover {
          background: rgba(255, 220, 0, 0.2);
          border-color: rgba(255, 220, 0, 0.3);
          color: #ffdc00;
        }

        .favorite-btn.active {
          background: rgba(255, 220, 0, 0.3);
          border-color: #ffdc00;
          color: #ffdc00;
        }

        .delete-btn:hover {
          background: rgba(255, 107, 107, 0.2);
          border-color: rgba(255, 107, 107, 0.3);
          color: #ff6b6b;
        }

        /* Empty State */
        .empty-state {
          text-align: center;
          padding: 60px 20px;
          color: rgba(255, 255, 255, 0.7);
        }

        .empty-icon {
          font-size: 60px;
          margin-bottom: 20px;
          opacity: 0.5;
        }

        .empty-state h3 {
          color: white;
          margin-bottom: 10px;
          font-size: 1.5rem;
        }

        /* Footer */
        .todos-footer {
          background: rgba(255, 255, 255, 0.05);
          backdrop-filter: blur(10px);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 15px;
          padding: 20px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 15px;
        }

        .footer-stats {
          color: rgba(255, 255, 255, 0.8);
          font-size: 14px;
        }

        .footer-tips {
          display: flex;
          flex-direction: column;
          gap: 5px;
        }

        .tip {
          color: rgba(255, 255, 255, 0.6);
          font-size: 12px;
          display: flex;
          align-items: center;
          gap: 8px;
        }

        /* Responsive */
        @media (max-width: 768px) {
          .todos-title {
            font-size: 2.2rem;
          }

          .stats-container {
            grid-template-columns: repeat(2, 1fr);
          }

          .stat-card {
            padding: 20px;
          }

          .stat-icon {
            width: 60px;
            height: 60px;
            font-size: 30px;
          }

          .stat-number {
            font-size: 2rem;
          }

          .form-group {
            flex-direction: column;
          }

          .add-btn {
            width: 100%;
          }

          .controls-section {
            flex-direction: column;
            align-items: stretch;
          }

          .search-container {
            min-width: auto;
          }

          .todo-item {
            flex-direction: column;
            align-items: stretch;
            gap: 15px;
          }

          .todo-checkbox {
            margin-right: 0;
          }

          .todo-actions {
            align-self: flex-end;
          }

          .todos-footer {
            flex-direction: column;
            align-items: flex-start;
          }
        }

        @media (max-width: 480px) {
          .todos-container {
            padding: 20px 15px;
          }

          .todos-title {
            font-size: 1.8rem;
          }

          .title-icon {
            font-size: 1.8rem;
          }

          .stats-container {
            grid-template-columns: 1fr;
          }

          .filter-buttons {
            justify-content: center;
          }

          .filter-btn {
            flex: 1;
            text-align: center;
          }
        }
      `}</style>
    </div>
  );
}

export default Todos;