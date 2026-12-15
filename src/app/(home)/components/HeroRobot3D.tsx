'use client';

import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { cn } from '@/utils/cn';

const MODEL_SRC = '/3dasset/android_programmer_3d_model.glb';
const BASE_HERO_ANGLE = -Math.PI / 2; // Dead-center front pose facing viewer with LeadWisdom laptop logo centered

interface FloatingTechSpec {
  src: string;
  pos: readonly [number, number, number];
  scale: number;
  phase: number;
  speed: number;
}

const FLOATING_TECH_ICONS: readonly FloatingTechSpec[] = [
  { src: '/logos/react.svg', pos: [-0.66, 0.42, 0.16], scale: 0.195, phase: 0.0, speed: 1.35 },
  { src: '/logos/aws.svg', pos: [0.66, 0.42, 0.16], scale: 0.195, phase: 1.1, speed: 1.25 },
  { src: '/logos/azure.svg', pos: [-0.76, 0.13, 0.22], scale: 0.185, phase: 2.2, speed: 1.45 },
  { src: '/logos/typescript.svg', pos: [0.76, 0.13, 0.22], scale: 0.185, phase: 3.1, speed: 1.3 },
  { src: '/logos/nextjs.svg', pos: [-0.42, 0.64, -0.08], scale: 0.175, phase: 0.7, speed: 1.2 },
  { src: '/logos/nodejs.svg', pos: [0.42, 0.64, -0.08], scale: 0.175, phase: 1.9, speed: 1.4 },
  { src: '/logos/docker.svg', pos: [-0.64, -0.09, 0.3], scale: 0.175, phase: 2.8, speed: 1.48 },
  { src: '/logos/flutter.svg', pos: [0.64, -0.09, 0.3], scale: 0.175, phase: 3.9, speed: 1.32 },
  { src: '/logos/postgresql.svg', pos: [-0.52, 0.27, -0.34], scale: 0.16, phase: 4.6, speed: 1.18 },
  { src: '/logos/github.svg', pos: [0.52, 0.27, -0.34], scale: 0.16, phase: 5.4, speed: 1.28 },
];

interface HeroRobot3DProps {
  label: string;
  interactionHint: string;
  className?: string;
}

const createPedestalTexture = (): THREE.CanvasTexture => {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    const half = size / 2;

    // Soft volumetric radial core glow in LeadWisdom brand blues (fades cleanly to 0 before plane edge)
    const glow = ctx.createRadialGradient(half, half, 12, half, half, half * 0.9);
    glow.addColorStop(0, 'rgba(6, 182, 212, 0.34)');
    glow.addColorStop(0.35, 'rgba(0, 113, 189, 0.25)');
    glow.addColorStop(0.7, 'rgba(6, 89, 133, 0.1)');
    glow.addColorStop(1, 'rgba(11, 17, 32, 0)');
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, size, size);

    // Concentric sci-fi HUD rings
    const rings = [
      { r: half * 0.88, width: 2, stroke: 'rgba(125, 211, 252, 0.42)', dash: [14, 10] },
      { r: half * 0.74, width: 1.5, stroke: 'rgba(6, 182, 212, 0.5)', dash: [] },
      { r: half * 0.56, width: 1.2, stroke: 'rgba(0, 113, 189, 0.45)', dash: [6, 8] },
      { r: half * 0.34, width: 1, stroke: 'rgba(125, 211, 252, 0.3)', dash: [] },
    ];

    for (const ring of rings) {
      ctx.save();
      ctx.beginPath();
      ctx.setLineDash(ring.dash);
      ctx.arc(half, half, ring.r, 0, Math.PI * 2);
      ctx.lineWidth = ring.width;
      ctx.strokeStyle = ring.stroke;
      ctx.stroke();
      ctx.restore();
    }

    // Precision radial degree ticks around outer ring
    ctx.save();
    ctx.translate(half, half);
    for (let i = 0; i < 48; i += 1) {
      const angle = (i / 48) * Math.PI * 2;
      const major = i % 4 === 0;
      const inner = half * (major ? 0.79 : 0.82);
      const outer = half * 0.86;
      ctx.beginPath();
      ctx.moveTo(Math.cos(angle) * inner, Math.sin(angle) * inner);
      ctx.lineTo(Math.cos(angle) * outer, Math.sin(angle) * outer);
      ctx.lineWidth = major ? 2 : 1;
      ctx.strokeStyle = major ? 'rgba(125, 211, 252, 0.65)' : 'rgba(56, 189, 248, 0.28)';
      ctx.stroke();
    }
    ctx.restore();
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.needsUpdate = true;
  return texture;
};

const adaptSvgForDarkBadge = (rawSvg: string, logoSrc: string): string => {
  let svg = rawSvg.replace(/<svg\b/, '<svg width="256" height="256"');
  // Convert dark-ink monochrome wordmarks/silhouettes to crisp white for high contrast on dark glass
  if (logoSrc.endsWith('/aws.svg')) {
    svg = svg.replace(/#252f3e/gi, '#ffffff');
  } else if (logoSrc.endsWith('/github.svg')) {
    svg = svg.replace(/#181616/gi, '#ffffff');
  }
  return svg;
};

const createTechBadgeTexture = (
  logoSrc: string,
  isDisposed: () => boolean
): THREE.CanvasTexture => {
  const size = 256;
  const half = size / 2;
  const badgeRadius = 108;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.minFilter = THREE.LinearFilter;
  texture.magFilter = THREE.LinearFilter;
  texture.generateMipmaps = false;

  const drawBadgeBase = () => {
    if (!ctx) return;
    ctx.clearRect(0, 0, size, size);

    // Clean, high-contrast dark slate glass disc (no white background, no foggy glow)
    const bgGrad = ctx.createLinearGradient(0, half - badgeRadius, 0, half + badgeRadius);
    bgGrad.addColorStop(0, 'rgba(19, 30, 52, 0.94)');
    bgGrad.addColorStop(1, 'rgba(11, 17, 32, 0.96)');

    ctx.beginPath();
    ctx.arc(half, half, badgeRadius, 0, Math.PI * 2);
    ctx.fillStyle = bgGrad;
    ctx.fill();

    // Crisp subtle border ring
    ctx.lineWidth = 3;
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.42)';
    ctx.stroke();
  };

  drawBadgeBase();
  texture.needsUpdate = true;

  void fetch(logoSrc)
    .then((res) => (res.ok ? res.text() : Promise.reject(new Error('Failed to load SVG'))))
    .then((rawSvg) => {
      if (isDisposed()) return;
      const adapted = adaptSvgForDarkBadge(rawSvg, logoSrc);
      const img = new window.Image(256, 256);
      img.onload = () => {
        if (isDisposed() || !ctx) return;
        drawBadgeBase();
        const iconSize = 140;
        const offset = (size - iconSize) / 2;
        ctx.drawImage(img, offset, offset, iconSize, iconSize);
        texture.needsUpdate = true;
      };
      img.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(adapted)}`;
    })
    .catch(() => {
      // Keep clean dark disc if asset fetch fails offline
    });

  return texture;
};

export const HeroRobot3D = ({ label, interactionHint, className }: HeroRobot3DProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isLoaded, setIsLoaded] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    let disposed = false;
    let frameId = 0;
    let isVisible = true;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setHasError(true);
      return;
    }

    renderer.setClearColor(0x000000, 0);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;

    const scene = new THREE.Scene();

    // Studio environment reflections so PBR metallic armor shines cleanly
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTarget = pmremGenerator.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envTarget.texture;
    scene.environmentIntensity = 0.85;

    const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 50);
    camera.position.set(0, 0.58, 3.05);

    // Cinematic 3-point lighting tuned to LeadWisdom brand blues & cyan
    const hemisphereLight = new THREE.HemisphereLight(0xe0f2fe, 0x0b1120, 0.9);
    scene.add(hemisphereLight);

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.1);
    keyLight.position.set(2.8, 3.6, 3.2);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x0071bd, 3.2);
    rimLight.position.set(-3.2, 2.2, -2.6);
    scene.add(rimLight);

    const screenGlowLight = new THREE.PointLight(0x06b6d4, 2.4, 5.5, 1.6);
    screenGlowLight.position.set(0.5, -0.1, 1.3);
    scene.add(screenGlowLight);

    // Root stage group for gentle floating levitation & subtle idle sway
    const stageGroup = new THREE.Group();
    scene.add(stageGroup);

    const idleMotionGroup = new THREE.Group();
    stageGroup.add(idleMotionGroup);

    // 3D Holographic CanvasTexture pedestal — sized so the entire circle fits cleanly inside the canvas
    const pedestalTexture = createPedestalTexture();
    const pedestalGeo = new THREE.PlaneGeometry(1.82, 1.82);
    const pedestalMat = new THREE.MeshBasicMaterial({
      map: pedestalTexture,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      opacity: 0.88,
    });
    const pedestalMesh = new THREE.Mesh(pedestalGeo, pedestalMat);
    pedestalMesh.rotation.x = -Math.PI / 2;
    pedestalMesh.position.y = -0.38;
    stageGroup.add(pedestalMesh);

    // 3D Floating coding & cloud icon badges (React, AWS, Azure, TS, Next.js, Node, Docker, etc.)
    const techIconsGroup = new THREE.Group();
    scene.add(techIconsGroup);

    const floatingBadges = FLOATING_TECH_ICONS.map((spec) => {
      const texture = createTechBadgeTexture(spec.src, () => disposed);
      const material = new THREE.SpriteMaterial({
        map: texture,
        transparent: true,
        depthWrite: false,
        toneMapped: false,
      });
      const sprite = new THREE.Sprite(material);
      sprite.position.set(spec.pos[0], spec.pos[1], spec.pos[2]);
      sprite.scale.setScalar(spec.scale);
      techIconsGroup.add(sprite);
      return { sprite, material, texture, spec };
    });

    // Interactive OrbitControls: user can still drag freely, no 360° auto-spin
    const controls = new OrbitControls(camera, canvas);
    controls.enableDamping = true;
    controls.dampingFactor = 0.06;
    controls.rotateSpeed = 0.85;
    controls.enableZoom = false;
    controls.enablePan = false;
    controls.autoRotate = false;
    controls.minPolarAngle = Math.PI * 0.08; // Allow viewing all the way from the top
    controls.maxPolarAngle = Math.PI * 0.46; // Lock above desk level so camera never goes underneath
    controls.target.set(0, 0.04, 0);

    const handleControlStart = () => {
      setIsDragging(true);
    };

    const handleControlEnd = () => {
      setIsDragging(false);
    };

    controls.addEventListener('start', handleControlStart);
    controls.addEventListener('end', handleControlEnd);

    // Responsive sizing
    const updateSize = () => {
      if (!container || disposed) return;
      const width = Math.max(container.clientWidth, 1);
      const height = Math.max(container.clientHeight, 1);
      camera.aspect = width / height;
      // Keep enough distance at every aspect ratio so both the robot and full pedestal circle fit inside canvas
      const aspectAdjust = camera.aspect < 1.1 ? 1 + (1.1 - camera.aspect) * 0.48 : 1;
      const currentDir = camera.position.clone().sub(controls.target).normalize();
      const baseDistance = 3.25 * aspectAdjust;
      camera.position.copy(controls.target).addScaledVector(currentDir, baseDistance);
      camera.updateProjectionMatrix();
      renderer.setSize(width, height, false);
    };
    updateSize();

    const resizeObserver = new ResizeObserver(updateSize);
    resizeObserver.observe(container);

    // Load Meshopt-compressed GLB robot model
    let loadedModel: THREE.Group | null = null;
    const loader = new GLTFLoader();
    loader.setMeshoptDecoder(MeshoptDecoder);

    loader.load(
      MODEL_SRC,
      (gltf) => {
        if (disposed) {
          gltf.scene.traverse((child) => {
            if (child instanceof THREE.Mesh) {
              child.geometry?.dispose();
            }
          });
          return;
        }

        const model = gltf.scene;
        const box = new THREE.Box3().setFromObject(model);
        const center = box.getCenter(new THREE.Vector3());
        const sphere = box.getBoundingSphere(new THREE.Sphere());
        const safeRadius = Math.max(sphere.radius, 0.001);
        const scale = 0.92 / safeRadius;
        const verticalLift = 0.1;

        model.scale.setScalar(scale);
        model.position.set(-center.x * scale, -center.y * scale + verticalLift, -center.z * scale);

        model.traverse((child) => {
          if (child instanceof THREE.Mesh && child.material) {
            const materials = Array.isArray(child.material) ? child.material : [child.material];
            for (const mat of materials) {
              if (mat instanceof THREE.MeshStandardMaterial) {
                // Use the packed ORM texture R channel for crisp crevice ambient occlusion
                if (mat.roughnessMap && !mat.aoMap) {
                  mat.aoMap = mat.roughnessMap;
                  mat.aoMapIntensity = 0.6;
                }
                mat.envMapIntensity = 1.05;
                mat.needsUpdate = true;
              }
            }
          }
        });

        const pivot = new THREE.Group();
        pivot.rotation.y = BASE_HERO_ANGLE;
        pivot.add(model);

        const scaledMinY = (box.min.y - center.y) * scale + verticalLift;
        pedestalMesh.position.y = scaledMinY - 0.02;

        idleMotionGroup.add(pivot);
        loadedModel = pivot;
        setIsLoaded(true);
      },
      undefined,
      () => {
        if (!disposed) setHasError(true);
      }
    );

    // Pause WebGL loop when scrolled off-screen or tab hidden to save battery/GPU
    const intersectionObserver = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry?.isIntersecting ?? true;
      },
      { threshold: 0.05 }
    );
    intersectionObserver.observe(container);

    const clock = new THREE.Clock();

    const animate = () => {
      if (disposed) return;
      frameId = window.requestAnimationFrame(animate);

      if (!isVisible || document.hidden) {
        clock.getDelta();
        return;
      }

      const delta = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.elapsedTime;

      if (!prefersReducedMotion) {
        // Pure gentle vertical floating motion — zero automatic rotation
        stageGroup.position.y = Math.sin(elapsed * 1.6) * 0.032;
        idleMotionGroup.rotation.x = Math.sin(elapsed * 1.6) * 0.012;
        pedestalMat.opacity = 0.78 + Math.sin(elapsed * 2.0) * 0.12;

        for (const item of floatingBadges) {
          const { sprite, spec } = item;
          sprite.position.y = spec.pos[1] + Math.sin(elapsed * spec.speed + spec.phase) * 0.048;
          sprite.position.x =
            spec.pos[0] + Math.cos(elapsed * (spec.speed * 0.7) + spec.phase) * 0.02;
        }
      }

      controls.update(delta);
      renderer.render(scene, camera);
    };

    frameId = window.requestAnimationFrame(animate);

    return () => {
      disposed = true;
      window.cancelAnimationFrame(frameId);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      controls.removeEventListener('start', handleControlStart);
      controls.removeEventListener('end', handleControlEnd);
      controls.dispose();

      if (loadedModel) {
        loadedModel.traverse((child) => {
          if (child instanceof THREE.Mesh) {
            child.geometry?.dispose();
            const materials = Array.isArray(child.material) ? child.material : [child.material];
            for (const mat of materials) {
              if (mat instanceof THREE.MeshStandardMaterial) {
                mat.map?.dispose();
                mat.normalMap?.dispose();
                mat.roughnessMap?.dispose();
                mat.metalnessMap?.dispose();
                mat.aoMap?.dispose();
              }
              mat?.dispose();
            }
          }
        });
      }

      pedestalGeo.dispose();
      pedestalMat.dispose();
      pedestalTexture.dispose();
      for (const item of floatingBadges) {
        item.material.dispose();
        item.texture.dispose();
      }
      envTarget.dispose();
      pmremGenerator.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      role="group"
      aria-label={label}
      className={cn(
        'relative mx-auto flex h-[23rem] w-full max-w-[36rem] items-center justify-center select-none sm:h-[28rem] lg:h-[34rem]',
        className
      )}
    >
      {/* Soft atmospheric brand blue & cyan volumetric aura */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-8 rounded-full bg-[radial-gradient(circle_at_50%_45%,rgb(0_113_189/0.3)_0%,rgb(6_182_212/0.12)_38%,transparent_70%)] blur-2xl motion-safe:animate-[hero-aura_6s_ease-in-out_infinite]"
      />

      {/* Interactive Three.js WebGL Canvas */}
      <canvas
        ref={canvasRef}
        aria-label={label}
        role="img"
        className={cn(
          'relative z-10 block h-full w-full cursor-grab transition-[opacity,transform] duration-700 ease-out active:cursor-grabbing',
          isLoaded ? 'scale-100 opacity-100' : 'scale-95 opacity-0'
        )}
      />

      {/* Minimal silent spinner while 3D model loads */}
      {!isLoaded && !hasError && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center"
        >
          <div className="relative flex size-11 items-center justify-center">
            <span className="absolute inset-0 rounded-full border border-primary/25" />
            <span className="absolute inset-0 animate-spin rounded-full border border-transparent border-t-accent/80 border-r-primary/70" />
          </div>
        </div>
      )}

      {/* Whisper-light, minimal interaction hint */}
      {isLoaded && (
        <p
          aria-hidden="true"
          className={cn(
            'pointer-events-none absolute bottom-1.5 left-1/2 z-20 -translate-x-1/2 text-[0.6875rem] font-normal tracking-[0.08em] text-text-on-dark-muted transition-opacity duration-300',
            isDragging ? 'opacity-15' : 'opacity-45'
          )}
        >
          {interactionHint}
        </p>
      )}

      {hasError && (
        <div className="relative z-20 rounded-panel border border-white/15 bg-ink-soft/80 px-6 py-4 text-center text-small text-text-on-dark-muted backdrop-blur-md">
          {label}
        </div>
      )}
    </div>
  );
};
