"use client";

import { useEffect, useRef } from "react";
import { drawAttention, measureAttention } from "./attention";

type Point = { x: number; y: number };
type Stroke = {
  path: Path2D;
  born: number;
  distance: number;
  tip?: Point & { length: number; delay?: number };
};

const lifetime = 2200; // ms
const motion = "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)";

function trace(canvas: HTMLCanvasElement, hero: HTMLElement, scale: HTMLElement) {
  const pen = canvas.getContext("2d");
  if (!pen) return;

  let grid = 0;
  let maxLength = 0;
  const snap = (value: number) => Math.round(value / grid) * grid + 0.5;
  let strokes: Stroke[] = [];
  let previous: Point | undefined;
  let midpoint: Point | undefined;
  let frame = 0;
  let distance = 0;
  let nextBranch = 0;
  let side = 1;
  let eye: ReturnType<typeof measureAttention>;
  let focus = { x: 0, y: 0, time: 0 };
  let started = 0;

  function lift() {
    previous = midpoint = undefined;
  }

  const resize = () => {
    lift();
    strokes = [];
    grid = parseFloat(getComputedStyle(hero).getPropertyValue("--hero-grid"));
    maxLength = Math.min(1150, hero.clientWidth * 1.2);
    const height = scale.getBoundingClientRect().top - hero.getBoundingClientRect().top;
    canvas.style.height = height + "px";
    canvas.width = canvas.height = 0;
  };

  // Start tangent to the pen, then curve to an intersection of the centered grid.
  function branch(start: Point, dx: number, dy: number, born: number, width: number) {
    side = -side;
    const reach = side * grid * (1 + Math.random() * 1.25);
    const forward = grid * (0.5 + Math.random());
    const center = (width - grid) / 2;
    const targetX = start.x + dx * forward - dy * reach;
    const targetY = start.y + dy * forward + dx * reach;
    const node = eye?.nodes.find(p => Math.hypot(targetX - p.x, targetY - p.y) < grid * 0.7);
    const x = node?.x ?? center + snap(targetX - center);
    const y = node?.y ?? snap(targetY);
    const length = Math.hypot(x - start.x, y - start.y);
    const path = new Path2D();
    path.moveTo(start.x, start.y);
    const a = { x: start.x + dx * length * 0.55, y: start.y + dy * length * 0.55 };
    const b = { x: x - dx * length * 0.24 + dy * reach * 0.18, y: y - dy * length * 0.24 - dx * reach * 0.18 };
    path.bezierCurveTo(a.x, a.y, b.x, b.y, x, y);
    strokes.push({ path, born, distance, tip: { x, y, length } });
    if (node || length < grid * 1.65) return;

    // A second generation grows from the exact midpoint of the cubic.
    const midX = (start.x + 3 * a.x + 3 * b.x + x) / 8;
    const midY = (start.y + 3 * a.y + 3 * b.y + y) / 8;
    const fork = new Path2D();
    fork.moveTo(midX, midY);
    const tipX = x - dx * grid * 0.9;
    const tipY = y - dy * grid * 0.9;
    fork.quadraticCurveTo(midX - dy * reach * 0.4, midY + dx * reach * 0.4, tipX, tipY);
    strokes.push({
      path: fork, born, distance,
      tip: { x: tipX, y: tipY, length: Math.hypot(tipX - midX, tipY - midY), delay: 150 + length },
    });
  }

  const paint = (now: number) => {
    pen.clearRect(0, 0, canvas.width, canvas.height);
    strokes = strokes.filter(s => now - s.born < lifetime && distance - s.distance < maxLength);
    for (const stroke of strokes) {
      const { path, tip } = stroke;
      const age = Math.max(0, now - stroke.born);
      const behind = distance - stroke.distance;
      pen.globalAlpha = Math.min(1, (lifetime - age) / 1150, (maxLength - behind) / (maxLength * 0.48));
      pen.lineWidth = tip ? (tip.delay ? 1 : 1.4) : 2;
      pen.setLineDash([]);
      if (tip) {
        const growth = age - (tip.delay ?? 0);
        if (growth < 0) continue;
        const duration = 300 + tip.length * 2;
        if (growth < duration) {
          pen.setLineDash([tip.length * 1.25 * growth / duration, 500]);
        } else {
          pen.beginPath();
          pen.arc(tip.x, tip.y, Math.min(tip.delay ? 1.7 : 2.8, (growth - duration) / 40), 0, Math.PI * 2);
          if (tip.delay) pen.fill();
          else pen.stroke();
        }
      }
      pen.stroke(path);
    }
    // Apply transparency once so crossing strokes don't darken the copy.
    pen.globalCompositeOperation = "destination-in";
    pen.globalAlpha = 0.32;
    pen.fillRect(0, 0, canvas.width, canvas.height);
    pen.globalCompositeOperation = "source-over";
    if (eye && strokes.length) drawAttention(pen, eye, focus, now - started, lifetime - (now - focus.time));
    frame = strokes.length ? requestAnimationFrame(paint) : 0;
    if (!frame) lift();
  };

  const move = (event: PointerEvent) => {
    if (event.pointerType !== "mouse" || event.buttons) return lift();
    const rect = canvas.getBoundingClientRect();
    const point = { x: event.clientX - rect.left, y: event.clientY - rect.top };
    if (point.y > rect.height || !rect.height) return lift();
    if (!previous || !midpoint) {
      previous = midpoint = point;
      nextBranch = distance + 36;
      return;
    }

    const dx = point.x - previous.x;
    const dy = point.y - previous.y;
    const step = Math.hypot(dx, dy);
    if (step < 4) return;
    if (!canvas.width) {
      const ratio = Math.min(window.devicePixelRatio, 2);
      canvas.width = Math.round(rect.width * ratio);
      canvas.height = Math.round(rect.height * ratio);
      pen.scale(ratio, ratio);
      pen.strokeStyle = pen.fillStyle = getComputedStyle(canvas).color;
      pen.lineCap = "round";
    }

    // Joining successive midpoints softens corners without delaying the cursor.
    const now = performance.now();
    if (!frame) {
      eye = measureAttention(hero);
      started = now;
    }
    focus = { ...point, time: now };
    const end = { x: previous.x + dx / 2, y: previous.y + dy / 2 };
    const path = new Path2D();
    path.moveTo(midpoint.x, midpoint.y);
    path.quadraticCurveTo(previous.x, previous.y, end.x, end.y);
    distance += step;
    strokes.push({ path, born: now, distance });
    if (distance >= nextBranch) {
      branch(end, dx / step, dy / step, now, rect.width);
      nextBranch = distance + 36 + Math.random() * 18;
    }
    previous = point;
    midpoint = end;
    if (!frame) frame = requestAnimationFrame(paint);
  };

  const observer = new ResizeObserver(resize);
  observer.observe(hero);
  hero.addEventListener("pointermove", move);
  hero.addEventListener("pointerleave", lift);
  return () => {
    observer.disconnect();
    cancelAnimationFrame(frame);
    hero.removeEventListener("pointermove", move);
    hero.removeEventListener("pointerleave", lift);
    canvas.width = canvas.height = 0;
  };
}

export default function HeroTrail() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const hero = canvas?.parentElement;
    const scale = hero?.querySelector<HTMLElement>("[data-thesis-scale]");
    if (!canvas || !hero || !scale) return;

    const media = matchMedia(motion);
    let stop: (() => void) | undefined;
    const update = () => {
      stop?.();
      stop = media.matches ? trace(canvas, hero, scale) : undefined;
    };
    update();
    media.addEventListener("change", update);
    return () => {
      media.removeEventListener("change", update);
      stop?.();
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" className="hero-trail" width="0" height="0" />;
}
