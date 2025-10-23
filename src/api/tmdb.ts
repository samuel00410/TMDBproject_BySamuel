import axios from "axios";

const tmdb = axios.create({
  baseURL: import.meta.env.VITE_TMDB_BASE,
  params: { language: import.meta.env.VITE_TMDB_LANG },
});

tmdb.interceptors.request.use((config: any) => {
  config.params = config.params || {};
  config.params.api_key = import.meta.env.VITE_TMDB_API_KEY;
  return config;
});

export default tmdb;
