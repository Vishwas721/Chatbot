import React, { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  Points,
  PointMaterial,
  Sphere,
  MeshDistortMaterial,
  Float,
} from "@react-three/drei";
import * as THREE from "three";
import { useSpring, animated } from "@react-spring/three";

// Floating geometric shapes component
function FloatingShapes() {
  const groupRef = useRef();
  const shapes = useMemo(() => {
    const temp = [];
    for (let i = 0; i < 15; i++) {
      temp.push({
        position: [
          (Math.random() - 0.5) * 20,
          (Math.random() - 0.5) * 20,
          (Math.random() - 0.5) * 20,
        ],
        rotation: [
          Math.random() * Math.PI,
          Math.random() * Math.PI,
          Math.random() * Math.PI,
        ],
        scale: Math.random() * 0.5 + 0.3,
        speed: Math.random() * 0.002 + 0.001,
        type: Math.floor(Math.random() * 3), // 0: box, 1: sphere, 2: torus
      });
    }
    return temp;
  }, []);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += 0.001;
      groupRef.current.children.forEach((child, i) => {
        child.rotation.x += shapes[i].speed;
        child.rotation.y += shapes[i].speed;
        child.position.y += Math.sin(state.clock.elapsedTime + i) * 0.002;
      });
    }
  });

  return (
    <group ref={groupRef}>
      {shapes.map((shape, i) => {
        const geometry =
          shape.type === 0 ? (
            <boxGeometry args={[1, 1, 1]} />
          ) : shape.type === 1 ? (
            <sphereGeometry args={[0.5, 16, 16]} />
          ) : (
            <torusGeometry args={[0.5, 0.2, 16, 32]} />
          );

        return (
          <mesh
            key={i}
            position={shape.position}
            rotation={shape.rotation}
            scale={shape.scale}
          >
            {geometry}
            <meshStandardMaterial
              color={new THREE.Color().setHSL(
                0.5 + Math.random() * 0.3,
                1,
                0.5
              )}
              emissive={new THREE.Color().setHSL(
                0.5 + Math.random() * 0.3,
                1,
                0.3
              )}
              emissiveIntensity={0.5}
              transparent
              opacity={0.6}
              wireframe
            />
          </mesh>
        );
      })}
    </group>
  );
}

// Particle wave system
function ParticleWave() {
  const pointsRef = useRef();
  const particleCount = 3000;

  const particles = useMemo(() => {
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);

    for (let i = 0; i < particleCount; i++) {
      const i3 = i * 3;
      positions[i3] = (Math.random() - 0.5) * 30;
      positions[i3 + 1] = (Math.random() - 0.5) * 30;
      positions[i3 + 2] = (Math.random() - 0.5) * 30;

      // Neon color palette
      const color = new THREE.Color();
      color.setHSL(0.5 + Math.random() * 0.2, 1, 0.5);
      colors[i3] = color.r;
      colors[i3 + 1] = color.g;
      colors[i3 + 2] = color.b;
    }

    return { positions, colors };
  }, []);

  useFrame((state) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y = state.clock.elapsedTime * 0.05;
      pointsRef.current.rotation.x = state.clock.elapsedTime * 0.03;

      const positions = pointsRef.current.geometry.attributes.position.array;
      for (let i = 0; i < particleCount; i++) {
        const i3 = i * 3;
        const y = positions[i3 + 1];
        positions[i3 + 1] =
          y + Math.sin(state.clock.elapsedTime + i * 0.01) * 0.01;
      }
      pointsRef.current.geometry.attributes.position.needsUpdate = true;
    }
  });

  return (
    <Points
      ref={pointsRef}
      positions={particles.positions}
      colors={particles.colors}
    >
      <PointMaterial
        transparent
        vertexColors
        size={0.1}
        sizeAttenuation={true}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </Points>
  );
}

// Main Three.js Scene Component
export default function ThreeScene() {
  return (
    <div className="fixed inset-0 -z-10">
      <Canvas
        camera={{ position: [0, 0, 15], fov: 75 }}
        style={{ background: "linear-gradient(to bottom, #0a0a1a, #1a0a2e)" }}
      >
        <ambientLight intensity={0.3} />
        <pointLight position={[10, 10, 10]} intensity={1} color="#00d4ff" />
        <pointLight
          position={[-10, -10, -10]}
          intensity={0.5}
          color="#b300ff"
        />
        <spotLight
          position={[0, 15, 0]}
          angle={0.3}
          penumbra={1}
          intensity={1}
          color="#ff00ff"
        />

        <ParticleWave />
        <FloatingShapes />

        {/* Optional: Enable orbit controls for debugging */}
        {/* <OrbitControls enableZoom={false} enablePan={false} /> */}
      </Canvas>
    </div>
  );
}
