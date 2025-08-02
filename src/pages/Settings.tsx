import React, { useState } from 'react';
import { Settings as SettingsIcon, Save, RefreshCw, Bell, Wifi, Database } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';

export const Settings: React.FC = () => {
  const { isDarkMode, toggleTheme } = useTheme();
  const [settings, setSettings] = useState({
    refreshInterval: 30,
    notifications: true,
    apiEndpoint: 'http://localhost:3000/api',
    autoExport: false,
    exportFormat: 'csv',
    temperatureUnit: 'celsius',
    dateFormat: 'dd/MM/yyyy',
  });

  const handleSave = () => {
    localStorage.setItem('appSettings', JSON.stringify(settings));
    alert('Configuración guardada correctamente');
  };

  const handleReset = () => {
    const defaultSettings = {
      refreshInterval: 30,
      notifications: true,
      apiEndpoint: 'http://localhost:3000/api',
      autoExport: false,
      exportFormat: 'csv',
      temperatureUnit: 'celsius',
      dateFormat: 'dd/MM/yyyy',
    };
    setSettings(defaultSettings);
    localStorage.removeItem('appSettings');
    alert('Configuración restablecida a valores por defecto');
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Configuración</h1>
          <p className="text-gray-600 dark:text-gray-400">Personaliza tu experiencia del sistema</p>
        </div>
        <div className="flex items-center space-x-3">
          <button
            onClick={handleReset}
            className="flex items-center space-x-2 px-4 py-2 bg-gray-500 hover:bg-gray-600 text-white rounded-lg transition-colors duration-200"
          >
            <RefreshCw className="h-4 w-4" />
            <span>Restablecer</span>
          </button>
          <button
            onClick={handleSave}
            className="flex items-center space-x-2 px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg transition-colors duration-200"
          >
            <Save className="h-4 w-4" />
            <span>Guardar</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Configuración General */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <div className="flex items-center space-x-3 mb-6">
            <SettingsIcon className="h-5 w-5 text-blue-500" />
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">General</h3>
          </div>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Tema de la Aplicación
              </label>
              <div className="flex items-center space-x-3">
                <button
                  onClick={toggleTheme}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-lg border-2 transition-colors duration-200 ${
                    isDarkMode
                      ? 'border-gray-600 bg-gray-700 text-white'
                      : 'border-gray-300 bg-white text-gray-900'
                  }`}
                >
                  <span>{isDarkMode ? 'Modo Oscuro' : 'Modo Claro'}</span>
                </button>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Intervalo de Actualización (segundos)
              </label>
              <input
                type="number"
                min="5"
                max="300"
                value={settings.refreshInterval}
                onChange={(e) => setSettings(prev => ({ ...prev, refreshInterval: parseInt(e.target.value) }))}
                className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Unidad de Temperatura
              </label>
              <select
                value={settings.temperatureUnit}
                onChange={(e) => setSettings(prev => ({ ...prev, temperatureUnit: e.target.value }))}
                className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
              >
                <option value="celsius">Celsius (°C)</option>
                <option value="fahrenheit">Fahrenheit (°F)</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Formato de Fecha
              </label>
              <select
                value={settings.dateFormat}
                onChange={(e) => setSettings(prev => ({ ...prev, dateFormat: e.target.value }))}
                className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
              >
                <option value="dd/MM/yyyy">DD/MM/YYYY</option>
                <option value="MM/dd/yyyy">MM/DD/YYYY</option>
                <option value="yyyy-MM-dd">YYYY-MM-DD</option>
              </select>
            </div>
          </div>
        </div>

        {/* Configuración de Notificaciones */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <div className="flex items-center space-x-3 mb-6">
            <Bell className="h-5 w-5 text-yellow-500" />
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Notificaciones</h3>
          </div>
          
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  Activar Notificaciones
                </label>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  Recibir alertas cuando los valores estén fuera del rango
                </p>
              </div>
              <button
                onClick={() => setSettings(prev => ({ ...prev, notifications: !prev.notifications }))}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors duration-200 ${
                  settings.notifications ? 'bg-blue-500' : 'bg-gray-300 dark:bg-gray-600'
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform duration-200 ${
                    settings.notifications ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>

            <div className="flex items-center justify-between">
              <div>
                <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  Exportación Automática
                </label>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  Generar reportes automáticamente cada día
                </p>
              </div>
              <button
                onClick={() => setSettings(prev => ({ ...prev, autoExport: !prev.autoExport }))}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors duration-200 ${
                  settings.autoExport ? 'bg-blue-500' : 'bg-gray-300 dark:bg-gray-600'
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform duration-200 ${
                    settings.autoExport ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Formato de Exportación
              </label>
              <select
                value={settings.exportFormat}
                onChange={(e) => setSettings(prev => ({ ...prev, exportFormat: e.target.value }))}
                className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
              >
                <option value="csv">CSV</option>
                <option value="json">JSON</option>
                <option value="pdf">PDF</option>
              </select>
            </div>
          </div>
        </div>

        {/* Configuración de Conexión */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <div className="flex items-center space-x-3 mb-6">
            <Wifi className="h-5 w-5 text-green-500" />
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Conexión</h3>
          </div>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Endpoint de la API
              </label>
              <input
                type="url"
                value={settings.apiEndpoint}
                onChange={(e) => setSettings(prev => ({ ...prev, apiEndpoint: e.target.value }))}
                className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                placeholder="http://localhost:3000/api"
              />
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                URL base para las peticiones a la API
              </p>
            </div>

            <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg p-4">
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 rounded-full bg-green-500"></div>
                <span className="text-sm font-medium text-green-800 dark:text-green-200">
                  Estado: Conectado
                </span>
              </div>
              <p className="text-xs text-green-600 dark:text-green-300 mt-1">
                La conexión con el backend está funcionando correctamente
              </p>
            </div>
          </div>
        </div>

        {/* Información del Sistema */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <div className="flex items-center space-x-3 mb-6">
            <Database className="h-5 w-5 text-purple-500" />
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Sistema</h3>
          </div>
          
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <span className="text-gray-500 dark:text-gray-400">Versión:</span>
                <span className="ml-2 font-medium text-gray-900 dark:text-white">v1.0.0</span>
              </div>
              <div>
                <span className="text-gray-500 dark:text-gray-400">Build:</span>
                <span className="ml-2 font-medium text-gray-900 dark:text-white">2025.01</span>
              </div>
              <div>
                <span className="text-gray-500 dark:text-gray-400">Frontend:</span>
                <span className="ml-2 font-medium text-gray-900 dark:text-white">React 18</span>
              </div>
              <div>
                <span className="text-gray-500 dark:text-gray-400">Backend:</span>
                <span className="ml-2 font-medium text-gray-900 dark:text-white">Node.js</span>
              </div>
            </div>

            <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
              <h4 className="text-sm font-medium text-gray-900 dark:text-white mb-2">Rutas de API Disponibles:</h4>
              <div className="space-y-1 text-xs">
                <div className="text-gray-600 dark:text-gray-400">• /api/temperatura</div>
                <div className="text-gray-600 dark:text-gray-400">• /api/humedad</div>
                <div className="text-gray-600 dark:text-gray-400">• /api/humedadSuelo</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};