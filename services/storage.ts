import * as SecureStore from 'expo-secure-store';
import { Platform } from 'react-native';

const isWeb = Platform.OS === 'web';

export const setItem = async (key: string, value: string) => {
  if (isWeb) {
    try {
      localStorage.setItem(key, value);
    } catch (e) {
      console.error('Local storage unavailable:', e);
    }
  } else {
    await SecureStore.setItemAsync(key, value);
  }
};

export const getItem = async (key: string) => {
  if (isWeb) {
    try {
      return localStorage.getItem(key);
    } catch (e) {
      console.error('Local storage unavailable:', e);
      return null;
    }
  } else {
    return await SecureStore.getItemAsync(key);
  }
};

export const deleteItem = async (key: string) => {
  if (isWeb) {
    try {
      localStorage.removeItem(key);
    } catch (e) {
      console.error('Local storage unavailable:', e);
    }
  } else {
    await SecureStore.deleteItemAsync(key);
  }
};
