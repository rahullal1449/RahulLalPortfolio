import React, { useMemo } from 'react';

interface BuildingData {
  position: [number, number, number];
  scale: [number, number, number];
  color: string;
}

export const CityBuildings: React.FC = () => {
  // Generate deterministic procedural buildings at the horizon
  const buildings = useMemo(() => {
    const list: BuildingData[] = [];
    // Distant background skyline
    const count = 42;
    const colors = ['#0f172a', '#111827', '#0a0f1d', '#131b2e', '#0c1220'];

    for (let i = 0; i < count; i++) {
      const angle = (i / count) * Math.PI * 1.2 - Math.PI * 0.6;
      const radius = 35 + ((i * 17) % 25);
      const x = Math.sin(angle) * radius;
      const z = -Math.cos(angle) * radius - 10;
      const width = 2.5 + ((i * 7) % 4);
      const depth = 2.5 + ((i * 11) % 4);
      const height = 12 + ((i * 13) % 28);
      const y = height / 2 - 4;

      list.push({
        position: [x, y, z],
        scale: [width, height, depth],
        color: colors[i % colors.length],
      });
    }
    return list;
  }, []);

  return (
    <group>
      {buildings.map((b, idx) => (
        <mesh key={idx} position={b.position}>
          <boxGeometry args={b.scale} />
          <meshStandardMaterial
            color={b.color}
            roughness={0.7}
            metalness={0.4}
            emissive={idx % 4 === 0 ? '#0070f3' : idx % 5 === 0 ? '#8b5cf6' : '#050a14'}
            emissiveIntensity={idx % 4 === 0 || idx % 5 === 0 ? 0.35 : 0.05}
          />
        </mesh>
      ))}

      {/* Rooftop Beacons */}
      {buildings.filter((_, i) => i % 6 === 0).map((b, idx) => (
        <mesh 
          key={`beacon-${idx}`} 
          position={[b.position[0], b.position[1] + b.scale[1] / 2 + 0.6, b.position[2]]}
        >
          <sphereGeometry args={[0.3, 8, 8]} />
          <meshBasicMaterial color={idx % 2 === 0 ? '#00f5ff' : '#f43f5e'} />
        </mesh>
      ))}
    </group>
  );
};
