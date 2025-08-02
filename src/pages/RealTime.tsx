import React, { useState, useEffect } from 'react';
import { RefreshCw, Wifi, WifiOff } from 'lucide-react';
import { StatCard } from '../components/StatCard';
import { SensorChart } from '../components/SensorChart';
import { DataTable } from '../components/DataTable';
import { useSensorData } from '../hooks/useSensorData';
import { Thermometer, Droplets, Sprout } from 'lucide-react';

export const RealTime: React.FC = () => {
  const { temperatureData, humidityData, soilHumidityData, loading, error, refresh } = useSensorData(10000); // Actualizar cada 10 segundos
  const [lastUpdate, setLastUpdate] = useState(new Date());
  const [isConnected, setIsConnected] = useState(true);

  useEffect(() => {
    setLastUpdate(new Date());
    setIsConnected(!error);
  }, [temperatureData, humidityData, soilHumidityData, error]);

  const getLatestValue = (data: any[]) => data.length > 0 ? data[data.length - 1].valor : 0;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Datos en Tiempo Real</h1>
          <p className="text-gray-600 dark:text-gray-400">Monitoreo en vivo de todos los sensores</p>
        </div>
        <div className="flex items-center space-x-4">
          <div className={`flex items-center space-x-2 px-3 py-2 rounded-lg ${
            isConnected ? 'bg-green-100 dark:bg-green-900/20 text-green-800 dark:text-green-200' 
                        : 'bg-red-100 dark:bg-red-900/20 text-red-800 dark:text-red-200'
          }`}>
            {isConnected ? <Wifi className="h-4 w-4" /> : <WifiOff className="h-4 w-4" />}
            <span className="text-sm font-medium">
              {isConnected ? 'Conectado' : 'Desconectado'}
            </span>
          </div>
          <button
            onClick={refresh}
            disabled={loading}
            className="flex items-center space-x-2 px-4 py-2 bg-blue-500 hover:bg-blue-600 disabled:opacity-50 text-white rounded-lg transition-colors duration-200"
          >
            <RefreshCw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} />
            <span>Actualizar</span>
          </button>
        </div>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-lg p-4 border border-gray-200 dark:border-gray-700">
        <p className="text-sm text-gray-600 dark:text-gray-400">
          Última actualización: {lastUpdate.toLocaleTimeString('es-ES')}
        </p>
      </div>

      {error && (
        <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-4">
          <p className="text-red-800 dark:text-red-200">{error}</p>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatCard
          title="Temperatura Actual"
          value={getLatestValue(temperatureData)}
          unit="°C"
          icon={Thermometer}
          color="red"
        />
        <StatCard
          title="Humedad del Aire"
          value={getLatestValue(humidityData)}
          unit="%"
          icon={Droplets}
          color="blue"
        />
        <StatCard
          title="Humedad del Suelo"
          value={getLatestValue(soilHumidityData)}
          unit="%"
          icon={Sprout}
          color="green"
        />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        <SensorChart
          data={temperatureData.slice(-15)}
          title="Temperatura en Tiempo Real"
          dataKey="temperatura"
          color="#ef4444"
          unit="°C"
        />
        <SensorChart
          data={humidityData.slice(-15)}
          title="Humedad del Aire en Tiempo Real"
          dataKey="humedad"
          color="#3b82f6"
          unit="%"
        />
      </div>

      <SensorChart
        data={soilHumidityData.slice(-15)}
        title="Humedad del Suelo en Tiempo Real"
        dataKey="humedadSuelo"
        color="#10b981"
        unit="%"
      />

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <DataTable
          data={temperatureData.slice(-20)}
          title="Últimas Lecturas de Temperatura"
          unit="°C"
        />
        <DataTable
          data={humidityData.slice(-20)}
          title="Últimas Lecturas de Humedad"
          unit="%"
        />
        <DataTable
          data={soilHumidityData.slice(-20)}
          title="Últimas Lecturas del Suelo"
          unit="%"
        />
      </div>
    </div>
  );
};