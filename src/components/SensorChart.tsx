import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';
import { SensorData } from '../services/api';

interface SensorChartProps {
  data: SensorData[];
  title: string;
  dataKey: string;
  color: string;
  unit: string;
}

export const SensorChart: React.FC<SensorChartProps> = ({ 
  data, 
  title, 
  dataKey, 
  color, 
  unit 
}) => {
  const chartData = data.map(item => ({
    ...item,
    fecha: format(new Date(item.fecha), 'dd/MM HH:mm', { locale: es }),
    [dataKey]: item.valor,
  }));

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">{title}</h3>
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
            <XAxis 
              dataKey="fecha" 
              className="text-xs"
              tick={{ fill: 'currentColor' }}
            />
            <YAxis 
              className="text-xs"
              tick={{ fill: 'currentColor' }}
            />
            <Tooltip 
              labelFormatter={(label) => `Fecha: ${label}`}
              formatter={(value: number) => [`${value} ${unit}`, title]}
              contentStyle={{
                backgroundColor: 'var(--tooltip-bg)',
                border: 'none',
                borderRadius: '8px',
                boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
              }}
            />
            <Legend />
            <Line 
              type="monotone" 
              dataKey={dataKey} 
              stroke={color} 
              strokeWidth={2}
              dot={{ fill: color, strokeWidth: 2, r: 4 }}
              activeDot={{ r: 6, stroke: color, strokeWidth: 2 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};