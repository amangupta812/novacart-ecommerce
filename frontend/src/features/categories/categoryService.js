import axios from '../../api/axios';
import { API_ROUTES } from '../../constants/apiRoutes';

const categoryService = {
    getAllCategories: async () => {
        const response = await axios.get(API_ROUTES.CATEGORIES);
        return response.data;
    },

    getCategoryById: async (id) => {
        const response = await axios.get(`${API_ROUTES.CATEGORIES}/${id}`);
        return response.data;
    },

    createCategory: async (categoryData) => {
        const response = await axios.post(API_ROUTES.CATEGORIES, categoryData);
        return response.data;
    },

    updateCategory: async (id, categoryData) => {
        const response = await axios.put(`${API_ROUTES.CATEGORIES}/${id}`, categoryData);
        return response.data;
    },

    deleteCategory: async (id) => {
        const response = await axios.delete(`${API_ROUTES.CATEGORIES}/${id}`);
        return response.data;
    }
};

export default categoryService;
