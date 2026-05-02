import axios from '../../api/axios';
import { API_ROUTES } from '../../constants/apiRoutes';

const paymentService = {
    createRazorpayOrder: async (amount) => {
        const response = await axios.post(`${API_ROUTES.PAYMENTS}/create-order`, { amount });
        return response.data;
    },
    verifyPayment: async (paymentData) => {
        const response = await axios.post(`${API_ROUTES.PAYMENTS}/verify`, paymentData);
        return response.data;
    },
};

export default paymentService;
