import { useEffect, useRef } from 'react';
import { graph, NODE_RADIUS } from './graphData';

interface GraphFallbackProps {
  scrollProgress: number;
  reducedMotion: boolean;
  animate: boolean;
}

/**
 * Lightweight 2D canvas projection of the same graph motif — used on
 * small screens, low-power devices, and for reduced-motion users.
 */
export default function GraphFallback({ scrollProgress, reducedMotion, animate }: GraphFallbackProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const scrollRef = useRef(scrollProgress);
  scrollRef.current = scrollProgress;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let raf = 0;
    let running = true;
    let time = 0;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      const { clientWidth: w, clientHeight: h } = canvas;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
    };
    resize();
    window.addEventListener('resize', resize);

    const project = (
      p: [number, number, number],
      rotY: number,
      cx: number,
      cy: number,
      scale: number,
      depthPush: number,
    ): [number, number, number] => {
      const x = p[0] * Math.cos(rotY) - p[2] * Math.sin(rotY);
      const z = p[0] * Math.sin(rotY) + p[2] * Math.cos(rotY);
      const persp = 1 / (1 + (z + depthPush) / (NODE_RADIUS * 4));
      return [cx + x * scale * persp, cy + p[1] * scale * persp, persp];
    };

    const draw = () => {
      const { clientWidth: w, clientHeight: h } = canvas;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);

      const sp = scrollRef.current;
      const rotY = reducedMotion ? 0.5 : time * 0.06;
      const scale = Math.min(w, h) * 0.42 * (1 + sp * 0.25);
      const cx = w * 0.62;
      const cy = h * 0.5;
      const depthPush = sp * NODE_RADIUS * 1.5;
      const globalAlpha = 1 - sp * 0.85;

      const pts = graph.nodes.map((n) => project(n.position, rotY, cx, cy, scale, depthPush));

      // Edges.
      ctx.lineWidth = 1;
      ctx.strokeStyle = `rgba(58, 63, 71, ${0.55 * globalAlpha})`;
      ctx.beginPath();
      for (const e of graph.edges) {
        const [x1, y1] = pts[e.a];
        const [x2, y2] = pts[e.b];
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
      }
      ctx.stroke();

      // Nodes.
      ctx.fillStyle = `rgba(58, 63, 71, ${0.9 * globalAlpha})`;
      for (const [x, y, persp] of pts) {
        const r = 2.4 * persp;
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fill();
      }

      // Packets: a few amber dots travelling along edges.
      if (animate) {
        for (let i = 0; i < 10; i++) {
          const edge = graph.edges[(i * 7919 + Math.floor(time * 0.35)) % graph.edges.length];
          const t = ((time * (0.25 + i * 0.03) + i / 10) % 1);
          const from = pts[edge.a];
          const to = pts[edge.b];
          const x = from[0] + (to[0] - from[0]) * t;
          const y = from[1] + (to[1] - from[1]) * t;
          ctx.fillStyle = `rgba(217, 122, 52, ${0.9 * globalAlpha})`;
          ctx.beginPath();
          ctx.arc(x, y, 2, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      if (!reducedMotion && running) {
        time += 1 / 60;
        raf = requestAnimationFrame(draw);
      }
    };

    draw();

    return () => {
      running = false;
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
    };
  }, [reducedMotion, animate]);

  return <canvas ref={canvasRef} className="h-full w-full" />;
}
