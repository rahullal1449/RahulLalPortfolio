import React, { useRef, useEffect } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

interface CameraControllerProps {
  reducedMotion?: boolean;
}

export const CameraController: React.FC<CameraControllerProps> = ({ reducedMotion = false }) => {
  const { camera, size } = useThree();
  const mouseRef = useRef({ x: 0, y: 0 });
  const targetPos = useRef(new THREE.Vector3(0, 1.8, 8));

  // Determine ideal camera distance based on viewport width
  useEffect(() => {
    const isMobile = size.width < 768;
    const baseZ = isMobile ? 11.5 : 8.5;
    const baseY = isMobile ? 2.2 : 1.8;
    targetPos.current.set(0, baseY, baseZ);
    camera.position.set(0, baseY, baseZ);
  }, [size.width, camera]);

  useEffect(() => {
    if (reducedMotion) return;

    const handlePointerMove = (e: MouseEvent) => {
      // Normalized between -1 and 1
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = -(e.clientY / window.innerHeight) * 2 + 1;
      mouseRef.current.x = nx;
      mouseRef.current.y = ny;
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    return () => window.removeEventListener('pointermove', handlePointerMove);
  }, [reducedMotion]);

  useFrame(() => {
    if (reducedMotion) {
      camera.lookAt(0, 2.0, -6);
      return;
    }

    // Subtle restrained parallax
    const targetX = mouseRef.current.x * 0.9;
    const targetY = targetPos.current.y + mouseRef.current.y * 0.4;
    const targetZ = targetPos.current.z;

    // Smooth lerp
    camera.position.x += (targetX - camera.position.x) * 0.04;
    camera.position.y += (targetY - camera.position.y) * 0.04;
    camera.position.z += (targetZ - camera.position.z) * 0.04;

    camera.lookAt(0, 2.0, -6);
  });

  return null;
};
