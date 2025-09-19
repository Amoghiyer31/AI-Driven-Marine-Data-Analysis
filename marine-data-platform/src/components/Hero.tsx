import React from 'react';
import { motion } from 'framer-motion';
import { Waves, Fish, Dna, Search, ArrowRight, Activity, Globe, Database } from 'lucide-react';
import { useRouter } from '../contexts/RouterContext';

const Hero: React.FC = () => {
  const { navigateTo } = useRouter();

  const quickAccessCards = [
    {
      icon: Waves,
      title: 'Oceanography',
      description: 'Temperature, salinity, pH, and nutrient data',
      color: 'from-ocean-500 to-ocean-600',
      hoverColor: 'hover:from-ocean-600 hover:to-ocean-700',
      stats: '15K+ datasets',
      page: 'ocean' as const,
    },
    {
      icon: Fish,
      title: 'Fisheries Data',
      description: 'Species distribution and abundance tracking',
      color: 'from-aqua-500 to-aqua-600',
      hoverColor: 'hover:from-aqua-600 hover:to-aqua-700',
      stats: '2K+ species',
      page: 'fisheries' as const,
    },
    {
      icon: Dna,
      title: 'Molecular Data',
      description: 'Environmental DNA and genetic analysis',
      color: 'from-emerald-500 to-emerald-600',
      hoverColor: 'hover:from-emerald-600 hover:to-emerald-700',
      stats: '8K+ samples',
      page: 'edna' as const,
    },
    {
      icon: Search,
      title: 'Taxonomy Explorer',
      description: 'Interactive species classification system',
      color: 'from-indigo-500 to-indigo-600',
      hoverColor: 'hover:from-indigo-600 hover:to-indigo-700',
      stats: '500+ families',
      page: 'taxonomy' as const,
    },
  ];

  return (
    <div className="relative min-h-screen bg-gradient-to-br from-ocean-50 via-aqua-50 to-ocean-100 
                    dark:from-gray-900 dark:via-ocean-950 dark:to-gray-900 overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0">
        {/* Floating particles */}
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-ocean-400/30 rounded-full"
            initial={{
              x: Math.random() * (typeof window !== 'undefined' ? window.innerWidth : 1200),
              y: Math.random() * (typeof window !== 'undefined' ? window.innerHeight : 800),
            }}
            animate={{
              y: [0, -20, 0],
              opacity: [0.3, 0.7, 0.3],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
        
        {/* Wave patterns */}
        <div className="absolute bottom-0 left-0 w-full h-32 opacity-10 bg-gradient-to-t from-ocean-200 to-transparent dark:from-ocean-800"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mb-8"
          >
            <h1 className="text-5xl md:text-7xl font-bold mb-6">
              <span className="bg-gradient-to-r from-ocean-600 via-aqua-600 to-ocean-700 
                             bg-clip-text text-transparent">
                AI-Driven Marine
              </span>
              <br />
              <span className="text-gray-800 dark:text-white">
                Data Platform
              </span>
            </h1>
            
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 max-w-4xl mx-auto leading-relaxed"
            >
              Unifying oceanographic, fisheries, and molecular insights for sustainable marine ecosystem management
            </motion.p>
          </motion.div>

          {/* Key Stats */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="grid grid-cols-3 gap-8 max-w-2xl mx-auto mb-12"
          >
            {[
              { icon: Database, label: 'Data Sources', value: '25+' },
              { icon: Globe, label: 'Regions Covered', value: '12' },
              { icon: Activity, label: 'Real-time Streams', value: '150+' },
            ].map((stat, index) => (
              <div key={index} className="text-center">
                <stat.icon className="w-8 h-8 mx-auto mb-2 text-ocean-600 dark:text-ocean-400" />
                <div className="text-2xl font-bold text-gray-800 dark:text-white">{stat.value}</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Quick Access Cards */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {quickAccessCards.map((card, index) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.8 + index * 0.1 }}
              whileHover={{ 
                y: -10, 
                transition: { duration: 0.2 } 
              }}
              className="group relative"
            >
              <div 
                onClick={() => navigateTo(card.page)}
                className={`relative p-6 rounded-2xl bg-gradient-to-br ${card.color} ${card.hoverColor} 
                           text-white shadow-lg hover:shadow-2xl transition-all duration-300 
                           transform hover:scale-105 cursor-pointer overflow-hidden`}
              >
                {/* Background pattern */}
                <div className="absolute inset-0 bg-white/5 backdrop-blur-sm"></div>
                
                {/* Content */}
                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-4">
                    <card.icon className="w-8 h-8" />
                    <motion.div
                      initial={{ opacity: 0, x: 10 }}
                      whileHover={{ opacity: 1, x: 0 }}
                      className="opacity-0 group-hover:opacity-100 transition-all duration-300"
                    >
                      <ArrowRight className="w-5 h-5" />
                    </motion.div>
                  </div>
                  
                  <h3 className="text-xl font-semibold mb-2">{card.title}</h3>
                  <p className="text-white/80 text-sm mb-3 leading-relaxed">
                    {card.description}
                  </p>
                  <div className="text-xs bg-white/20 px-2 py-1 rounded-full inline-block">
                    {card.stats}
                  </div>
                </div>

                {/* Animated border */}
                <div className="absolute inset-0 rounded-2xl border-2 border-white/0 
                               group-hover:border-white/30 transition-all duration-300"></div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.2 }}
          className="text-center mt-16"
        >
          <motion.button
            onClick={() => navigateTo('ocean')}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center space-x-2 bg-gradient-to-r from-ocean-600 to-aqua-600 
                       hover:from-ocean-700 hover:to-aqua-700 text-white px-8 py-4 rounded-full 
                       font-semibold text-lg shadow-lg hover:shadow-xl transition-all duration-300"
          >
            <span>Explore Marine Data</span>
            <ArrowRight className="w-5 h-5" />
          </motion.button>
        </motion.div>
      </div>
    </div>
  );
};

export default Hero;