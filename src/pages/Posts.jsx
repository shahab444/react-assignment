import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

function Posts() {
  const [posts, setPosts] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all'); // 'all', 'user1', 'user2', etc.
  const [selectedUser, setSelectedUser] = useState(null);
  const [favorites, setFavorites] = useState([]);
  const [showAddForm, setShowAddForm] = useState(false);
  const [newPost, setNewPost] = useState({ title: '', body: '', userId: 1 });

  useEffect(() => {
    // Load favorites from localStorage
    const savedFavorites = JSON.parse(localStorage.getItem('postFavorites')) || [];
    setFavorites(savedFavorites);
    
    fetch('https://jsonplaceholder.typicode.com/posts')
      .then(res => res.json())
      .then(data => {
        setPosts(data.slice(0, 15));
        setLoading(false);
      })
      .catch(error => {
        console.error('Error fetching posts:', error);
        setLoading(false);
      });
  }, []);

  // Save favorites to localStorage
  useEffect(() => {
    localStorage.setItem('postFavorites', JSON.stringify(favorites));
  }, [favorites]);

  // Toggle favorite
  const toggleFavorite = (id) => {
    if (favorites.includes(id)) {
      setFavorites(favorites.filter(favId => favId !== id));
    } else {
      setFavorites([...favorites, id]);
    }
  };

  // Add new post
  const handleAddPost = (e) => {
    e.preventDefault();
    if (!newPost.title.trim() || !newPost.body.trim()) {
      alert('Please fill in both title and content');
      return;
    }

    const newPostItem = {
      id: Date.now(),
      userId: newPost.userId,
      title: newPost.title,
      body: newPost.body
    };

    setPosts([newPostItem, ...posts]);
    setNewPost({ title: '', body: '', userId: 1 });
    setShowAddForm(false);
  };

  // Get unique user IDs for filter
  const uniqueUserIds = [...new Set(posts.map(post => post.userId))];

  // Filter posts based on search, filter, and user selection
  const filteredPosts = posts
    .filter(post => {
      // Search filter
      const matchesSearch = post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          post.body.toLowerCase().includes(searchTerm.toLowerCase());
      
      // User filter
      const matchesUser = filter === 'all' || post.userId === parseInt(filter);
      
      return matchesSearch && matchesUser;
    })
    .sort((a, b) => {
      // Sort by favorite first
      if (favorites.includes(a.id) && !favorites.includes(b.id)) return -1;
      if (!favorites.includes(a.id) && favorites.includes(b.id)) return 1;
      return 0;
    });

  // Stats
  const totalPosts = posts.length;
  const favoritePosts = favorites.length;
  const userPostsCount = filter !== 'all' 
    ? posts.filter(post => post.userId === parseInt(filter)).length 
    : null;

  if (loading) {
    return (
      <div className="posts-loading">
        <div className="loading-spinner"></div>
        <p>Loading Posts...</p>
      </div>
    );
  }

  return (
    <div className="posts-container">
      {/* Header */}
      <div className="posts-header">
        <div className="header-content">
          <h1 className="posts-title">
            <span className="title-icon">📰</span>
            Posts Explorer
          </h1>
          <p className="posts-subtitle">Discover and explore posts from various users</p>
        </div>

        {/* Stats */}
        <div className="posts-stats">
          <div className="stat-item">
            <div className="stat-icon total">📝</div>
            <div className="stat-info">
              <div className="stat-number">{totalPosts}</div>
              <div className="stat-label">Total Posts</div>
            </div>
          </div>
          <div className="stat-item">
            <div className="stat-icon favorite">⭐</div>
            <div className="stat-info">
              <div className="stat-number">{favoritePosts}</div>
              <div className="stat-label">Favorites</div>
            </div>
          </div>
          <div className="stat-item">
            <div className="stat-icon users">👥</div>
            <div className="stat-info">
              <div className="stat-number">{uniqueUserIds.length}</div>
              <div className="stat-label">Users</div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="posts-content">
        {/* Add Post Button */}
        <div className="add-post-section">
          <button 
            className="add-post-btn"
            onClick={() => setShowAddForm(!showAddForm)}
          >
            <span className="btn-icon">{showAddForm ? '✕' : '✏️'}</span>
            {showAddForm ? 'Cancel' : 'Create New Post'}
          </button>

          {/* Add Post Form */}
          {showAddForm && (
            <div className="add-post-form-card">
              <h3 className="form-title">Create New Post</h3>
              <form onSubmit={handleAddPost}>
                <div className="form-group">
                  <label className="form-label">Title</label>
                  <input
                    type="text"
                    placeholder="Enter post title..."
                    value={newPost.title}
                    onChange={(e) => setNewPost({...newPost, title: e.target.value})}
                    className="form-input"
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Content</label>
                  <textarea
                    placeholder="Write your post content..."
                    value={newPost.body}
                    onChange={(e) => setNewPost({...newPost, body: e.target.value})}
                    className="form-textarea"
                    rows="4"
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">User</label>
                  <select
                    value={newPost.userId}
                    onChange={(e) => setNewPost({...newPost, userId: parseInt(e.target.value)})}
                    className="form-select"
                  >
                    <option value="1">User 1</option>
                    <option value="2">User 2</option>
                    <option value="3">User 3</option>
                  </select>
                </div>
                <button type="submit" className="submit-post-btn">
                  <span className="submit-icon">📤</span>
                  Publish Post
                </button>
              </form>
            </div>
          )}
        </div>

        {/* Search and Filter Controls */}
        <div className="controls-section">
          {/* Search */}
          <div className="search-container">
            <div className="search-icon">🔍</div>
            <input
              type="text"
              placeholder="Search posts by title or content..."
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

          {/* User Filter */}
          <div className="filter-container">
            <div className="filter-label">Filter by User:</div>
            <div className="filter-buttons">
              <button 
                className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
                onClick={() => setFilter('all')}
              >
                All Users
              </button>
              {uniqueUserIds.slice(0, 5).map(userId => (
                <button
                  key={userId}
                  className={`filter-btn ${filter === userId.toString() ? 'active' : ''}`}
                  onClick={() => setFilter(userId.toString())}
                >
                  User {userId}
                </button>
              ))}
              {uniqueUserIds.length > 5 && (
                <select 
                  className="user-select"
                  value={filter}
                  onChange={(e) => setFilter(e.target.value)}
                >
                  <option value="all">All Users</option>
                  {uniqueUserIds.map(userId => (
                    <option key={userId} value={userId}>
                      User {userId}
                    </option>
                  ))}
                </select>
              )}
            </div>
          </div>
        </div>

        {/* Active Filter Info */}
        {filter !== 'all' && (
          <div className="active-filter">
            <span className="filter-badge">
              Showing posts from User {filter}
              <button onClick={() => setFilter('all')} className="clear-filter">✕</button>
            </span>
            <span className="filter-count">{userPostsCount} posts</span>
          </div>
        )}

        {/* Posts Grid */}
        <div className="posts-grid">
          {filteredPosts.length === 0 ? (
            <div className="empty-state">
              <div className="empty-icon">📰</div>
              <h3>No posts found</h3>
              <p>Try changing your search or create a new post</p>
            </div>
          ) : (
            filteredPosts.map(post => (
              <div 
                key={post.id} 
                className={`post-card ${favorites.includes(post.id) ? 'favorite' : ''}`}
              >
                <div className="post-header">
                  <div className="user-info">
                    <div className="user-avatar">👤</div>
                    <div className="user-details">
                      <div className="user-name">User {post.userId}</div>
                      <div className="post-id">Post #{post.id}</div>
                    </div>
                  </div>
                  <button 
                    className={`favorite-btn ${favorites.includes(post.id) ? 'active' : ''}`}
                    onClick={() => toggleFavorite(post.id)}
                    title={favorites.includes(post.id) ? 'Remove from favorites' : 'Add to favorites'}
                  >
                    {favorites.includes(post.id) ? '⭐' : '☆'}
                  </button>
                </div>
                
                <div className="post-content">
                  <h3 className="post-title">{post.title}</h3>
                  <p className="post-body">
                    {post.body.length > 150 ? `${post.body.substring(0, 150)}...` : post.body}
                  </p>
                </div>
                
                <div className="post-footer">
                  <Link to={`/posts/${post.id}`} className="read-more-btn">
                    <span className="btn-icon">📖</span>
                    Read Full Post
                  </Link>
                  <div className="post-actions">
                    <button className="action-btn like" title="Like">
                      👍
                    </button>
                    <button className="action-btn comment" title="Comment">
                      💬
                    </button>
                    <button className="action-btn share" title="Share">
                      ↗️
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer Info */}
        <div className="posts-footer">
          <div className="footer-info">
            <div className="footer-stats">
              Showing {filteredPosts.length} of {totalPosts} posts
              {searchTerm && ` matching "${searchTerm}"`}
              {filter !== 'all' && ` from User ${filter}`}
            </div>
            <div className="footer-tips">
              <span className="tip">⭐ Favorite important posts for quick access</span>
              <span className="tip">📖 Click "Read Full Post" to view details</span>
            </div>
          </div>
        </div>
      </div>

      {/* STYLES */}
      <style>{`
        .posts-container {
          padding: 40px 20px;
          background: linear-gradient(135deg, #0f2027 0%, #203a43 50%, #2c5364 100%);
          min-height: calc(100vh - 70px);
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
        }

        .posts-loading {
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
        .posts-header {
          max-width: 1200px;
          margin: 0 auto 40px;
          text-align: center;
        }

        .header-content {
          margin-bottom: 40px;
        }

        .posts-title {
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

        .posts-subtitle {
          color: rgba(255, 255, 255, 0.8);
          font-size: 1.2rem;
          max-width: 600px;
          margin: 0 auto;
          line-height: 1.6;
        }

        /* Stats */
        .posts-stats {
          display: flex;
          justify-content: center;
          gap: 30px;
          flex-wrap: wrap;
          max-width: 800px;
          margin: 0 auto;
        }

        .stat-item {
          background: rgba(255, 255, 255, 0.1);
          backdrop-filter: blur(10px);
          border: 1px solid rgba(255, 255, 255, 0.2);
          border-radius: 20px;
          padding: 25px;
          display: flex;
          align-items: center;
          gap: 20px;
          min-width: 200px;
          transition: all 0.3s ease;
        }

        .stat-item:hover {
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
        .stat-icon.favorite { background: rgba(255, 220, 0, 0.3); }
        .stat-icon.users { background: rgba(255, 107, 107, 0.3); }

        .stat-info {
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
        .posts-content {
          max-width: 1200px;
          margin: 0 auto;
        }

        /* Add Post Section */
        .add-post-section {
          margin-bottom: 30px;
        }

        .add-post-btn {
          background: linear-gradient(135deg, #00b4db 0%, #0083b0 100%);
          color: white;
          border: none;
          padding: 16px 30px;
          border-radius: 12px;
          font-size: 16px;
          font-weight: 600;
          cursor: pointer;
          display: flex;
          align-items: center;
          gap: 10px;
          transition: all 0.3s ease;
          box-shadow: 0 5px 15px rgba(0, 180, 219, 0.3);
        }

        .add-post-btn:hover {
          transform: translateY(-3px);
          box-shadow: 0 10px 25px rgba(0, 180, 219, 0.5);
        }

        .add-post-form-card {
          background: rgba(255, 255, 255, 0.1);
          backdrop-filter: blur(10px);
          border: 1px solid rgba(255, 255, 255, 0.2);
          border-radius: 20px;
          padding: 30px;
          margin-top: 20px;
          box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
        }

        .form-title {
          color: white;
          font-size: 1.5rem;
          margin-bottom: 25px;
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .form-group {
          margin-bottom: 20px;
        }

        .form-label {
          display: block;
          color: rgba(255, 255, 255, 0.9);
          margin-bottom: 8px;
          font-weight: 500;
        }

        .form-input,
        .form-textarea,
        .form-select {
          width: 100%;
          padding: 16px 20px;
          border: 2px solid rgba(0, 180, 219, 0.3);
          border-radius: 12px;
          background: rgba(255, 255, 255, 0.05);
          color: white;
          font-size: 16px;
          transition: all 0.3s ease;
        }

        .form-input:focus,
        .form-textarea:focus,
        .form-select:focus {
          outline: none;
          border-color: #00b4db;
          box-shadow: 0 0 0 3px rgba(0, 180, 219, 0.1);
          background: rgba(255, 255, 255, 0.1);
        }

        .form-input::placeholder,
        .form-textarea::placeholder {
          color: rgba(255, 255, 255, 0.5);
        }

        .form-textarea {
          resize: vertical;
          min-height: 100px;
        }

        .submit-post-btn {
          background: linear-gradient(135deg, #4cd964 0%, #2ecc71 100%);
          color: white;
          border: none;
          padding: 16px 30px;
          border-radius: 12px;
          font-size: 16px;
          font-weight: 600;
          cursor: pointer;
          display: flex;
          align-items: center;
          gap: 10px;
          transition: all 0.3s ease;
          width: 100%;
          justify-content: center;
        }

        .submit-post-btn:hover {
          transform: translateY(-3px);
          box-shadow: 0 8px 20px rgba(76, 217, 100, 0.4);
        }

        /* Controls Section */
        .controls-section {
          background: rgba(255, 255, 255, 0.05);
          backdrop-filter: blur(10px);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 20px;
          padding: 25px;
          margin-bottom: 25px;
        }

        .search-container {
          position: relative;
          margin-bottom: 20px;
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

        .filter-container {
          display: flex;
          flex-direction: column;
          gap: 10px;
        }

        .filter-label {
          color: rgba(255, 255, 255, 0.9);
          font-weight: 500;
          font-size: 14px;
        }

        .filter-buttons {
          display: flex;
          gap: 10px;
          flex-wrap: wrap;
          align-items: center;
        }

        .filter-btn {
          padding: 10px 20px;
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

        .user-select {
          padding: 10px 15px;
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 8px;
          color: white;
          font-size: 14px;
          cursor: pointer;
          min-width: 120px;
        }

        .user-select:focus {
          outline: none;
          border-color: rgba(0, 180, 219, 0.5);
        }

        /* Active Filter */
        .active-filter {
          display: flex;
          align-items: center;
          justify-content: space-between;
          background: rgba(0, 180, 219, 0.1);
          border: 1px solid rgba(0, 180, 219, 0.3);
          border-radius: 12px;
          padding: 15px 20px;
          margin-bottom: 25px;
        }

        .filter-badge {
          display: flex;
          align-items: center;
          gap: 10px;
          color: #00d4ff;
          font-weight: 600;
          font-size: 14px;
        }

        .clear-filter {
          background: none;
          border: none;
          color: rgba(255, 255, 255, 0.6);
          cursor: pointer;
          font-size: 16px;
          padding: 0;
          width: 20px;
          height: 20px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .clear-filter:hover {
          color: white;
        }

        .filter-count {
          color: rgba(255, 255, 255, 0.7);
          font-size: 14px;
        }

        /* Posts Grid */
        .posts-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
          gap: 25px;
          margin-bottom: 30px;
        }

        .post-card {
          background: rgba(255, 255, 255, 0.1);
          backdrop-filter: blur(10px);
          border: 1px solid rgba(255, 255, 255, 0.2);
          border-radius: 20px;
          padding: 25px;
          transition: all 0.3s ease;
          position: relative;
          overflow: hidden;
        }

        .post-card:hover {
          transform: translateY(-5px);
          background: rgba(255, 255, 255, 0.15);
          border-color: rgba(0, 180, 219, 0.3);
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
        }

        .post-card.favorite {
          background: rgba(255, 220, 0, 0.1);
          border-color: rgba(255, 220, 0, 0.3);
        }

        .post-card.favorite:hover {
          background: rgba(255, 220, 0, 0.15);
        }

        .post-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 20px;
        }

        .user-info {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .user-avatar {
          width: 40px;
          height: 40px;
          border-radius: 50%;
          background: linear-gradient(135deg, #ff6b6b 0%, #ffd93d 100%);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 18px;
        }

        .user-details {
          display: flex;
          flex-direction: column;
        }

        .user-name {
          color: white;
          font-weight: 600;
          font-size: 14px;
        }

        .post-id {
          color: rgba(255, 255, 255, 0.5);
          font-size: 12px;
        }

        .favorite-btn {
          width: 36px;
          height: 36px;
          border-radius: 8px;
          border: 1px solid rgba(255, 255, 255, 0.1);
          background: rgba(255, 255, 255, 0.05);
          color: white;
          font-size: 18px;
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

        .post-content {
          margin-bottom: 20px;
        }

        .post-title {
          color: white;
          font-size: 18px;
          font-weight: 600;
          margin: 0 0 15px 0;
          line-height: 1.4;
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }

        .post-body {
          color: rgba(255, 255, 255, 0.8);
          font-size: 14px;
          line-height: 1.6;
          margin: 0;
          display: -webkit-box;
          -webkit-line-clamp: 3;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }

        .post-footer {
          display: flex;
          justify-content: space-between;
          align-items: center;
          border-top: 1px solid rgba(255, 255, 255, 0.1);
          padding-top: 15px;
        }

        .read-more-btn {
          background: linear-gradient(135deg, #00b4db 0%, #0083b0 100%);
          color: white;
          text-decoration: none;
          padding: 10px 20px;
          border-radius: 8px;
          font-size: 14px;
          font-weight: 500;
          display: flex;
          align-items: center;
          gap: 8px;
          transition: all 0.3s ease;
        }

        .read-more-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 5px 15px rgba(0, 180, 219, 0.3);
        }

        .post-actions {
          display: flex;
          gap: 5px;
        }

        .action-btn {
          width: 32px;
          height: 32px;
          border-radius: 6px;
          border: 1px solid rgba(255, 255, 255, 0.1);
          background: rgba(255, 255, 255, 0.05);
          color: white;
          font-size: 14px;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.3s ease;
        }

        .action-btn:hover {
          transform: translateY(-2px);
        }

        .action-btn.like:hover {
          background: rgba(255, 107, 107, 0.2);
          border-color: rgba(255, 107, 107, 0.3);
        }

        .action-btn.comment:hover {
          background: rgba(76, 217, 100, 0.2);
          border-color: rgba(76, 217, 100, 0.3);
        }

        .action-btn.share:hover {
          background: rgba(0, 180, 219, 0.2);
          border-color: rgba(0, 180, 219, 0.3);
        }

        /* Empty State */
        .empty-state {
          grid-column: 1 / -1;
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
        .posts-footer {
          background: rgba(255, 255, 255, 0.05);
          backdrop-filter: blur(10px);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 15px;
          padding: 20px;
        }

        .footer-info {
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
          text-align: right;
        }

        .tip {
          color: rgba(255, 255, 255, 0.6);
          font-size: 12px;
          display: flex;
          align-items: center;
          gap: 8px;
          justify-content: flex-end;
        }

        /* Responsive */
        @media (max-width: 1024px) {
          .posts-grid {
            grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
          }
        }

        @media (max-width: 768px) {
          .posts-title {
            font-size: 2.2rem;
          }

          .posts-stats {
            flex-direction: column;
            align-items: center;
          }

          .stat-item {
            width: 100%;
            max-width: 300px;
          }

          .posts-grid {
            grid-template-columns: 1fr;
          }

          .post-card {
            padding: 20px;
          }

          .footer-info {
            flex-direction: column;
            align-items: flex-start;
          }

          .footer-tips {
            text-align: left;
            width: 100%;
          }
        }

        @media (max-width: 480px) {
          .posts-container {
            padding: 20px 15px;
          }

          .posts-title {
            font-size: 1.8rem;
          }

          .title-icon {
            font-size: 1.8rem;
          }

          .controls-section {
            padding: 20px;
          }

          .filter-buttons {
            flex-direction: column;
            align-items: stretch;
          }

          .filter-btn {
            text-align: center;
          }

          .post-footer {
            flex-direction: column;
            gap: 15px;
            align-items: stretch;
          }

          .read-more-btn {
            justify-content: center;
          }

          .post-actions {
            justify-content: center;
          }
        }
      `}</style>
    </div>
  );
}

export default Posts;