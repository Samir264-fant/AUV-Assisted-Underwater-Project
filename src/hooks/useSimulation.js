import { useState, useEffect, useRef, useCallback } from 'react';

export default function useSimulation() {
  // Low-frequency React states
  const [boundaries, setBoundaries] = useState({
    width: 500,
    length: 500,
    depth: 200,
  });

  const [initialParams, setInitialParams] = useState({
    x: 0,
    y: 0,
    z: 20,
    speed: 5.0,     // m/s
    heading: 45,    // degrees
    pitch: 5,       // degrees
  });

  const [isRunning, setIsRunning] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [status, setStatus] = useState('IDLE'); // IDLE | ACTIVE | PAUSED | COMPLETED

  // High-frequency Mutable Refs
  const positionRef = useRef({ x: 0, y: 0, z: 20 });
  const velocityRef = useRef({ x: 0, y: 0, z: 0 });
  const speedRef = useRef(5.0);
  const headingRef = useRef(45);
  const pitchRef = useRef(5);
  const timeRef = useRef(0);
  const statusRef = useRef('IDLE');

  // Helpers for loop tracking
  const boundariesRef = useRef(boundaries);
  const initialParamsRef = useRef(initialParams);
  const isRunningRef = useRef(isRunning);
  const isPausedRef = useRef(isPaused);

  useEffect(() => { boundariesRef.current = boundaries; }, [boundaries]);
  useEffect(() => { initialParamsRef.current = initialParams; }, [initialParams]);
  useEffect(() => { isRunningRef.current = isRunning; }, [isRunning]);
  useEffect(() => { isPausedRef.current = isPaused; }, [isPaused]);

  // Calculate velocity vector based on speed, heading and pitch
  const calculateVelocity = (speed, heading, pitch) => {
    const pitchRad = (pitch * Math.PI) / 180;
    const headingRad = (heading * Math.PI) / 180;
    return {
      x: speed * Math.cos(pitchRad) * Math.sin(headingRad),
      y: speed * Math.cos(pitchRad) * Math.cos(headingRad),
      z: speed * Math.sin(pitchRad),
    };
  };

  // Reset system
  const resetSimulation = useCallback(() => {
    const init = initialParamsRef.current;
    const v = calculateVelocity(init.speed, init.heading, init.pitch);

    // Reset Refs
    positionRef.current = { x: init.x, y: init.y, z: init.z };
    velocityRef.current = v;
    speedRef.current = init.speed;
    headingRef.current = init.heading;
    pitchRef.current = init.pitch;
    timeRef.current = 0;
    statusRef.current = 'IDLE';

    // Reset low-frequency React states
    setIsRunning(false);
    setIsPaused(false);
    setStatus('IDLE');
  }, []);

  // Update initial parameters triggers system reset
  useEffect(() => {
    resetSimulation();
  }, [initialParams, resetSimulation]);

  // Actions
  const startSimulation = useCallback(() => {
    statusRef.current = 'ACTIVE';
    setIsRunning(true);
    setIsPaused(false);
    setStatus('ACTIVE');
  }, []);

  const pauseSimulation = useCallback(() => {
    statusRef.current = 'PAUSED';
    setIsPaused(true);
    setStatus('PAUSED');
  }, []);

  const updateBoundaries = useCallback((w, l, d) => {
    setBoundaries({ width: w, length: l, depth: d });
  }, []);

  const updateInitialParams = useCallback((newParams) => {
    setInitialParams(prev => ({ ...prev, ...newParams }));
  }, []);

  // Physics dynamic tick loop
  const tick = useCallback((dt) => {
    if (!isRunningRef.current || isPausedRef.current) return;

    const bounds = boundariesRef.current;
    const pos = positionRef.current;
    const vel = velocityRef.current;

    let newX = pos.x + vel.x * dt;
    let newY = pos.y + vel.y * dt;
    let newZ = pos.z + vel.z * dt;

    let completed = false;

    // Check bound box boundaries
    if (newX < 0) { newX = 0; completed = true; }
    if (newX > bounds.width) { newX = bounds.width; completed = true; }

    if (newY < 0) { newY = 0; completed = true; }
    if (newY > bounds.length) { newY = bounds.length; completed = true; }

    if (newZ < 0) { newZ = 0; completed = true; }
    if (newZ > bounds.depth) { newZ = bounds.depth; completed = true; }

    // Update coordinates and timer in Refs (extremely cheap)
    positionRef.current = { x: newX, y: newY, z: newZ };
    timeRef.current += dt;

    if (completed) {
      statusRef.current = 'COMPLETED';
      setIsRunning(false);
      setStatus('COMPLETED');
    }
  }, []);

  // Frame animation trigger
  useEffect(() => {
    let lastTime = performance.now();
    let frameId;

    const loop = () => {
      const now = performance.now();
      const dt = (now - lastTime) / 1000;
      lastTime = now;

      if (dt < 0.1) {
        tick(dt);
      }
      frameId = requestAnimationFrame(loop);
    };

    frameId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(frameId);
  }, [tick]);

  return {
    isRunning,
    isPaused,
    status,
    boundaries,
    initialParams,
    
    // High-frequency dynamic values exposed via refs
    positionRef,
    velocityRef,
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
  };
}
