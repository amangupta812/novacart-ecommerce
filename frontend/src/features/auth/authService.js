import axios from '../../api/axios';
import { API_ROUTES } from '../../constants/apiRoutes';

const authService = {
    login: async (credentials) => {
        const response = await axios.post(API_ROUTES.LOGIN, credentials);
        return response.data;
    },
    register: async (userData) => {
        const response = await axios.post(API_ROUTES.REGISTER, userData);
        return response.data;
    },
    getProfile: async () => {
        const response = await axios.get(API_ROUTES.PROFILE);
        return response.data;
    },
    updateProfile: async (userData) => {
        const response = await axios.put(API_ROUTES.PROFILE, userData);
        return response.data;
    },
};

export default authService;
