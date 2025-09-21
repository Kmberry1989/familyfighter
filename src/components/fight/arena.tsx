'use client';
import React, { useRef, useEffect } from 'react';
import * as THREE from 'three';

interface PlayerState {
  position: { x: number; z: number };
  action: string;
}

interface ArenaProps {
  p1State: PlayerState;
  p2State: PlayerState;
}

export function Arena({ p1State, p2State }: ArenaProps) {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!mountRef.current) return;
    const currentMount = mountRef.current;

    // Scene
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x1a0d2b); // Dark Purple
    scene.fog = new THREE.Fog(0x1a0d2b, 10, 30);

    // Camera
    const camera = new THREE.PerspectiveCamera(75, currentMount.clientWidth / currentMount.clientHeight, 0.1, 1000);
    camera.position.set(0, 3, 9);
    camera.lookAt(0, 1, 0);

    // Renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(currentMount.clientWidth, currentMount.clientHeight);
    renderer.setPixelRatio(window.devicePixelRatio);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    currentMount.appendChild(renderer.domElement);

    // Lights
    const hemisphereLight = new THREE.HemisphereLight(0xffffff, 0x3d2666, 1.5);
    scene.add(hemisphereLight);

    const mainLight = new THREE.DirectionalLight(0xffffff, 1.5);
    mainLight.position.set(5, 10, 7.5);
    mainLight.castShadow = true;
    mainLight.shadow.mapSize.width = 1024;
    mainLight.shadow.mapSize.height = 1024;
    mainLight.shadow.camera.near = 0.5;
    mainLight.shadow.camera.far = 50;
    scene.add(mainLight);
    
    const rimLight = new THREE.DirectionalLight(0xcc33ff, 2);
    rimLight.position.set(-5, 2, -10);
    scene.add(rimLight);

    // Ground
    const groundGeo = new THREE.PlaneGeometry(50, 50);
    const groundMat = new THREE.MeshToonMaterial({ color: 0x3d2666 });
    const ground = new THREE.Mesh(groundGeo, groundMat);
    ground.rotation.x = -Math.PI / 2;
    ground.receiveShadow = true;
    scene.add(ground);

    // Players
    const player1Geo = new THREE.CapsuleGeometry(0.5, 1.2, 4, 16);
    const player1Mat = new THREE.MeshToonMaterial({ color: 0xff4136 }); // Bright Red
    const player1 = new THREE.Mesh(player1Geo, player1Mat);
    player1.position.y = 1.6;
    player1.castShadow = true;
    scene.add(player1);

    const player2Geo = new THREE.CapsuleGeometry(0.5, 1.2, 4, 16);
    const player2Mat = new THREE.MeshToonMaterial({ color: 0xf0e68c }); // Electric Yellow
    const player2 = new THREE.Mesh(player2Geo, player2Mat);
    player2.position.y = 1.6;
    player2.castShadow = true;
    scene.add(player2);

    // Animation loop
    const clock = new THREE.Clock();
    let animateId: number;

    const animate = () => {
      animateId = requestAnimationFrame(animate);
      const delta = clock.getDelta();
      
      // Lerp positions for smooth movement
      player1.position.x += (p1State.position.x - player1.position.x) * 0.1;
      player2.position.x += (p2State.position.x - player2.position.x) * 0.1;
      
      // Simple action animations
      if (p1State.action.includes('attack')) {
        player1.rotation.z = Math.sin(clock.elapsedTime * 50) * 0.5;
      } else {
        player1.rotation.z *= 0.9; // dampening
      }
      
      if (p2State.action === 'hit') {
         player2.position.x += Math.sin(clock.elapsedTime * 80) * 0.05;
      }

      renderer.render(scene, camera);
    };
    animate();

    // Handle resize
    const handleResize = () => {
      camera.aspect = currentMount.clientWidth / currentMount.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(currentMount.clientWidth, currentMount.clientHeight);
    };
    window.addEventListener('resize', handleResize);

    // Cleanup
    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animateId);
      currentMount.removeChild(renderer.domElement);
      renderer.dispose();
      scene.clear();
    };
  }, [p1State, p2State]); // Empty dependency array to run only once on mount, added states to re-run on state change

  return <div ref={mountRef} className="absolute inset-0 z-0" />;
}
