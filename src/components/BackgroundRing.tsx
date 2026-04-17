import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Float, MeshDistortMaterial } from "@react-three/drei";
import { useRef, useState, useEffect, useMemo } from "react";
import * as THREE from "three";

function AnimatedRing() {
  const ringRef = useRef<THREE.Mesh>(null);
  const ripplePoint = useRef(new THREE.Vector3());
  const isHovered = useRef(false);
  const isInputFocused = useRef(false);
  const pulseStrength = useRef(0);
  const isDragging = useRef(false);
  const dragStartPos = useRef({ x: 0, y: 0 });
  const userRotationOffset = useRef({ x: 0, y: 0 });
  const { viewport } = useThree();

  useEffect(() => {
    const handleFocus = () => { isInputFocused.current = true; isDragging.current = false; };
    const handleBlur = () => { isInputFocused.current = false; };
    window.addEventListener('cirqa-input-focus', handleFocus);
    window.addEventListener('cirqa-input-blur', handleBlur);
    return () => {
      window.removeEventListener('cirqa-input-focus', handleFocus);
      window.removeEventListener('cirqa-input-blur', handleBlur);
    };
  }, []);

  const rippleUniforms = useMemo(() => ({
    uRippleCenter: { value: new THREE.Vector3(0, 0, 0) },
    uRippleStartTime: { value: -99.0 },
    uTime: { value: 0.0 }
  }), []);

  const handleRippleTrigger = (e: any) => {
    e.stopPropagation();
    if (ringRef.current && e.point) {
      const localPos = ringRef.current.worldToLocal(e.point.clone());
      ripplePoint.current.copy(localPos);
      
      // Update uniforms for shader
      rippleUniforms.uRippleCenter.value.copy(localPos);
      rippleUniforms.uRippleStartTime.value = rippleUniforms.uTime.value;
    }
  };

  useFrame((state) => {
    // Scroll progress mapping (0 to 1)
    const scrollY = window.scrollY;
    const bodyHeight = document.body.scrollHeight;
    const innerHeight = window.innerHeight;
    const maxScroll = Math.max(bodyHeight - innerHeight, 1);
    const p = Math.max(0, Math.min(1, scrollY / maxScroll));

    const vw = (ratio: number) => viewport.width * ratio;

    // Choreography Keyframes
    const keyframes = [
      { p: 0.0, pos: [0, -0.6, 0], rot: [Math.PI / 4, Math.PI / 8, 0], scale: 1 }, // Hero
      { p: 0.05, pos: [0, -0.6, 0], rot: [Math.PI / 4, Math.PI / 8, 0], scale: 1 },

      // Section 2 - Review cycle (arrives exactly at the center of the first text box, then sweeps right)
      { p: 0.14, pos: [vw(-0.33), 0, 0], rot: [0, Math.PI / 4, 0], scale: 0.6 },
      { p: 0.22, pos: [0, 0, 0], rot: [0, -Math.PI / 4, 0], scale: 0.6 },
      { p: 0.30, pos: [vw(0.33), 0, 0], rot: [0, Math.PI / 4, 0], scale: 0.6 },

      // Transition to Sec 3 (50% on right edge, full circle seen from above)
      { p: 0.42, pos: [vw(0.5), 0, 0], rot: [0, 0, 0], scale: 1 },
      // Sec 3 - Higher Standard (Right half)
      { p: 0.52, pos: [vw(0.5), 0, 0], rot: [0, 0, 0], scale: 1 },

      // Transition to Sec 4 (50% on left edge, full circle seen from above)
      { p: 0.65, pos: [vw(-0.5), 0, 0], rot: [0, 0, 0], scale: 1 },
      // Sec 4 - Process (Left half)
      { p: 0.78, pos: [vw(-0.5), 0, 0], rot: [0, 0, 0], scale: 1 },

      // Transition to CTA
      { p: 0.90, pos: [0, 0, 0], rot: [Math.PI / 4, Math.PI / 8, 0], scale: 1.2 },
      // Sec 5 - Final CTA (Framing the text prominent but completely on screen)
      { p: 1.0, pos: [0, 0, 0], rot: [Math.PI / 6, -Math.PI / 8, 0], scale: 1.5 },
    ];

    let current = keyframes[0];
    let next = keyframes[keyframes.length - 1];
    let t = 0;

    for (let i = 0; i < keyframes.length - 1; i++) {
      if (p >= keyframes[i].p && p <= keyframes[i + 1].p) {
        current = keyframes[i];
        next = keyframes[i + 1];
        t = (p - current.p) / (next.p - current.p);
        break;
      }
    }

    // Smoothly transition pulse strength up when hovered, down when not
    pulseStrength.current = THREE.MathUtils.lerp(
      pulseStrength.current,
      isHovered.current ? 1 : 0,
      0.1
    );

    if (ringRef.current) {
      // Damped positional interpolation ensures smooth tracking even on snap-scrolls
      const basePos = new THREE.Vector3(
        THREE.MathUtils.lerp(current.pos[0], next.pos[0], t),
        THREE.MathUtils.lerp(current.pos[1], next.pos[1], t),
        THREE.MathUtils.lerp(current.pos[2], next.pos[2], t)
      );
      
      // If user focuses an input, push the ring far back and up out of the way
      const focusTargetPos = new THREE.Vector3(0, 1.5, -4);
      const activeTargetPos = isInputFocused.current ? focusTargetPos : basePos;
      
      ringRef.current.position.lerp(activeTargetPos, 0.05);

      // Add a tiny bit of continuous rotation so it feels alive
      const timeElapsed = state.clock.getElapsedTime();
      const timeOffset = timeElapsed * 0.1;

      if (!isDragging.current || isInputFocused.current) {
        // Decay the interactive rotation smoothly back to 0 when not dragging
        userRotationOffset.current.x = THREE.MathUtils.lerp(userRotationOffset.current.x, 0, 0.05);
        userRotationOffset.current.y = THREE.MathUtils.lerp(userRotationOffset.current.y, 0, 0.05);
      }
      
      const targetRotX = THREE.MathUtils.lerp(current.rot[0], next.rot[0], t) + Math.sin(timeOffset)*0.1 + userRotationOffset.current.x;
      const targetRotY = THREE.MathUtils.lerp(current.rot[1], next.rot[1], t) + Math.cos(timeOffset)*0.1 + userRotationOffset.current.y;
      const targetRotZ = THREE.MathUtils.lerp(current.rot[2], next.rot[2], t);

      // Interpolate rotation smoothly
      ringRef.current.rotation.x = THREE.MathUtils.lerp(ringRef.current.rotation.x, targetRotX, 0.05);
      ringRef.current.rotation.y = THREE.MathUtils.lerp(ringRef.current.rotation.y, targetRotY, 0.05);
      ringRef.current.rotation.z = THREE.MathUtils.lerp(ringRef.current.rotation.z, targetRotZ, 0.05);

      // Add pulsating breathing effect on hover
      const baseRawScale = THREE.MathUtils.lerp(current.scale, next.scale, t);
      // Reduce scale natively if viewport behaves closer to mobile aspect ratios
      const mobileScaleMult = window.innerWidth < 768 ? 0.65 : 1.0;
      let targetScaleP = baseRawScale * mobileScaleMult;
      
      // Deflate the ring aggressively to put it strictly into background mode when typing
      if (isInputFocused.current) {
        targetScaleP *= 0.5;
      }
      
      const pulseEffect = Math.sin(timeElapsed * 4) * 0.08 * pulseStrength.current * targetScaleP;
      
      const smoothedScale = THREE.MathUtils.lerp(ringRef.current.scale.x, targetScaleP + pulseEffect, 0.05);
      ringRef.current.scale.setScalar(smoothedScale);
    }

    // Update global ripple time
    rippleUniforms.uTime.value = state.clock.getElapsedTime();
  });

  return (
    <group>
      <Float speed={1.5} rotationIntensity={0.2} floatIntensity={1}>
        <mesh 
          ref={ringRef} 
          onPointerDown={(e) => {
            if (isInputFocused.current) return;
            e.stopPropagation();
            if (e.nativeEvent) {
              e.nativeEvent.preventDefault();
            }
            document.body.style.userSelect = "none";
            document.body.style.cursor = "grabbing";
            isDragging.current = true;
            dragStartPos.current = { x: e.clientX, y: e.clientY };
            if (e.target instanceof HTMLElement && typeof e.target.setPointerCapture === 'function') {
              try { e.target.setPointerCapture(e.pointerId); } catch(err) {}
            }
          }}
          onPointerUp={(e) => {
            if (isInputFocused.current) return;
            isDragging.current = false;
            document.body.style.userSelect = "";
            document.body.style.cursor = "";
            if (e.target instanceof HTMLElement && typeof e.target.releasePointerCapture === 'function') {
              try { e.target.releasePointerCapture(e.pointerId); } catch(err) {}
            }
          }}
          onPointerEnter={(e) => {
            if (isInputFocused.current) return;
            isHovered.current = true;
            if (!isDragging.current) handleRippleTrigger(e);
          }}
          onPointerLeave={(e) => {
            if (isInputFocused.current) return;
            isHovered.current = false;
            isDragging.current = false;
          }}
          onPointerMove={(e) => {
            if (isInputFocused.current) return;
            if (isDragging.current) {
              const deltaX = e.clientX - dragStartPos.current.x;
              const deltaY = e.clientY - dragStartPos.current.y;
              userRotationOffset.current.x += deltaY * 0.008; // Vertical drag rotates X-axis
              userRotationOffset.current.y += deltaX * 0.008; // Horizontal drag rotates Y-axis
              dragStartPos.current = { x: e.clientX, y: e.clientY };
            } else {
              // Only trigger on move if a certain distance or time has passed?
              // For now, let's trigger it on click/enter for simplicity, or just hover move
              const now = rippleUniforms.uTime.value;
              if (now - rippleUniforms.uRippleStartTime.value > 0.1) {
                handleRippleTrigger(e);
              }
            }
          }}
        >
          {/* Made significantly thicker: tube parameter from 0.08 -> 0.45 */}
          <torusGeometry args={[3, 0.45, 64, 128]} />
          <meshPhysicalMaterial 
            color="#d4b476" 
            metalness={1} 
            roughness={0.15} 
            clearcoat={1.0} 
            clearcoatRoughness={0.2}
            envMapIntensity={1.2}
            side={THREE.DoubleSide}
            onBeforeCompile={(shader) => {
              shader.uniforms.uRippleCenter = rippleUniforms.uRippleCenter;
              shader.uniforms.uRippleStartTime = rippleUniforms.uRippleStartTime;
              shader.uniforms.uTime = rippleUniforms.uTime;
              
              shader.vertexShader = `
                uniform vec3 uRippleCenter;
                uniform float uRippleStartTime;
                uniform float uTime;
                ${shader.vertexShader}
              `.replace(
                `#include <begin_vertex>`,
                `#include <begin_vertex>
                float rTime = uTime - uRippleStartTime;
                // Ripple travels for 3.5 seconds
                if (rTime > 0.0 && rTime < 3.5) {
                    float dist = distance(position, uRippleCenter);
                    
                    // 1. Spreading wave front
                    float waveSpeed = 3.0;
                    float waveFront = rTime * waveSpeed;
                    float frontMask = 1.0 - smoothstep(waveFront - 0.5, waveFront + 0.1, dist);
                    
                    // 2. Damping (energy loss over distance and time)
                    float spatialDecay = exp(-dist * 1.5); // Slightly faster spatial decay for interaction
                    float timeDecay = exp(-rTime * 1.5); // Slightly faster time decay
                    
                    // 3. Up and down molecular movement (concentric circles outward)
                    float waveFreq = 14.0; 
                    float phase = waveFreq * dist - (waveSpeed * waveFreq) * rTime;
                    
                    // Combine into travelling ripple
                    float amplitude = 0.06; // Slightly reduced amplitude for subtlety
                    float wave = sin(phase) * amplitude * spatialDecay * timeDecay * frontMask;
                    
                    // 4. Center snap-back / spike (crown effect immediately after impact)
                    float spikeMask = exp(-dist * 18.0); 
                    float spikeTimeDecay = exp(-rTime * 6.0); 
                    // Negative cosine pulls down quickly then rebounds up like a splash crown
                    float spike = -cos(rTime * 18.0) * 0.12 * spikeMask * spikeTimeDecay;
                    
                    transformed += normal * (wave + spike);
                }
                `
              );
            }}
          />
        </mesh>
      </Float>
    </group>
  );
}

export function BackgroundRing() {
  const [mounted, setMounted] = useState(false);
  
  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden [perspective:1000px]">
      <Canvas 
        camera={{ position: [0, 0, 8], fov: 45 }}
        eventSource={document.getElementById('root') || undefined}
        eventPrefix="client"
      >
        <ambientLight intensity={0.5} />
        {/* Main warm spotlight */}
        <directionalLight position={[10, 10, 5]} intensity={2.0} color="#ffd89b" />
        {/* Cool fill light */}
        <directionalLight position={[-10, -5, -5]} intensity={1.0} color="#c1a063" />
        
        <Environment preset="city" />
        <AnimatedRing />
      </Canvas>
    </div>
  );
}
