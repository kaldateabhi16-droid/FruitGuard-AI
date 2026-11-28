import api from './api';

export const getWeatherCurrent = async (city = null) => {
  const params = city ? { city } : {};
  const res = await api.get('/weather/current', { params });
  return res.data;
};

export const getWeatherForecast = async (params = {}) => {
  const res = await api.get('/weather/forecast', { params });
  return res.data;
};

export const getWeatherAnalysesHistory = async () => {
  const res = await api.get('/weather/analyses-history');
  return res.data;
};
