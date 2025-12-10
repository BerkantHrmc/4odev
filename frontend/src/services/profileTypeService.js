import api from './api';

const PROFILE_TYPE_URL = '/profileTypes';

export const getProfileTypes = async () => {
  try {
    const response = await api.get(PROFILE_TYPE_URL);
    return response.data;
  } catch (error) {
    console.error("Profil türleri çekilemedi:", error);
    throw error;
  }
};