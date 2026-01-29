import api from './api';

const API_URL = '/products';
const CATEGORY_URL = '/categories';

const getProducts = async (params = {}) => {
  const { page = 0, size = 12, sortBy = 'id', sortDir = 'desc' } = params;
  const response = await api.get(
    `${API_URL}?page=${page}&size=${size}&sortBy=${sortBy}&sortDir=${sortDir}`
  );
  return response.data;
};

const getProduct = async (id) => {
  const response = await api.get(`${API_URL}/${id}`);
  return response.data;
};

const getCategories = async () => {
  const response = await api.get(CATEGORY_URL);
  return response.data;
};

const searchProducts = async (params) => {
  const { keyword, page = 0, size = 12 } = params;
  const response = await api.get(
    `${API_URL}/search?keyword=${keyword}&page=${page}&size=${size}`
  );
  return response.data;
};

const getProductsByCategory = async (categoryId, params = {}) => {
  const { page = 0, size = 12 } = params;
  const response = await api.get(
    `${API_URL}/category/${categoryId}?page=${page}&size=${size}`
  );
  return response.data;
};

const productService = {
  getProducts,
  getProduct,
  getCategories,
  searchProducts,
  getProductsByCategory,
};

export default productService;