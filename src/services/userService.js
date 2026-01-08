import api from './api';

/**
 * User Service
 * Handles fetching user data from JSONPlaceholder API
 */

const userService = {
  /**
   * Fetch all users with pagination
   * JSONPlaceholder returns 10 users, we'll simulate pagination
   * @param {number} page - Page number (default: 1)
   * @param {number} limit - Items per page (default: 5)
   * @returns {Promise<{users: array, pagination: object}>}
   */
  async getUsers(page = 1, limit = 5) {
    try {
      const response = await api.get('/users');
      const allUsers = response.data;
      
      // Simulate pagination
      const startIndex = (page - 1) * limit;
      const endIndex = startIndex + limit;
      const paginatedUsers = allUsers.slice(startIndex, endIndex);
      
      // Transform user data to match our UI expectations
      const transformedUsers = paginatedUsers.map(user => ({
        id: user.id,
        first_name: user.name.split(' ')[0],
        last_name: user.name.split(' ').slice(1).join(' ') || '',
        email: user.email.toLowerCase(),
        avatar: `https://i.pravatar.cc/150?u=${user.id}`,
        company: user.company?.name || '',
        phone: user.phone,
        website: user.website,
      }));

      return {
        users: transformedUsers,
        pagination: {
          page,
          perPage: limit,
          total: allUsers.length,
          totalPages: Math.ceil(allUsers.length / limit),
        },
      };
    } catch (error) {
      const errorMessage = error.response?.data?.message || 'Failed to fetch users. Please try again.';
      throw new Error(errorMessage);
    }
  },

  /**
   * Fetch a single user by ID
   * @param {number} id - User ID
   * @returns {Promise<object>}
   */
  async getUserById(id) {
    try {
      const response = await api.get(`/users/${id}`);
      const user = response.data;
      
      return {
        id: user.id,
        first_name: user.name.split(' ')[0],
        last_name: user.name.split(' ').slice(1).join(' ') || '',
        email: user.email.toLowerCase(),
        avatar: `https://i.pravatar.cc/150?u=${user.id}`,
        company: user.company?.name || '',
        phone: user.phone,
        website: user.website,
        address: user.address,
      };
    } catch (error) {
      const errorMessage = error.response?.data?.message || 'Failed to fetch user details.';
      throw new Error(errorMessage);
    }
  },

  /**
   * Create a new user (simulated - JSONPlaceholder doesn't persist)
   * @param {object} userData - User data
   * @returns {Promise<object>}
   */
  async createUser(userData) {
    try {
      const response = await api.post('/users', userData);
      return response.data;
    } catch (error) {
      const errorMessage = error.response?.data?.message || 'Failed to create user.';
      throw new Error(errorMessage);
    }
  },

  /**
   * Update an existing user (simulated - JSONPlaceholder doesn't persist)
   * @param {number} id - User ID
   * @param {object} userData - Updated user data
   * @returns {Promise<object>}
   */
  async updateUser(id, userData) {
    try {
      const response = await api.put(`/users/${id}`, userData);
      return response.data;
    } catch (error) {
      const errorMessage = error.response?.data?.message || 'Failed to update user.';
      throw new Error(errorMessage);
    }
  },

  /**
   * Delete a user (simulated - JSONPlaceholder doesn't persist)
   * @param {number} id - User ID
   * @returns {Promise<void>}
   */
  async deleteUser(id) {
    try {
      await api.delete(`/users/${id}`);
    } catch (error) {
      const errorMessage = error.response?.data?.message || 'Failed to delete user.';
      throw new Error(errorMessage);
    }
  },
};

export default userService;
