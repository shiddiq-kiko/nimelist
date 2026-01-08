import axios from 'axios';

const BASE_URL = 'https://api.jikan.moe/v4';

// Generic search function with support for all params
export const getAnimeSearch = async (params) => {
    // params: page, limit, q, type, score, min_score, max_score, status, rating, sfw, genres, genres_exclude, order_by, sort, letter, producers, start_date, end_date
    const queryString = new URLSearchParams({ ...params, sfw: true }).toString();
    const response = await axios.get(`${BASE_URL}/anime?${queryString}`);
    return response.data;
};

export const getMangaSearch = async (params) => {
    const queryString = new URLSearchParams({ ...params, sfw: true }).toString();
    const response = await axios.get(`${BASE_URL}/manga?${queryString}`);
    return response.data;
};

export const getAnimeGenres = async () => {
    const response = await axios.get(`${BASE_URL}/genres/anime`);
    return response.data.data;
};

export const getMangaGenres = async () => {
    const response = await axios.get(`${BASE_URL}/genres/manga`);
    return response.data.data;
};

// ... keep existing functions for backward compatibility or specific usage ...

export const searchAnime = async (query) => {
  const response = await axios.get(`${BASE_URL}/anime?q=${query}&sfw=true`);
  return response.data.data;
};

export const getTopAnime = async () => {
  const response = await axios.get(`${BASE_URL}/top/anime?sfw=true`);
  return response.data.data;
};

export const getTopAiringAnime = async () => {
  const response = await axios.get(`${BASE_URL}/top/anime?filter=airing&limit=10&sfw=true`);
  return response.data.data;
};

export const getAllTopAiringAnime = async (page = 1) => {
    const response = await axios.get(`${BASE_URL}/top/anime?filter=airing&page=${page}&sfw=true`);
    return response.data; 
};

export const getTopUpcomingAnime = async () => {
  const response = await axios.get(`${BASE_URL}/top/anime?filter=upcoming&limit=10&sfw=true`);
  return response.data.data;
};

export const getAllTopUpcomingAnime = async (page = 1) => {
    const response = await axios.get(`${BASE_URL}/top/anime?filter=upcoming&page=${page}&sfw=true`);
    return response.data;
};

export const searchManga = async (query) => {
  const response = await axios.get(`${BASE_URL}/manga?q=${query}&sfw=true`);
  return response.data.data;
};

export const getTopManga = async () => {
  const response = await axios.get(`${BASE_URL}/top/manga?limit=10&sfw=true`);
  return response.data.data;
};

export const getDetail = async (type, id) => {
    const response = await axios.get(`${BASE_URL}/${type}/${id}/full`);
    return response.data.data;
}

export const getAnimeCharacters = async (id) => {
  const response = await axios.get(`${BASE_URL}/anime/${id}/characters`);
  return response.data.data;
};

export const getMangaCharacters = async (id) => {
    const response = await axios.get(`${BASE_URL}/manga/${id}/characters`);
    return response.data.data;
};

export const getNews = async (type, id) => {
    const response = await axios.get(`${BASE_URL}/${type}/${id}/news`);
    return response.data.data;
};

export const getCharacter = async (id) => {
    const response = await axios.get(`${BASE_URL}/characters/${id}/full`);
    return response.data.data;
};

export const getPerson = async (id) => {
    const response = await axios.get(`${BASE_URL}/people/${id}/full`);
    return response.data.data;
};
