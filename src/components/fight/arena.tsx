'use client';
import React, { useRef, useEffect, Suspense, useState, useMemo } from 'react';
import * as THREE from 'three';
import { useLoader, Canvas } from '@react-three/fiber';
import { FBXLoader } from 'three-stdlib';
import { OrbitControls } from '@react-three/drei';
import { getDownloadURL, ref } from 'firebase/storage';
import { storage } from '@/lib/firebase';
import type { Character as CharacterInfo } from '@/lib/characters';

interface PlayerState {
  position: { x: number; z: number };
  action: string;
  info: CharacterInfo;
}

interface ArenaProps {
  p1State: PlayerState;
  p2State: PlayerState;
}

const Character = ({ color, position, action, modelUrl }: { modelUrl: string | null, color: THREE.Color, position: THREE.Vector3, action: string }) => {
  const fbx = useLoader(FBXLoader, modelUrl!);
  const modelRef = useRef<THREE.Group>(null!);

  const memoizedFbx = useMemo(() => {
    if (!fbx) return null;
    const clonedFbx = fbx.clone();
    clonedFbx.traverse((child) => {
      if ((child as THREE.Mesh).isMesh) {
        (child as THREE.Mesh).material = new THREE.MeshToonMaterial({ color });
        child.castShadow = true;
        child.receiveShadow = true;
      }
    });
    return clonedFbx;
  }, [fbx, color]);

  useEffect(() => {
    if(!modelRef.current) return;
    // Lerp positions for smooth movement
    modelRef.current.position.lerp(position, 0.1);

    // Simple action animations
    if (action.includes('attack')) {
        modelRef.current.rotation.z = Math.sin(Date.now() * 0.05) * 0.5;
    } else {
        modelRef.current.rotation.z *= 0.9; // dampening
    }

    if (action === 'hit') {
        modelRef.current.position.x += Math.sin(Date.now() * 0.08) * 0.05;
    }
  }, [position, action]);
  
  if (!memoizedFbx) return <mesh position={position}><boxGeometry args={[1,2,1]} /><meshStandardMaterial color="gray" /></mesh>;

  return <primitive object={memoizedFbx} ref={modelRef} scale={0.015} />;
};

const CharacterLoader = ({ state, color, position }: { state: PlayerState, color: THREE.Color, position: THREE.Vector3 }) => {
  const [modelUrl, setModelUrl] = useState<string | null>(null);

  useEffect(() => {
    const fetchModel = async () => {
      try {
        const url = await getDownloadURL(ref(storage, `models/${state.info.modelFileName}`));
        setModelUrl(url);
      } catch (error) {
        console.error(`Error fetching model ${state.info.modelFileName} from Firebase Storage:`, error);
      }
    };
    if (state.info.modelFileName) {
      fetchModel();
    }
  }, [state.info.modelFileName]);

  if (!modelUrl) {
    return <mesh position={position}><boxGeometry args={[1,2,1]} /><meshStandardMaterial color="gray" /></mesh>;
  }

  return <Character modelUrl={modelUrl} color={color} position={position} action={state.action} />;
};


export function Arena({ p1State, p2State }: ArenaProps) {
  return (
    <div className="absolute inset-0 z-0">
      <Canvas shadows camera={{ position: [0, 3, 9], fov: 75 }}>
        <Suspense fallback={null}>
          <fog attach="fog" args={[0x1a0d2b, 10, 30]} />
          <hemisphereLight intensity={1.5} groundColor={0x3d2666} />
          <directionalLight
            position={[5, 10, 7.5]}
            intensity={1.5}
            castShadow
            shadow-mapSize-width={1024}
            shadow-mapSize-height={1024}
          />
          <directionalLight position={[-5, 2, -10]} intensity={2} color={0xcc33ff} />
          
          <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
            <planeGeometry args={[50, 50]} />
            <meshToonMaterial color={0x3d2666} />
          </mesh>

          <CharacterLoader 
            state={p1State}
            color={new THREE.Color(0xff4136)} 
            position={new THREE.Vector3(p1State.position.x, 0, p1State.position.z)}
          />
          <CharacterLoader
            state={p2State}
            color={new THREE.Color(0xf0e68c)} 
            position={new THREE.Vector3(p2State.position.x, 0, p2State.position.z)}
          />
          <OrbitControls enabled={false} />
        </Suspense>
      </Canvas>
    </div>
  );
}
