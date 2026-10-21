import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export const CyberPortal: React.FC = () => {
  const outerRingRef = useRef<THREE.Group>(null);
  const innerRingRef = useRef<THREE.Group>(null);
  const coreRef = useRef<THREE.Mesh>(null);

  useFrame((_, delta) => {
    if (outerRingRef.current) {
      outerRingRef.current.rotation.z += delta * 0.15;
    }
    if (innerRingRef.current) {
      innerRingRef.current.rotation.z -= delta * 0.22;
      innerRingRef.current.rotation.x += delta * 0.08;
    }
    if (coreRef.current) {
      coreRef.current.rotation.y += delta * 0.4;
      coreRef.current.position.y = 2.5 + Math.sin(_.clock.elapsedTime * 1.5) * 0.15;
    }
  });

  return (
    <group position={[0, -0.5, -6]}>
      {/* Central Floating Core (Data Monolith) */}
      <mesh ref={coreRef} position={[0, 2.5, 0]}>
        <octahedronGeometry args={[0.9, 0]} />
        <meshStandardMaterial
          color="#00f5ff"
          emissive="#0070f3"
          emissiveIntensity={0.8}
          roughness={0.2}
          metalness={0.8}
          wireframe
        />
      </mesh>

      {/* Inner Energy Ring */}
      <group ref={innerRingRef} position={[0, 2.5, 0]}>
        <mesh>
          <torusGeometry args={[2.2, 0.035, 16, 64]} />
          <meshBasicMaterial color="#38bdf8" />
        </mesh>
      </group>

      {/* Outer Data Gyro Ring */}
      <group ref={outerRingRef} position={[0, 2.5, 0]}>
        <mesh>
          <torusGeometry args={[3.2, 0.04, 16, 64]} />
          <meshBasicMaterial color="#8b5cf6" />
        </mesh>
        
        {/* Orbiting data nodes */}
        <mesh position={[3.2, 0, 0]}>
          <boxGeometry args={[0.2, 0.2, 0.2]} />
          <meshBasicMaterial color="#00f5ff" />
        </mesh>
        <mesh position={[-3.2, 0, 0]}>
          <boxGeometry args={[0.2, 0.2, 0.2]} />
          <meshBasicMaterial color="#c084fc" />
        </mesh>
      </group>

      {/* Futuristic Torii Gate Columns */}
      {/* Left Column */}
      <mesh position={[-3.8, 2.0, 0]}>
        <boxGeometry args={[0.45, 6.2, 0.45]} />
        <meshStandardMaterial color="#0c1220" roughness={0.4} metalness={0.7} />
      </mesh>
      {/* Left Column Neon Stripe */}
      <mesh position={[-3.54, 2.0, 0]}>
        <boxGeometry args={[0.04, 5.8, 0.08]} />
        <meshBasicMaterial color="#0070f3" />
      </mesh>

      {/* Right Column */}
      <mesh position={[3.8, 2.0, 0]}>
        <boxGeometry args={[0.45, 6.2, 0.45]} />
        <meshStandardMaterial color="#0c1220" roughness={0.4} metalness={0.7} />
      </mesh>
      {/* Right Column Neon Stripe */}
      <mesh position={[3.54, 2.0, 0]}>
        <boxGeometry args={[0.04, 5.8, 0.08]} />
        <meshBasicMaterial color="#8b5cf6" />
      </mesh>

      {/* Top Crossbar Upper (Kasagi) */}
      <mesh position={[0, 5.1, 0]}>
        <boxGeometry args={[9.2, 0.45, 0.65]} />
        <meshStandardMaterial color="#0e1726" roughness={0.3} metalness={0.8} />
      </mesh>
      {/* Top Crossbar Glowing Edge */}
      <mesh position={[0, 5.35, 0]}>
        <boxGeometry args={[9.0, 0.04, 0.06]} />
        <meshBasicMaterial color="#00f5ff" />
      </mesh>

      {/* Secondary Lower Crossbar (Nuki) */}
      <mesh position={[0, 4.3, 0]}>
        <boxGeometry args={[7.8, 0.3, 0.45]} />
        <meshStandardMaterial color="#0c1220" roughness={0.5} metalness={0.6} />
      </mesh>

      {/* Pillar Base Pedestals */}
      <mesh position={[-3.8, -0.9, 0]}>
        <boxGeometry args={[0.9, 0.4, 0.9]} />
        <meshStandardMaterial color="#1a2234" roughness={0.6} metalness={0.5} />
      </mesh>
      <mesh position={[3.8, -0.9, 0]}>
        <boxGeometry args={[0.9, 0.4, 0.9]} />
        <meshStandardMaterial color="#1a2234" roughness={0.6} metalness={0.5} />
      </mesh>
    </group>
  );
};
