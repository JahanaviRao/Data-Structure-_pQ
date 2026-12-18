import React, { useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { OrbitControls, QuadraticBezierLine, Sparkles } from '@react-three/drei';
import * as THREE from 'three';
import PrerequisiteNode from './PrerequisiteNode';
import { PREREQUISITE_NODES } from '../data/prerequisites';

const DEFAULT_CAMERA_POS = new THREE.Vector3(0, 2.55, 8.85);
const DEFAULT_TARGET = new THREE.Vector3(0, -0.05, 0);

function CameraRig({ selectedNodeId, resetCounter, controlsRef }) {
  const { camera } = useThree();
  const desiredPos = useRef(DEFAULT_CAMERA_POS.clone());
  const desiredTarget = useRef(DEFAULT_TARGET.clone());
  const isAnimating = useRef(false);

  useEffect(() => {
    if (selectedNodeId) {
      const node = PREREQUISITE_NODES.find((n) => n.id === selectedNodeId);
      if (node) {
        const horizDir = new THREE.Vector3(
          node.position[0],
          0,
          node.position[2]
        ).normalize();
        if (horizDir.lengthSq() < 0.001) horizDir.set(0, 0, 1);

        desiredTarget.current.set(
          node.position[0] * 0.42,
          node.position[1] * 0.42,
          node.position[2] * 0.42
        );
        desiredPos.current
          .copy(desiredTarget.current)
          .addScaledVector(horizDir, 7.6)
          .add(new THREE.Vector3(0, 2.35, 0));
        isAnimating.current = true;
      }
    } else {
      desiredPos.current.copy(DEFAULT_CAMERA_POS);
      desiredTarget.current.copy(DEFAULT_TARGET);
      isAnimating.current = true;
    }
  }, [selectedNodeId, resetCounter]);

  useFrame((_, delta) => {
    if (!isAnimating.current || !controlsRef.current) return;
    const step = Math.min(1, delta * 3.8);
    camera.position.lerp(desiredPos.current, step);
    controlsRef.current.target.lerp(desiredTarget.current, step);
    controlsRef.current.update();

    if (
      camera.position.distanceTo(desiredPos.current) < 0.03 &&
      controlsRef.current.target.distanceTo(desiredTarget.current) < 0.03
    ) {
      isAnimating.current = false;
    }
  });

  // Cancel scripted glide immediately when user manually orbits or zooms
  useEffect(() => {
    const controls = controlsRef.current;
    if (!controls) return;
    const stopGlide = () => {
      isAnimating.current = false;
    };
    controls.addEventListener('start', stopGlide);
    return () => controls.removeEventListener('start', stopGlide);
  }, [controlsRef]);

  return null;
}

function EditorialAstrolabe() {
  const ringARef = useRef();
  const ringBRef = useRef();
  const coreRef = useRef();

  useFrame((_, delta) => {
    if (ringARef.current) ringARef.current.rotation.z += delta * 0.08;
    if (ringBRef.current) ringBRef.current.rotation.z -= delta * 0.06;
    if (coreRef.current) coreRef.current.rotation.y += delta * 0.2;
  });

  return (
    <group position={[0, 0.1, 0]}>
      {/* Central compass spire */}
      <mesh ref={coreRef}>
        <octahedronGeometry args={[0.32, 0]} />
        <meshStandardMaterial
          color="#5C1F2E"
          emissive="#5C1F2E"
          emissiveIntensity={0.35}
          roughness={0.35}
          metalness={0.5}
        />
      </mesh>
      <mesh>
        <octahedronGeometry args={[0.38, 0]} />
        <meshBasicMaterial color="#EDE3C8" wireframe transparent opacity={0.4} />
      </mesh>

      {/* Concentric astrolabe rings */}
      <mesh ref={ringARef} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[2.1, 0.01, 12, 96]} />
        <meshBasicMaterial color="#EDE3C8" transparent opacity={0.18} />
      </mesh>
      <mesh ref={ringBRef} rotation={[Math.PI / 2.35, 0.22, 0]}>
        <torusGeometry args={[3.45, 0.012, 12, 120]} />
        <meshBasicMaterial color="#EDE3C8" transparent opacity={0.14} />
      </mesh>

      {/* Architectural horizon floor plate */}
      <group position={[0, -1.95, 0]}>
        <mesh rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[4.45, 4.49, 96]} />
          <meshBasicMaterial
            color="#EDE3C8"
            transparent
            opacity={0.15}
            side={THREE.DoubleSide}
          />
        </mesh>
        <mesh rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[2.25, 2.28, 72]} />
          <meshBasicMaterial
            color="#5C1F2E"
            transparent
            opacity={0.45}
            side={THREE.DoubleSide}
          />
        </mesh>
        <gridHelper
          args={[14, 24, '#2E435E', '#223349']}
          position={[0, -0.02, 0]}
        />
      </group>
    </group>
  );
}

function TriadConnections({ selectedNodeId }) {
  const edges = useMemo(() => {
    const [a, b, c] = PREREQUISITE_NODES;
    return [
      {
        id: `${a.id}-${b.id}`,
        nodes: [a.id, b.id],
        start: a.position,
        end: b.position,
        mid: [0, 1.35, 1.5],
      },
      {
        id: `${b.id}-${c.id}`,
        nodes: [b.id, c.id],
        start: b.position,
        end: c.position,
        mid: [1.85, 0.95, -0.95],
      },
      {
        id: `${c.id}-${a.id}`,
        nodes: [c.id, a.id],
        start: c.position,
        end: a.position,
        mid: [-1.85, 0.85, -0.85],
      },
    ];
  }, []);

  return (
    <group>
      {edges.map((edge) => {
        const isActive =
          selectedNodeId && edge.nodes.includes(selectedNodeId);
        return (
          <QuadraticBezierLine
            key={edge.id}
            start={edge.start}
            end={edge.end}
            mid={edge.mid}
            color={isActive ? '#EDE3C8' : '#7D7563'}
            lineWidth={isActive ? 1.8 : 1.0}
            dashed
            dashScale={4}
            dashSize={0.35}
            gapSize={0.22}
            transparent
            opacity={isActive ? 0.72 : 0.34}
          />
        );
      })}
    </group>
  );
}

export default function PrerequisitesScene({
  selectedNodeId,
  onSelectNode,
  resetCounter,
}) {
  const controlsRef = useRef();

  return (
    <Canvas
      shadows
      dpr={[1, 2]}
      camera={{ position: [0, 2.55, 8.85], fov: 44, near: 0.1, far: 60 }}
      style={{ width: '100%', height: '100%', background: '#1B2A3D' }}
      onPointerMissed={() => {
        if (selectedNodeId) onSelectNode(null);
      }}
    >
      <color attach="background" args={['#1B2A3D']} />
      <fog attach="fog" args={['#1B2A3D', 11, 25]} />

      {/* Editorial museum lighting */}
      <ambientLight intensity={0.65} color="#EDE3C8" />
      <hemisphereLight args={['#EDE3C8', '#121D2B', 0.55]} />
      <directionalLight
        position={[6, 9, 7]}
        intensity={2.1}
        color="#F5EFE0"
        castShadow
      />
      <pointLight position={[-5, -2, -4]} intensity={2.4} color="#8E2F46" />
      <pointLight position={[4, 2, -5]} intensity={1.1} color="#EDE3C8" />

      {/* Subtle parchment dust motes */}
      <Sparkles
        count={65}
        scale={[14, 7, 12]}
        size={1.6}
        speed={0.22}
        opacity={0.32}
        color="#EDE3C8"
      />

      <EditorialAstrolabe />
      <TriadConnections selectedNodeId={selectedNodeId} />

      {PREREQUISITE_NODES.map((node) => (
        <PrerequisiteNode
          key={node.id}
          node={node}
          isSelected={selectedNodeId === node.id}
          isDimmed={Boolean(selectedNodeId && selectedNodeId !== node.id)}
          onSelect={onSelectNode}
        />
      ))}

      <OrbitControls
        ref={controlsRef}
        makeDefault
        enableDamping
        dampingFactor={0.055}
        rotateSpeed={0.65}
        zoomSpeed={0.75}
        enablePan={false}
        minDistance={4.8}
        maxDistance={14}
        minPolarAngle={Math.PI * 0.16}
        maxPolarAngle={Math.PI * 0.62}
      />

      <CameraRig
        selectedNodeId={selectedNodeId}
        resetCounter={resetCounter}
        controlsRef={controlsRef}
      />
    </Canvas>
  );
}
