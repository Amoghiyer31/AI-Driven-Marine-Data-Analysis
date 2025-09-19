import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Thermometer, Droplets, Activity, TrendingUp, Calendar } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';

// Mock data for demonstration
const temperatureData = [
  { month: 'Jan', temp: 22.5, salinity: 34.2 },
  { month: 'Feb', temp: 23.1, salinity: 34.5 },
  { month: 'Mar', temp: 24.8, salinity: 34.1 },
  { month: 'Apr', temp: 26.2, salinity: 33.8 },
  { month: 'May', temp: 27.9, salinity: 33.5 },
  { month: 'Jun', temp: 29.1, salinity: 33.2 },
  { month: 'Jul', temp: 29.8, salinity: 33.1 },
  { month: 'Aug', temp: 29.5, salinity: 33.3 },
  { month: 'Sep', temp: 28.2, salinity: 33.7 },
  { month: 'Oct', temp: 26.8, salinity: 34.0 },
  { month: 'Nov', temp: 25.1, salinity: 34.3 },
  { month: 'Dec', temp: 23.7, salinity: 34.4 },
];

const OceanographyPage: React.FC = () => {
  const oceanParameters = [
    {
      icon: Thermometer,
      title: 'Temperature',
      value: '27.3°C',
      change: '+0.8°C',
      trend: 'up',
      color: 'text-red-500',
      bgColor: 'bg-red-50 dark:bg-red-900/20',
    },
    {
      icon: Droplets,
      title: 'Salinity',
      value: '33.4 PSU',
      change: '-0.2 PSU',
      trend: 'down',
      color: 'text-blue-500',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20',
    },
    {
      icon: Activity,
      title: 'pH Level',
      value: '8.12',
      change: '+0.05',
      trend: 'up',
      color: 'text-green-500',
      bgColor: 'bg-green-50 dark:bg-green-900/20',
    },
    {
      icon: TrendingUp,
      title: 'Dissolved O₂',
      value: '6.8 mg/L',
      change: '+0.3 mg/L',
      trend: 'up',
      color: 'text-purple-500',
      bgColor: 'bg-purple-50 dark:bg-purple-900/20',
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-8"
        >
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">
            Oceanographic Data
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-400">
            Real-time monitoring of marine environmental parameters
          </p>
        </motion.div>

        {/* Parameter Cards */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8"
        >
          {oceanParameters.map((param, index) => (
            <motion.div
              key={param.title}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
              whileHover={{ y: -5 }}
              className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300"
            >
              <div className="flex items-center justify-between mb-4">
                <div className={`p-3 rounded-lg ${param.bgColor}`}>
                  <param.icon className={`w-6 h-6 ${param.color}`} />
                </div>
                <div className={`text-sm font-medium ${param.trend === 'up' ? 'text-green-500' : 'text-red-500'}`}>
                  {param.change}
                </div>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-1">
                {param.title}
              </h3>
              <p className="text-2xl font-bold text-gray-800 dark:text-gray-200">
                {param.value}
              </p>
            </motion.div>
          ))}
        </motion.div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Temperature Chart */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg"
          >
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                Temperature Trends
              </h3>
              <div className="flex items-center space-x-2 text-sm text-gray-500 dark:text-gray-400">
                <Calendar className="w-4 h-4" />
                <span>Last 12 months</span>
              </div>
            </div>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={temperatureData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" opacity={0.3} />
                <XAxis 
                  dataKey="month" 
                  stroke="#6B7280"
                  fontSize={12}
                />
                <YAxis 
                  stroke="#6B7280"
                  fontSize={12}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#1F2937',
                    border: 'none',
                    borderRadius: '8px',
                    color: '#F9FAFB'
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="temp"
                  stroke="#3B82F6"
                  fill="url(#tempGradient)"
                  strokeWidth={2}
                />
                <defs>
                  <linearGradient id="tempGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#3B82F6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
              </AreaChart>
            </ResponsiveContainer>
          </motion.div>

          {/* Salinity Chart */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg"
          >
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                Salinity Levels
              </h3>
              <div className="flex items-center space-x-2 text-sm text-gray-500 dark:text-gray-400">
                <Calendar className="w-4 h-4" />
                <span>Last 12 months</span>
              </div>
            </div>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={temperatureData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" opacity={0.3} />
                <XAxis 
                  dataKey="month" 
                  stroke="#6B7280"
                  fontSize={12}
                />
                <YAxis 
                  stroke="#6B7280"
                  fontSize={12}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#1F2937',
                    border: 'none',
                    borderRadius: '8px',
                    color: '#F9FAFB'
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="salinity"
                  stroke="#06B6D4"
                  strokeWidth={3}
                  dot={{ fill: '#06B6D4', strokeWidth: 2, r: 4 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </motion.div>
        </div>

        {/* Interactive Map Placeholder */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg"
        >
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
              Regional Data Distribution
            </h3>
            <div className="flex items-center space-x-2">
              <MapPin className="w-5 h-5 text-ocean-500" />
              <span className="text-sm text-gray-500 dark:text-gray-400">
                Indian Ocean EEZ
              </span>
            </div>
          </div>
          
          {/* Map placeholder - would integrate with Leaflet/Mapbox */}
          <div className="h-96 bg-gradient-to-br from-ocean-100 to-aqua-100 dark:from-ocean-900 dark:to-aqua-900 
                         rounded-lg flex items-center justify-center border-2 border-dashed border-ocean-300 dark:border-ocean-700">
            <div className="text-center">
              <MapPin className="w-16 h-16 text-ocean-500 mx-auto mb-4" />
              <p className="text-lg font-medium text-gray-700 dark:text-gray-300">
                Interactive Map Component
              </p>
              <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">
                Real-time oceanographic data visualization with Leaflet.js integration
              </p>
            </div>
          </div>

          {/* Filter Panel */}
          <div className="mt-6 p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
            <h4 className="font-medium text-gray-900 dark:text-white mb-3">Data Filters</h4>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {['Temperature', 'Salinity', 'pH Level', 'Dissolved O₂'].map((filter) => (
                <label key={filter} className="flex items-center space-x-2 cursor-pointer">
                  <input 
                    type="checkbox" 
                    defaultChecked 
                    className="rounded border-gray-300 text-ocean-600 focus:ring-ocean-500"
                  />
                  <span className="text-sm text-gray-700 dark:text-gray-300">{filter}</span>
                </label>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default OceanographyPage;