import React from 'react';
import { Brain, TrendingUp, TrendingDown, AlertTriangle, CheckCircle } from 'lucide-react';
import { useSensorData } from '../hooks/useSensorData';
import { SensorChart } from '../components/SensorChart';

export const AIAnalysis: React.FC = () => {
  const { temperatureData, humidityData, soilHumidityData, loading, error } = useSensorData();

  const analyzeData = (data: any[], threshold: { min: number; max: number }) => {
    if (data.length === 0) return { status: 'sin-datos', trend: 'estable', recommendation: 'No hay datos disponibles' };
    
    const latest = data[data.length - 1]?.valor || 0;
    const previous = data.length > 10 ? data[data.length - 11]?.valor || 0 : latest;
    const average = data.reduce((sum, item) => sum + item.valor, 0) / data.length;
    
    const trend = latest > previous ? 'subiendo' : latest < previous ? 'bajando' : 'estable';
    const isInRange = latest >= threshold.min && latest <= threshold.max;
    
    let status = 'normal';
    let recommendation = 'Los valores están dentro del rango óptimo.';
    
    if (!isInRange) {
      status = 'alerta';
      if (latest < threshold.min) {
        recommendation = `Valor por debajo del mínimo recomendado (${threshold.min}). Considere ajustar el sistema.`;
      } else {
        recommendation = `Valor por encima del máximo recomendado (${threshold.max}). Revisar configuración.`;
      }
    }
    
    return { status, trend, recommendation, current: latest, average: average.toFixed(1) };
  };

  const tempAnalysis = analyzeData(temperatureData, { min: 18, max: 28 });
  const humidityAnalysis = analyzeData(humidityData, { min: 40, max: 70 });
  const soilAnalysis = analyzeData(soilHumidityData, { min: 30, max: 80 });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'normal': return 'text-green-600 dark:text-green-400';
      case 'alerta': return 'text-red-600 dark:text-red-400';
      default: return 'text-gray-600 dark:text-gray-400';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'normal': return CheckCircle;
      case 'alerta': return AlertTriangle;
      default: return Brain;
    }
  };

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'subiendo': return TrendingUp;
      case 'bajando': return TrendingDown;
      default: return Brain;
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
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Análisis con IA</h1>
          <p className="text-gray-600 dark:text-gray-400">Análisis inteligente de tendencias y recomendaciones</p>
        </div>
        <div className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-4 py-2 rounded-lg">
          <Brain className="h-5 w-5 inline mr-2" />
          <span className="font-medium">IA Activa</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Análisis de Temperatura */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <div className="flex items-start justify-between mb-4">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Temperatura</h3>
              <p className="text-2xl font-bold text-red-500">{tempAnalysis.current}°C</p>
            </div>
            <div className={`p-2 rounded-lg ${tempAnalysis.status === 'normal' ? 'bg-green-100 dark:bg-green-900/20' : 'bg-red-100 dark:bg-red-900/20'}`}>
              {React.createElement(getStatusIcon(tempAnalysis.status), {
                className: `h-6 w-6 ${getStatusColor(tempAnalysis.status)}`
              })}
            </div>
          </div>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600 dark:text-gray-400">Promedio:</span>
              <span className="text-sm font-medium text-gray-900 dark:text-white">{tempAnalysis.average}°C</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600 dark:text-gray-400">Tendencia:</span>
              <div className="flex items-center space-x-1">
                {React.createElement(getTrendIcon(tempAnalysis.trend), {
                  className: `h-4 w-4 ${tempAnalysis.trend === 'subiendo' ? 'text-green-500' : tempAnalysis.trend === 'bajando' ? 'text-red-500' : 'text-gray-500'}`
                })}
                <span className="text-sm font-medium capitalize">{tempAnalysis.trend}</span>
              </div>
            </div>
            <div className="pt-3 border-t border-gray-200 dark:border-gray-700">
              <p className="text-sm text-gray-600 dark:text-gray-400">{tempAnalysis.recommendation}</p>
            </div>
          </div>
        </div>

        {/* Análisis de Humedad del Aire */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <div className="flex items-start justify-between mb-4">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Humedad del Aire</h3>
              <p className="text-2xl font-bold text-blue-500">{humidityAnalysis.current}%</p>
            </div>
            <div className={`p-2 rounded-lg ${humidityAnalysis.status === 'normal' ? 'bg-green-100 dark:bg-green-900/20' : 'bg-red-100 dark:bg-red-900/20'}`}>
              {React.createElement(getStatusIcon(humidityAnalysis.status), {
                className: `h-6 w-6 ${getStatusColor(humidityAnalysis.status)}`
              })}
            </div>
          </div>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600 dark:text-gray-400">Promedio:</span>
              <span className="text-sm font-medium text-gray-900 dark:text-white">{humidityAnalysis.average}%</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600 dark:text-gray-400">Tendencia:</span>
              <div className="flex items-center space-x-1">
                {React.createElement(getTrendIcon(humidityAnalysis.trend), {
                  className: `h-4 w-4 ${humidityAnalysis.trend === 'subiendo' ? 'text-green-500' : humidityAnalysis.trend === 'bajando' ? 'text-red-500' : 'text-gray-500'}`
                })}
                <span className="text-sm font-medium capitalize">{humidityAnalysis.trend}</span>
              </div>
            </div>
            <div className="pt-3 border-t border-gray-200 dark:border-gray-700">
              <p className="text-sm text-gray-600 dark:text-gray-400">{humidityAnalysis.recommendation}</p>
            </div>
          </div>
        </div>

        {/* Análisis de Humedad del Suelo */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <div className="flex items-start justify-between mb-4">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Humedad del Suelo</h3>
              <p className="text-2xl font-bold text-green-500">{soilAnalysis.current}%</p>
            </div>
            <div className={`p-2 rounded-lg ${soilAnalysis.status === 'normal' ? 'bg-green-100 dark:bg-green-900/20' : 'bg-red-100 dark:bg-red-900/20'}`}>
              {React.createElement(getStatusIcon(soilAnalysis.status), {
                className: `h-6 w-6 ${getStatusColor(soilAnalysis.status)}`
              })}
            </div>
          </div>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600 dark:text-gray-400">Promedio:</span>
              <span className="text-sm font-medium text-gray-900 dark:text-white">{soilAnalysis.average}%</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600 dark:text-gray-400">Tendencia:</span>
              <div className="flex items-center space-x-1">
                {React.createElement(getTrendIcon(soilAnalysis.trend), {
                  className: `h-4 w-4 ${soilAnalysis.trend === 'subiendo' ? 'text-green-500' : soilAnalysis.trend === 'bajando' ? 'text-red-500' : 'text-gray-500'}`
                })}
                <span className="text-sm font-medium capitalize">{soilAnalysis.trend}</span>
              </div>
            </div>
            <div className="pt-3 border-t border-gray-200 dark:border-gray-700">
              <p className="text-sm text-gray-600 dark:text-gray-400">{soilAnalysis.recommendation}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Gráficos comparativos */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <SensorChart
          data={temperatureData.slice(-30)}
          title="Análisis de Tendencia - Temperatura"
          dataKey="temperatura"
          color="#ef4444"
          unit="°C"
        />
        <SensorChart
          data={humidityData.slice(-30)}
          title="Análisis de Tendencia - Humedad del Aire"
          dataKey="humedad"
          color="#3b82f6"
          unit="%"
        />
      </div>

      <SensorChart
        data={soilHumidityData.slice(-30)}
        title="Análisis de Tendencia - Humedad del Suelo"
        dataKey="humedadSuelo"
        color="#10b981"
        unit="%"
      />

      {/* Resumen de recomendaciones */}
      <div className="bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 rounded-xl p-6 border border-purple-200 dark:border-purple-800">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
          <Brain className="h-5 w-5 mr-2 text-purple-600" />
          Resumen de Recomendaciones IA
        </h3>
        <div className="space-y-3">
          <div className="flex items-start space-x-3">
            <div className="flex-shrink-0 w-2 h-2 rounded-full bg-red-500 mt-2"></div>
            <p className="text-sm text-gray-700 dark:text-gray-300">
              <span className="font-medium">Temperatura:</span> {tempAnalysis.recommendation}
            </p>
          </div>
          <div className="flex items-start space-x-3">
            <div className="flex-shrink-0 w-2 h-2 rounded-full bg-blue-500 mt-2"></div>
            <p className="text-sm text-gray-700 dark:text-gray-300">
              <span className="font-medium">Humedad del Aire:</span> {humidityAnalysis.recommendation}
            </p>
          </div>
          <div className="flex items-start space-x-3">
            <div className="flex-shrink-0 w-2 h-2 rounded-full bg-green-500 mt-2"></div>
            <p className="text-sm text-gray-700 dark:text-gray-300">
              <span className="font-medium">Humedad del Suelo:</span> {soilAnalysis.recommendation}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};