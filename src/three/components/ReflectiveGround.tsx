import React, { useMemo } from 'react';
import * as THREE from 'three';

export const ReflectiveGround: React.FC = () => {
  // Generate a procedural grid texture for the cyber ground
  const gridTexture = useMemo(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 128;
    canvas.height = 128;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.fillStyle = '#05070c';
      ctx.fillRect(0, 0, 128, 128);
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.12)';
      ctx.lineWidth = 1;
      ctx.strokeRect(0, 0, 128, 128);
    }
    const texture = new THREE.CanvasTexture(canvas);
    texture.wrapS = THREE.RepeatWrapping;
    texture.wrapT = THREE.RepeatWrapping;
    texture.repeat.set(40, 40);
    return texture;
  }, []);

  return (
    <group position={[0, -1.1, 0]}>
      {/* Reflective Dark Pavement */}
      <mesh rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[120, 120]} />
        <meshStandardMaterial
          map={gridTexture}
          color="#070a13"
          roughness={0.25}
          metalness={0.7}
        />
      </mesh>

      {/* Subtle Central Cyber Runway Lines */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[-1.2, 0.01, -5]}>
        <planeGeometry args={[0.04, 30]} />
        <meshBasicMaterial color="#0070f3" transparent opacity={0.4} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[1.2, 0.01, -5]}>
        <planeGeometry args={[0.04, 30]} />
        <meshBasicMaterial color="#8b5cf6" transparent opacity={0.4} />
      </mesh>
    </group>
  );
};
