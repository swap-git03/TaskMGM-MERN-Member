import apiClient from "../../api/api"
export const login = (email, password) => apiClient.post('/user/login',{email, password});


export const register = (data) => apiClient.post('/user/register', data);

export const getCurrentUser = async () => apiClient.get('/user/getUserInfo');