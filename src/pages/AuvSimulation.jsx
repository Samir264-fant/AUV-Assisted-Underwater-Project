import React, { useState, useEffect, useRef } from 'react';
import useSimulation from '../hooks/useSimulation';

export default function AuvSimulation() {
  const {
    isRunning,
    isPaused,
    status,
    boundaries,
    initialParams,
    positionRef,
    speedRef,
    headingRef,
    pitchRef,
    timeRef,
    statusRef,
    startSimulation,
    pauseSimulation,
    resetSimulation,
    updateBoundaries,
    updateInitialParams,
  } = useSimulation();

  // Local UI Inputs State (infrequent edits)
  const [inputX, setInputX] = useState(initialParams.x);
  const [inputY, setInputY] = useState(initialParams.y);
  const [inputZ, setInputZ] = useState(initialParams.z);
  const [inputSpeed, setInputSpeed] = useState(initialParams.speed);
  const [inputHeading, setInputHeading] = useState(initialParams.heading);
  const [inputPitch, setInputPitch] = useState(initialParams.pitch);

  const [inputBoundW, setInputBoundW] = useState(boundaries.width);
  const [inputBoundL, setInputBoundL] = useState(boundaries.length);
  const [inputBoundD, setInputBoundD] = useState(boundaries.depth);

  // Synchronize parameter forms
  useEffect(() => {
    setInputX(initialParams.x);
    setInputY(initialParams.y);
    setInputZ(initialParams.z);
    setInputSpeed(initialParams.speed);
    setInputHeading(initialParams.heading);
    setInputPitch(initialParams.pitch);
  }, [initialParams]);

  useEffect(() => {
    setInputBoundW(boundaries.width);
    setInputBoundL(boundaries.length);
    setInputBoundD(boundaries.depth);
  }, [boundaries]);

  // Telemetry DOM Refs for high-speed direct updates
  const coordsTextRef = useRef(null);
  const depthTextRef = useRef(null);
  const speedTextRef = useRef(null);
  const headingTextRef = useRef(null);
  const timeTextRef = useRef(null);

  // Canvas & Camera controls
  const canvasRef = useRef(null);
  const [camera, setCamera] = useState({
    yaw: -Math.PI / 4,
    pitch: Math.PI / 6,
    zoom: 0.8,
    panX: 0,
    panY: 0,
  });

  const cameraRef = useRef(camera);
  useEffect(() => { cameraRef.current = camera; }, [camera]);

  // Drag Interactions Refs
  const isDraggingRef = useRef(false);
  const dragModeRef = useRef('rotate');
  const lastMousePosRef = useRef({ x: 0, y: 0 });

  // Ocean Particles
  const particlesRef = useRef([]);

  useEffect(() => {
    const temp = [];
    for (let i = 0; i < 40; i++) {
      temp.push({
        x: Math.random() * boundaries.width,
        y: Math.random() * boundaries.length,
        z: Math.random() * boundaries.depth,
        speed: 4 + Math.random() * 8, // rise velocity (m/s)
        size: 0.6 + Math.random() * 1.2,
      });
    }
    particlesRef.current = temp;
  }, [boundaries.width, boundaries.length, boundaries.depth]);

  // Form submits handlers
  const applyParameters = (e) => {
    e.preventDefault();
    updateInitialParams({
      x: Number(inputX),
      y: Number(inputY),
      z: Number(inputZ),
      speed: Number(inputSpeed),
      heading: Number(inputHeading),
      pitch: Number(inputPitch),
    });
  };

  const applyBoundaries = (e) => {
    e.preventDefault();
    updateBoundaries(Number(inputBoundW), Number(inputBoundL), Number(inputBoundD));
  };

  const handleResetCamera = () => {
    setCamera({
      yaw: -Math.PI / 4,
      pitch: Math.PI / 6,
      zoom: 0.8,
      panX: 0,
      panY: 0,
    });
  };

  // Static formatter
  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  // Event handlers
  const handleMouseDown = (e) => {
    isDraggingRef.current = true;
    lastMousePosRef.current = { x: e.clientX, y: e.clientY };
    dragModeRef.current = (e.button === 2 || e.shiftKey) ? 'pan' : 'rotate';
  };

  const handleMouseMove = (e) => {
    if (!isDraggingRef.current) return;
    const dx = e.clientX - lastMousePosRef.current.x;
    const dy = e.clientY - lastMousePosRef.current.y;
    lastMousePosRef.current = { x: e.clientX, y: e.clientY };

    const cam = cameraRef.current;
    if (dragModeRef.current === 'rotate') {
      setCamera(prev => ({
        ...prev,
        yaw: prev.yaw + dx * 0.007,
        pitch: Math.max(-Math.PI / 2 + 0.1, Math.min(Math.PI / 2 - 0.1, prev.pitch + dy * 0.007)),
      }));
    } else {
      setCamera(prev => ({
        ...prev,
        panX: prev.panX + dx * 0.8,
        panY: prev.panY + dy * 0.8,
      }));
    }
  };

  const handleMouseUpOrLeave = () => {
    isDraggingRef.current = false;
  };

  const handleWheel = (e) => {
    e.preventDefault();
    setCamera(prev => ({
      ...prev,
      zoom: Math.max(0.1, Math.min(4.0, prev.zoom - e.deltaY * 0.001)),
    }));
  };

  const handleContextMenu = (e) => {
    e.preventDefault();
  };

  // High performance projected canvas draw loop (runs at 60fps)
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationId;
    let lastTick = performance.now();

    const render = () => {
      const now = performance.now();
      const dt = (now - lastTick) / 1000;
      lastTick = now;

      // Dynamic sizing checks
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
      }

      ctx.clearRect(0, 0, width, height);

      // Gradient backdrop
      const bgGrad = ctx.createRadialGradient(width / 2, height / 2, 50, width / 2, height / 2, Math.max(width, height));
      bgGrad.addColorStop(0, '#0a192f');
      bgGrad.addColorStop(1, '#020617');
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, width, height);

      // Simulation values (read directly from React Refs - zero closures overhead!)
      const W = boundaries.width;
      const L = boundaries.length;
      const D = boundaries.depth;

      const cx = W / 2;
      const cy = L / 2;
      const cz = D / 2;

      const cam = cameraRef.current;
      const auvPos = positionRef.current;
      const auvHeading = headingRef.current;
      const auvPitch = pitchRef.current;
      const auvSpeed = speedRef.current;
      const simTime = timeRef.current;
      const activeStatus = statusRef.current;

      // DIRECT Telemetry DOM writes to prevent React re-renders!
      if (coordsTextRef.current) {
        coordsTextRef.current.textContent = `X ${auvPos.x.toFixed(1)} | Y ${auvPos.y.toFixed(1)} | Z ${auvPos.z.toFixed(1)}`;
      }
      if (depthTextRef.current) {
        depthTextRef.current.textContent = `${auvPos.z.toFixed(1)} m`;
      }
      if (speedTextRef.current) {
        speedTextRef.current.textContent = `${auvSpeed.toFixed(1)} m/s`;
      }
      if (headingTextRef.current) {
        headingTextRef.current.textContent = `${auvHeading.toFixed(0)}°`;
      }
      if (timeTextRef.current) {
        timeTextRef.current.textContent = formatTime(simTime);
      }

      // Projection calculations
      const project = (x, y, z) => {
        const rx = x - cx;
        const ry = y - cy;
        const rz = cz - z; // invert Z so depth points down

        const cosY = Math.cos(cam.yaw);
        const sinY = Math.sin(cam.yaw);
        const tx = rx * cosY - ry * sinY;
        const ty = rx * sinY + ry * cosY;

        const cosP = Math.cos(cam.pitch);
        const sinP = Math.sin(cam.pitch);
        const xRot = tx;
        const yRot = ty * cosP - rz * sinP;
        const zRot = ty * sinP + rz * cosP;

        const xCam = xRot + cam.panX;
        const yCam = yRot + cam.panY;
        const zCam = zRot;

        const focal = 350;
        const scale = (focal / (focal + zCam)) * cam.zoom;
        const sX = width / 2 + xCam * scale;
        const sY = height / 2 - yCam * scale;

        return { x: sX, y: sY, depth: zCam, visible: zCam > -focal };
      };

      // 1. Draw Seabed Grid
      ctx.strokeStyle = 'rgba(0, 245, 255, 0.05)';
      ctx.lineWidth = 1;
      const gridSpacing = 50;

      for (let x = 0; x <= W; x += gridSpacing) {
        const pStart = project(x, 0, D);
        const pEnd = project(x, L, D);
        if (pStart.visible && pEnd.visible) {
          ctx.beginPath(); ctx.moveTo(pStart.x, pStart.y); ctx.lineTo(pEnd.x, pEnd.y); ctx.stroke();
        }
      }
      for (let y = 0; y <= L; y += gridSpacing) {
        const pStart = project(0, y, D);
        const pEnd = project(W, y, D);
        if (pStart.visible && pEnd.visible) {
          ctx.beginPath(); ctx.moveTo(pStart.x, pStart.y); ctx.lineTo(pEnd.x, pEnd.y); ctx.stroke();
        }
      }

      // 2. Draw Bounding Frame Volume
      const corners = [
        { x: 0, y: 0, z: 0 }, { x: W, y: 0, z: 0 },
        { x: W, y: L, z: 0 }, { x: 0, y: L, z: 0 },
        { x: 0, y: 0, z: D }, { x: W, y: 0, z: D },
        { x: W, y: L, z: D }, { x: 0, y: L, z: D }
      ];
      const projCorners = corners.map(c => project(c.x, c.y, c.z));

      const drawBoxEdge = (c1, c2) => {
        const p1 = projCorners[c1];
        const p2 = projCorners[c2];
        if (p1.visible && p2.visible) {
          ctx.beginPath(); ctx.moveTo(p1.x, p1.y); ctx.lineTo(p2.x, p2.y); ctx.stroke();
        }
      };

      ctx.strokeStyle = 'rgba(0, 245, 255, 0.12)';
      ctx.lineWidth = 1.5;
      // Roof outlines
      drawBoxEdge(0, 1); drawBoxEdge(1, 2); drawBoxEdge(2, 3); drawBoxEdge(3, 0);
      // Seabed outlines
      drawBoxEdge(4, 5); drawBoxEdge(5, 6); drawBoxEdge(6, 7); drawBoxEdge(7, 4);
      // Vert pillars
      drawBoxEdge(0, 4); drawBoxEdge(1, 5); drawBoxEdge(2, 6); drawBoxEdge(3, 7);

      // 3. Draw origin coordinate axes (X: red, Y: green, Z: blue)
      const axisScale = 60;
      const origin = project(0, 0, 0);
      const axisX = project(axisScale, 0, 0);
      const axisY = project(0, axisScale, 0);
      const axisZ = project(0, 0, axisScale);

      if (origin.visible) {
        if (axisX.visible) {
          ctx.strokeStyle = '#ef4444'; ctx.lineWidth = 2;
          ctx.beginPath(); ctx.moveTo(origin.x, origin.y); ctx.lineTo(axisX.x, axisX.y); ctx.stroke();
          ctx.fillStyle = '#ef4444'; ctx.font = '10px monospace'; ctx.fillText('X', axisX.x + 4, axisX.y);
        }
        if (axisY.visible) {
          ctx.strokeStyle = '#22c55e'; ctx.lineWidth = 2;
          ctx.beginPath(); ctx.moveTo(origin.x, origin.y); ctx.lineTo(axisY.x, axisY.y); ctx.stroke();
          ctx.fillStyle = '#22c55e'; ctx.fillText('Y', axisY.x + 4, axisY.y);
        }
        if (axisZ.visible) {
          ctx.strokeStyle = '#3b82f6'; ctx.lineWidth = 2;
          ctx.beginPath(); ctx.moveTo(origin.x, origin.y); ctx.lineTo(axisZ.x, axisZ.y); ctx.stroke();
          ctx.fillStyle = '#3b82f6'; ctx.fillText('Depth Z', axisZ.x + 4, axisZ.y);
        }
      }

      // 4. Draw bubbles particles
      ctx.fillStyle = 'rgba(0, 245, 255, 0.15)';
      particlesRef.current.forEach(p => {
        if (activeStatus === 'ACTIVE') {
          p.z -= p.speed * dt;
          if (p.z < 0) {
            p.z = D;
            p.x = Math.random() * W;
            p.y = Math.random() * L;
          }
        }
        const projBubble = project(p.x, p.y, p.z);
        if (projBubble.visible) {
          ctx.beginPath();
          ctx.arc(projBubble.x, projBubble.y, p.size * (150 / (150 + projBubble.depth)), 0, Math.PI * 2);
          ctx.fill();
        }
      });

      // 5. Draw Geometric AUV model
      const pitchRad = (auvPitch * Math.PI) / 180;
      const headingRad = (auvHeading * Math.PI) / 180;
      const sizeMult = 0.8;

      const localHull = {
        nose: { x: 0, y: 12 * sizeMult, z: 0 },
        ringF1: { x: -3 * sizeMult, y: 6 * sizeMult, z: 2 * sizeMult },
        ringF2: { x: 3 * sizeMult, y: 6 * sizeMult, z: 2 * sizeMult },
        ringF3: { x: 3 * sizeMult, y: 6 * sizeMult, z: -2 * sizeMult },
        ringF4: { x: -3 * sizeMult, y: 6 * sizeMult, z: -2 * sizeMult },
        ringB1: { x: -3 * sizeMult, y: -8 * sizeMult, z: 2 * sizeMult },
        ringB2: { x: 3 * sizeMult, y: -8 * sizeMult, z: 2 * sizeMult },
        ringB3: { x: 3 * sizeMult, y: -8 * sizeMult, z: -2 * sizeMult },
        ringB4: { x: -3 * sizeMult, y: -8 * sizeMult, z: -2 * sizeMult },
        tail: { x: 0, y: -13 * sizeMult, z: 0 },
        finL: { x: -8 * sizeMult, y: -10 * sizeMult, z: 0 },
        finR: { x: 8 * sizeMult, y: -10 * sizeMult, z: 0 },
        finT: { x: 0, y: -10 * sizeMult, z: 6 * sizeMult },
      };

      const getGlobalCoord = (v) => {
        // Pitch local rotation
        const yRot = v.y * Math.cos(pitchRad) - v.z * Math.sin(pitchRad);
        const zRot = v.y * Math.sin(pitchRad) + v.z * Math.cos(pitchRad);
        const xRot = v.x;

        // Heading local rotation
        const xHeading = xRot * Math.cos(headingRad) - yRot * Math.sin(headingRad);
        const yHeading = xRot * Math.sin(headingRad) + yRot * Math.cos(headingRad);
        const zHeading = zRot;

        return {
          x: auvPos.x + xHeading,
          y: auvPos.y + yHeading,
          z: auvPos.z - zHeading
        };
      };

      const auvProj = {};
      Object.keys(localHull).forEach(k => {
        const glob = getGlobalCoord(localHull[k]);
        auvProj[k] = project(glob.x, glob.y, glob.z);
      });

      const drawBodyLink = (k1, k2) => {
        const p1 = auvProj[k1];
        const p2 = auvProj[k2];
        if (p1.visible && p2.visible) {
          ctx.beginPath(); ctx.moveTo(p1.x, p1.y); ctx.lineTo(p2.x, p2.y); ctx.stroke();
        }
      };

      const centerProj = project(auvPos.x, auvPos.y, auvPos.z);
      if (centerProj.visible) {
        ctx.lineWidth = 2;

        // Red Nose cone
        ctx.strokeStyle = '#ef4444';
        drawBodyLink('nose', 'ringF1'); drawBodyLink('nose', 'ringF2');
        drawBodyLink('nose', 'ringF3'); drawBodyLink('nose', 'ringF4');

        // Yellow fuselage body
        ctx.strokeStyle = '#eab308';
        drawBodyLink('ringF1', 'ringF2'); drawBodyLink('ringF2', 'ringF3');
        drawBodyLink('ringF3', 'ringF4'); drawBodyLink('ringF4', 'ringF1');

        drawBodyLink('ringB1', 'ringB2'); drawBodyLink('ringB2', 'ringB3');
        drawBodyLink('ringB3', 'ringB4'); drawBodyLink('ringB4', 'ringB1');

        drawBodyLink('ringF1', 'ringB1'); drawBodyLink('ringF2', 'ringB2');
        drawBodyLink('ringF3', 'ringB3'); drawBodyLink('ringF4', 'ringB4');

        drawBodyLink('ringB1', 'tail'); drawBodyLink('ringB2', 'tail');
        drawBodyLink('ringB3', 'tail'); drawBodyLink('ringB4', 'tail');

        // Fins accents
        ctx.strokeStyle = '#00f5ff';
        drawBodyLink('ringB1', 'finL'); drawBodyLink('tail', 'finL');
        drawBodyLink('ringB2', 'finR'); drawBodyLink('tail', 'finR');
        drawBodyLink('ringB1', 'finT'); drawBodyLink('ringB2', 'finT'); drawBodyLink('tail', 'finT');

        // Propeller spinner animation
        ctx.strokeStyle = '#f43f5e';
        const spin = simTime * 15;
        const propL1 = { x: 3.5 * Math.sin(spin) * sizeMult, y: -13 * sizeMult, z: 3.5 * Math.cos(spin) * sizeMult };
        const propL2 = { x: -3.5 * Math.sin(spin) * sizeMult, y: -13 * sizeMult, z: -3.5 * Math.cos(spin) * sizeMult };
        const gProp1 = getGlobalCoord(propL1);
        const gProp2 = getGlobalCoord(propL2);
        const pProp1 = project(gProp1.x, gProp1.y, gProp1.z);
        const pProp2 = project(gProp2.x, gProp2.y, gProp2.z);

        if (pProp1.visible && pProp2.visible) {
          ctx.beginPath(); ctx.moveTo(pProp1.x, pProp1.y); ctx.lineTo(pProp2.x, pProp2.y); ctx.stroke();
        }

        // Seabed shadow projection tracker
        const shadowProj = project(auvPos.x, auvPos.y, D);
        if (shadowProj.visible) {
          ctx.strokeStyle = 'rgba(0, 245, 255, 0.15)'; ctx.lineWidth = 1;
          ctx.setLineDash([4, 4]);
          ctx.beginPath(); ctx.moveTo(centerProj.x, centerProj.y); ctx.lineTo(shadowProj.x, shadowProj.y); ctx.stroke();
          ctx.setLineDash([]); // reset

          ctx.fillStyle = 'rgba(0, 245, 255, 0.08)';
          ctx.beginPath(); ctx.arc(shadowProj.x, shadowProj.y, 8, 0, Math.PI * 2); ctx.fill();
          ctx.strokeStyle = 'rgba(0, 245, 255, 0.3)';
          ctx.beginPath(); ctx.arc(shadowProj.x, shadowProj.y, 8, 0, Math.PI * 2); ctx.stroke();
        }

        // Direction travel guide vector line
        const endVectorL = { x: 0, y: 50, z: 0 };
        const endVectorG = getGlobalCoord(endVectorL);
        const endVectorProj = project(endVectorG.x, endVectorG.y, endVectorG.z);
        if (endVectorProj.visible) {
          ctx.strokeStyle = 'rgba(239, 68, 68, 0.25)'; ctx.lineWidth = 1;
          ctx.beginPath(); ctx.moveTo(centerProj.x, centerProj.y); ctx.lineTo(endVectorProj.x, endVectorProj.y); ctx.stroke();
        }
      }

      animationId = requestAnimationFrame(render);
    };

    render();
    return () => cancelAnimationFrame(animationId);
  }, [boundaries]); // Render loop depends ONLY on boundary dimension changes! Absolute performance optimization!

  return (
    <div className="page-container">
      <div className="page-header">
        <h2 className="page-title">AUV Simulation Controls</h2>
        <p className="page-description">
          Monitor AUV movements, configure underwater dimensions, and test the kinematic trajectories inside the 3D marine block.
        </p>
      </div>

      <div className="dashboard-grid">
        {/* Left Control Column */}
        <div className="glass-panel" style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          
          {/* Telemetry panel */}
          <div>
            <h3 className="panel-title">Real-Time Telemetry</h3>
            <div className="details-list">
              <div className="details-item">
                <span className="details-label">AUV Status</span>
                <span className={`details-badge ${
                  status === 'ACTIVE' ? 'green' : status === 'PAUSED' ? 'orange' : 'inactive'
                }`} style={{
                  backgroundColor: status === 'ACTIVE' ? 'rgba(0, 245, 160, 0.15)' : status === 'PAUSED' ? 'rgba(245, 158, 11, 0.15)' : 'rgba(255, 255, 255, 0.05)',
                  color: status === 'ACTIVE' ? 'var(--status-active)' : status === 'PAUSED' ? 'var(--status-pending)' : 'var(--text-secondary)'
                }}>
                  {status}
                </span>
              </div>
              <div className="details-item">
                <span className="details-label">Coordinates (X, Y, Z)</span>
                <span ref={coordsTextRef} className="details-val" style={{ color: 'var(--accent-cyan)' }}>
                  X {initialParams.x.toFixed(1)} | Y {initialParams.y.toFixed(1)} | Z {initialParams.z.toFixed(1)}
                </span>
              </div>
              <div className="details-item">
                <span className="details-label">Depth Reading</span>
                <span ref={depthTextRef} className="details-val">{initialParams.z.toFixed(1)} m</span>
              </div>
              <div className="details-item">
                <span className="details-label">Current Cruise Speed</span>
                <span ref={speedTextRef} className="details-val">{initialParams.speed.toFixed(1)} m/s</span>
              </div>
              <div className="details-item">
                <span className="details-label">Current Heading</span>
                <span ref={headingTextRef} className="details-val">{initialParams.heading.toFixed(0)}°</span>
              </div>
              <div className="details-item">
                <span className="details-label">Simulation Time</span>
                <span ref={timeTextRef} className="details-val" style={{ fontFamily: 'var(--font-mono)', fontWeight: 'bold' }}>
                  {formatTime(0)}
                </span>
              </div>
            </div>
          </div>

          {/* Interactive buttons */}
          <div>
            <h3 className="panel-title">Interactive Controls</h3>
            <div style={{ display: 'flex', gap: '10px', marginTop: '10px' }}>
              {!isRunning || isPaused ? (
                <button 
                  onClick={startSimulation}
                  className="details-badge green"
                  style={{
                    flex: 1, padding: '12px', cursor: 'pointer', outline: 'none', border: '1px solid rgba(0, 245, 160, 0.3)', fontWeight: 'bold', fontSize: '0.9rem', borderRadius: '6px'
                  }}
                  disabled={status === 'COMPLETED'}
                >
                  {isPaused ? 'Resume Simulation' : 'Start Simulation'}
                </button>
              ) : (
                <button 
                  onClick={pauseSimulation}
                  className="details-badge orange"
                  style={{
                    flex: 1, padding: '12px', cursor: 'pointer', outline: 'none', border: '1px solid rgba(245, 158, 11, 0.3)', fontWeight: 'bold', fontSize: '0.9rem', borderRadius: '6px'
                  }}
                >
                  Pause Simulation
                </button>
              )}
              <button 
                onClick={resetSimulation}
                style={{
                  flex: 1, padding: '12px', cursor: 'pointer', background: 'rgba(255, 255, 255, 0.05)', color: 'var(--text-primary)', border: '1px solid var(--border-glow)', outline: 'none', fontWeight: 'bold', fontSize: '0.9rem', borderRadius: '6px'
                }}
              >
                Reset System
              </button>
            </div>
          </div>

          {/* Configuration Forms */}
          <div>
            <h3 className="panel-title">Initial Configuration</h3>
            <form onSubmit={applyParameters} style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginTop: '10px' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '8px' }}>
                <div>
                  <label style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>StartX (m)</label>
                  <input 
                    type="number" 
                    value={inputX} 
                    onChange={e => setInputX(e.target.value)} 
                    style={{ width: '100%', padding: '6px', background: 'var(--bg-abyss)', border: '1px solid var(--border-glow)', borderRadius: '4px', color: 'var(--text-primary)', fontSize: '0.85rem' }} 
                    disabled={isRunning}
                  />
                </div>
                <div>
                  <label style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>StartY (m)</label>
                  <input 
                    type="number" 
                    value={inputY} 
                    onChange={e => setInputY(e.target.value)} 
                    style={{ width: '100%', padding: '6px', background: 'var(--bg-abyss)', border: '1px solid var(--border-glow)', borderRadius: '4px', color: 'var(--text-primary)', fontSize: '0.85rem' }} 
                    disabled={isRunning}
                  />
                </div>
                <div>
                  <label style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>StartDepth (m)</label>
                  <input 
                    type="number" 
                    value={inputZ} 
                    onChange={e => setInputZ(e.target.value)} 
                    style={{ width: '100%', padding: '6px', background: 'var(--bg-abyss)', border: '1px solid var(--border-glow)', borderRadius: '4px', color: 'var(--text-primary)', fontSize: '0.85rem' }} 
                    disabled={isRunning}
                  />
                </div>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '8px' }}>
                <div>
                  <label style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Speed (m/s)</label>
                  <input 
                    type="number" 
                    step="0.5"
                    value={inputSpeed} 
                    onChange={e => setInputSpeed(e.target.value)} 
                    style={{ width: '100%', padding: '6px', background: 'var(--bg-abyss)', border: '1px solid var(--border-glow)', borderRadius: '4px', color: 'var(--text-primary)', fontSize: '0.85rem' }} 
                    disabled={isRunning}
                  />
                </div>
                <div>
                  <label style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Heading (°)</label>
                  <input 
                    type="number" 
                    value={inputHeading} 
                    onChange={e => setInputHeading(e.target.value)} 
                    style={{ width: '100%', padding: '6px', background: 'var(--bg-abyss)', border: '1px solid var(--border-glow)', borderRadius: '4px', color: 'var(--text-primary)', fontSize: '0.85rem' }} 
                    disabled={isRunning}
                  />
                </div>
                <div>
                  <label style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Pitch (°)</label>
                  <input 
                    type="number" 
                    value={inputPitch} 
                    onChange={e => setInputPitch(e.target.value)} 
                    style={{ width: '100%', padding: '6px', background: 'var(--bg-abyss)', border: '1px solid var(--border-glow)', borderRadius: '4px', color: 'var(--text-primary)', fontSize: '0.85rem' }} 
                    disabled={isRunning}
                  />
                </div>
              </div>
              <button 
                type="submit" 
                style={{
                  padding: '8px', cursor: 'pointer', background: 'rgba(0, 245, 255, 0.1)', color: 'var(--accent-cyan)', border: '1px solid var(--border-glow)', outline: 'none', fontSize: '0.8rem', borderRadius: '4px', fontWeight: 'bold'
                }}
                disabled={isRunning}
              >
                Apply Parameters
              </button>
            </form>
          </div>

          {/* Boundary Controls */}
          <div>
            <h3 className="panel-title">Boundary Configuration</h3>
            <form onSubmit={applyBoundaries} style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginTop: '10px' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '8px' }}>
                <div>
                  <label style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Width X (m)</label>
                  <input 
                    type="number" 
                    value={inputBoundW} 
                    onChange={e => setInputBoundW(e.target.value)} 
                    style={{ width: '100%', padding: '6px', background: 'var(--bg-abyss)', border: '1px solid var(--border-glow)', borderRadius: '4px', color: 'var(--text-primary)', fontSize: '0.85rem' }} 
                    disabled={isRunning}
                  />
                </div>
                <div>
                  <label style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Length Y (m)</label>
                  <input 
                    type="number" 
                    value={inputBoundL} 
                    onChange={e => setInputBoundL(e.target.value)} 
                    style={{ width: '100%', padding: '6px', background: 'var(--bg-abyss)', border: '1px solid var(--border-glow)', borderRadius: '4px', color: 'var(--text-primary)', fontSize: '0.85rem' }} 
                    disabled={isRunning}
                  />
                </div>
                <div>
                  <label style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Depth Z (m)</label>
                  <input 
                    type="number" 
                    value={inputBoundD} 
                    onChange={e => setInputBoundD(e.target.value)} 
                    style={{ width: '100%', padding: '6px', background: 'var(--bg-abyss)', border: '1px solid var(--border-glow)', borderRadius: '4px', color: 'var(--text-primary)', fontSize: '0.85rem' }} 
                    disabled={isRunning}
                  />
                </div>
              </div>
              <button 
                type="submit" 
                style={{
                  padding: '8px', cursor: 'pointer', background: 'rgba(0, 245, 255, 0.1)', color: 'var(--accent-cyan)', border: '1px solid var(--border-glow)', outline: 'none', fontSize: '0.8rem', borderRadius: '4px', fontWeight: 'bold'
                }}
                disabled={isRunning}
              >
                Set Boundaries
              </button>
            </form>
          </div>

        </div>

        {/* Right Viewport Column */}
        <div className="glass-panel" style={{ display: 'flex', flexDirection: 'column', gap: '14px', position: 'relative' }}>
          <h3 className="panel-title">
            <span>3D Interactive Underwater View</span>
            <button 
              onClick={handleResetCamera}
              style={{
                background: 'rgba(0, 245, 255, 0.1)',
                border: '1px solid var(--border-glow)',
                color: 'var(--accent-cyan)',
                padding: '4px 10px',
                borderRadius: '4px',
                cursor: 'pointer',
                fontSize: '0.75rem',
                fontWeight: 'bold',
                outline: 'none'
              }}
            >
              Reset Camera
            </button>
          </h3>

          <div style={{ position: 'relative', flex: 1, minHeight: '450px', background: '#020617', borderRadius: '8px', border: '1px solid var(--border-glow)', overflow: 'hidden' }}>
            <canvas
              ref={canvasRef}
              onMouseDown={handleMouseDown}
              onMouseMove={handleMouseMove}
              onMouseUp={handleMouseUpOrLeave}
              onMouseLeave={handleMouseUpOrLeave}
              onWheel={handleWheel}
              onContextMenu={handleContextMenu}
              style={{
                width: '100%',
                height: '100%',
                display: 'block',
                cursor: isDraggingRef.current ? 'grabbing' : 'grab',
              }}
            />

            <div style={{
              position: 'absolute',
              bottom: '12px',
              left: '12px',
              background: 'rgba(4, 9, 20, 0.75)',
              border: '1px solid rgba(0, 245, 255, 0.15)',
              padding: '8px 12px',
              borderRadius: '6px',
              fontSize: '0.75rem',
              color: 'var(--text-secondary)',
              fontFamily: 'var(--font-sans)',
              pointerEvents: 'none',
              lineHeight: '1.4'
            }}>
              <div>🖱️ <strong>Left Click + Drag</strong>: Rotate Camera</div>
              <div>🖱️ <strong>Right Click / Shift + Drag</strong>: Pan Camera</div>
              <div>🌀 <strong>Scroll Wheel</strong>: Zoom In / Out</div>
            </div>

            <div style={{
              position: 'absolute',
              top: '12px',
              right: '12px',
              background: 'rgba(4, 9, 20, 0.75)',
              border: '1px solid rgba(0, 245, 255, 0.15)',
              padding: '8px 12px',
              borderRadius: '6px',
              fontSize: '0.75rem',
              color: 'var(--text-secondary)',
              fontFamily: 'var(--font-mono)',
              pointerEvents: 'none',
              lineHeight: '1.4'
            }}>
              <div><strong>Simulation Area</strong></div>
              <div>Width (X): {boundaries.width} m</div>
              <div>Length (Y): {boundaries.length} m</div>
              <div>Depth (Z): {boundaries.depth} m</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
