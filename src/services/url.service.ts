import api from "./api";

export interface CreateUrlData {
  originalUrl: string;
}

export const createShortUrl = async (data: CreateUrlData) => {
  const response = await api.post("/url/create", data);
  return response.data;
};

export const getMyUrls = async () => {
  const response = await api.get("/url/my-urls");
  return response.data;
};

export const redirectToShortUrl = async (shortCode: string) => {
  const response = await api.get(`/url/${shortCode}`);
  return response.data;
};