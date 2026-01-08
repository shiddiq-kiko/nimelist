import axios from 'axios';

const BASE_URL = 'https://api.jikan.moe/v4'; // Upgraded to v4

export const searchAnime = async (query) => {
  const response = await axios.get(`${BASE_URL}/anime?q=${query}&sfw=true`);
  return response.data.data;
};

export const getTopAnime = async () => {
  const response = await axios.get(`${BASE_URL}/top/anime?sfw=true`);
  return response.data.data;
};

export const searchManga = async (query) => {
  const response = await axios.get(`${BASE_URL}/manga?q=${query}&sfw=true`);
  return response.data.data;
};

export const getTopManga = async () => {
  const response = await axios.get(`${BASE_URL}/top/manga?sfw=true`);
  return response.data.data;
};

export const getDetail = async (type, id) => {
    const response = await axios.get(`${BASE_URL}/${type}/${id}/full`);
    return response.data.data;
}
