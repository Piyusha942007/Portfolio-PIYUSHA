import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

// ----------------------------------------------------
// 1. Drifting Golden Hour Clouds & Sparkles
// ----------------------------------------------------
interface CloudProps {
  count?: number;
}

function CloudBase({ count = 12 }: CloudProps) {
  const groupRef = useRef<THREE.Group>(null);

  const clouds = useMemo(() => {
    const arr = [];
    for (let i = 0; i < count; i++) {
      const angle = (i / count) * Math.PI * 2 + Math.random() * 0.3;
      const radius = 2.0 + Math.random() * 0.8;
      arr.push({
        x: Math.cos(angle) * radius,
        y: -1.0 + (Math.random() - 0.5) * 0.4,
        z: Math.sin(angle) * radius,
        scale: 1.2 + Math.random() * 1.5,
        speed: 0.05 + Math.random() * 0.05,
      });
    }
    return arr;
  }, [count]);

  useFrame((state) => {
    if (!groupRef.current) return;
    const time = state.clock.getElapsedTime();
    groupRef.current.rotation.y = time * 0.015;
    groupRef.current.position.y = Math.sin(time * 0.5) * 0.05;
  });

  return (
    <group ref={groupRef}>
      {clouds.map((cloud, idx) => (
        <mesh key={idx} position={[cloud.x, cloud.y, cloud.z]} scale={[cloud.scale, cloud.scale * 0.6, cloud.scale]}>
          <sphereGeometry args={[0.8, 16, 16]} />
          <meshStandardMaterial
            color="#FFFDF9"
            roughness={0.9}
            transparent
            opacity={0.7}
            depthWrite={false}
          />
        </mesh>
      ))}
    </group>
  );
}

interface ParticleProps {
  scrollProgress: number;
}

function AmberSparkles({ scrollProgress }: ParticleProps) {
  const pointsRef = useRef<THREE.Points>(null);
  const count = 180;

  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const radius = 0.5 + Math.random() * 2.0;
      arr[i * 3] = Math.cos(angle) * radius;
      arr[i * 3 + 1] = -0.5 + Math.random() * 3.5;
      arr[i * 3 + 2] = Math.sin(angle) * radius;
    }
    return arr;
  }, []);

  useFrame((state) => {
    if (!pointsRef.current) return;
    const time = state.clock.getElapsedTime();
    pointsRef.current.rotation.y = time * 0.04;
    pointsRef.current.position.y = Math.sin(time * 0.3) * 0.05;
  });

  const particleColor = useMemo(() => {
    if (scrollProgress < 0.35) return new THREE.Color('#FAF2D1');
    if (scrollProgress < 0.65) return new THREE.Color('#E5A8A6');
    return new THREE.Color('#C7B2F5');
  }, [scrollProgress]);

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
          count={count}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.045}
        color={particleColor}
        transparent
        opacity={0.65}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

// ----------------------------------------------------
// 2. The Young Female Builder Model (Upgraded hair / pose)
// ----------------------------------------------------
interface BuilderProps {
  scrollProgress: number;
}

function FemaleBuilder({ scrollProgress }: BuilderProps) {
  const groupRef = useRef<THREE.Group>(null);
  const leftLegRef = useRef<THREE.Group>(null);
  const rightLegRef = useRef<THREE.Group>(null);
  const leftArmRef = useRef<THREE.Group>(null);
  const rightArmRef = useRef<THREE.Group>(null);
  const laptopRef = useRef<THREE.Mesh>(null);

  const geometries = useMemo(() => {
    return {
      head: new THREE.SphereGeometry(0.09, 16, 16),
      hair: new THREE.SphereGeometry(0.1, 16, 16),
      ponytail: new THREE.CylinderGeometry(0.02, 0.012, 0.16, 8),
      hairTie: new THREE.TorusGeometry(0.022, 0.006, 8, 16),
      torso: new THREE.CylinderGeometry(0.075, 0.052, 0.28, 16), // Slender waist
      shoulder: new THREE.SphereGeometry(0.025, 12, 12),
      limb: new THREE.CylinderGeometry(0.018, 0.014, 0.18, 12),
      laptop: new THREE.BoxGeometry(0.12, 0.015, 0.08),
    };
  }, []);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    if (!groupRef.current) return;

    let tHeight = 0.22;
    let leftLegRotX = -Math.PI / 2.2;
    let rightLegRotX = -Math.PI / 2.2;
    let leftArmRotX = 0.4;
    let rightArmRotX = 0.4;
    let charZ = 0.6;
    let charX = 0.0;
    let walkCycle = 0;

    const standFactor = Math.min(1.0, Math.max(0.0, (scrollProgress - 0.2) / 0.15));
    const walkProgress = Math.min(1.0, Math.max(0.0, (scrollProgress - 0.35) / 0.65));

    if (scrollProgress >= 0.2 && scrollProgress < 0.35) {
      tHeight = THREE.MathUtils.lerp(0.22, 0.52, standFactor);
      leftLegRotX = THREE.MathUtils.lerp(-Math.PI / 2.2, 0.0, standFactor);
      rightLegRotX = THREE.MathUtils.lerp(-Math.PI / 2.2, 0.0, standFactor);
      leftArmRotX = THREE.MathUtils.lerp(0.4, 0.0, standFactor);
      rightArmRotX = THREE.MathUtils.lerp(0.4, 0.0, standFactor);
    } else if (scrollProgress >= 0.35) {
      tHeight = 0.52;
      charZ = THREE.MathUtils.lerp(0.6, -2.2, walkProgress);
      charX = Math.sin(walkProgress * Math.PI * 2) * 0.15;
      walkCycle = Math.sin(walkProgress * 42.0) * 0.55;
      
      leftLegRotX = walkCycle;
      rightLegRotX = -walkCycle;
      leftArmRotX = -walkCycle * 0.8;
      rightArmRotX = walkCycle * 0.8;
    }

    groupRef.current.position.z = charZ;
    groupRef.current.position.x = charX;
    groupRef.current.position.y = tHeight;
    groupRef.current.position.y += Math.sin(time * 1.5) * 0.008;

    if (leftLegRef.current && rightLegRef.current) {
      leftLegRef.current.rotation.x = leftLegRotX;
      rightLegRef.current.rotation.x = rightLegRotX;
    }

    if (leftArmRef.current && rightArmRef.current) {
      leftArmRef.current.rotation.x = leftArmRotX;
      rightArmRef.current.rotation.x = rightArmRotX;
    }

    if (laptopRef.current) {
      const laptopScale = Math.max(0.0, 1.0 - standFactor);
      laptopRef.current.scale.set(laptopScale, laptopScale, laptopScale);
    }
  });

  return (
    <group ref={groupRef} position={[0, 0.22, 0.6]}>
      {/* 1. Body Torso (Slender waist) */}
      <mesh geometry={geometries.torso} castShadow>
        <meshPhysicalMaterial color="#FAF8F4" roughness={0.15} clearcoat={1.0} />
      </mesh>

      {/* Gold neck / shoulder collar */}
      <mesh position={[0, 0.14, 0]} scale={[1.1, 0.2, 1.1]}>
        <boxGeometry args={[0.1, 0.1, 0.1]} />
        <meshStandardMaterial color="#D4AF37" metalness={0.9} roughness={0.15} />
      </mesh>

      {/* 2. Elegant Head & Distinctive Ponytail Hair */}
      <group position={[0, 0.23, 0]}>
        {/* Face Mask */}
        <mesh geometry={geometries.head} castShadow>
          <meshPhysicalMaterial color="#FAF8F4" roughness={0.15} clearcoat={1.0} />
        </mesh>
        
        {/* Golden Hair Cap */}
        <mesh geometry={geometries.hair} position={[0, 0.02, -0.02]} scale={[1.01, 1.01, 0.95]}>
          <meshStandardMaterial color="#E1E0CC" roughness={0.3} metalness={0.9} />
        </mesh>

        {/* Distinct Golden Ponytail trailing behind her */}
        <group position={[0, -0.04, -0.1]} rotation={[0.3, 0, 0]}>
          {/* Hair tie band */}
          <mesh geometry={geometries.hairTie} position={[0, 0.06, 0]}>
            <meshStandardMaterial color="#E5A8A6" metalness={0.9} />
          </mesh>
          {/* Hanging Ponytail locks */}
          <mesh geometry={geometries.ponytail} castShadow>
            <meshStandardMaterial color="#E1E0CC" roughness={0.3} metalness={0.9} />
          </mesh>
        </group>

        {/* Soft glowing eyes */}
        <mesh position={[-0.032, 0.01, 0.075]}>
          <sphereGeometry args={[0.01, 8, 8]} />
          <meshBasicMaterial color="#8B5CF6" />
        </mesh>
        <mesh position={[0.032, 0.01, 0.075]}>
          <sphereGeometry args={[0.01, 8, 8]} />
          <meshBasicMaterial color="#8B5CF6" />
        </mesh>
      </group>

      {/* 3. Left Leg */}
      <group ref={leftLegRef} position={[-0.045, -0.14, 0]}>
        <mesh geometry={geometries.shoulder}>
          <meshStandardMaterial color="#D4AF37" metalness={0.9} />
        </mesh>
        <mesh geometry={geometries.limb} position={[0, -0.09, 0]} castShadow>
          <meshPhysicalMaterial color="#FAF8F4" roughness={0.15} />
        </mesh>
        <mesh geometry={geometries.shoulder} position={[0, -0.18, 0]} scale={[0.8, 0.8, 0.8]}>
          <meshStandardMaterial color="#D4AF37" metalness={0.9} />
        </mesh>
        <mesh geometry={geometries.limb} position={[0, -0.27, 0]} castShadow>
          <meshPhysicalMaterial color="#FAF8F4" roughness={0.15} />
        </mesh>
      </group>

      {/* 4. Right Leg */}
      <group ref={rightLegRef} position={[0.045, -0.14, 0]}>
        <mesh geometry={geometries.shoulder}>
          <meshStandardMaterial color="#D4AF37" metalness={0.9} />
        </mesh>
        <mesh geometry={geometries.limb} position={[0, -0.09, 0]} castShadow>
          <meshPhysicalMaterial color="#FAF8F4" roughness={0.15} />
        </mesh>
        <mesh geometry={geometries.shoulder} position={[0, -0.18, 0]} scale={[0.8, 0.8, 0.8]}>
          <meshStandardMaterial color="#D4AF37" metalness={0.9} />
        </mesh>
        <mesh geometry={geometries.limb} position={[0, -0.27, 0]} castShadow>
          <meshPhysicalMaterial color="#FAF8F4" roughness={0.15} />
        </mesh>
      </group>

      {/* 5. Left Arm */}
      <group ref={leftArmRef} position={[-0.09, 0.11, 0]}>
        <mesh geometry={geometries.shoulder}>
          <meshStandardMaterial color="#D4AF37" metalness={0.9} />
        </mesh>
        <mesh geometry={geometries.limb} position={[0, -0.09, 0]} castShadow>
          <meshPhysicalMaterial color="#FAF8F4" roughness={0.15} />
        </mesh>
        <mesh geometry={geometries.shoulder} position={[0, -0.18, 0]} scale={[0.8, 0.8, 0.8]}>
          <meshStandardMaterial color="#D4AF37" metalness={0.9} />
        </mesh>
        <mesh geometry={geometries.limb} position={[0, -0.27, 0]} castShadow>
          <meshPhysicalMaterial color="#FAF8F4" roughness={0.15} />
        </mesh>
      </group>

      {/* 6. Right Arm */}
      <group ref={rightArmRef} position={[0.09, 0.11, 0]}>
        <mesh geometry={geometries.shoulder}>
          <meshStandardMaterial color="#D4AF37" metalness={0.9} />
        </mesh>
        <mesh geometry={geometries.limb} position={[0, -0.09, 0]} castShadow>
          <meshPhysicalMaterial color="#FAF8F4" roughness={0.15} />
        </mesh>
        <mesh geometry={geometries.shoulder} position={[0, -0.18, 0]} scale={[0.8, 0.8, 0.8]}>
          <meshStandardMaterial color="#D4AF37" metalness={0.9} />
        </mesh>
        <mesh geometry={geometries.limb} position={[0, -0.27, 0]} castShadow>
          <meshPhysicalMaterial color="#FAF8F4" roughness={0.15} />
        </mesh>
      </group>

      {/* 7. Floating Laptop */}
      <group ref={laptopRef} position={[0, 0.08, 0.15]} rotation={[0.2, 0, 0]}>
        <mesh geometry={geometries.laptop} castShadow>
          <meshStandardMaterial color="#E1E0CC" roughness={0.1} metalness={0.9} />
        </mesh>
        <mesh geometry={geometries.laptop} position={[0, 0.045, -0.04]} rotation={[-1.3, 0, 0]} castShadow>
          <meshStandardMaterial color="#E1E0CC" roughness={0.1} metalness={0.9} />
          <mesh position={[0, 0, 0.009]}>
            <planeGeometry args={[0.1, 0.065]} />
            <meshBasicMaterial color="#DDD6FE" />
          </mesh>
        </mesh>
      </group>
    </group>
  );
}

// ----------------------------------------------------
// 3. Floating Island, Hut, and Power Poles Environment
// ----------------------------------------------------
interface IslandProps {
  scrollProgress: number;
}

function StorytellingIsland({ scrollProgress }: IslandProps) {
  const geometries = useMemo(() => {
    return {
      islandBase: new THREE.CylinderGeometry(1.6, 0.6, 1.2, 7),
      grassPlate: new THREE.CylinderGeometry(1.65, 1.65, 0.08, 32),
      poleTrunk: new THREE.CylinderGeometry(0.02, 0.02, 1.2, 8),
      poleCross: new THREE.CylinderGeometry(0.015, 0.015, 0.36, 8),
      hutWall: new THREE.BoxGeometry(0.35, 0.28, 0.35),
      hutRoofSide: new THREE.BoxGeometry(0.44, 0.02, 0.32),
      treeTrunk: new THREE.CylinderGeometry(0.03, 0.03, 0.6, 8),
      treeFoliage: new THREE.SphereGeometry(0.24, 16, 16),
      stepStone: new THREE.BoxGeometry(0.38, 0.02, 0.16),
      cityTower: new THREE.BoxGeometry(0.2, 1.5, 0.2),
    };
  }, []);

  return (
    <group position={[0, -0.4, 0]}>
      <mesh geometry={geometries.islandBase} castShadow receiveShadow>
        <meshStandardMaterial color="#FAF4EE" roughness={0.95} flatShading />
      </mesh>

      <mesh geometry={geometries.grassPlate} position={[0, 0.62, 0]} receiveShadow>
        <meshStandardMaterial color="#E6DFD3" roughness={0.85} />
      </mesh>

      {/* Workspace cabin */}
      <group position={[-0.7, 0.8, 0.45]} rotation={[0, 0.45, 0]}>
        <mesh geometry={geometries.hutWall} castShadow receiveShadow>
          <meshStandardMaterial color="#8B7D6B" roughness={0.9} />
        </mesh>
        <mesh geometry={geometries.hutRoofSide} position={[-0.11, 0.19, 0]} rotation={[0, 0, 0.65]} castShadow>
          <meshStandardMaterial color="#1C1917" roughness={0.9} />
        </mesh>
        <mesh geometry={geometries.hutRoofSide} position={[0.11, 0.19, 0]} rotation={[0, 0, -0.65]} castShadow>
          <meshStandardMaterial color="#1C1917" roughness={0.9} />
        </mesh>
        <mesh position={[0, -0.06, 0]}>
          <boxGeometry args={[0.2, 0.015, 0.15]} />
          <meshStandardMaterial color="#D4AF37" metalness={0.8} />
        </mesh>
      </group>

      {/* Rustic Power Poles */}
      <group position={[0.85, 1.22, 0.1]} rotation={[0, -0.1, 0]}>
        <mesh geometry={geometries.poleTrunk} castShadow>
          <meshStandardMaterial color="#8B7D6B" roughness={0.9} />
        </mesh>
        <mesh geometry={geometries.poleCross} position={[0, 0.48, 0]} rotation={[0, 0, Math.PI / 2]} castShadow>
          <meshStandardMaterial color="#8B7D6B" roughness={0.9} />
        </mesh>
      </group>
      <group position={[0.7, 1.22, -0.9]} rotation={[0, 0.2, 0]}>
        <mesh geometry={geometries.poleTrunk} castShadow>
          <meshStandardMaterial color="#8B7D6B" roughness={0.9} />
        </mesh>
        <mesh geometry={geometries.poleCross} position={[0, 0.48, 0]} rotation={[0, 0, Math.PI / 2]} castShadow>
          <meshStandardMaterial color="#8B7D6B" roughness={0.9} />
        </mesh>
      </group>
      <group position={[0.75, 1.6, -0.4]}>
        <mesh scale={[0.005, 0.005, 0.98]}>
          <boxGeometry args={[1, 1, 1]} />
          <meshStandardMaterial color="#1C1917" roughness={0.9} />
        </mesh>
      </group>

      {/* Foliage vegetation */}
      <group position={[-1.0, 0.9, -0.7]}>
        <mesh geometry={geometries.treeTrunk} castShadow>
          <meshStandardMaterial color="#1C1917" roughness={0.9} />
        </mesh>
        <mesh geometry={geometries.treeFoliage} position={[0, 0.32, 0]} castShadow>
          <meshPhysicalMaterial color="#E1E0CC" roughness={0.3} metalness={0.9} />
        </mesh>
      </group>
      <group position={[-0.6, 0.85, -1.2]}>
        <mesh geometry={geometries.treeTrunk} scale={[0.8, 0.8, 0.8]} castShadow>
          <meshStandardMaterial color="#1C1917" roughness={0.9} />
        </mesh>
        <mesh geometry={geometries.treeFoliage} position={[0, 0.25, 0]} scale={[0.8, 0.8, 0.8]} castShadow>
          <meshPhysicalMaterial color="#E5A8A6" roughness={0.3} metalness={0.9} />
        </mesh>
      </group>

      {/* Pathway stones */}
      <group position={[0, 0.66, 0]}>
        <mesh geometry={geometries.stepStone} position={[0.0, 0.0, 0.6]} castShadow receiveShadow>
          <meshStandardMaterial color="#FAF8F4" roughness={0.9} />
        </mesh>
        <mesh geometry={geometries.stepStone} position={[0.06, 0.02, 0.3]} castShadow receiveShadow>
          <meshStandardMaterial color="#FAF8F4" roughness={0.9} />
        </mesh>
        <mesh geometry={geometries.stepStone} position={[0.12, 0.04, 0.0]} castShadow receiveShadow>
          <meshStandardMaterial color="#FAF8F4" roughness={0.9} />
        </mesh>
        <mesh geometry={geometries.stepStone} position={[0.06, 0.06, -0.3]} castShadow receiveShadow>
          <meshStandardMaterial color="#FAF8F4" roughness={0.9} />
        </mesh>
        <mesh geometry={geometries.stepStone} position={[-0.06, 0.08, -0.6]} castShadow receiveShadow>
          <meshStandardMaterial color="#FAF8F4" roughness={0.9} />
        </mesh>
        <mesh geometry={geometries.stepStone} position={[-0.12, 0.1, -0.9]} castShadow receiveShadow>
          <meshStandardMaterial color="#FAF8F4" roughness={0.9} />
        </mesh>
        <mesh geometry={geometries.stepStone} position={[-0.08, 0.12, -1.2]} castShadow receiveShadow>
          <meshStandardMaterial color="#FAF8F4" roughness={0.9} />
        </mesh>
        <mesh geometry={geometries.stepStone} position={[0.04, 0.14, -1.5]} castShadow receiveShadow>
          <meshStandardMaterial color="#FAF8F4" roughness={0.9} />
        </mesh>
        <mesh geometry={geometries.stepStone} position={[0.12, 0.16, -1.8]} castShadow receiveShadow>
          <meshStandardMaterial color="#FAF8F4" roughness={0.9} />
        </mesh>
        <mesh geometry={geometries.stepStone} position={[0.05, 0.18, -2.1]} castShadow receiveShadow>
          <meshStandardMaterial color="#FAF8F4" roughness={0.9} />
        </mesh>
      </group>

      {/* Glowing Horizon */}
      {scrollProgress > 0.82 && (
        <group position={[0.05, 0.9, -2.55]}>
          <mesh geometry={geometries.cityTower} position={[-0.3, 0, 0]} castShadow>
            <meshStandardMaterial color="#E1E0CC" roughness={0.1} metalness={0.9} transparent opacity={0.65} />
          </mesh>
          <mesh geometry={geometries.cityTower} position={[0.3, -0.2, 0]} scale={[0.8, 0.7, 0.8]} castShadow>
            <meshStandardMaterial color="#FAF8F4" roughness={0.1} metalness={0.9} transparent opacity={0.65} />
          </mesh>
          <mesh geometry={geometries.cityTower} position={[0.0, 0.3, -0.2]} scale={[1.1, 1.4, 1.1]} castShadow>
            <meshStandardMaterial color="#FAF8F4" roughness={0.1} metalness={0.9} transparent opacity={0.65} />
          </mesh>
        </group>
      )}
    </group>
  );
}

// ----------------------------------------------------
// 4. Scroll Camera Controller
// ----------------------------------------------------
interface CameraProps {
  scrollProgress: number;
}

function CinematicCamera({ scrollProgress }: CameraProps) {
  useFrame((state) => {
    const { camera } = state;
    
    // Zoom path linked to scroll progress (0.0 wide -> 1.0 close)
    const dollyFactor = Math.min(1.0, scrollProgress);
    
    const targetZ = THREE.MathUtils.lerp(4.0, 1.1, dollyFactor);
    const targetY = THREE.MathUtils.lerp(0.5, 0.28, dollyFactor);
    const targetX = Math.sin(dollyFactor * Math.PI * 2) * 0.12;

    camera.position.x = THREE.MathUtils.lerp(camera.position.x, targetX, 0.04);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, targetY, 0.04);
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, targetZ, 0.04);
    
    camera.lookAt(0, 0.35, 0.1);
  });
  return null;
}

// ----------------------------------------------------
// 5. Parent Hero3D Component
// ----------------------------------------------------
interface Hero3DProps {
  scrollProgress: number;
}

export default function Hero3D({ scrollProgress }: Hero3DProps) {
  return (
    <div className="w-full h-full min-h-[350px] md:min-h-[550px] select-none pointer-events-none">
      <Canvas
        camera={{ position: [0, 0.5, 4.0], fov: 45 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      >
        <ambientLight intensity={1.9} color="#FAF7F2" />
        <directionalLight 
          position={[-5, 4, 3]} 
          intensity={3.5} 
          color="#FFFDF9" 
          castShadow 
          shadow-mapSize-width={1024}
          shadow-mapSize-height={1024}
        />
        <directionalLight position={[4, -1, -2]} intensity={1.5} color="#E5A8A6" />
        <pointLight position={[0, -2, -3]} intensity={12} color="#8B5CF6" />
        <pointLight position={[3, 3, 2]} intensity={10} color="#D4AF37" />

        <CloudBase count={14} />
        <AmberSparkles scrollProgress={scrollProgress} />
        <StorytellingIsland scrollProgress={scrollProgress} />
        <FemaleBuilder scrollProgress={scrollProgress} />
        <CinematicCamera scrollProgress={scrollProgress} />
      </Canvas>
    </div>
  );
}
