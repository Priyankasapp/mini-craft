import { useState } from "react";

export const Blocks = () => {

  const [blocks, setBlocks] = useState([]);

  const addBlock = (e) => {

    e.stopPropagation();

    const x = Math.round(e.point.x);
    const y = Math.round(e.point.y);
    const z = Math.round(e.point.z);

    setBlocks((prev) => [
      ...prev,
      [x, y + 1, z],
    ]);

  };

  return (
    <>

      {/* GROUND CLICK */}
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, -0.5, 0]}
        onClick={addBlock}
        receiveShadow
      >

        <planeGeometry args={[100, 100]} />

        <meshStandardMaterial
          transparent
          opacity={0}
        />

      </mesh>

      {/* BLOCKS */}
      {blocks.map((pos, i) => (

        <mesh
          key={i}
          position={pos}
          castShadow
          receiveShadow
        >

          <boxGeometry args={[1, 1, 1]} />

          <meshStandardMaterial color="saddlebrown" />

        </mesh>

      ))}

    </>
  );
};

