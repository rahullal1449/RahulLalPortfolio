import React, { Suspense, useState, useEffect } from 'react';
import { Canvas } from '@react-three/fiber';
import { CityBuildings } from '../components/CityBuildings';
import { CyberPortal } from '../components/CyberPortal';
import { AtmosphericParticles } from '../components/AtmosphericParticles';
import { ReflectiveGround } from '../components/ReflectiveGround';
import { CameraController } from '../components/CameraController';
import { StaticSceneFallback } from '../fallbacks/StaticSceneFallback';
import { isWebGLAvailable, prefersReducedMotion } from '@/utils/webgl';

interface FuturisticCitySceneProps {
  className?: string;
}

export const FuturisticCityScene: React.FC<FuturisticCitySceneProps> = ({ className = '' }) => {
  const [hasWebGL, setHasWebGL] = useState<boolean>(true);
  const [hasReducedMotion, setHasReducedMotion] = useState<boolean>(false);
  const [canvasError, setCanvasError] = useState<boolean>(false);

  useEffect(() => {
    setHasWebGL(isWebGLAvailable());
    setHasReducedMotion(prefersReducedMotion());

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handleMotionChange = (e: MediaQueryListEvent) => setHasReducedMotion(e.matches);
    motionQuery.addEventListener('change', handleMotionChange);

    return () => motionQuery.removeEventListener('change', handleMotionChange);
  }, []);

  if (!hasWebGL || canvasError) {
    return (
      <div className={`relative w-full h-full ${className}`}>
        <StaticSceneFallback />
      </div>
    );
  }

  return (
    <div className={`relative w-full h-full select-none ${className}`}>
      <Canvas
        camera={{ position: [0, 1.8, 8.5], fov: 48, near: 0.1, far: 80 }}
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        onCreated={({ gl }) => {
          gl.setClearColor('#05070c', 1);
        }}
        onError={() => setCanvasError(true)}
      >
        {/* Atmospheric scene fog */}
        <color attach="background" args={['#05070c']} />
        <fog attach="fog" args={['#05070c', 14, 52]} />

        {/* Lighting system */}
        <ambientLight intensity={0.55} color="#1e293b" />
        
        {/* Overhead rim light */}
        <directionalLight position={[0, 12, 5]} intensity={1.2} color="#38bdf8" />
        
        {/* Portal backfill glow */}
        <pointLight position={[0, 3, -6]} intensity={3.5} distance={15} color="#00f5ff" />
        <pointLight position={[-4, 2, -4]} intensity={2.0} distance={10} color="#0070f3" />
        <pointLight position={[4, 2, -4]} intensity={2.0} distance={10} color="#8b5cf6" />

        <Suspense fallback={null}>
          <CityBuildings />
          <CyberPortal />
          <ReflectiveGround />
          <AtmosphericParticles />
          <CameraController reducedMotion={hasReducedMotion} />
        </Suspense>
      </Canvas>

      {/* Cinematic subtle edge vignetting */}
      <div className="absolute inset-0 pointer-events-none bg-radial-gradient" />
    </div>
  );
};
