import React, { useMemo, useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import * as THREE from 'three';

const INK_NAVY = new THREE.Color('#1B2A3D');
const PARCHMENT = new THREE.Color('#EDE3C8');
const BURGUNDY = new THREE.Color('#5C1F2E');
const BURGUNDY_GLOW = new THREE.Color('#8E2F46');

function CProgrammingSculpture({ isHighlighted }) {
  const outerRingRef = useRef();
  const innerRingRef = useRef();
  const cubeRef = useRef();

  useFrame((_, delta) => {
    if (cubeRef.current) {
      cubeRef.current.rotation.y += delta * 0.35;
      cubeRef.current.rotation.x += delta * 0.15;
    }
    if (outerRingRef.current) {
      outerRingRef.current.rotation.z += delta * 0.45;
      outerRingRef.current.rotation.x += delta * 0.18;
    }
    if (innerRingRef.current) {
      innerRingRef.current.rotation.y -= delta * 0.5;
    }
  });

  const arrayOffsets = useMemo(
    () => [
      [0.95, 0, 0],
      [-0.95, 0, 0],
      [0, 0.95, 0],
      [0, -0.95, 0],
    ],
    []
  );

  return (
    <group>
      {/* Core memory block */}
      <group ref={cubeRef}>
        <mesh castShadow receiveShadow>
          <boxGeometry args={[0.88, 0.88, 0.88]} />
          <meshStandardMaterial
            color={isHighlighted ? '#331823' : '#1E3046'}
            roughness={0.38}
            metalness={0.45}
            emissive={isHighlighted ? BURGUNDY : INK_NAVY}
            emissiveIntensity={isHighlighted ? 0.55 : 0.12}
          />
        </mesh>
        <mesh>
          <boxGeometry args={[0.92, 0.92, 0.92]} />
          <meshBasicMaterial color="#EDE3C8" wireframe transparent opacity={0.7} />
        </mesh>
      </group>

      {/* Pointer orbital ring + memory address nodes */}
      <group ref={outerRingRef} rotation={[Math.PI / 5, 0, 0]}>
        <mesh>
          <torusGeometry args={[0.95, 0.025, 16, 64]} />
          <meshStandardMaterial
            color={isHighlighted ? '#EDE3C8' : '#C9BEA2'}
            roughness={0.3}
            metalness={0.7}
          />
        </mesh>
        {arrayOffsets.map((pos, idx) => (
          <mesh key={idx} position={pos}>
            <sphereGeometry args={[0.09, 16, 16]} />
            <meshStandardMaterial
              color={idx % 2 === 0 ? '#EDE3C8' : '#7A293D'}
              emissive={idx % 2 === 0 ? PARCHMENT : BURGUNDY_GLOW}
              emissiveIntensity={isHighlighted ? 0.75 : 0.3}
              roughness={0.25}
              metalness={0.4}
            />
          </mesh>
        ))}
      </group>

      {/* Secondary Burgundy accent collar */}
      <group ref={innerRingRef} rotation={[-Math.PI / 3, Math.PI / 4, 0]}>
        <mesh>
          <torusGeometry args={[1.15, 0.018, 12, 64]} />
          <meshStandardMaterial
            color={isHighlighted ? '#9E3750' : '#5C1F2E'}
            emissive={BURGUNDY_GLOW}
            emissiveIntensity={isHighlighted ? 0.9 : 0.35}
            roughness={0.35}
            metalness={0.5}
          />
        </mesh>
      </group>
    </group>
  );
}

function DiscreteMathSculpture({ isHighlighted }) {
  const polyRef = useRef();
  const orbitRef = useRef();

  const graphVertices = useMemo(() => {
    const geom = new THREE.IcosahedronGeometry(0.76, 0);
    const pos = geom.attributes.position;
    const unique = [];
    const seen = new Set();
    for (let i = 0; i < pos.count; i++) {
      const v = new THREE.Vector3(pos.getX(i), pos.getY(i), pos.getZ(i));
      const key = `${v.x.toFixed(2)},${v.y.toFixed(2)},${v.z.toFixed(2)}`;
      if (!seen.has(key)) {
        seen.add(key);
        unique.push([v.x, v.y, v.z]);
      }
    }
    geom.dispose();
    return unique;
  }, []);

  useFrame((_, delta) => {
    if (polyRef.current) {
      polyRef.current.rotation.y += delta * 0.28;
      polyRef.current.rotation.z += delta * 0.14;
    }
    if (orbitRef.current) {
      orbitRef.current.rotation.y -= delta * 0.38;
      orbitRef.current.rotation.x += delta * 0.12;
    }
  });

  return (
    <group>
      {/* Faceted graph polyhedron */}
      <group ref={polyRef}>
        <mesh>
          <icosahedronGeometry args={[0.72, 0]} />
          <meshStandardMaterial
            color={isHighlighted ? '#331823' : '#1E3046'}
            roughness={0.4}
            metalness={0.4}
            emissive={isHighlighted ? BURGUNDY : INK_NAVY}
            emissiveIntensity={isHighlighted ? 0.55 : 0.15}
          />
        </mesh>
        <mesh>
          <icosahedronGeometry args={[0.76, 0]} />
          <meshBasicMaterial color="#EDE3C8" wireframe transparent opacity={0.78} />
        </mesh>
        {/* Graph vertices */}
        {graphVertices.map((pos, idx) => (
          <mesh key={idx} position={pos}>
            <sphereGeometry args={[0.068, 14, 14]} />
            <meshStandardMaterial
              color={idx % 3 === 0 ? '#7A293D' : '#EDE3C8'}
              emissive={idx % 3 === 0 ? BURGUNDY_GLOW : PARCHMENT}
              emissiveIntensity={isHighlighted ? 0.7 : 0.25}
              roughness={0.25}
              metalness={0.4}
            />
          </mesh>
        ))}
      </group>

      {/* Logarithmic / meridian rings */}
      <group ref={orbitRef} rotation={[Math.PI / 4, 0, Math.PI / 6]}>
        <mesh>
          <torusGeometry args={[1.08, 0.022, 16, 64]} />
          <meshStandardMaterial
            color={isHighlighted ? '#EDE3C8' : '#C9BEA2'}
            roughness={0.3}
            metalness={0.65}
          />
        </mesh>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[1.18, 0.016, 12, 64]} />
          <meshStandardMaterial
            color={isHighlighted ? '#9E3750' : '#5C1F2E'}
            emissive={BURGUNDY_GLOW}
            emissiveIntensity={isHighlighted ? 0.9 : 0.35}
          />
        </mesh>
      </group>
    </group>
  );
}

function AlgorithmicThinkingSculpture({ isHighlighted }) {
  const diamondRef = useRef();
  const stepsRef = useRef();

  useFrame((state, delta) => {
    if (diamondRef.current) {
      diamondRef.current.rotation.y += delta * 0.42;
    }
    if (stepsRef.current) {
      stepsRef.current.rotation.y -= delta * 0.35;
      stepsRef.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.8) * 0.14;
    }
  });

  const stepNodes = useMemo(
    () => [
      [1.08, 0.15, 0],
      [-0.54, 0.15, 0.935],
      [-0.54, 0.15, -0.935],
    ],
    []
  );

  return (
    <group>
      {/* Flowchart decision diamond (octahedron) */}
      <group ref={diamondRef}>
        <mesh scale={[0.78, 1.05, 0.78]}>
          <octahedronGeometry args={[0.74, 0]} />
          <meshStandardMaterial
            color={isHighlighted ? '#331823' : '#1E3046'}
            roughness={0.35}
            metalness={0.45}
            emissive={isHighlighted ? BURGUNDY : INK_NAVY}
            emissiveIntensity={isHighlighted ? 0.6 : 0.15}
          />
        </mesh>
        <mesh scale={[0.82, 1.1, 0.82]}>
          <octahedronGeometry args={[0.74, 0]} />
          <meshBasicMaterial color="#EDE3C8" wireframe transparent opacity={0.82} />
        </mesh>
      </group>

      {/* Step-by-step tracing ring + sequential instruction blocks */}
      <group ref={stepsRef}>
        <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0.15, 0]}>
          <torusGeometry args={[1.08, 0.022, 16, 64]} />
          <meshStandardMaterial
            color={isHighlighted ? '#EDE3C8' : '#C9BEA2'}
            roughness={0.3}
            metalness={0.65}
          />
        </mesh>
        <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, -0.22, 0]}>
          <torusGeometry args={[0.86, 0.016, 12, 64]} />
          <meshStandardMaterial
            color={isHighlighted ? '#9E3750' : '#5C1F2E'}
            emissive={BURGUNDY_GLOW}
            emissiveIntensity={isHighlighted ? 0.85 : 0.35}
          />
        </mesh>
        {stepNodes.map((pos, idx) => (
          <mesh key={idx} position={pos}>
            <boxGeometry args={[0.2, 0.2, 0.2]} />
            <meshStandardMaterial
              color={idx === 0 ? '#7A293D' : '#EDE3C8'}
              emissive={idx === 0 ? BURGUNDY_GLOW : PARCHMENT}
              emissiveIntensity={isHighlighted ? 0.75 : 0.28}
              roughness={0.28}
              metalness={0.4}
            />
          </mesh>
        ))}
      </group>
    </group>
  );
}

export default function PrerequisiteNode({
  node,
  isSelected,
  isDimmed,
  onSelect,
}) {
  const groupRef = useRef();
  const haloRef = useRef();
  const [hovered, setHovered] = useState(false);

  const isHighlighted = hovered || isSelected;

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    if (groupRef.current) {
      // Gentle editorial float
      const targetY =
        node.position[1] + Math.sin(t * 1.15 + node.accentAngle) * 0.12;
      groupRef.current.position.y = THREE.MathUtils.lerp(
        groupRef.current.position.y,
        targetY,
        0.08
      );

      const targetScale = isHighlighted ? 1.13 : isDimmed ? 0.94 : 1;
      const currentScale = groupRef.current.scale.x;
      const nextScale = THREE.MathUtils.lerp(
        currentScale,
        targetScale,
        Math.min(1, delta * 7)
      );
      groupRef.current.scale.setScalar(nextScale);
    }

    if (haloRef.current) {
      haloRef.current.rotation.z += delta * (isHighlighted ? 0.65 : 0.18);
    }
  });

  const handlePointerOver = (e) => {
    e.stopPropagation();
    setHovered(true);
    document.body.style.cursor = 'pointer';
  };

  const handlePointerOut = (e) => {
    e.stopPropagation();
    setHovered(false);
    document.body.style.cursor = 'auto';
  };

  const handleClick = (e) => {
    e.stopPropagation();
    onSelect(node.id);
  };

  return (
    <group
      ref={groupRef}
      position={node.position}
      onPointerOver={handlePointerOver}
      onPointerOut={handlePointerOut}
      onClick={handleClick}
    >
      {/* Generous invisible hit sphere for effortless clicking */}
      <mesh>
        <sphereGeometry args={[1.38, 16, 16]} />
        <meshBasicMaterial transparent opacity={0} depthWrite={false} />
      </mesh>

      {/* Base editorial pedestal halo ring */}
      <mesh
        ref={haloRef}
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, -1.22, 0]}
      >
        <ringGeometry args={[1.05, 1.16, 48]} />
        <meshBasicMaterial
          color={isHighlighted ? '#8E2F46' : '#EDE3C8'}
          transparent
          opacity={isHighlighted ? 0.92 : 0.25}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Node-specific symbolic 3D sculpture */}
      {node.id === 'c-programming' && (
        <CProgrammingSculpture isHighlighted={isHighlighted} />
      )}
      {node.id === 'discrete-math' && (
        <DiscreteMathSculpture isHighlighted={isHighlighted} />
      )}
      {node.id === 'algorithmic-thinking' && (
        <AlgorithmicThinkingSculpture isHighlighted={isHighlighted} />
      )}

      {/* Editorial 3D-anchored label */}
      <Html
        position={[0, -1.58, 0]}
        center={false}
        distanceFactor={8.5}
        zIndexRange={[10, 0]}
      >
        <button
          type="button"
          className={`node-3d-label ${hovered ? 'is-hovered' : ''} ${
            isSelected ? 'is-selected' : ''
          }`}
          onClick={(e) => {
            e.stopPropagation();
            onSelect(node.id);
          }}
          onMouseEnter={() => {
            setHovered(true);
            document.body.style.cursor = 'pointer';
          }}
          onMouseLeave={() => {
            setHovered(false);
            document.body.style.cursor = 'auto';
          }}
        >
          <span className="node-3d-index">Pillar {node.index}</span>
          <span className="node-3d-title">{node.title}</span>
          <span className="node-3d-cta">
            {isSelected ? 'Inspecting Lesson' : 'Click to Explore'}
          </span>
        </button>
      </Html>
    </group>
  );
}
