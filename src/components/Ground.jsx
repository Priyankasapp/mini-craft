import { usePlane } from "@react-three/cannon";

import { NearestFilter, RepeatWrapping } from "three";

import { groundTexture } from "../assets/texture";

export const Ground = () => {

  const [ref] = usePlane(() => ({
    rotation: [-Math.PI / 2, 0, 0],
    position: [0, -0.5, 0],
  }));

  /* REPEAT TEXTURE */
  groundTexture.magFilter = NearestFilter;

  groundTexture.wrapS = RepeatWrapping;
  groundTexture.wrapT = RepeatWrapping;

  groundTexture.repeat.set(100, 100);

  return (
    <mesh
      ref={ref}
      receiveShadow
      rotation={[-Math.PI / 2, 0, 0]}
    >
      <planeGeometry args={[100, 100]} />

      <meshStandardMaterial map={groundTexture} />
    </mesh>
  );
};