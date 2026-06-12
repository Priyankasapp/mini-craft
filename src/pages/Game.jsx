import { Canvas } from "@react-three/fiber";
import { Sky, OrbitControls, Stats } from "@react-three/drei";
import { Physics } from "@react-three/cannon";
import { Suspense, useState, useCallback } from "react";

import { Blocks } from "../components/Blocks";
import { Ground } from "../components/Ground";
import Player from "../components/Player";
import Environment from "../components/Environment";

const Game = () => {
  const [debug, setDebug] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  // Toggle debug mode with 'D' key
  const handleKeyPress = useCallback((event) => {
    if (event.key === 'd' || event.key === 'D') {
      setDebug(prev => !prev);
    }
    if (event.key === 'p' || event.key === 'P') {
      setIsPaused(prev => !prev);
    }
  }, []);

  // Add event listener for debug toggle
  useState(() => {
    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [handleKeyPress]);

  return (
    <div style={{ width: '100%', height: '100%', position: 'relative' }}>
      <Canvas
        shadows
        camera={{
          position: [15, 12, 15],
          fov: 75,
          near: 0.1,
          far: 1000,
        }}
        dpr={[1, 2]} // Responsive pixel ratio
        gl={{
          antialias: true,
          powerPreference: "high-performance",
        }}
      >
        {/* Performance Stats (only in debug mode) */}
        {debug && <Stats />}

        {/* Enhanced Sky with realistic sun position */}
        <Sky 
          sunPosition={[100, 20, 100]} 
          turbidity={8}
          rayleigh={0.5}
          mieCoefficient={0.005}
          mieDirectionalG={0.8}
        />

        {/* Optimized Lighting */}
        <ambientLight intensity={0.6} />
        
        {/* Main directional light (sun) */}
        <directionalLight
          castShadow
          position={[20, 30, 10]}
          intensity={1.2}
          shadow-mapSize={[1024, 1024]}
          shadow-bias={-0.0001}
        >
          <orthographicCamera 
            attach="shadow-camera"
            left={-15}
            right={15}
            top={15}
            bottom={-15}
            near={0.1}
            far={50}
          />
        </directionalLight>

        {/* Fill light from below */}
        <pointLight 
          position={[0, -5, 0]} 
          intensity={0.3} 
          color="#445566"
        />

        {/* Back rim light for better edge definition */}
        <pointLight 
          position={[-10, 10, -10]} 
          intensity={0.4} 
          color="#ffaa66"
        />

        {/* Enhanced Physics Configuration */}
        <Physics
          gravity={[0, -12.82, 0]} // Slightly higher gravity for more responsive feel
          defaultContactMaterial={{
            restitution: 0.5,
            friction: 0.5,
            contactEquationStiffness: 1e8,
            contactEquationRegularizationTime: 3,
          }}
          allowSleep={true}
          iterations={10}
          tolerance={0.0001}
          stepSize={1/60}
          maxSubSteps={10}
        >
          <Suspense fallback={null}>
            <Ground />
            <Environment />
            <Player />
            <Blocks />
          </Suspense>
        </Physics>

        {/* OrbitControls with better defaults */}
        <OrbitControls
          enablePan={true}
          enableZoom={true}
          enableDamping={true}
          dampingFactor={0.05}
          rotateSpeed={1}
          zoomSpeed={1.2}
          panSpeed={0.8}
          maxDistance={30}
          minDistance={5}
          target={[0, 2, 0]}
        />
      </Canvas>

      {/* UI Overlay */}
      <div style={{
        position: 'absolute',
        bottom: '20px',
        left: '20px',
        color: 'white',
        backgroundColor: 'rgba(0,0,0,0.7)',
        padding: '8px 15px',
        borderRadius: '8px',
        fontFamily: 'monospace',
        fontSize: '14px',
        pointerEvents: 'none',
        zIndex: 10,
      }}>
        <div>Press 'D' for Debug Mode {debug ? 'ON' : 'OFF'}</div>
        <div>Press 'P' to {isPaused ? 'Resume' : 'Pause'} Physics</div>
        <div>Status: {isPaused ? '⏸ Paused' : '▶ Running'}</div>
      </div>
    </div>
  );
};

export default Game;