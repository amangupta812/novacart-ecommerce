import axios from '../../api/axios';
import { API_ROUTES } from '../../constants/apiRoutes';

const orderService = {
    createOrder: async (orderData) => {
        const response = await axios.post(API_ROUTES.ORDERS, orderData);
        return response.data;
    },
    getMyOrders: async () => {
        const response = await axios.get(`${API_ROUTES.ORDERS}/my-orders`);
        return response.data;
    },
    getOrderById: async (id) => {
        const response = await axios.get(`${API_ROUTES.ORDERS}/${id}`);
        return response.data;
    },
};

export default orderService;
