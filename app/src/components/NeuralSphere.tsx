import { useEffect, useRef } from 'react';

interface Node3D {
  x: number;
  y: number;
  z: number;
  baseX: number;
  baseY: number;
  baseZ: number;
}

export default function NeuralSphere() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio, 2);
    const size = 520;
    canvas.width = size * dpr;
    canvas.height = size * dpr;
    canvas.style.width = size + 'px';
    canvas.style.height = size + 'px';
    ctx.scale(dpr, dpr);

    const cx = size / 2;
    const cy = size / 2;
    const radius = 180;

    // Generate nodes on sphere surface using fibonacci sphere distribution
    const nodeCount = 130;
    const nodes: Node3D[] = [];
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));

    for (let i = 0; i < nodeCount; i++) {
      const y = 1 - (i / (nodeCount - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const theta = goldenAngle * i;
      const x = Math.cos(theta) * r;
      const z = Math.sin(theta) * r;

      nodes.push({
        x: x * radius,
        y: y * radius,
        z: z * radius,
        baseX: x * radius,
        baseY: y * radius,
        baseZ: z * radius,
      });
    }

    // Orbital rings
    const rings = [
      { radius: radius * 1.15, tilt: 0.3, rotation: 0, speed: 0.0015 },
      { radius: radius * 1.25, tilt: -0.5, rotation: Math.PI / 3, speed: -0.001 },
      { radius: radius * 1.35, tilt: 0.8, rotation: Math.PI / 5, speed: 0.0008 },
    ];

    let rotY = 0;
    let rotX = 0.15;
    let mouseInfX = 0;
    let mouseInfY = 0;
    let targetMouseX = 0;
    let targetMouseY = 0;

    const handleMouse = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      const dx = (e.clientX - rect.left - cx) / cx;
      const dy = (e.clientY - rect.top - cy) / cy;
      targetMouseX = dx * 0.5;
      targetMouseY = dy * 0.3;
    };
    canvas.addEventListener('mousemove', handleMouse);

    const rotate = (p: Node3D, ry: number, rx: number) => {
      // Y rotation
      const cosY = Math.cos(ry);
      const sinY = Math.sin(ry);
      let x = p.baseX * cosY - p.baseZ * sinY;
      let z = p.baseX * sinY + p.baseZ * cosY;
      let y = p.baseY;
      // X rotation
      const cosX = Math.cos(rx);
      const sinX = Math.sin(rx);
      const ny = y * cosX - z * sinX;
      const nz = y * sinX + z * cosX;
      return { x, y: ny, z: nz };
    };

    const project = (x: number, y: number, z: number) => {
      const scale = 300 / (300 + z);
      return {
        px: cx + x * scale,
        py: cy + y * scale,
        scale,
        z,
      };
    };

    let frame = 0;
    let pulse = 0;

    const render = () => {
      frame++;
      pulse += 0.02;

      // smooth mouse
      mouseInfX += (targetMouseX - mouseInfX) * 0.05;
      mouseInfY += (targetMouseY - mouseInfY) * 0.05;

      rotY += 0.003 + mouseInfX * 0.01;
      rotX = 0.15 + mouseInfY * 0.1;

      ctx.clearRect(0, 0, size, size);

      // central glow
      const centerGlow = ctx.createRadialGradient(cx, cy, 0, cx, cy, radius * 1.5);
      centerGlow.addColorStop(0, `rgba(139, 92, 246, ${0.15 + Math.sin(pulse) * 0.05})`);
      centerGlow.addColorStop(0.4, 'rgba(139, 92, 246, 0.05)');
      centerGlow.addColorStop(1, 'rgba(139, 92, 246, 0)');
      ctx.fillStyle = centerGlow;
      ctx.fillRect(0, 0, size, size);

      // Rotate and project nodes
      const projected = nodes.map((n) => {
        const r = rotate(n, rotY, rotX);
        const p = project(r.x, r.y, r.z);
        return { ...p, rotated: r };
      });

      // Draw connections between nearby nodes
      const maxDist = radius * 0.55;
      for (let i = 0; i < projected.length; i++) {
        for (let j = i + 1; j < projected.length; j++) {
          const dx = projected[i].rotated.x - projected[j].rotated.x;
          const dy = projected[i].rotated.y - projected[j].rotated.y;
          const dz = projected[i].rotated.z - projected[j].rotated.z;
          const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);
          if (dist < maxDist) {
            const alpha = (1 - dist / maxDist) * 0.35;
            const avgZ = (projected[i].z + projected[j].z) / 2;
            const depthAlpha = (avgZ + radius) / (2 * radius);
            ctx.strokeStyle = `rgba(139, 92, 246, ${alpha * depthAlpha * 0.8})`;
            ctx.lineWidth = 0.5;
            ctx.beginPath();
            ctx.moveTo(projected[i].px, projected[i].py);
            ctx.lineTo(projected[j].px, projected[j].py);
            ctx.stroke();
          }
        }
      }

      // Draw orbital rings
      for (const ring of rings) {
        ring.rotation += ring.speed;
        const segments = 80;
        ctx.beginPath();
        for (let s = 0; s <= segments; s++) {
          const a = (s / segments) * Math.PI * 2 + ring.rotation;
          let rx = Math.cos(a) * ring.radius;
          let ry = Math.sin(a) * ring.radius;
          let rz = 0;
          // apply tilt
          const cosT = Math.cos(ring.tilt);
          const sinT = Math.sin(ring.tilt);
          const tyr = ry * cosT - rz * sinT;
          const tzr = ry * sinT + rz * cosT;
          // apply world rotation
          const r = rotate({ x: rx, y: tyr, z: tzr, baseX: rx, baseY: tyr, baseZ: tzr } as Node3D, rotY * 0.3, rotX * 0.3);
          const p = project(r.x, r.y, r.z);
          if (s === 0) ctx.moveTo(p.px, p.py);
          else ctx.lineTo(p.px, p.py);
        }
        ctx.strokeStyle = 'rgba(196, 181, 253, 0.12)';
        ctx.lineWidth = 1;
        ctx.stroke();
      }

      // Draw nodes
      for (const p of projected) {
        const depth = (p.z + radius) / (2 * radius);
        const nodeSize = 1.5 + depth * 2.5;
        const alpha = 0.3 + depth * 0.7;

        // glow
        const glow = ctx.createRadialGradient(p.px, p.py, 0, p.px, p.py, nodeSize * 4);
        glow.addColorStop(0, `rgba(196, 181, 253, ${alpha * 0.4})`);
        glow.addColorStop(1, 'rgba(196, 181, 253, 0)');
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(p.px, p.py, nodeSize * 4, 0, Math.PI * 2);
        ctx.fill();

        // core
        ctx.beginPath();
        ctx.arc(p.px, p.py, nodeSize, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(245, 243, 255, ${alpha})`;
        ctx.fill();
      }

      // Pulse ring
      const pulseScale = (Math.sin(pulse) + 1) / 2;
      ctx.beginPath();
      ctx.arc(cx, cy, radius * (1 + pulseScale * 0.08), 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(139, 92, 246, ${0.05 + pulseScale * 0.1})`;
      ctx.lineWidth = 1;
      ctx.stroke();

      requestAnimationFrame(render);
    };

    render();

    return () => {
      canvas.removeEventListener('mousemove', handleMouse);
    };
  }, []);

  return (
    <div className="relative flex items-center justify-center">
      {/* Ambient glow behind sphere */}
      <div
        className="absolute w-[400px] h-[400px] rounded-full bg-accent-electric/20 animate-pulse-glow"
        style={{ filter: 'blur(80px)' }}
      />
      <canvas
        ref={canvasRef}
        className="relative z-10"
        style={{ cursor: 'grab' }}
      />
    </div>
  );
}
