import { useState, useEffect } from 'react';
import { temperatureService, humidityService, soilHumidityService, SensorData } from '../services/api';

export const useSensorData = (refreshInterval = 30000) => {
  const [temperatureData, setTemperatureData] = useState<SensorData[]>([]);
  const [humidityData, setHumidityData] = useState<SensorData[]>([]);
  const [soilHumidityData, setSoilHumidityData] = useState<SensorData[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchAllData = async () => {
    try {
      setLoading(true);
      const [tempResponse, humidityResponse, soilResponse] = await Promise.all([
        temperatureService.getAll(),
        humidityService.getAll(),
        soilHumidityService.getAll(),
      ]);

      setTemperatureData(tempResponse.data);
      setHumidityData(humidityResponse.data);
      setSoilHumidityData(soilResponse.data);
      setError(null);
    } catch (err) {
      setError('Error al cargar los datos de los sensores');
      console.error('Error fetching sensor data:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAllData();
    const interval = setInterval(fetchAllData, refreshInterval);
    return () => clearInterval(interval);
  }, [refreshInterval]);

  return {
    temperatureData,
    humidityData,
    soilHumidityData,
    loading,
    error,
    refresh: fetchAllData,
  };
};