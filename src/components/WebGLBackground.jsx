import { useEffect, useRef } from 'react';
import * as THREE from 'three';

const vertexShader = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

// Fragment shader: animated grain + moving lime glow blobs  
const fragmentShader = `
  uniform float uTime;
  uniform vec2 uResolution;
  uniform vec2 uMouse;
  varying vec2 vUv;

  // Hash / pseudo-random
  float hash(vec2 p) {
    p = fract(p * vec2(234.34, 435.345));
    p += dot(p, p + 34.23);
    return fract(p.x * p.y);
  }

  // Value noise
  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    float a = hash(i);
    float b = hash(i + vec2(1.0, 0.0));
    float c = hash(i + vec2(0.0, 1.0));
    float d = hash(i + vec2(1.0, 1.0));
    return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
  }

  // Fractal Brownian Motion
  float fbm(vec2 p) {
    float value = 0.0;
    float amplitude = 0.5;
    float frequency = 1.0;
    for (int i = 0; i < 5; i++) {
      value += amplitude * noise(p * frequency);
      amplitude *= 0.5;
      frequency *= 2.1;
    }
    return value;
  }

  void main() {
    vec2 uv = vUv;
    vec2 aspect = vec2(uResolution.x / uResolution.y, 1.0);

    // Slow-drifting base noise
    float t = uTime * 0.08;
    float n = fbm(uv * 2.5 + vec2(t * 0.3, t * 0.2));
    float n2 = fbm(uv * 1.8 - vec2(t * 0.15, t * 0.25) + n * 0.4);

    // Base dark background color (very dark blue-black)
    vec3 bg = vec3(0.015, 0.02, 0.025);

    // Lime green color
    vec3 lime = vec3(0.776, 0.976, 0.122);   // #c6f91f
    vec3 limeDeep = vec3(0.4, 0.55, 0.05);

    // Moving lime glow blob - large slow one
    vec2 blob1Center = vec2(
      0.3 + 0.08 * sin(uTime * 0.12),
      0.45 + 0.06 * cos(uTime * 0.09)
    );
    float blob1 = smoothstep(0.7, 0.0, length((uv - blob1Center) * vec2(1.6, 1.0)));
    blob1 = pow(blob1, 2.0);

    // Second, smaller tighter blob
    vec2 blob2Center = vec2(
      0.2 + 0.05 * cos(uTime * 0.07),
      0.6 + 0.05 * sin(uTime * 0.11)
    );
    float blob2 = smoothstep(0.45, 0.0, length((uv - blob2Center) * 1.5));
    blob2 = pow(blob2, 3.0) * 0.5;

    // Mouse-reactive glow
    vec2 mouseUV = uMouse;
    float mouseDist = length(uv - mouseUV);
    float mouseGlow = smoothstep(0.3, 0.0, mouseDist) * 0.35;

    // Combine glows
    float glow = blob1 * 0.18 + blob2 * 0.12 + mouseGlow;
    glow *= (0.8 + 0.4 * n2);  // modulate with noise

    vec3 color = bg + lime * glow + limeDeep * (n2 * 0.04);

    // Grain / film grain overlay
    float grain = hash(uv * uResolution + uTime * 60.0) * 2.0 - 1.0;
    color += grain * 0.028;

    // Very subtle large-scale vignette on the right (the lime green panel appears at x > 0.5)
    float rightPanel = smoothstep(0.42, 0.58, uv.x);

    // Right side gets painted lime green  
    vec3 rightColor = lime * 0.85 + lime * 0.3 * fbm(uv * 3.0 + t * 0.5);
    rightColor = mix(rightColor, limeDeep * 1.5, uv.y * 0.7);  // darker at bottom
    
    // Add grain to right side too
    rightColor += grain * 0.04;

    color = mix(color, rightColor, rightPanel);

    // Output
    gl_FragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
  }
`;

export default function WebGLBackground() {
  const canvasRef = useRef(null);
  const mouseRef = useRef({ x: 0.5, y: 0.5 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    // Track mouse
    const onMouseMove = (e) => {
      mouseRef.current = {
        x: e.clientX / window.innerWidth,
        y: 1.0 - e.clientY / window.innerHeight,
      };
    };
    window.addEventListener('mousemove', onMouseMove);

    // Scene setup
    const renderer = new THREE.WebGLRenderer({ canvas, antialias: false });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

    // Full-screen quad
    const geo = new THREE.PlaneGeometry(2, 2);
    const mat = new THREE.ShaderMaterial({
      vertexShader,
      fragmentShader,
      uniforms: {
        uTime: { value: 0 },
        uResolution: { value: new THREE.Vector2(window.innerWidth, window.innerHeight) },
        uMouse: { value: new THREE.Vector2(0.5, 0.5) },
      },
    });
    const mesh = new THREE.Mesh(geo, mat);
    scene.add(mesh);

    // Resize
    const onResize = () => {
      renderer.setSize(window.innerWidth, window.innerHeight);
      mat.uniforms.uResolution.value.set(window.innerWidth, window.innerHeight);
    };
    window.addEventListener('resize', onResize);

    // Animation loop
    let animId;
    const clock = new THREE.Clock();
    const animate = () => {
      animId = requestAnimationFrame(animate);
      mat.uniforms.uTime.value = clock.getElapsedTime();
      mat.uniforms.uMouse.value.set(mouseRef.current.x, mouseRef.current.y);
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('resize', onResize);
      renderer.dispose();
      mat.dispose();
      geo.dispose();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-full h-full pointer-events-none"
      style={{ zIndex: 0 }}
    />
  );
}
