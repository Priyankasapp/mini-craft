import React from "react";

const Tree = ({ position }) => {
  return (
    <group position={position}>

      <mesh position={[0, 1, 0]} castShadow>
        <cylinderGeometry args={[0.2, 0.2, 2]} />
        <meshStandardMaterial color="#6b3e26" />
      </mesh>

      <mesh position={[0, 2.5, 0]} castShadow>
        <coneGeometry args={[1, 2, 8]} />
        <meshStandardMaterial color="green" />
      </mesh>

    </group>
  );
};

const Rock = ({ position }) => {
  return (
    <mesh position={position} castShadow>

      <dodecahedronGeometry args={[0.7]} />

      <meshStandardMaterial color="gray" />

    </mesh>
  );
};

const Mountain = ({ position, scale }) => {
  return (
    <mesh
      position={position}
      scale={scale}
      castShadow
      receiveShadow
    >

      <coneGeometry args={[5, 10, 4]} />

      <meshStandardMaterial color="#555" />

    </mesh>
  );
};

const Road = () => {
  return (
    <mesh
      rotation={[-Math.PI / 2, 0, 0]}
      position={[0, -0.39, 0]}
      receiveShadow
    >

      <planeGeometry args={[6, 100]} />

      <meshStandardMaterial color="#333" />

    </mesh>
  );
};

const Water = () => {
  return (
    <mesh
      rotation={[-Math.PI / 2, 0, 0]}
      position={[0, -0.4, -25]}
      receiveShadow
    >

      <planeGeometry args={[20, 20]} />

      <meshStandardMaterial
        color="skyblue"
        transparent
        opacity={0.8}
      />

    </mesh>
  );
};

const Environment = () => {
  return (
    <>

      {/* ROAD */}
      <Road />

      {/* TREES */}
      <Tree position={[5, 0, -5]} />
      <Tree position={[-5, 0, -8]} />
      <Tree position={[8, 0, -12]} />
      <Tree position={[-10, 0, -15]} />
      <Tree position={[12, 0, -25]} />

      {/* ROCKS */}
      <Rock position={[3, 0.5, -4]} />
      <Rock position={[-4, 0.5, -10]} />
      <Rock position={[10, 0.5, -7]} />

      {/* MOUNTAINS */}
      <Mountain position={[20, 5, -40]} scale={2} />
      <Mountain position={[-20, 6, -50]} scale={2.5} />
      <Mountain position={[0, 8, -60]} scale={3} />

      {/* WATER */}
      <Water />

    </>
  );
};

export default Environment;