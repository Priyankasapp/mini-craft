import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { useKeyboard } from "./useKeyboard";

const Player = () => {

  const ref = useRef();

  const keys = useKeyboard();

  useFrame((state, delta) => {

    const speed = 5 * delta;

    if (keys["w"] || keys["ArrowUp"]) {
      ref.current.position.z -= speed;
      ref.current.rotation.y = 0;
    }

    if (keys["s"] || keys["ArrowDown"]) {
      ref.current.position.z += speed;
      ref.current.rotation.y = Math.PI;
    }

    if (keys["a"] || keys["ArrowLeft"]) {
      ref.current.position.x -= speed;
      ref.current.rotation.y = Math.PI / 2;
    }

    if (keys["d"] || keys["ArrowRight"]) {
      ref.current.position.x += speed;
      ref.current.rotation.y = -Math.PI / 2;
    }

  });

  return (
    <group ref={ref} position={[0, 1, 0]}>

      {/* BODY */}
      <mesh position={[0, 1, 0]} castShadow>
        <boxGeometry args={[1, 1.5, 0.6]} />
        <meshStandardMaterial color="red" />
      </mesh>

      {/* HEAD */}
      <mesh position={[0, 2.2, 0]} castShadow>
        <boxGeometry args={[0.8, 0.8, 0.8]} />
        <meshStandardMaterial color="peachpuff" />
      </mesh>

      {/* LEFT LEG */}
      <mesh position={[-0.25, 0, 0]} castShadow>
        <boxGeometry args={[0.3, 1, 0.3]} />
        <meshStandardMaterial color="blue" />
      </mesh>

      {/* RIGHT LEG */}
      <mesh position={[0.25, 0, 0]} castShadow>
        <boxGeometry args={[0.3, 1, 0.3]} />
        <meshStandardMaterial color="blue" />
      </mesh>

      {/* LEFT ARM */}
      <mesh position={[-0.8, 1.1, 0]} castShadow>
        <boxGeometry args={[0.3, 1.2, 0.3]} />
        <meshStandardMaterial color="peachpuff" />
      </mesh>

      {/* RIGHT ARM */}
      <mesh position={[0.8, 1.1, 0]} castShadow>
        <boxGeometry args={[0.3, 1.2, 0.3]} />
        <meshStandardMaterial color="peachpuff" />
      </mesh>

    </group>
  );
};

export default Player;