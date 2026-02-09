import React from 'react';
import { Link } from 'react-router-dom';

// এই কম্পোনেন্ট শুধু একটা পোস্ট দেখানোর দায়িত্ব নেবে
function PostCard({ post }) {
  return (
    <div style={{ 
      border: '1px solid #ddd', 
      padding: '20px', 
      borderRadius: '8px', 
      background: 'white',
      boxShadow: '0 2px 5px rgba(0,0,0,0.1)'
    }}>
      <h3 style={{ marginTop: 0 }}>{post.title}</h3>
      <p>{post.body.substring(0, 50)}...</p>
      
      <Link to={`/posts/${post.id}`}>
        <button style={{ 
          marginTop: '10px', 
          padding: '8px 16px', 
          background: '#007bff', 
          color: 'white', 
          border: 'none', 
          borderRadius: '4px',
          cursor: 'pointer'
        }}>
          Read More
        </button>
      </Link>
    </div>
  );
}

export default PostCard;