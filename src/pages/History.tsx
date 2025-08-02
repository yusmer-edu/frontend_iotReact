import React, { useState } from 'react';
import { Calendar, Filter, Download } from 'lucide-react';
import { SensorChart } from '../components/SensorChart';
import { DataTable } from '../components/DataTable';
import { useSensorData } from '../hooks/useSensorData';
import { format, subDays, isAfter, isBefore } from 'date-fns';

export const History: React.FC = () => {
  const { temperatureData, humidityData, soilHumidityData, loading, error } = useSensorData();
  const [dateFilter, setDateFilter] = useState({
    startDate: format(subDays(new Date(), 7), 'yyyy-MM-dd'),
    endDate: format(new Date(), 'yyyy-MM-dd'),
  });
  const [sensorFilter, setSensorFilter] = useState('all');

  const filterDataByDate = (data: any[]) => {
    return data.filter(item => {
      const itemDate = new Date(item.fecha);
      const start = new Date(dateFilter.startDate);
      const end = new Date(dateFilter.endDate);
      return isAfter(itemDate, start) && isBefore(itemDate, end);
    });
  };

  const getFilteredData = () => {
    let tempData = filterDataByDate(temperatureData);
    let humData = filterDataByDate(humidityData);
    let soilData = filterDataByDate(soilHumidityData);

    if (sensorFilter === 'temperature') {
      return { temperatureData: tempData, humidityData: [], soilHumidityData: [] };
    } else if (sensorFilter === 'humidity') {
      return { temperatureData: [], humidityData: humData, soilHumidityData: [] };
    } else if (sensorFilter === 'soil') {
      return { temperatureData: [], humidityData: [], soilHumidityData: soilData };
    }
    
    return { temperatureData: tempData, humidityData: humData, soilHumidityData: soilData };
  };

  const filteredData = getFilteredData();

  const exportAllData = () => {
    const allData = [
      ...filteredData.temperatureData.map(item => ({
        ...item,
        tipo: 'Temperatura',
        unidad: '°C'
      })),
      ...filteredData.humidityData.map(item => ({
        ...item,
        tipo: 'Humedad',
        unidad: '%'
      })),
      ...filteredData.soilHumidityData.map(item => ({
        ...item,
        tipo: 'Humedad Suelo',
        unidad: '%'
      })),
    ].sort((a, b) => new Date(b.fecha).getTime() - new Date(a.fecha).getTime());

    const headers = ['ID', 'Tipo', 'Dispositivo', 'Valor', 'Unidad', 'Fecha'];
    const csvContent = [
      headers.join(','),
      ...allData.map(item => [
        item.id,
        item.tipo,
        item.dispositivo,
        item.valor,
        item.unidad,
        format(new Date(item.fecha), 'dd/MM/yyyy HH:mm:ss')
      ].join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    if (link.download !== undefined) {
      const url = URL.createObjectURL(blob);
      link.setAttribute('href', url);
      link.setAttribute('download', `historial_sensores_${dateFilter.startDate}_${dateFilter.endDate}.csv`);
      link.style.visibility = 'hidden';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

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

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Historial de Datos</h1>
          <p className="text-gray-600 dark:text-gray-400">Consulta y análisis de datos históricos</p>
        </div>
        <button
          onClick={exportAllData}
          className="flex items-center space-x-2 px-4 py-2 bg-green-500 hover:bg-green-600 text-white rounded-lg transition-colors duration-200"
        >
          <Download className="h-4 w-4" />
          <span>Exportar Todo</span>
        </button>
      </div>

      {/* Filtros */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
        <div className="flex items-center space-x-4 mb-4">
          <Filter className="h-5 w-5 text-gray-500" />
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Filtros</h3>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Fecha Inicio
            </label>
            <div className="relative">
              <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <input
                type="date"
                value={dateFilter.startDate}
                onChange={(e) => setDateFilter(prev => ({ ...prev, startDate: e.target.value }))}
                className="pl-10 pr-4 py-2 w-full border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
              />
            </div>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Fecha Fin
            </label>
            <div className="relative">
              <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <input
                type="date"
                value={dateFilter.endDate}
                onChange={(e) => setDateFilter(prev => ({ ...prev, endDate: e.target.value }))}
                className="pl-10 pr-4 py-2 w-full border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
              />
            </div>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Tipo de Sensor
            </label>
            <select
              value={sensorFilter}
              onChange={(e) => setSensorFilter(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
            >
              <option value="all">Todos los Sensores</option>
              <option value="temperature">Solo Temperatura</option>
              <option value="humidity">Solo Humedad</option>
              <option value="soil">Solo Humedad del Suelo</option>
            </select>
          </div>
        </div>
      </div>

      {/* Gráficos */}
      <div className="space-y-6">
        {(sensorFilter === 'all' || sensorFilter === 'temperature') && filteredData.temperatureData.length > 0 && (
          <SensorChart
            data={filteredData.temperatureData}
            title="Historial de Temperatura"
            dataKey="temperatura"
            color="#ef4444"
            unit="°C"
          />
        )}
        
        {(sensorFilter === 'all' || sensorFilter === 'humidity') && filteredData.humidityData.length > 0 && (
          <SensorChart
            data={filteredData.humidityData}
            title="Historial de Humedad del Aire"
            dataKey="humedad"
            color="#3b82f6"
            unit="%"
          />
        )}
        
        {(sensorFilter === 'all' || sensorFilter === 'soil') && filteredData.soilHumidityData.length > 0 && (
          <SensorChart
            data={filteredData.soilHumidityData}
            title="Historial de Humedad del Suelo"
            dataKey="humedadSuelo"
            color="#10b981"
            unit="%"
          />
        )}
      </div>

      {/* Tablas de datos */}
      <div className="space-y-6">
        {(sensorFilter === 'all' || sensorFilter === 'temperature') && filteredData.temperatureData.length > 0 && (
          <DataTable
            data={filteredData.temperatureData}
            title="Datos Históricos de Temperatura"
            unit="°C"
          />
        )}
        
        {(sensorFilter === 'all' || sensorFilter === 'humidity') && filteredData.humidityData.length > 0 && (
          <DataTable
            data={filteredData.humidityData}
            title="Datos Históricos de Humedad del Aire"
            unit="%"
          />
        )}
        
        {(sensorFilter === 'all' || sensorFilter === 'soil') && filteredData.soilHumidityData.length > 0 && (
          <DataTable
            data={filteredData.soilHumidityData}
            title="Datos Históricos de Humedad del Suelo"
            unit="%"
          />
        )}
      </div>
    </div>
  );
};