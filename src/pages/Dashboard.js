import React, { useState, useEffect, useCallback } from 'react';
import { useAuth } from '../context/AuthContext';
import Header from '../components/Header';
import UserCard from '../components/UserCard';
import Loader from '../components/Loader';
import ErrorMessage from '../components/ErrorMessage';
import userService from '../services/userService';
import '../styles/Dashboard.css';

/**
 * Dashboard Page
 * Protected page that displays user data from API
 */

const Dashboard = () => {
  const { user } = useAuth();
  const [users, setUsers] = useState([]);
  const [pagination, setPagination] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  /**
   * Fetch users from API
   */
  const fetchUsers = useCallback(async (page = 1) => {
    setIsLoading(true);
    setError(null);

    try {
      const result = await userService.getUsers(page);
      setUsers(result.users);
      setPagination(result.pagination);
      setCurrentPage(page);
    } catch (err) {
      setError(err.message || 'Failed to fetch users');
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Fetch users on mount
  useEffect(() => {
    fetchUsers(1);
  }, [fetchUsers]);

  /**
   * Handle page change
   */
  const handlePageChange = (page) => {
    if (page >= 1 && page <= (pagination?.totalPages || 1)) {
      fetchUsers(page);
    }
  };

  /**
   * Retry fetching data
   */
  const handleRetry = () => {
    fetchUsers(currentPage);
  };

  return (
    <div className="dashboard">
      <Header />
      
      <main className="dashboard-main">
        <div className="dashboard-container">
          {/* Welcome Section */}
          <section className="dashboard-welcome">
            <div className="dashboard-welcome-content">
              <h1>Welcome back!</h1>
              <p>
                Logged in as <strong>{user?.email || 'User'}</strong>
              </p>
            </div>
            <div className="dashboard-welcome-stats">
              <div className="stat-card">
                <div className="stat-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                    <circle cx="9" cy="7" r="4" />
                    <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                  </svg>
                </div>
                <div className="stat-content">
                  <span className="stat-value">{pagination?.total || 0}</span>
                  <span className="stat-label">Total Users</span>
                </div>
              </div>
              <div className="stat-card">
                <div className="stat-icon stat-icon--accent">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                    <line x1="16" y1="2" x2="16" y2="6" />
                    <line x1="8" y1="2" x2="8" y2="6" />
                    <line x1="3" y1="10" x2="21" y2="10" />
                  </svg>
                </div>
                <div className="stat-content">
                  <span className="stat-value">{pagination?.totalPages || 0}</span>
                  <span className="stat-label">Total Pages</span>
                </div>
              </div>
            </div>
          </section>

          {/* Users Section */}
          <section className="dashboard-users">
            <div className="section-header">
              <h2>User Directory</h2>
              <button 
                className="refresh-button"
                onClick={handleRetry}
                disabled={isLoading}
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M23 4v6h-6" />
                  <path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10" />
                </svg>
                Refresh
              </button>
            </div>

            {/* Loading State */}
            {isLoading && (
              <div className="dashboard-loading">
                <Loader message="Fetching users..." />
              </div>
            )}

            {/* Error State */}
            {error && !isLoading && (
              <ErrorMessage 
                message={error}
                onRetry={handleRetry}
                onDismiss={() => setError(null)}
              />
            )}

            {/* Users Grid */}
            {!isLoading && !error && (
              <>
                <div className="users-grid">
                  {users.map((user, index) => (
                    <UserCard key={user.id} user={user} index={index} />
                  ))}
                </div>

                {/* Pagination */}
                {pagination && pagination.totalPages > 1 && (
                  <div className="pagination">
                    <button
                      className="pagination-button"
                      onClick={() => handlePageChange(currentPage - 1)}
                      disabled={currentPage === 1}
                    >
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <polyline points="15,18 9,12 15,6" />
                      </svg>
                      Previous
                    </button>

                    <div className="pagination-pages">
                      {Array.from({ length: pagination.totalPages }, (_, i) => i + 1).map((page) => (
                        <button
                          key={page}
                          className={`pagination-page ${currentPage === page ? 'pagination-page--active' : ''}`}
                          onClick={() => handlePageChange(page)}
                        >
                          {page}
                        </button>
                      ))}
                    </div>

                    <button
                      className="pagination-button"
                      onClick={() => handlePageChange(currentPage + 1)}
                      disabled={currentPage === pagination.totalPages}
                    >
                      Next
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <polyline points="9,18 15,12 9,6" />
                      </svg>
                    </button>
                  </div>
                )}
              </>
            )}
          </section>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;

