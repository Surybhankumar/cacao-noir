
import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Float, RoundedBox } from "@react-three/drei";
import * as THREE from "three";

function Chocolate3D() {
  const groupRef = useRef();

  useFrame((state) => {
    if (!groupRef.current) return;

    const mouseX = state.pointer.x;
    const mouseY = state.pointer.y;

    const targetRotationY = mouseX * 0.35;
    const targetRotationX = -mouseY * 0.2;

    groupRef.current.rotation.y = THREE.MathUtils.lerp(
      groupRef.current.rotation.y,
      targetRotationY,
      0.04
    );

    groupRef.current.rotation.x = THREE.MathUtils.lerp(
      groupRef.current.rotation.x,
      targetRotationX,
      0.04
    );
  });

  return (
    <Float
      speed={1.4}
      rotationIntensity={0.1}
      floatIntensity={0.5}
    >
      <group ref={groupRef} rotation={[0.3, -0.4, 0.1]}>
        <RoundedBox
          args={[2.5, 0.28, 1.5]}
          radius={0.09}
          smoothness={5}
          castShadow
        >
          <meshStandardMaterial
            color="#351006"
            roughness={0.42}
          />
        </RoundedBox>

        {Array.from({ length: 6 }).map((_, i) => (
          <RoundedBox
            key={i}
            args={[0.72, 0.16, 0.65]}
            radius={0.07}
            smoothness={5}
            position={[
              (i % 3 - 1) * 0.76,
              0.21,
              (Math.floor(i / 3) - 0.5) * 0.7,
            ]}
            castShadow
          >
            <meshPhysicalMaterial
              color="#481509"
              roughness={0.38}
              clearcoat={0.25}
            />
          </RoundedBox>
        ))}
      </group>
    </Float>
  );
}

export default Chocolate3D;
