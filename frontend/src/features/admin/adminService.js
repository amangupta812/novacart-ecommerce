import axios from '../../api/axios';
import { API_ROUTES } from '../../constants/apiRoutes';

const adminService = {
    getStats: async () => {
        const response = await axios.get(`${API_ROUTES.ORDERS}/stats`);
        return response.data;
    },
    getAllUsers: async () => {
        const response = await axios.get(API_ROUTES.USERS);
        return response.data;
    },
    getAllOrders: async () => {
        const response = await axios.get(API_ROUTES.ORDERS);
        return response.data;
    },
    deleteUser: async (id) => {
        const response = await axios.delete(`${API_ROUTES.USERS}/${id}`);
        return response.data;
    },
    updateOrderStatus: async (id, status) => {
        const response = await axios.put(`${API_ROUTES.ORDERS}/${id}`, { orderStatus: status });
        return response.data;
    },
};

export default adminService;
