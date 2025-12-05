import api from './api';
import { setItem, deleteItem } from './storage';

export const login = async (email, password) => {
  const response = await api.post('/auth/login/', { email, password });
  const { access, refresh } = response.data;
  await setItem('access_token', access);
  await setItem('refresh_token', refresh);
  return response.data;
};

export const logout = async () => {
  await deleteItem('access_token');
  await deleteItem('refresh_token');
};

export const getProfile = async () => {
  const response = await api.get('/auth/me/');
  return response.data;
};
