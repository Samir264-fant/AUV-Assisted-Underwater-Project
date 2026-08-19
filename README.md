# AUV-Assisted Dynamic 3D Localization in Underwater Wireless Sensor Networks (UWSN)

This dashboard serves as the foundation (Phase 1) of the command center for the research project: 
**"An Efficient AUV-Assisted and Dynamic 3D Localization in Underwater Wireless Sensor Networks"**

---

## 🌊 Project Architecture Overview

```
                      +------------------------------------------+
                      |         Physical Ocean Environment       |
                      |   - Stratified Speed of Sound (Mackenzie)|
                      |   - Fading Models (Rician / Rayleigh)    |
                      |   - Ocean current drift speed & variance |
                      +------------------------------------------+
                                           |
                                           v
                      +------------------------------------------+
                      |         Sensor Node Deployment           |
                      |   - Anchor surface nodes (known coords)  |
                      |   - Drifting sensor cluster (unknown)    |
                      +------------------------------------------+
                                           |
                                           v
                      +------------------------------------------+
                      |           AUV Path Trajectory            |
                      |   - Lawnmower Grid Scan / Cubic Spiral   |
                      |   - Ranging beacon packet broadcasting    |
                      +------------------------------------------+
                                           |
                                           v
                      +------------------------------------------+
                      |           Acoustic Ranging               |
                      |   - Sound propagation time-of-flight     |
                      |   - Time of Arrival (ToA) estimations    |
                      +------------------------------------------+
                                           |
                      +--------------------+---------------------+
                      |                                          |
                      v                                          v
      +------------------------------+           +------------------------------+
      |       RNN Drift Predictor    |           |    Extended Kalman Filter    |
      |   - LSTM / GRU networks      |           |   - Transition matrices      |
      |   - Velocity sequence model  |           |   - Noise covariance tuning  |
      +------------------------------+           +------------------------------+
                      |                                          |
                      +--------------------+---------------------+
                                           |
                                           v
                      +------------------------------------------+
                      |          3D Multilateration Engine       |
                      |   - Least-squares quadratic solver       |
                      |   - Spherical intersection calculation   |
                      +------------------------------------------+
                                           |
                                           v
                      +------------------------------------------+
                      |             Results & RMSE               |
                      |   - Coordinate deviation tracking       |
                      |   - Real-time RMSE error logs           |
                      +------------------------------------------+
```

---

## 🛠️ Project Structure

The project has been structured as a modular React single page application for ease of development and maintenance:

```
underwater-auv-dashboard/
├── index.html                   # SEO metadata, title configurations, and main script loader
├── package.json                 # Dependency manifests
├── vite.config.js               # Bundling config
├── src/
│   ├── main.jsx                 # React root render bootstrap
│   ├── App.jsx                  # Main interface structure & active navigation coordinator
│   ├── index.css                # Global styles, Oceanic design system, and custom animations
│   ├── components/              # Shared dashboard components
│   │   ├── Sidebar.jsx          # Left-side permanent drawer loaded with scientific pings
│   │   ├── Header.jsx           # Sticky header displaying project title and system health
│   │   └── MetricCard.jsx       # Standard visual numeric indicators
│   └── pages/                   # Tab layouts with mathematical/parameter placeholders
│       ├── Dashboard.jsx        # Key system summaries & sonar simulation widget
│       ├── AuvSimulation.jsx    # Speed, Depth, and broadcast interval adjustments
│       ├── PathPlanning.jsx     # Lawnmower, Cubic Spiral selection
│       ├── SensorDeployment.jsx # Drift speed setting & Poisson distribution densities
│       ├── DistanceCalculation.jsx # Ranging formulas (ToA / Mackenzie models)
│       ├── Localization3D.jsx   # Solving system of spheres equations
│       ├── LstmGru.jsx          # Neural network size & lookup window configurations
│       ├── KalmanFilter.jsx     # Predict-Update matrices tuning
│       ├── NoiseSimulation.jsx  # Fading thresholds and Knudsen spectra limits
│       ├── ExperimentSets.jsx   # Experiment scenario loader
│       └── ResultsAnalysis.jsx  # Comparative evaluation curves
```

---

## 🚀 Installation & Running

### Requirements
- **Node.js**: `v18.x` or later recommended
- **npm**: `v9.x` or later

### Getting Started

1. **Clone/Navigate** into the project workspace directory:
   ```bash
   cd C:\Users\ACER\.gemini\antigravity\scratch\underwater-auv-dashboard
   ```

2. **Install Dependencies** (if you are checking manually):
   ```bash
   npm install
   ```

3. **Start the Dev Server**:
   ```bash
   npm run dev
   ```
   Open [http://localhost:5173](http://localhost:5173) in your browser.

4. **Build Production Bundle**:
   To bundle the application for production, compile with:
   ```bash
   npm run build
   ```
   Bundled files will compile into the `./dist` folder.
