import React from "react";
import { Canvas } from "@react-three/fiber";

import { Sky, OrbitControls } from "@react-three/drei";

import { Physics } from "@react-three/cannon";
import {Blocks} from "./components/Blocks"
import { Ground } from "./components/Ground";
import Player from "./components/Player";
import Environment from "./components/Environment";
const App = () => {

  return (

    <Canvas
      shadows
      camera={{
        position: [10, 10, 10],
        fov: 60,
      }}
    >

      {/* SKY */}
      <Sky sunPosition={[100, 100, 20]} />

      {/* LIGHTS */}
      <ambientLight intensity={0.5} />

      <directionalLight
        castShadow
        position={[10, 20, 10]}
        intensity={1}
      />

      {/* PHYSICS WORLD */}
      <Physics>
        
        <Ground />
        <Environment />
        <Player/>
        <Blocks/>
      </Physics>

      {/* CAMERA CONTROL */}
      <OrbitControls />
      
    </Canvas>

  );
};

export default App;