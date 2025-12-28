// src/services/userService.ts
import axios from 'axios';

export interface UserSettings {
  notifications: boolean;
  dark_mode: boolean;
}

export interface SettingsResponse {
  success: boolean;
  message: string;
  data: UserSettings;
}

const API_BASE_URL = 'http://localhost:1357/api/v1';

export const getUserSettings = async (): Promise<SettingsResponse> => {
  const response = await axios.get(`${API_BASE_URL}/users/settings`);
  return response.data;
};

export const updateUserSettings = async (settings: UserSettings): Promise<SettingsResponse> => {
  const response = await axios.patch(`${API_BASE_URL}/users/settings`, settings);
  return response.data;
};