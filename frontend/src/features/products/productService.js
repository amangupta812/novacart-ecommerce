import axios from '../../api/axios';
import { API_ROUTES } from '../../constants/apiRoutes';

const productService = {
    getAllProducts: async () => {
        const response = await axios.get(API_ROUTES.PRODUCTS);
        return response.data;
    },
    getProductById: async (id) => {
        const response = await axios.get(`${API_ROUTES.PRODUCTS}/${id}`);
        return response.data;
    },
    createProduct: async (productData) => {
        const response = await axios.post(API_ROUTES.PRODUCTS, productData);
        return response.data;
    },
    deleteProduct: async (id) => {
        const response = await axios.delete(`${API_ROUTES.PRODUCTS}/${id}`);
        return response.data;
    },
};

export default productService;
