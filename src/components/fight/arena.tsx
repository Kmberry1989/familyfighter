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
    scene.background = new THREE.Color(0x191970); // Dark Navy Blue
    scene.fog = new THREE.Fog(0x191970, 10, 25);

    // Camera
    const camera = new THREE.PerspectiveCamera(75, currentMount.clientWidth / currentMount.clientHeight, 0.1, 1000);
    camera.position.set(0, 3, 8);
    camera.lookAt(0, 1, 0);

    // Renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(currentMount.clientWidth, currentMount.clientHeight);
    renderer.setPixelRatio(window.devicePixelRatio);
    renderer.shadowMap.enabled = true;
    currentMount.appendChild(renderer.domElement);

    // Lights
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
    scene.add(ambientLight);
    const directionalLight = new THREE.DirectionalLight(0xffffff, 1);
    directionalLight.position.set(5, 10, 7.5);
    directionalLight.castShadow = true;
    scene.add(directionalLight);
    
    // Ground
    const groundGeo = new THREE.PlaneGeometry(30, 30);
    const groundMat = new THREE.MeshStandardMaterial({ color: 0x2a2a8a });
    const ground = new THREE.Mesh(groundGeo, groundMat);
    ground.rotation.x = -Math.PI / 2;
    ground.receiveShadow = true;
    scene.add(ground);

    // Players
    const player1Geo = new THREE.CapsuleGeometry(0.5, 1, 4, 8);
    const player1Mat = new THREE.MeshStandardMaterial({ color: 0xff4136 }); // Bright Red
    const player1 = new THREE.Mesh(player1Geo, player1Mat);
    player1.position.y = 1.5;
    player1.castShadow = true;
    scene.add(player1);

    const player2Geo = new THREE.CapsuleGeometry(0.5, 1, 4, 8);
    const player2Mat = new THREE.MeshStandardMaterial({ color: 0xf0e68c }); // Electric Yellow
    const player2 = new THREE.Mesh(player2Geo, player2Mat);
    player2.position.y = 1.5;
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
         player2.position.z = Math.sin(clock.elapsedTime * 80) * 0.2;
      } else {
         player2.position.z *= 0.8;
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
