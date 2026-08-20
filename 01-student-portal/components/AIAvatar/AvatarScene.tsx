import { useEffect, useRef } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import { useGLTF, useAnimations } from "@react-three/drei";

export default function AvatarScene({ avatarState = 'idle' }: { avatarState?: string }) {
  const group = useRef<THREE.Group>(null);
  
  // Load the GLB model from public folder
  const { scene, animations } = useGLTF("/avatar.glb");
  const { actions, names } = useAnimations(animations, group);

  // Setup animations based on state
  useEffect(() => {
    if (!names.length || !actions) return;
    
    // Find relevant animation names (fallback to first animation if specific names aren't found)
    const idleName = names.find(n => n.toLowerCase().includes('idle')) || names[0];
    const talkName = names.find(n => n.toLowerCase().includes('talk') || n.toLowerCase().includes('speak') || n.toLowerCase().includes('agree')) || idleName;
    
    // Stop all current animations
    Object.values(actions).forEach(action => action?.stop());

    let currentAnim = idleName;
    if (avatarState === 'speaking') currentAnim = talkName;
    else if (avatarState === 'listening' || avatarState === 'thinking') currentAnim = idleName;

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
    
    // Find bones/nodes for head and jaw in the GLB
    scene.traverse((child) => {
      if (child.name.toLowerCase().includes('head')) head = child;
      if (child.name.toLowerCase().includes('jaw')) jaw = child;
    });

    // Make the head gently look towards the mouse
    if (head) {
      const headObj = head as any;
      const target = new THREE.Vector3(
        (state.pointer.x * state.viewport.width) / 2,
        (state.pointer.y * state.viewport.height) / 2 + 1.5,
        5
      );
      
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

    // Procedural jaw/mouth movement for speaking
    if (jaw) {
      const jawObj = jaw as any;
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

  // Enable shadows
  useEffect(() => {
    scene.traverse((object) => {
      if ((object as THREE.Mesh).isMesh) {
        object.castShadow = true;
        object.receiveShadow = true;
      }
    });
  }, [scene]);

  return (
    <group ref={group} dispose={null} position={[0, -1.3, 0]} scale={1.4}>
      <primitive object={scene} />
    </group>
  );
}

// Preload the GLB model
useGLTF.preload("/avatar.glb");
