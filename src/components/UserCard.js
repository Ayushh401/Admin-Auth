import React from 'react';
import '../styles/UserCard.css';

/**
 * User Card Component
 * Displays user information in a card format
 */

const UserCard = ({ user, index }) => {
  return (
    <div 
      className="user-card" 
      style={{ animationDelay: `${index * 0.1}s` }}
    >
      <div className="user-card-avatar">
        <img src={user.avatar} alt={`${user.first_name} ${user.last_name}`} />
        <div className="user-card-status"></div>
      </div>
      
      <div className="user-card-content">
        <h3 className="user-card-name">
          {user.first_name} {user.last_name}
        </h3>
        <p className="user-card-email">{user.email}</p>
        <div className="user-card-id">ID: {user.id}</div>
      </div>

      <div className="user-card-actions">
        <button className="user-card-action" title="View Profile">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
            <circle cx="12" cy="12" r="3" />
          </svg>
        </button>
        <button className="user-card-action" title="Edit User">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
            <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
          </svg>
        </button>
      </div>
    </div>
  );
};

export default UserCard;

