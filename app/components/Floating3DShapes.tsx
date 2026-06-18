'use client';

import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import * as THREE from 'three';

function TorusShape({ isDark }: { isDark: boolean }) {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = state.clock.getElapsedTime() * 0.2;
      meshRef.current.rotation.y = state.clock.getElapsedTime() * 0.3;
    }
  });

  return (
    <mesh ref={meshRef} position={[-2.5, 1.2, 0]}>
      <torusGeometry args={[0.7, 0.2, 16, 100]} />
      <meshStandardMaterial
        color="#6E5BFF"
        roughness={0.1}
        metalness={0.8}
        emissive={isDark ? '#6E5BFF' : '#3B0764'}
        emissiveIntensity={isDark ? 0.3 : 0.1}
      />
    </mesh>
  );
}

function IcosahedronShape({ isDark }: { isDark: boolean }) {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = state.clock.getElapsedTime() * -0.25;
      meshRef.current.rotation.y = state.clock.getElapsedTime() * 0.15;
    }
  });

  return (
    <mesh ref={meshRef} position={[2.5, -1.2, 0]}>
      <icosahedronGeometry args={[0.6, 0]} />
      <meshStandardMaterial
        color={isDark ? '#22D3EE' : '#06B6D4'}
        roughness={0.2}
        metalness={0.9}
        emissive={isDark ? '#22D3EE' : '#083344'}
        emissiveIntensity={isDark ? 0.4 : 0.1}
      />
    </mesh>
  );
}

export default function Floating3DShapes({ theme }: { theme: string }) {
  const isDark = theme === 'dark';

  return (
    <div className={`absolute inset-0 pointer-events-none transition-opacity duration-500 z-10 ${isDark ? 'opacity-70' : 'opacity-40'}`}>
      <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
        <ambientLight intensity={isDark ? 0.7 : 1.2} />
        <directionalLight position={[10, 10, 5]} intensity={isDark ? 1.5 : 2} />
        <pointLight position={[-10, -10, -5]} intensity={isDark ? 1.2 : 1.5} color="#6E5BFF" />
        <Float speed={1.5} rotationIntensity={1} floatIntensity={1.5}>
          <TorusShape isDark={isDark} />
        </Float>
        <Float speed={2} rotationIntensity={1.2} floatIntensity={1}>
          <IcosahedronShape isDark={isDark} />
        </Float>
      </Canvas>
    </div>
  );
}
