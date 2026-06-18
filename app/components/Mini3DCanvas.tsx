'use client';

import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface Mini3DCanvasProps {
  accentColor: string;
  index: number;
}

function MiniShape({ accentColor, index }: Mini3DCanvasProps) {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = state.clock.getElapsedTime() * 0.4;
      meshRef.current.rotation.y = state.clock.getElapsedTime() * 0.6;
    }
  });

  const renderGeometry = () => {
    switch (index % 6) {
      case 0:
        return <octahedronGeometry args={[1.1, 0]} />;
      case 1:
        return <boxGeometry args={[0.9, 0.9, 0.9]} />;
      case 2:
        return <coneGeometry args={[0.8, 1.2, 5]} />;
      case 3:
        return <dodecahedronGeometry args={[0.8, 0]} />;
      case 4:
        return <tetrahedronGeometry args={[0.95, 0]} />;
      default:
        return <torusGeometry args={[0.55, 0.18, 8, 24]} />;
    }
  };

  return (
    <mesh ref={meshRef}>
      {renderGeometry()}
      <meshStandardMaterial
        color={accentColor}
        roughness={0.15}
        metalness={0.8}
        emissive={accentColor}
        emissiveIntensity={0.25}
      />
    </mesh>
  );
}

export default function Mini3DCanvas({ accentColor, index }: Mini3DCanvasProps) {
  return (
    <div className="absolute top-2 right-2 w-20 h-20 pointer-events-none z-10">
      <Canvas camera={{ position: [0, 0, 3], fov: 45 }}>
        <ambientLight intensity={1.2} />
        <directionalLight position={[2, 2, 2]} intensity={1.8} />
        <MiniShape accentColor={accentColor} index={index} />
      </Canvas>
    </div>
  );
}
