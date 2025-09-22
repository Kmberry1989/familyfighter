'use client';
import React, { useRef, useEffect, Suspense, useState } from 'react';
import * as THREE from 'three';
import { useLoader } from '@react-three/fiber';
import { FBXLoader } from 'three-stdlib';
import { Canvas } from '@react-three/fiber';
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

const Character = ({ color, position, action, modelFileName }: { modelFileName: string, color: THREE.Color, position: THREE.Vector3, action: string }) => {
  const [modelUrl, setModelUrl] = useState<string | null>(null);
  
  useEffect(() => {
    const fetchModel = async () => {
      try {
        const url = await getDownloadURL(ref(storage, `models/${modelFileName}`));
        setModelUrl(url);
      } catch (error) {
        console.error(`Error fetching model ${modelFileName} from Firebase Storage:`, error);
      }
    };
    fetchModel();
  }, [modelFileName]);

  const fbx = useLoader(FBXLoader, modelUrl!);
  const modelRef = useRef<THREE.Group>(null!);

  useEffect(() => {
    if(!fbx) return;
    // Apply initial material changes
    fbx.traverse((child) => {
      if ((child as THREE.Mesh).isMesh) {
        (child as THREE.Mesh).material = new THREE.MeshToonMaterial({ color });
        child.castShadow = true;
        child.receiveShadow = true;
      }
    });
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
  
  if (!modelUrl) return <mesh position={position}><boxGeometry args={[1,2,1]} /><meshStandardMaterial color="gray" /></mesh>;

  // Clone the model to use it for both players independently
  return <primitive object={fbx.clone()} ref={modelRef} scale={0.015} />;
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

          <Character 
            modelFileName={p1State.info.modelFileName}
            color={new THREE.Color(0xff4136)} 
            position={new THREE.Vector3(p1State.position.x, 0, p1State.position.z)}
            action={p1State.action} 
          />
          <Character 
            modelFileName={p2State.info.modelFileName} 
            color={new THREE.Color(0xf0e68c)} 
            position={new THREE.Vector3(p2State.position.x, 0, p2State.position.z)}
            action={p2State.action} 
          />
          <OrbitControls enabled={false} />
        </Suspense>
      </Canvas>
    </div>
  );
}
