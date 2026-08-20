"use client";

import React, { Component, ReactNode, Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import {
  Environment,
  OrbitControls,
  ContactShadows,
  PerspectiveCamera,
} from "@react-three/drei";
import { EffectComposer, Bloom, DepthOfField, ToneMapping } from "@react-three/postprocessing";

import AvatarScene from "./AvatarScene";
import "./AIAvatar.css";

function AvatarLoading() {
  return (
    <div className="avatar-loading">
      <div className="loading-orb">✦</div>
      <span>Loading AI Avatar...</span>
    </div>
  );
}

class ErrorBoundary extends Component<{ children: ReactNode }, { hasError: boolean; error: any }> {
  constructor(props: any) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error: any) {
    return { hasError: true, error };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex flex-col items-center justify-center h-[370px] text-center p-6">
          <div className="text-red-500 mb-2">⚠️</div>
          <h3 className="font-semibold text-slate-800">Avatar Model Missing</h3>
          <p className="text-xs text-slate-500 mt-2">
            Please place a valid <code className="bg-slate-100 px-1 rounded">.vrm</code> model file at:<br/>
            <strong className="text-indigo-600">public/models/ai-avatar.vrm</strong>
          </p>
        </div>
      );
    }
    return this.props.children;
  }
}

export default function AIAvatar({ isRecording, toggleRecording, avatarState = 'idle' }: { isRecording?: boolean; toggleRecording?: () => void, avatarState?: string }) {
  return (
    <div className="ai-avatar flex flex-col h-full bg-slate-50">
      
      <div className="avatar-canvas relative flex-1 min-h-[300px]">
        <ErrorBoundary>
          <Suspense fallback={<AvatarLoading />}>
            <Canvas
              dpr={[1, 2]}
              shadows
            >
              <PerspectiveCamera
                makeDefault
                position={[0, 1.45, 1.5]}
                fov={40}
              />
              
              <ambientLight intensity={1.5} color="#ffffff" />
              
              <directionalLight
                position={[2, 4, 3]}
                intensity={2.5}
                color="#ffffff"
                castShadow
              />
              <directionalLight
                position={[-3, 2, -2]}
                intensity={1.0}
                color="#a0c0ff"
              />
              <pointLight
                position={[0, 1.5, 1]}
                intensity={2}
                distance={5}
                color="#fff8e7"
              />
              
              <AvatarScene avatarState={avatarState} />
              
              <ContactShadows
                position={[0, 0, 0]}
                opacity={0.4}
                scale={5}
                blur={2}
                far={4}
              />

              <EffectComposer multisampling={4}>
                <DepthOfField target={[0, 1.4, 0]} focalLength={0.02} bokehScale={2} height={480} />
                <Bloom luminanceThreshold={0.8} luminanceSmoothing={0.9} height={300} opacity={0.5} />
                <ToneMapping />
              </EffectComposer>

              <OrbitControls
                enablePan={false}
                enableZoom={false}
                minPolarAngle={Math.PI / 2.3}
                maxPolarAngle={Math.PI / 1.8}
                minAzimuthAngle={-0.25}
                maxAzimuthAngle={0.25}
                target={[0, 1.25, 0]}
              />
              
              <Environment preset="studio" />
            </Canvas>
          </Suspense>
        </ErrorBoundary>
        
        <div className="avatar-controls absolute bottom-4 left-0 right-0 flex justify-center z-10">
          <button 
            className={`mic-btn ${isRecording ? 'recording' : ''}`} 
            title="Microphone"
            onClick={toggleRecording}
          >
            {isRecording ? '⏹' : '🎙️'}
          </button>
        </div>
      </div>
      
      <div className="avatar-footer bg-white border-t p-4 flex items-center gap-3">
        <div className={`voice-wave ${avatarState === 'speaking' || isRecording ? 'animating' : ''}`}>
          <span></span><span></span><span></span><span></span>
          <span></span><span></span><span></span>
        </div>
        <div>
          <strong className="text-slate-800 text-sm block">{isRecording ? "Listening..." : "Your AI Assistant"}</strong>
          <p className="text-slate-500 text-xs">{isRecording ? "I can hear you!" : "Ready to talk with you"}</p>
        </div>
      </div>
    </div>
  );
}
