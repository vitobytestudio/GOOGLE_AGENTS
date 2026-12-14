import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { useLanguage } from '../context/LanguageContext';
import { Eye, EyeOff, RotateCcw, Zap, Sparkles, Orbit } from 'lucide-react';

interface ThreeNexusCoreProps {
  activeAgentRole?: string;
  onSelectAgent?: (role: string) => void;
}

export const ThreeNexusCore: React.FC<ThreeNexusCoreProps> = ({
  activeAgentRole,
  onSelectAgent,
}) => {
  const mountRef = useRef<HTMLDivElement>(null);
  const { t } = useLanguage();

  const [isRotating, setIsRotating] = useState<boolean>(true);
  const [wireframeMode, setWireframeMode] = useState<boolean>(false);
  const [particlesActive, setParticlesActive] = useState<boolean>(true);
  const [hudCollapsed, setHudCollapsed] = useState<boolean>(false);
  const [selectedAgentInfo, setSelectedAgentInfo] = useState<string | null>(null);

  // Store mutable state in ref to avoid tearing down the WebGL canvas
  const stateRef = useRef({
    isRotating: true,
    wireframeMode: false,
    particlesActive: true,
    activeAgentRole,
  });

  useEffect(() => {
    stateRef.current.isRotating = isRotating;
    stateRef.current.wireframeMode = wireframeMode;
    stateRef.current.particlesActive = particlesActive;
    stateRef.current.activeAgentRole = activeAgentRole;
  }, [isRotating, wireframeMode, particlesActive, activeAgentRole]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    // Detect software WebGL safely
    const isSoftwareGl = (() => {
      const gl = document.createElement('canvas').getContext('webgl2');
      if (!gl) return true;
      const ext = gl.getExtension('WEBGL_debug_renderer_info');
      const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
      const gpu = String(gl.getParameter(param));
      gl.getExtension('WEBGL_lose_context')?.loseContext();
      return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
    })();

    const width = container.clientWidth || 800;
    const height = container.clientHeight || 500;

    // 1. Scene & Camera Setup
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x080808, 0.035);

    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.set(0, 2.5, 7.5);

    // 2. High-Fidelity Renderer
    const renderer = new THREE.WebGLRenderer({
      antialias: !isSoftwareGl,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.2;

    container.appendChild(renderer.domElement);

    // 3. Lighting Rig (Warm Orange Key + Cool Fill + Sharp Rim)
    const keyLight = new THREE.DirectionalLight(0xff7a00, 2.5);
    keyLight.position.set(5, 5, 5);
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0x00d2ff, 1.2);
    fillLight.position.set(-5, -3, -3);
    scene.add(fillLight);

    const ambientLight = new THREE.AmbientLight(0x1a1a20, 1.5);
    scene.add(ambientLight);

    // 4. Procedural Cybernetic Nexus Core (Composite 6-part group)
    const nexusGroup = new THREE.Group();
    scene.add(nexusGroup);

    // Part A: Inner Crystalline Core (Icosahedron)
    const coreGeo = new THREE.IcosahedronGeometry(1.0, 1);
    const coreMat = new THREE.MeshStandardMaterial({
      color: 0xff6b00,
      metalness: 0.9,
      roughness: 0.2,
      emissive: 0xcc4400,
      emissiveIntensity: 0.4,
      wireframe: false,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    nexusGroup.add(coreMesh);

    // Part B: Outer Geodesic Cage (Wireframe Dodecahedron)
    const cageGeo = new THREE.DodecahedronGeometry(1.6, 1);
    const cageMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      metalness: 0.95,
      roughness: 0.1,
      wireframe: true,
    });
    const cageMesh = new THREE.Mesh(cageGeo, cageMat);
    nexusGroup.add(cageMesh);

    // Part C: Equatorial Tech Rings (Torus rings with different tilts)
    const ringMat1 = new THREE.MeshStandardMaterial({
      color: 0xff8533,
      metalness: 0.95,
      roughness: 0.15,
    });
    const ringGeo1 = new THREE.TorusGeometry(2.1, 0.03, 16, 100);
    const ringMesh1 = new THREE.Mesh(ringGeo1, ringMat1);
    ringMesh1.rotation.x = Math.PI / 3;
    nexusGroup.add(ringMesh1);

    const ringMat2 = new THREE.MeshStandardMaterial({
      color: 0x444450,
      metalness: 0.9,
      roughness: 0.3,
    });
    const ringGeo2 = new THREE.TorusGeometry(2.5, 0.02, 16, 100);
    const ringMesh2 = new THREE.Mesh(ringGeo2, ringMat2);
    ringMesh2.rotation.y = Math.PI / 4;
    nexusGroup.add(ringMesh2);

    // Part D: Ground Contact Shadow (Soft Radial Disc)
    const shadowGeo = new THREE.RingGeometry(0.1, 3.2, 32);
    const shadowMat = new THREE.MeshBasicMaterial({
      color: 0x000000,
      transparent: true,
      opacity: 0.6,
      side: THREE.DoubleSide,
    });
    const shadowMesh = new THREE.Mesh(shadowGeo, shadowMat);
    shadowMesh.rotation.x = Math.PI / 2;
    shadowMesh.position.y = -2.2;
    scene.add(shadowMesh);

    // 5. Four Orbital Specialist Agent Nodes
    const agentRolesData = [
      { role: 'architect', name: 'Architect', color: 0x00d2ff, radius: 3.2, speed: 0.7, yOffset: 0.4 },
      { role: 'frontend', name: 'Frontend', color: 0xff6b00, radius: 3.5, speed: 0.9, yOffset: -0.3 },
      { role: 'backend', name: 'Backend', color: 0x9d00ff, radius: 3.8, speed: 0.6, yOffset: 0.6 },
      { role: 'qa', name: 'QA Sentinel', color: 0x00ff9d, radius: 4.1, speed: 0.8, yOffset: -0.5 },
    ];

    const agentMeshes: Array<{
      role: string;
      group: THREE.Group;
      mesh: THREE.Mesh;
      radius: number;
      speed: number;
      yOffset: number;
      baseColor: number;
    }> = [];

    agentRolesData.forEach((data) => {
      const agentGroup = new THREE.Group();

      // Node mesh (Sphere)
      const nodeGeo = new THREE.SphereGeometry(0.22, 16, 16);
      const nodeMat = new THREE.MeshStandardMaterial({
        color: data.color,
        emissive: data.color,
        emissiveIntensity: 0.7,
        metalness: 0.9,
        roughness: 0.1,
      });
      const nodeMesh = new THREE.Mesh(nodeGeo, nodeMat);
      agentGroup.add(nodeMesh);

      // Node satellite mini-ring
      const nodeRingGeo = new THREE.TorusGeometry(0.35, 0.015, 8, 32);
      const nodeRingMat = new THREE.MeshBasicMaterial({ color: data.color, wireframe: true });
      const nodeRingMesh = new THREE.Mesh(nodeRingGeo, nodeRingMat);
      nodeRingMesh.rotation.x = Math.PI / 2;
      agentGroup.add(nodeRingMesh);

      scene.add(agentGroup);
      agentMeshes.push({
        role: data.role,
        group: agentGroup,
        mesh: nodeMesh,
        radius: data.radius,
        speed: data.speed,
        yOffset: data.yOffset,
        baseColor: data.color,
      });
    });

    // 6. Procedural Stardust Particle Field (1,200 stardust nodes)
    const particleCount = 1200;
    const particlePositions = new Float32Array(particleCount * 3);
    const particleColors = new Float32Array(particleCount * 3);

    const orangeColor = new THREE.Color(0xff7a00);
    const whiteColor = new THREE.Color(0xffffff);
    const cyanColor = new THREE.Color(0x00d2ff);

    for (let i = 0; i < particleCount; i++) {
      const radius = 2.0 + Math.random() * 8.0;
      const theta = Math.random() * Math.PI * 2;
      const phi = (Math.random() - 0.5) * Math.PI;

      particlePositions[i * 3] = radius * Math.cos(theta) * Math.cos(phi);
      particlePositions[i * 3 + 1] = radius * Math.sin(phi);
      particlePositions[i * 3 + 2] = radius * Math.sin(theta) * Math.cos(phi);

      const colorMix = Math.random();
      const chosenColor = colorMix > 0.6 ? orangeColor : colorMix > 0.3 ? whiteColor : cyanColor;
      particleColors[i * 3] = chosenColor.r;
      particleColors[i * 3 + 1] = chosenColor.g;
      particleColors[i * 3 + 2] = chosenColor.b;
    }

    const particlesGeo = new THREE.BufferGeometry();
    particlesGeo.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));
    particlesGeo.setAttribute('color', new THREE.BufferAttribute(particleColors, 3));

    const particlesMat = new THREE.PointsMaterial({
      size: 0.04,
      vertexColors: true,
      transparent: true,
      opacity: 0.75,
      blending: THREE.AdditiveBlending,
    });

    const particleSystem = new THREE.Points(particlesGeo, particlesMat);
    scene.add(particleSystem);

    // 7. Mouse Orbit & Smooth Touch Interaction
    let isDragging = false;
    let prevMouseX = 0;
    let prevMouseY = 0;
    let targetRotY = 0;
    let targetRotX = 0;
    let currentRotY = 0;
    let currentRotX = 0;

    const onPointerDown = (e: PointerEvent) => {
      isDragging = true;
      prevMouseX = e.clientX;
      prevMouseY = e.clientY;
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!isDragging) return;
      const deltaX = e.clientX - prevMouseX;
      const deltaY = e.clientY - prevMouseY;
      targetRotY += deltaX * 0.005;
      targetRotX += deltaY * 0.005;
      targetRotX = Math.max(-0.8, Math.min(0.8, targetRotX));
      prevMouseX = e.clientX;
      prevMouseY = e.clientY;
    };

    const onPointerUp = () => {
      isDragging = false;
    };

    container.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);

    // 8. Animation Render Loop with Delta Clock & Spring Damping
    const clock = new THREE.Clock();
    let animationFrameId: number;

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      const delta = clock.getDelta();
      const elapsed = clock.getElapsedTime();

      // Smooth camera interpolation
      currentRotY += (targetRotY - currentRotY) * 0.06;
      currentRotX += (targetRotX - currentRotX) * 0.06;

      nexusGroup.rotation.y = currentRotY + (stateRef.current.isRotating ? elapsed * 0.25 : 0);
      nexusGroup.rotation.x = currentRotX + Math.sin(elapsed * 0.5) * 0.05;

      // Pulse Core Scale subtly
      const pulseScale = 1.0 + Math.sin(elapsed * 2.0) * 0.03;
      coreMesh.scale.set(pulseScale, pulseScale, pulseScale);

      // Rotate Outer Rings
      ringMesh1.rotation.z = elapsed * 0.4;
      ringMesh2.rotation.x = -elapsed * 0.3;

      // Update Wireframe mode on the fly
      coreMat.wireframe = stateRef.current.wireframeMode;

      // Particle Galaxy Rotation
      if (particleSystem) {
        particleSystem.visible = stateRef.current.particlesActive;
        particleSystem.rotation.y = elapsed * 0.05;
      }

      // Orbital Agent Node Kinematics
      agentMeshes.forEach((agent) => {
        const angle = elapsed * agent.speed * 0.6;
        const x = Math.cos(angle) * agent.radius;
        const z = Math.sin(angle) * agent.radius;
        const y = Math.sin(angle * 2.0) * 0.3 + agent.yOffset;

        agent.group.position.set(x, y, z);
        agent.group.rotation.y = angle;

        // Highlight if active
        const isActive = stateRef.current.activeAgentRole === agent.role;
        const targetScale = isActive ? 1.6 : 1.0;
        agent.group.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.1);
      });

      renderer.render(scene, camera);
    };

    animate();

    // 9. Resize Handling
    const handleResize = () => {
      if (!container) return;
      const newW = container.clientWidth;
      const newH = container.clientHeight;
      camera.aspect = newW / newH;
      camera.updateProjectionMatrix();
      renderer.setSize(newW, newH);
    };

    window.addEventListener('resize', handleResize);

    // Cleanup on unmount
    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      container.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);

      // Dispose geometries, materials, and renderer
      coreGeo.dispose();
      coreMat.dispose();
      cageGeo.dispose();
      cageMat.dispose();
      ringGeo1.dispose();
      ringMat1.dispose();
      ringGeo2.dispose();
      ringMat2.dispose();
      particlesGeo.dispose();
      particlesMat.dispose();
      renderer.dispose();

      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div className="relative w-full h-[420px] md:h-[480px] bg-[#0A0A0C] border border-white/10 rounded-2xl overflow-hidden shadow-2xl flex flex-col">
      {/* Top Left Spec Badge */}
      <div className="absolute top-4 left-4 z-10 flex items-center gap-2">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-black/60 backdrop-blur-md border border-white/10 text-xs font-mono">
          <span className="w-2 h-2 rounded-full bg-[#FF6B00]"></span>
          <span className="text-white font-semibold tracking-wider">VITO 3D NEXUS</span>
          <span className="text-white/40">·</span>
          <span className="text-[#FF8533]">4 AGENTS SYNCHRONIZED</span>
        </div>
      </div>

      {/* Top Right Agent Node Pills */}
      <div className="absolute top-4 right-4 z-10 hidden sm:flex items-center gap-1.5">
        {[
          { role: 'architect', label: 'Architect', color: 'border-[#00D2FF]/40 text-[#00D2FF]' },
          { role: 'frontend', label: 'Frontend', color: 'border-[#FF6B00]/40 text-[#FF6B00]' },
          { role: 'backend', label: 'Backend', color: 'border-[#9D00FF]/40 text-[#B84DFF]' },
          { role: 'qa', label: 'QA Sentinel', color: 'border-[#00FF9D]/40 text-[#00FF9D]' },
        ].map((item) => (
          <button
            key={item.role}
            onClick={() => {
              onSelectAgent?.(item.role);
              setSelectedAgentInfo(item.label);
            }}
            className={`px-2.5 py-1 rounded-md text-[11px] font-mono border bg-black/60 backdrop-blur-md transition-all hover:scale-105 active:scale-95 ${item.color} ${
              activeAgentRole === item.role ? 'bg-white/10 shadow-lg ring-1 ring-[#FF6B00]' : ''
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {/* WebGL Canvas Container */}
      <div ref={mountRef} className="w-full h-full cursor-grab active:cursor-grabbing" />

      {/* Collapsible Unified Bottom Control Dock (Follows 3D Spatial Guidelines §5) */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center pointer-events-auto">
        {/* Collapse toggle bar */}
        <button
          onClick={() => setHudCollapsed(!hudCollapsed)}
          className="mb-1 px-3 py-1 text-[11px] font-mono text-white/60 hover:text-white bg-black/80 backdrop-blur-md border border-white/10 rounded-full transition-colors flex items-center gap-1.5 shadow-md"
        >
          {hudCollapsed ? <Eye className="w-3 h-3 text-[#FF6B00]" /> : <EyeOff className="w-3 h-3 text-white/40" />}
          <span>{hudCollapsed ? t('three.hud.show') : t('three.hud.hide')}</span>
        </button>

        {!hudCollapsed && (
          <div className="flex items-center gap-2 p-1.5 rounded-xl bg-black/85 backdrop-blur-lg border border-white/15 shadow-2xl max-w-[94vw] overflow-x-auto">
            <button
              onClick={() => setIsRotating(!isRotating)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all flex items-center gap-1.5 shrink-0 ${
                isRotating ? 'bg-[#FF6B00] text-black font-semibold' : 'text-white/70 hover:text-white bg-white/5'
              }`}
            >
              <Orbit className="w-3.5 h-3.5" />
              <span>{t('three.hud.speed')}</span>
            </button>

            <button
              onClick={() => setWireframeMode(!wireframeMode)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all flex items-center gap-1.5 shrink-0 ${
                wireframeMode ? 'bg-[#FF6B00] text-black font-semibold' : 'text-white/70 hover:text-white bg-white/5'
              }`}
            >
              <Zap className="w-3.5 h-3.5" />
              <span>{t('three.hud.wireframe')}</span>
            </button>

            <button
              onClick={() => setParticlesActive(!particlesActive)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all flex items-center gap-1.5 shrink-0 ${
                particlesActive ? 'bg-[#FF6B00] text-black font-semibold' : 'text-white/70 hover:text-white bg-white/5'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>{t('three.hud.particles')}</span>
            </button>

            <button
              onClick={() => {
                setIsRotating(true);
                setWireframeMode(false);
                setParticlesActive(true);
              }}
              className="px-3 py-1.5 rounded-lg text-xs font-medium text-white/70 hover:text-white bg-white/5 hover:bg-white/10 transition-all flex items-center gap-1.5 shrink-0"
              title="Reset 3D settings"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">{t('three.hud.reset')}</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
