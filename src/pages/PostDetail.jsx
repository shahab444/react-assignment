import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';

function PostDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [comments, setComments] = useState([]);
  const [showComments, setShowComments] = useState(true);
  const [favorite, setFavorite] = useState(false);
  const [newComment, setNewComment] = useState('');

  useEffect(() => {
    // Load favorites from localStorage
    const savedFavorites = JSON.parse(localStorage.getItem('postFavorites')) || [];
    setFavorite(savedFavorites.includes(parseInt(id)));

    // Fetch post details
    fetch(`https://jsonplaceholder.typicode.com/posts/${id}`)
      .then(res => res.json())
      .then(data => {
        setPost(data);
        
        // Fetch comments for this post
        fetch(`https://jsonplaceholder.typicode.com/posts/${id}/comments`)
          .then(res => res.json())
          .then(commentsData => {
            setComments(commentsData);
            setLoading(false);
          });
      })
      .catch(error => {
        console.error('Error fetching post:', error);
        setLoading(false);
      });
  }, [id]);

  // Toggle favorite
  const toggleFavorite = () => {
    const savedFavorites = JSON.parse(localStorage.getItem('postFavorites')) || [];
    let newFavorites;
    
    if (favorite) {
      newFavorites = savedFavorites.filter(favId => favId !== parseInt(id));
    } else {
      newFavorites = [...savedFavorites, parseInt(id)];
    }
    
    localStorage.setItem('postFavorites', JSON.stringify(newFavorites));
    setFavorite(!favorite);
  };

  // Add new comment
  const handleAddComment = (e) => {
    e.preventDefault();
    if (!newComment.trim()) return;

    const newCommentItem = {
      id: Date.now(),
      postId: parseInt(id),
      name: "You",
      email: "user@example.com",
      body: newComment,
      isNew: true
    };

    setComments([newCommentItem, ...comments]);
    setNewComment('');
  };

  // Copy post content
  const copyToClipboard = () => {
    if (!post) return;
    const text = `${post.title}\n\n${post.body}`;
    navigator.clipboard.writeText(text);
    alert('Post content copied to clipboard!');
  };

  if (loading) {
    return (
      <div className="post-detail-loading">
        <div className="loading-spinner"></div>
        <p>Loading Post Details...</p>
      </div>
    );
  }

  if (!post) {
    return (
      <div className="post-not-found">
        <div className="error-icon">😕</div>
        <h2>Post Not Found</h2>
        <p>The post you're looking for doesn't exist.</p>
        <Link to="/posts" className="back-btn">
          ← Back to Posts
        </Link>
      </div>
    );
  }

  return (
    <div className="post-detail-container">
      {/* Navigation */}
      <div className="detail-nav">
        <button className="back-button" onClick={() => navigate(-1)}>
          <span className="back-icon">←</span>
          Back to Posts
        </button>
        <div className="nav-actions">
          <button 
            className={`favorite-btn ${favorite ? 'active' : ''}`}
            onClick={toggleFavorite}
            title={favorite ? 'Remove from favorites' : 'Add to favorites'}
          >
            {favorite ? '⭐' : '☆'}
            {favorite ? ' Favorited' : ' Favorite'}
          </button>
          <button className="copy-btn" onClick={copyToClipboard} title="Copy post content">
            📋 Copy
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="post-detail-content">
        {/* Post Header */}
        <div className="post-header-detail">
          <div className="user-info-detail">
            <div className="user-avatar-detail">👤</div>
            <div className="user-details-detail">
              <div className="user-name-detail">User {post.userId}</div>
              <div className="post-id-detail">Post #{post.id}</div>
            </div>
          </div>
          <div className="post-meta">
            <span className="post-date">Published today</span>
            <span className="post-status">Public</span>
          </div>
        </div>

        {/* Post Title */}
        <h1 className="post-detail-title">{post.title}</h1>

        {/* Post Body */}
        <div className="post-detail-body">
          {post.body.split('\n').map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>

        {/* Post Stats */}
        <div className="post-stats">
          <div className="stat">
            <span className="stat-icon">👁️</span>
            <span className="stat-number">1,234</span>
            <span className="stat-label">Views</span>
          </div>
          <div className="stat">
            <span className="stat-icon">💬</span>
            <span className="stat-number">{comments.length}</span>
            <span className="stat-label">Comments</span>
          </div>
          <div className="stat">
            <span className="stat-icon">👍</span>
            <span className="stat-number">89</span>
            <span className="stat-label">Likes</span>
          </div>
          <div className="stat">
            <span className="stat-icon">↗️</span>
            <span className="stat-number">24</span>
            <span className="stat-label">Shares</span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="post-actions-detail">
          <button className="action-btn like-btn">
            <span className="action-icon">👍</span>
            Like
          </button>
          <button 
            className="action-btn comment-toggle"
            onClick={() => setShowComments(!showComments)}
          >
            <span className="action-icon">💬</span>
            {showComments ? 'Hide Comments' : 'Show Comments'}
          </button>
          <button className="action-btn share-btn">
            <span className="action-icon">↗️</span>
            Share
          </button>
          <button className="action-btn save-btn">
            <span className="action-icon">💾</span>
            Save
          </button>
        </div>

        {/* Comments Section */}
        <div className={`comments-section ${showComments ? 'visible' : 'hidden'}`}>
          <div className="comments-header">
            <h3 className="comments-title">
              <span className="comments-icon">💬</span>
              Comments ({comments.length})
            </h3>
            <button 
              className="toggle-comments"
              onClick={() => setShowComments(!showComments)}
            >
              {showComments ? '▲' : '▼'}
            </button>
          </div>

          {/* Add Comment Form */}
          <form onSubmit={handleAddComment} className="add-comment-form">
            <div className="comment-input-group">
              <div className="comment-avatar">👤</div>
              <input
                type="text"
                placeholder="Add a comment..."
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                className="comment-input"
              />
              <button type="submit" className="submit-comment">
                Post
              </button>
            </div>
          </form>

          {/* Comments List */}
          <div className="comments-list">
            {comments.map(comment => (
              <div 
                key={comment.id} 
                className={`comment-item ${comment.isNew ? 'new-comment' : ''}`}
              >
                <div className="comment-avatar">👤</div>
                <div className="comment-content">
                  <div className="comment-header">
                    <div className="comment-author">{comment.name}</div>
                    <div className="comment-email">{comment.email}</div>
                    {comment.isNew && <span className="new-badge">New</span>}
                  </div>
                  <p className="comment-body">{comment.body}</p>
                  <div className="comment-footer">
                    <span className="comment-time">Just now</span>
                    <button className="comment-reply">Reply</button>
                    <button className="comment-like">👍 0</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Related Posts */}
      <div className="related-posts">
        <h3 className="related-title">
          <span className="related-icon">📚</span>
          You might also like
        </h3>
        <div className="related-grid">
          {[1, 2, 3].map(i => (
            <Link to={`/posts/${parseInt(id) + i}`} key={i} className="related-post">
              <div className="related-post-content">
                <h4>Related Post #{parseInt(id) + i}</h4>
                <p>This is a related post that you might find interesting...</p>
                <div className="related-post-meta">
                  <span>👤 User {post.userId}</span>
                  <span>📖 5 min read</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Footer */}
      <div className="post-detail-footer">
        <div className="footer-content">
          <p className="footer-note">
            📝 This post is part of the React Assignment by <strong>Mohamad Ali Shamol</strong>
          </p>
          <div className="footer-links">
            <Link to="/">Home</Link>
            <Link to="/todos">Todos</Link>
            <Link to="/posts">All Posts</Link>
          </div>
        </div>
      </div>

      {/* STYLES */}
      <style>{`
        .post-detail-container {
          padding: 40px 20px;
          background: linear-gradient(135deg, #0f2027 0%, #203a43 50%, #2c5364 100%);
          min-height: calc(100vh - 70px);
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
        }

        .post-detail-loading,
        .post-not-found {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          height: calc(100vh - 70px);
          color: white;
          text-align: center;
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

        .error-icon {
          font-size: 60px;
          margin-bottom: 20px;
          opacity: 0.8;
        }

        .post-not-found h2 {
          color: white;
          font-size: 2rem;
          margin-bottom: 10px;
        }

        .post-not-found p {
          color: rgba(255, 255, 255, 0.8);
          margin-bottom: 30px;
          font-size: 1.1rem;
        }

        /* Navigation */
        .detail-nav {
          max-width: 800px;
          margin: 0 auto 30px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 15px;
        }

        .back-button {
          background: rgba(255, 255, 255, 0.1);
          border: 1px solid rgba(255, 255, 255, 0.2);
          border-radius: 12px;
          color: white;
          padding: 12px 24px;
          font-size: 16px;
          cursor: pointer;
          display: flex;
          align-items: center;
          gap: 10px;
          transition: all 0.3s ease;
          text-decoration: none;
        }

        .back-button:hover {
          background: rgba(255, 255, 255, 0.2);
          transform: translateX(-5px);
        }

        .back-icon {
          font-size: 18px;
        }

        .nav-actions {
          display: flex;
          gap: 10px;
        }

        .favorite-btn,
        .copy-btn {
          padding: 12px 20px;
          border-radius: 12px;
          border: 1px solid rgba(255, 255, 255, 0.2);
          background: rgba(255, 255, 255, 0.1);
          color: white;
          font-size: 14px;
          font-weight: 500;
          cursor: pointer;
          display: flex;
          align-items: center;
          gap: 8px;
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

        .copy-btn:hover {
          background: rgba(0, 180, 219, 0.2);
          border-color: rgba(0, 180, 219, 0.3);
          color: #00d4ff;
        }

        /* Main Content */
        .post-detail-content {
          max-width: 800px;
          margin: 0 auto;
          background: rgba(255, 255, 255, 0.1);
          backdrop-filter: blur(10px);
          border: 1px solid rgba(255, 255, 255, 0.2);
          border-radius: 24px;
          padding: 40px;
          margin-bottom: 40px;
          box-shadow: 0 20px 40px rgba(0, 0, 0, 0.2);
        }

        /* Post Header */
        .post-header-detail {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 30px;
          padding-bottom: 20px;
          border-bottom: 1px solid rgba(255, 255, 255, 0.1);
        }

        .user-info-detail {
          display: flex;
          align-items: center;
          gap: 15px;
        }

        .user-avatar-detail {
          width: 50px;
          height: 50px;
          border-radius: 50%;
          background: linear-gradient(135deg, #ff6b6b 0%, #ffd93d 100%);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 22px;
        }

        .user-details-detail {
          display: flex;
          flex-direction: column;
        }

        .user-name-detail {
          color: white;
          font-weight: 600;
          font-size: 16px;
        }

        .post-id-detail {
          color: rgba(255, 255, 255, 0.5);
          font-size: 12px;
        }

        .post-meta {
          display: flex;
          flex-direction: column;
          align-items: flex-end;
          gap: 5px;
        }

        .post-date {
          color: rgba(255, 255, 255, 0.7);
          font-size: 12px;
        }

        .post-status {
          background: rgba(76, 217, 100, 0.2);
          color: #4cd964;
          padding: 4px 12px;
          border-radius: 20px;
          font-size: 12px;
          font-weight: 600;
        }

        /* Post Title */
        .post-detail-title {
          color: white;
          font-size: 2.5rem;
          font-weight: 700;
          margin: 0 0 30px 0;
          line-height: 1.3;
          background: linear-gradient(90deg, #00b4db, #00d4ff);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        /* Post Body */
        .post-detail-body {
          color: rgba(255, 255, 255, 0.9);
          font-size: 1.1rem;
          line-height: 1.8;
          margin-bottom: 40px;
        }

        .post-detail-body p {
          margin-bottom: 20px;
        }

        .post-detail-body p:last-child {
          margin-bottom: 0;
        }

        /* Post Stats */
        .post-stats {
          display: flex;
          justify-content: space-around;
          background: rgba(255, 255, 255, 0.05);
          border-radius: 15px;
          padding: 20px;
          margin-bottom: 30px;
          border: 1px solid rgba(255, 255, 255, 0.1);
        }

        .stat {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 8px;
        }

        .stat-icon {
          font-size: 24px;
        }

        .stat-number {
          color: white;
          font-size: 1.5rem;
          font-weight: 700;
        }

        .stat-label {
          color: rgba(255, 255, 255, 0.6);
          font-size: 12px;
          text-transform: uppercase;
          letter-spacing: 1px;
        }

        /* Action Buttons */
        .post-actions-detail {
          display: flex;
          gap: 10px;
          margin-bottom: 40px;
          flex-wrap: wrap;
        }

        .action-btn {
          flex: 1;
          padding: 16px 20px;
          border-radius: 12px;
          border: 1px solid rgba(255, 255, 255, 0.2);
          background: rgba(255, 255, 255, 0.05);
          color: white;
          font-size: 16px;
          font-weight: 500;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          transition: all 0.3s ease;
          min-width: 150px;
        }

        .action-btn:hover {
          background: rgba(255, 255, 255, 0.1);
          transform: translateY(-3px);
        }

        .like-btn:hover {
          background: rgba(255, 107, 107, 0.2);
          border-color: rgba(255, 107, 107, 0.3);
        }

        .comment-toggle:hover {
          background: rgba(0, 180, 219, 0.2);
          border-color: rgba(0, 180, 219, 0.3);
        }

        .share-btn:hover {
          background: rgba(76, 217, 100, 0.2);
          border-color: rgba(76, 217, 100, 0.3);
        }

        .save-btn:hover {
          background: rgba(255, 220, 0, 0.2);
          border-color: rgba(255, 220, 0, 0.3);
        }

        /* Comments Section */
        .comments-section {
          transition: all 0.3s ease;
        }

        .comments-section.hidden .comments-list,
        .comments-section.hidden .add-comment-form {
          display: none;
        }

        .comments-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 25px;
        }

        .comments-title {
          color: white;
          font-size: 1.5rem;
          margin: 0;
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .comments-icon {
          color: #00d4ff;
        }

        .toggle-comments {
          background: rgba(255, 255, 255, 0.1);
          border: 1px solid rgba(255, 255, 255, 0.2);
          border-radius: 8px;
          color: white;
          width: 36px;
          height: 36px;
          cursor: pointer;
          font-size: 16px;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.3s ease;
        }

        .toggle-comments:hover {
          background: rgba(255, 255, 255, 0.2);
        }

        /* Add Comment Form */
        .add-comment-form {
          margin-bottom: 30px;
        }

        .comment-input-group {
          display: flex;
          gap: 15px;
          align-items: center;
        }

        .comment-avatar {
          width: 40px;
          height: 40px;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.1);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 18px;
          flex-shrink: 0;
        }

        .comment-input {
          flex: 1;
          padding: 16px 20px;
          border: 2px solid rgba(255, 255, 255, 0.1);
          border-radius: 12px;
          background: rgba(255, 255, 255, 0.05);
          color: white;
          font-size: 16px;
          transition: all 0.3s ease;
        }

        .comment-input:focus {
          outline: none;
          border-color: rgba(0, 180, 219, 0.5);
          background: rgba(255, 255, 255, 0.1);
        }

        .comment-input::placeholder {
          color: rgba(255, 255, 255, 0.5);
        }

        .submit-comment {
          padding: 16px 30px;
          background: linear-gradient(135deg, #00b4db 0%, #0083b0 100%);
          color: white;
          border: none;
          border-radius: 12px;
          font-size: 16px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
          white-space: nowrap;
        }

        .submit-comment:hover {
          transform: translateY(-3px);
          box-shadow: 0 5px 15px rgba(0, 180, 219, 0.3);
        }

        /* Comments List */
        .comments-list {
          display: flex;
          flex-direction: column;
          gap: 20px;
        }

        .comment-item {
          display: flex;
          gap: 15px;
          padding: 20px;
          background: rgba(255, 255, 255, 0.05);
          border-radius: 15px;
          border: 1px solid transparent;
          transition: all 0.3s ease;
        }

        .comment-item:hover {
          background: rgba(255, 255, 255, 0.08);
          border-color: rgba(255, 255, 255, 0.1);
        }

        .comment-item.new-comment {
          background: rgba(0, 180, 219, 0.1);
          border-color: rgba(0, 180, 219, 0.2);
          animation: slideIn 0.5s ease;
        }

        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateY(-20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .comment-content {
          flex: 1;
        }

        .comment-header {
          display: flex;
          align-items: center;
          gap: 10px;
          margin-bottom: 10px;
          flex-wrap: wrap;
        }

        .comment-author {
          color: white;
          font-weight: 600;
          font-size: 14px;
        }

        .comment-email {
          color: rgba(255, 255, 255, 0.5);
          font-size: 12px;
        }

        .new-badge {
          background: #00d4ff;
          color: #0f2027;
          padding: 2px 8px;
          border-radius: 10px;
          font-size: 10px;
          font-weight: 600;
        }

        .comment-body {
          color: rgba(255, 255, 255, 0.8);
          font-size: 14px;
          line-height: 1.6;
          margin: 0 0 15px 0;
        }

        .comment-footer {
          display: flex;
          gap: 15px;
          align-items: center;
        }

        .comment-time {
          color: rgba(255, 255, 255, 0.5);
          font-size: 12px;
        }

        .comment-reply,
        .comment-like {
          background: none;
          border: none;
          color: rgba(255, 255, 255, 0.6);
          font-size: 12px;
          cursor: pointer;
          padding: 4px 8px;
          border-radius: 4px;
          transition: all 0.3s ease;
        }

        .comment-reply:hover,
        .comment-like:hover {
          color: white;
          background: rgba(255, 255, 255, 0.1);
        }

        /* Related Posts */
        .related-posts {
          max-width: 800px;
          margin: 0 auto 40px;
        }

        .related-title {
          color: white;
          font-size: 1.5rem;
          margin-bottom: 25px;
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .related-icon {
          color: #00d4ff;
        }

        .related-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 20px;
        }

        .related-post {
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 15px;
          padding: 20px;
          text-decoration: none;
          transition: all 0.3s ease;
          display: block;
        }

        .related-post:hover {
          background: rgba(255, 255, 255, 0.1);
          transform: translateY(-5px);
          border-color: rgba(0, 180, 219, 0.3);
        }

        .related-post-content h4 {
          color: white;
          font-size: 16px;
          margin: 0 0 10px 0;
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }

        .related-post-content p {
          color: rgba(255, 255, 255, 0.7);
          font-size: 14px;
          margin: 0 0 15px 0;
          line-height: 1.5;
          display: -webkit-box;
          -webkit-line-clamp: 3;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }

        .related-post-meta {
          display: flex;
          justify-content: space-between;
          color: rgba(255, 255, 255, 0.5);
          font-size: 12px;
        }

        /* Footer */
        .post-detail-footer {
          max-width: 800px;
          margin: 0 auto;
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 15px;
          padding: 25px;
          text-align: center;
        }

        .footer-content {
          display: flex;
          flex-direction: column;
          gap: 20px;
        }

        .footer-note {
          color: rgba(255, 255, 255, 0.8);
          font-size: 14px;
          margin: 0;
        }

        .footer-note strong {
          color: #00d4ff;
        }

        .footer-links {
          display: flex;
          justify-content: center;
          gap: 30px;
        }

        .footer-links a {
          color: rgba(255, 255, 255, 0.7);
          text-decoration: none;
          font-size: 14px;
          transition: all 0.3s ease;
        }

        .footer-links a:hover {
          color: #00d4ff;
        }

        /* Responsive */
        @media (max-width: 768px) {
          .post-detail-content {
            padding: 30px 20px;
          }

          .post-header-detail {
            flex-direction: column;
            align-items: flex-start;
            gap: 20px;
          }

          .post-meta {
            align-items: flex-start;
          }

          .post-detail-title {
            font-size: 2rem;
          }

          .post-stats {
            flex-wrap: wrap;
            gap: 20px;
          }

          .stat {
            flex: 1 0 calc(50% - 20px);
          }

          .post-actions-detail {
            flex-direction: column;
          }

          .action-btn {
            width: 100%;
          }

          .detail-nav {
            flex-direction: column;
            align-items: stretch;
          }

          .back-button {
            text-align: center;
            justify-content: center;
          }

          .nav-actions {
            justify-content: center;
          }

          .comment-input-group {
            flex-direction: column;
            align-items: stretch;
          }

          .comment-avatar {
            align-self: flex-start;
          }
        }

        @media (max-width: 480px) {
          .post-detail-container {
            padding: 20px 15px;
          }

          .post-detail-title {
            font-size: 1.8rem;
          }

          .post-detail-body {
            font-size: 1rem;
          }

          .footer-links {
            flex-direction: column;
            gap: 15px;
            align-items: center;
          }
        }
      `}</style>
    </div>
  );
}

export default PostDetail;