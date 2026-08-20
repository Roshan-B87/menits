"use client";

import React, { useRef, useEffect, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, useGLTF, useAnimations, Environment, ContactShadows } from '@react-three/drei';
import * as THREE from 'three';

export type AvatarState = 'idle' | 'listening' | 'speaking' | 'thinking';

interface AvatarProps {
  avatarState: AvatarState;
}

// Ensure the GLB is preloaded for instant display
useGLTF.preload('/avatar.glb');

function HumanModel({ avatarState }: { avatarState: AvatarState }) {
  const group = useRef<THREE.Group>(null);
  
  // Load the downloaded GLB model
  const { scene, animations } = useGLTF('/avatar.glb');
  const { actions, names } = useAnimations(animations, group);

  // Animation controller
  useEffect(() => {
    if (names.length === 0) return;

    // By default, let's play the 'idle' animation if it exists, or the first one.
    const idleName = names.find(n => n.toLowerCase().includes('idle')) || names[0];
    const agreeName = names.find(n => n.toLowerCase().includes('agree')) || idleName;
    
    // Stop all current animations
    Object.values(actions).forEach(action => action?.stop());

    let currentAnim = idleName;
    
    // Pick animation based on state
    if (avatarState === 'speaking') currentAnim = agreeName;
    else if (avatarState === 'listening') currentAnim = idleName;
    else if (avatarState === 'thinking') currentAnim = idleName;

    // Play new animation
    const action = actions[currentAnim];
    if (action) {
      action.reset().fadeIn(0.5).play();
    }

    return () => {
      if (action) action.fadeOut(0.5);
    };
  }, [actions, names, avatarState]);

  // Procedural Head Movement & Lip Sync approximation
  useFrame((state) => {
    if (!group.current) return;

    let head: THREE.Object3D | null = null;
    let jaw: THREE.Object3D | null = null;
    
    // Find bones in the model
    scene.traverse((child) => {
      if (child.name.toLowerCase().includes('head')) head = child;
      if (child.name.toLowerCase().includes('jaw')) jaw = child;
    });

    // Make the head gently look towards the mouse
    if (head) {
      const headObj: any = head;
      const target = new THREE.Vector3(
        (state.pointer.x * state.viewport.width) / 2,
        (state.pointer.y * state.viewport.height) / 2 + 1.5,
        5
      );
      
      // Interpolate for smooth turning
      const currentQuat = headObj.quaternion.clone();
      headObj.lookAt(target);
      const targetQuat = headObj.quaternion.clone();
      headObj.quaternion.copy(currentQuat).slerp(targetQuat, 0.05);

      // Add state-specific micro-movements
      if (avatarState === 'thinking') {
        headObj.rotation.y = THREE.MathUtils.lerp(headObj.rotation.y, 0.5, 0.05);
        headObj.rotation.x = THREE.MathUtils.lerp(headObj.rotation.x, -0.2, 0.05);
      } else if (avatarState === 'listening') {
        headObj.rotation.z = THREE.MathUtils.lerp(headObj.rotation.z, 0.1, 0.05);
      }
    }

    // Procedural jaw movement for speaking
    if (jaw) {
      const jawObj: any = jaw;
      if (avatarState === 'speaking') {
        // Randomly open and close jaw to approximate talking
        const talkAmount = Math.sin(state.clock.elapsedTime * 15) * 0.5 + 0.5;
        jawObj.rotation.x = THREE.MathUtils.lerp(jawObj.rotation.x, talkAmount * 0.1, 0.2);
      } else {
        // Keep jaw closed
        jawObj.rotation.x = THREE.MathUtils.lerp(jawObj.rotation.x, 0, 0.2);
      }
    }
  });

  return (
    <group ref={group} dispose={null} position={[0, -1.5, 0]} scale={1.5}>
      <primitive object={scene} />
    </group>
  );
}

export default function Avatar({ avatarState }: AvatarProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div className="w-full h-72 rounded-2xl overflow-hidden relative bg-gradient-to-b from-indigo-100 to-slate-200 flex items-center justify-center">
        <div className="animate-pulse text-indigo-400 font-medium">Loading AI Engine...</div>
      </div>
    );
  }

  // Ring colors based on state
  const getStatusColor = () => {
    switch (avatarState) {
      case 'listening': return 'border-yellow-400 text-yellow-600';
      case 'speaking': return 'border-blue-400 text-blue-600';
      case 'thinking': return 'border-purple-400 text-purple-600';
      default: return 'border-green-400 text-green-600';
    }
  };

  const getStatusText = () => {
    switch (avatarState) {
      case 'listening': return 'Listening...';
      case 'speaking': return 'Speaking...';
      case 'thinking': return 'Thinking...';
      default: return 'Online & Ready';
    }
  };

  return (
    <div className="w-full h-full rounded-3xl overflow-hidden relative shadow-2xl border border-white/40 bg-white/30 backdrop-blur-md">
      
      <Canvas camera={{ position: [0, 0.8, 3.5], fov: 45 }} className="w-full h-full cursor-grab active:cursor-grabbing">
        {/* Professional Studio Lighting */}
        <ambientLight intensity={0.6} />
        <spotLight 
          position={[5, 5, 5]} 
          angle={0.2} 
          penumbra={1} 
          intensity={1.5} 
          castShadow 
          color="#ffffff"
        />
        <directionalLight 
          position={[-5, 5, -5]} 
          intensity={0.8} 
          color="#8b5cf6" 
        />
        
        {/* The Humanoid Model */}
        <HumanModel avatarState={avatarState} />
        
        {/* Realistic environment reflections and soft shadows */}
        <Environment preset="city" />
        <ContactShadows position={[0, -1.3, 0]} opacity={0.5} scale={10} blur={2.5} far={4} />
        
        {/* Limit camera rotation so user doesn't get lost */}
        <OrbitControls 
          enableZoom={false} 
          enablePan={false} 
          minPolarAngle={Math.PI / 2 - 0.2} 
          maxPolarAngle={Math.PI / 2 + 0.1}
          minAzimuthAngle={-0.5}
          maxAzimuthAngle={0.5}
        />
      </Canvas>

      {/* Floating Status Overlay */}
      <div className="absolute top-6 right-6 flex justify-center pointer-events-none z-20">
        <div className={`
          flex items-center gap-2 px-4 py-2 rounded-full 
          bg-white/90 backdrop-blur-xl shadow-lg border
          transition-colors duration-300
          ${getStatusColor()}
        `}>
          <div className={`w-2.5 h-2.5 rounded-full bg-current ${avatarState !== 'idle' ? 'animate-pulse' : ''}`} />
          <span className="text-xs font-bold tracking-wider uppercase">{getStatusText()}</span>
        </div>
      </div>
    </div>
  );
}
