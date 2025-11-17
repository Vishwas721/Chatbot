import React, { useRef, useMemo, useState, useEffect } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Points, PointMaterial, Float } from "@react-three/drei";
import * as THREE from "three";
import { useSpring, animated, config } from "@react-spring/three";
import gsap from "gsap";

// Animated Energy Sphere
function EnergySphere({ position, color, scale = 1 }) {
  const meshRef = useRef();
  const [hovered, setHovered] = useState(false);

  const { scale: animScale, emissiveIntensity } = useSpring({
    scale: hovered ? scale * 1.3 : scale,
    emissiveIntensity: hovered ? 2 : 1,
    config: config.wobbly,
  });

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = state.clock.elapsedTime * 0.3;
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.2;
    }
  });

  return (
    <Float speed={2} rotationIntensity={1} floatIntensity={2}>
      <animated.mesh
        ref={meshRef}
        position={position}
        scale={animScale}
        onPointerEnter={() => setHovered(true)}
        onPointerLeave={() => setHovered(false)}
      >
        <sphereGeometry args={[1, 64, 64]} />
        <animated.meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={emissiveIntensity}
          transparent
          opacity={0.7}
          roughness={0.2}
          metalness={0.8}
        />
      </animated.mesh>
    </Float>
  );
}

// Advanced Particle System with Wave Effect
function AdvancedParticleSystem() {
  const particlesRef = useRef();
  const count = 8000;
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  const { positions, velocities, colors } = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const vel = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);

    for (let i = 0; i < count; i++) {
      const i3 = i * 3;

      // Create a galaxy-like distribution
      const radius = 5 + Math.random() * 10;
      const spinAngle = radius * 0.3;
      const branchAngle = ((i % 3) / 3) * Math.PI * 2;

      const randomX = (Math.random() - 0.5) * 3;
      const randomY = (Math.random() - 0.5) * 3;
      const randomZ = (Math.random() - 0.5) * 3;

      pos[i3] = Math.cos(branchAngle + spinAngle) * radius + randomX;
      pos[i3 + 1] = randomY;
      pos[i3 + 2] = Math.sin(branchAngle + spinAngle) * radius + randomZ;

      vel[i3] = (Math.random() - 0.5) * 0.02;
      vel[i3 + 1] = (Math.random() - 0.5) * 0.02;
      vel[i3 + 2] = (Math.random() - 0.5) * 0.02;

      // Neon color palette
      const colorPalette = [
        new THREE.Color("#00d4ff"),
        new THREE.Color("#b300ff"),
        new THREE.Color("#ff00ff"),
        new THREE.Color("#00fff7"),
      ];
      const color = colorPalette[i % 4];

      col[i3] = color.r;
      col[i3 + 1] = color.g;
      col[i3 + 2] = color.b;
    }

    return { positions: pos, velocities: vel, colors: col };
  }, []);

  useFrame((state) => {
    if (!particlesRef.current) return;

    const time = state.clock.elapsedTime;
    const positions = particlesRef.current.geometry.attributes.position.array;

    for (let i = 0; i < count; i++) {
      const i3 = i * 3;

      // Wave effect
      const x = positions[i3];
      const z = positions[i3 + 2];
      const distance = Math.sqrt(x * x + z * z);
      const wave = Math.sin(distance * 0.5 - time * 2) * 0.3;

      positions[i3 + 1] += wave * 0.005;

      // Mouse interaction
      const dx = mousePosition.x * 10 - positions[i3];
      const dy = mousePosition.y * 10 - positions[i3 + 1];
      const mouseDistance = Math.sqrt(dx * dx + dy * dy);

      if (mouseDistance < 5) {
        positions[i3] -= dx * 0.001;
        positions[i3 + 1] -= dy * 0.001;
      }

      // Velocity-based movement
      positions[i3] += velocities[i3];
      positions[i3 + 1] += velocities[i3 + 1];
      positions[i3 + 2] += velocities[i3 + 2];

      // Boundary check
      if (Math.abs(positions[i3]) > 15) velocities[i3] *= -1;
      if (Math.abs(positions[i3 + 1]) > 15) velocities[i3 + 1] *= -1;
      if (Math.abs(positions[i3 + 2]) > 15) velocities[i3 + 2] *= -1;
    }

    particlesRef.current.geometry.attributes.position.needsUpdate = true;
    particlesRef.current.rotation.y = time * 0.02;
  });

  // Track mouse position
  const { gl } = useThree();

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth) * 2 - 1,
        y: -(e.clientY / window.innerHeight) * 2 + 1,
      });
    };

    gl.domElement.addEventListener("mousemove", handleMouseMove);
    return () =>
      gl.domElement.removeEventListener("mousemove", handleMouseMove);
  }, [gl]);

  return (
    <points ref={particlesRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={positions.length / 3}
          array={positions}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-color"
          count={colors.length / 3}
          array={colors}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        transparent
        vertexColors
        size={0.08}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        opacity={0.9}
      />
    </points>
  );
}

// Geometric Shapes with Physics
function FloatingGeometry() {
  const groupRef = useRef();

  const shapes = useMemo(() => {
    return Array.from({ length: 25 }, () => ({
      position: [
        (Math.random() - 0.5) * 25,
        (Math.random() - 0.5) * 25,
        (Math.random() - 0.5) * 25,
      ],
      rotation: [
        Math.random() * Math.PI * 2,
        Math.random() * Math.PI * 2,
        Math.random() * Math.PI * 2,
      ],
      scale: Math.random() * 0.8 + 0.3,
      type: Math.floor(Math.random() * 5),
      color: new THREE.Color().setHSL(Math.random(), 1, 0.5),
    }));
  }, []);

  useFrame((state, delta) => {
    if (!groupRef.current) return;

    groupRef.current.children.forEach((child, i) => {
      child.rotation.x += delta * 0.5;
      child.rotation.y += delta * 0.3;
      child.rotation.z += delta * 0.2;

      const time = state.clock.elapsedTime;
      child.position.y += Math.sin(time + i) * 0.003;
      child.position.x += Math.cos(time * 0.5 + i) * 0.002;
    });
  });

  const getGeometry = (type) => {
    switch (type) {
      case 0:
        return <boxGeometry args={[1, 1, 1]} />;
      case 1:
        return <sphereGeometry args={[0.5, 32, 32]} />;
      case 2:
        return <torusGeometry args={[0.5, 0.2, 16, 100]} />;
      case 3:
        return <octahedronGeometry args={[0.6]} />;
      case 4:
        return <tetrahedronGeometry args={[0.7]} />;
      default:
        return <boxGeometry args={[1, 1, 1]} />;
    }
  };

  return (
    <group ref={groupRef}>
      {shapes.map((shape, i) => (
        <Float
          key={i}
          speed={1 + Math.random()}
          rotationIntensity={0.5}
          floatIntensity={2}
        >
          <mesh
            position={shape.position}
            rotation={shape.rotation}
            scale={shape.scale}
          >
            {getGeometry(shape.type)}
            <meshStandardMaterial
              color={shape.color}
              emissive={shape.color}
              emissiveIntensity={0.5}
              transparent
              opacity={0.4}
              wireframe
              metalness={0.8}
              roughness={0.2}
            />
          </mesh>
        </Float>
      ))}
    </group>
  );
}

// Dynamic Camera Animation
function CameraRig() {
  const { camera } = useThree();

  useFrame((state) => {
    const time = state.clock.elapsedTime;
    camera.position.x = Math.sin(time * 0.1) * 3;
    camera.position.y = Math.cos(time * 0.15) * 2;
    camera.lookAt(0, 0, 0);
  });

  return null;
}

// Enhanced Scene Component
export default function EnhancedThreeScene() {
  return (
    <div className="fixed inset-0 -z-10">
      <Canvas
        camera={{ position: [0, 0, 20], fov: 75 }}
        style={{
          background:
            "linear-gradient(to bottom, #000510, #0a051a, #150520, #1a0a2e)",
        }}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: "high-performance",
        }}
      >
        {/* Lighting Setup */}
        <ambientLight intensity={0.2} />
        <pointLight position={[10, 10, 10]} intensity={1.5} color="#00d4ff" />
        <pointLight position={[-10, -10, -10]} intensity={1} color="#b300ff" />
        <pointLight position={[0, 0, 10]} intensity={1} color="#ff00ff" />
        <spotLight
          position={[0, 20, 0]}
          angle={0.4}
          penumbra={1}
          intensity={2}
          color="#00fff7"
          castShadow
        />

        {/* Animated Components */}
        <AdvancedParticleSystem />
        <FloatingGeometry />

        {/* Energy Spheres */}
        <EnergySphere position={[-5, 3, -5]} color="#00d4ff" scale={0.8} />
        <EnergySphere position={[5, -3, -5]} color="#b300ff" scale={0.6} />
        <EnergySphere position={[0, 5, -8]} color="#ff00ff" scale={0.7} />

        {/* Camera Animation */}
        <CameraRig />
      </Canvas>
    </div>
  );
}
