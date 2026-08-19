import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Dashboard from './pages/Dashboard';
import AuvSimulation from './pages/AuvSimulation';
import PathPlanning from './pages/PathPlanning';
import SensorDeployment from './pages/SensorDeployment';
import DistanceCalculation from './pages/DistanceCalculation';
import Localization3D from './pages/Localization3D';
import LstmGru from './pages/LstmGru';
import KalmanFilter from './pages/KalmanFilter';
import NoiseSimulation from './pages/NoiseSimulation';
import ExperimentSets from './pages/ExperimentSets';
import ResultsAnalysis from './pages/ResultsAnalysis';

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  const closeSidebar = () => {
    setSidebarOpen(false);
  };

  const renderActivePage = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard />;
      case 'auv-simulation':
        return <AuvSimulation />;
      case 'path-planning':
        return <PathPlanning />;
      case 'sensor-deployment':
        return <SensorDeployment />;
      case 'distance-calculation':
        return <DistanceCalculation />;
      case '3d-localization':
        return <Localization3D />;
      case 'lstm-gru':
        return <LstmGru />;
      case 'kalman-filter':
        return <KalmanFilter />;
      case 'noise-simulation':
        return <NoiseSimulation />;
      case 'experiment-sets':
        return <ExperimentSets />;
      case 'results-analysis':
        return <ResultsAnalysis />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="app-container">
      {/* Permanent or Overlay Left Sidebar */}
      <Sidebar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        isOpen={sidebarOpen}
        onClose={closeSidebar}
      />

      {/* Main Content Layout Panel */}
      <div className="main-wrapper">
        <Header onMenuToggle={toggleSidebar} />
        {renderActivePage()}
      </div>

      {/* Mobile Sidebar overlay backdrop */}
      {sidebarOpen && (
        <div 
          onClick={closeSidebar}
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: 'rgba(0, 0, 0, 0.5)',
            zIndex: 95,
            backdropFilter: 'blur(2px)'
          }}
        />
      )}
    </div>
  );
}

export default App;
