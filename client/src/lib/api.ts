import { apiRequest } from "./queryClient";
import { LoginData, InsertUser, ContactData } from "@shared/schema";

export const authAPI = {
  login: async (data: LoginData) => {
    const response = await apiRequest("POST", "/api/auth/login", data);
    return response.json();
  },

  register: async (data: InsertUser) => {
    const response = await apiRequest("POST", "/api/auth/register", data);
    return response.json();
  },
};

export const healthAPI = {
  analyze: async (data: { type: string; data: any; userId: string }) => {
    const response = await apiRequest("POST", "/api/analyze", data);
    return response.json();
  },

  createReport: async (data: any) => {
    const response = await apiRequest("POST", "/api/reports", data);
    return response.json();
  },
};

export const contactAPI = {
  sendMessage: async (data: ContactData) => {
    const response = await apiRequest("POST", "/api/contact", data);
    return response.json();
  },
};
