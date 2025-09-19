# 🌊 AI-Driven Marine Data Platform

A comprehensive, interactive web application for marine ecosystem data analysis and visualization, built for sustainable ocean management and research.

![Marine Data Platform](https://img.shields.io/badge/React-18.x-blue.svg)
![TypeScript](https://img.shields.io/badge/TypeScript-5.x-blue.svg)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-3.4-blue.svg)
![License](https://img.shields.io/badge/License-MIT-green.svg)

## 🎯 Overview

The AI-Driven Marine Data Platform is a modern web application designed for the Centre for Marine Living Resources and Ecology (CMLRE) under India's Ministry of Earth Sciences. It provides a unified interface for accessing, analyzing, and visualizing marine data across multiple domains.

## ✨ Features

### 🌐 **Multi-Domain Data Integration**

- **Oceanography**: Temperature, salinity, pH, dissolved oxygen monitoring
- **Fisheries**: Species distribution and abundance tracking
- **Molecular Data**: Environmental DNA (eDNA) analysis
- **Taxonomy**: Interactive species classification system

### 🎨 **User Experience**

- **Ocean-themed UI** with custom color palettes
- **Dark/Light theme** switching with persistence
- **Responsive design** for all device sizes
- **Smooth animations** with Framer Motion
- **Intuitive navigation** between modules

### 📊 **Data Visualization**

- **Interactive charts** using Recharts
- **Real-time parameter monitoring**
- **Trend analysis** with time-series data
- **Filter panels** for data exploration
- **Map integration** ready for geographic data

## 🛠️ Tech Stack

- **Frontend**: React 18, TypeScript
- **Styling**: TailwindCSS 3.4
- **Charts**: Recharts
- **Icons**: Lucide React
- **Animations**: Framer Motion
- **Maps**: Leaflet (ready for integration)
- **Build Tool**: Create React App

## 📦 Dependencies

### Core Dependencies

```bash
npm install react@^19.1.1 react-dom@^19.1.1
npm install typescript@^4.9.5
npm install @types/react@^19.1.13 @types/react-dom@^19.1.9 @types/node@^16.18.126
```

### UI & Styling

```bash
npm install tailwindcss@^3.4.17 autoprefixer@^10.4.21 postcss@^8.5.6
npm install framer-motion@^12.23.16
npm install lucide-react@^0.544.0
```

### Data Visualization

```bash
npm install recharts@^3.2.1
```

### Maps (for future integration)

```bash
npm install leaflet@^1.9.4 react-leaflet@^5.0.0 @types/leaflet@^1.9.20
```

### Testing

```bash
npm install @testing-library/react@^16.3.0 @testing-library/jest-dom@^6.8.0
npm install @testing-library/user-event@^13.5.0 @testing-library/dom@^10.4.1
npm install @types/jest@^27.5.2
```

### Build Tools & Others

```bash
npm install react-scripts@5.0.1
npm install web-vitals@^2.1.4
```

### All Dependencies at Once

```bash
npm install react@^19.1.1 react-dom@^19.1.1 typescript@^4.9.5 @types/react@^19.1.13 @types/react-dom@^19.1.9 @types/node@^16.18.126 framer-motion@^12.23.16 lucide-react@^0.544.0 recharts@^3.2.1 leaflet@^1.9.4 react-leaflet@^5.0.0 @types/leaflet@^1.9.20 autoprefixer@^10.4.21 postcss@^8.5.6 react-scripts@5.0.1 web-vitals@^2.1.4 @testing-library/react@^16.3.0 @testing-library/jest-dom@^6.8.0 @testing-library/user-event@^13.5.0 @testing-library/dom@^10.4.1 @types/jest@^27.5.2

npm install -D tailwindcss@^3.4.17
```

## 🚀 Quick Start

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn package manager

### Installation

1. **Clone the repository**

   ```bash
   git clone https://github.com/Amoghiyer31/AI-Driven-Marine-Data-Analysis.git
   cd AI-Driven-Marine-Data-Analysis/marine-data-platform
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Start the development server**

   ```bash
   npm start
   ```

4. **Open your browser**
   Navigate to `http://localhost:3000`

## Available Scripts

In the project directory, you can run:

### `npm start`

Runs the app in the development mode.\
Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

The page will reload if you make edits.\
You will also see any lint errors in the console.

### `npm test`

Launches the test runner in the interactive watch mode.\
See the section about [running tests](https://facebook.github.io/create-react-app/docs/running-tests) for more information.

### `npm run build`

Builds the app for production to the `build` folder.\
It correctly bundles React in production mode and optimizes the build for the best performance.

The build is minified and the filenames include the hashes.\
Your app is ready to be deployed!

See the section about [deployment](https://facebook.github.io/create-react-app/docs/deployment) for more information.

### `npm run eject`

**Note: this is a one-way operation. Once you `eject`, you can’t go back!**

If you aren’t satisfied with the build tool and configuration choices, you can `eject` at any time. This command will remove the single build dependency from your project.

Instead, it will copy all the configuration files and the transitive dependencies (webpack, Babel, ESLint, etc) right into your project so you have full control over them. All of the commands except `eject` will still work, but they will point to the copied scripts so you can tweak them. At this point you’re on your own.

You don’t have to ever use `eject`. The curated feature set is suitable for small and middle deployments, and you shouldn’t feel obligated to use this feature. However we understand that this tool wouldn’t be useful if you couldn’t customize it when you are ready for it.

## Learn More

You can learn more in the [Create React App documentation](https://facebook.github.io/create-react-app/docs/getting-started).

To learn React, check out the [React documentation](https://reactjs.org/).
