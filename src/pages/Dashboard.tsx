import React from 'react';
import { Thermometer, Droplets, Sprout, TrendingUp } from 'lucide-react';
import { StatCard } from '../components/StatCard';
import { SensorChart } from '../components/SensorChart';
import { useSensorData } from '../hooks/useSensorData';

export const Dashboard: React.FC = () => {
  const { temperatureData, humidityData, soilHumidityData, loading, error } = useSensorData();

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-4">
        <p className="text-red-800 dark:text-red-200">{error}</p>
      </div>
    );
  }

  const getLatestValue = (data: any[]) => data.length > 0 ? data[data.length - 1].valor : 0;
  const getAverage = (data: any[]) => data.length > 0 ? 
    (data.reduce((sum, item) => sum + item.valor, 0) / data.length).toFixed(1) : '0';

  const latestTemp = getLatestValue(temperatureData);
  const latestHumidity = getLatestValue(humidityData);
  const latestSoilHumidity = getLatestValue(soilHumidityData);
  const avgTemp = getAverage(temperatureData);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Dashboard General</h1>
          <p className="text-gray-600 dark:text-gray-400">Vista general del sistema de riego inteligente</p>
        </div>
        <div className="bg-gradient-to-r from-blue-500 to-green-500 text-white px-4 py-2 rounded-lg">
          <span className="font-medium">Sistema Activo</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Temperatura"
          value={latestTemp}
          unit="°C"
          icon={Thermometer}
          color="red"
          trend={{ value: 2.5, isPositive: true }}
        />
        <StatCard
          title="Humedad del Aire"
          value={latestHumidity}
          unit="%"
          icon={Droplets}
          color="blue"
          trend={{ value: 1.2, isPositive: false }}
        />
        <StatCard
          title="Humedad del Suelo"
          value={latestSoilHumidity}
          unit="%"
          icon={Sprout}
          color="green"
          trend={{ value: 3.1, isPositive: true }}
        />
        <StatCard
          title="Promedio Temp."
          value={avgTemp}
          unit="°C"
          icon={TrendingUp}
          color="purple"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <SensorChart
          data={temperatureData.slice(-20)}
          title="Temperatura Reciente"
          dataKey="temperatura"
          color="#ef4444"
          unit="°C"
        />
        <SensorChart
          data={humidityData.slice(-20)}
          title="Humedad del Aire Reciente"
          dataKey="humedad"
          color="#3b82f6"
          unit="%"
        />
      </div>

      <div className="grid grid-cols-1">
        <SensorChart
          data={soilHumidityData.slice(-20)}
          title="Humedad del Suelo Reciente"
          dataKey="humedadSuelo"
          color="#10b981"
          unit="%"
        />
      </div>
    </div>
  );
};