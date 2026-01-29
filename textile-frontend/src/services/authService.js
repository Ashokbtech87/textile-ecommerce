import api from './api';

const API_URL = '/auth';

const register = async (userData) => {
  const response = await api.post(`${API_URL}/register`, userData);
  return response.data;
};

const login = async (userData) => {
  const response = await api.post(`${API_URL}/login`, userData);
  if (response.data.token) {
    localStorage.setItem('user', JSON.stringify(response.data));
  }
  return response.data;
};

const logout = () => {
  localStorage.removeItem('user');
};

const authService = {
  register,
  login,
  logout,
};

export default authService;