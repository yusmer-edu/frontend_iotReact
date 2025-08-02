import axios from 'axios';

const API_BASE_URL = 'http://localhost:3000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 5000,
});

// Interfaces para los datos
export interface SensorData {
  id: number;
  dispositivo: number;
  valor: number;
  fecha: string;
}

export interface DeviceData {
  id_dispositivo: number;
  nombre: string;
  ubicacion: string;
}

// Servicios de temperatura
export const temperatureService = {
  getAll: () => api.get<SensorData[]>('/temperatura'),
  getByDate: (fecha: string) => api.get<SensorData[]>(`/temperatura/fecha?fecha=${fecha}`),
  getDailyAverage: () => api.get<{ promedio: number }>('/temperatura/promedio-dia'),
};

// Servicios de humedad del aire
export const humidityService = {
  getAll: () => api.get<SensorData[]>('/humedad'),
  getByDate: (fecha: string) => api.get<SensorData[]>(`/humedad/fecha?fecha=${fecha}`),
  getDailyAverage: () => api.get<{ promedio: number }>('/humedad/promedio-dia'),
};

// Servicios de humedad del suelo
export const soilHumidityService = {
  getAll: () => api.get<SensorData[]>('/humedadSuelo'),
  getChartData: () => api.get<SensorData[]>('/humedadSuelo/grafico'),
};

export default api;