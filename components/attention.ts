const tips = [[-79, -31], [-105, 20], [113, -8], [111, 16]];
const clamp = (n: number) => Math.max(0, Math.min(1, n));

// Anchor the ornament to the period in “Attention is not.”, including after reflow.
export function measureAttention(hero: HTMLElement) {
  const line = hero.querySelector<HTMLElement>(".hero-heading span:last-child");
  if (!line) return;
  const range = document.createRange();
  range.selectNodeContents(line);
  const text = range.getClientRects();
  const last = text[text.length - 1];
  if (!last) return;
  const row = line.getBoundingClientRect();
  const bounds = hero.getBoundingClientRect();
  const em = parseFloat(getComputedStyle(line).fontSize);
  const start = last.right - bounds.left + em * 0.04;
  const space = row.right - bounds.left - start;
  if (space < 105) return;

  // Draw in a 120-unit-wide coordinate system, scaled to the available paper.
  const unit = Math.min(72, space * 0.16, em * 0.94) / 60;
  const x = start + space * 0.62;
  const y = row.bottom - bounds.top - em * 0.35;
  return {
    x, y, unit,
    left: (start - x) / unit,
    baseline: em * 0.16 / unit,
    nodes: tips.map(([u, v]) => ({ x: x + u * unit, y: y + v * unit })),
  };
}

export function drawAttention(
  ctx: CanvasRenderingContext2D,
  eye: NonNullable<ReturnType<typeof measureAttention>>,
  pointer: { x: number; y: number },
  elapsed: number,
  remaining: number,
) {
  const { unit, left, baseline } = eye;
  const reveal = 1 - (1 - clamp(elapsed / 680)) ** 2;
  const open = Math.sin(Math.PI / 2 * clamp((elapsed - 170) / 440) * clamp((remaining - 200) / 480));
  const opacity = clamp(remaining / 650);
  ctx.save();
  ctx.translate(eye.x, eye.y);
  ctx.scale(unit, unit);
  ctx.setLineDash([]);
  ctx.beginPath();
  ctx.rect(left, -70, (125 - left) * reveal, 140);
  ctx.clip();

  function line(path: string, weight: number, tone = 1) {
    ctx.globalAlpha = opacity * tone;
    ctx.lineWidth = Math.max(0.72 / unit, weight);
    ctx.stroke(new Path2D(path));
  }

  // These four tips are also destinations for nearby branches of the trail.
  line(`M${left} ${baseline} C${left * 0.75} ${baseline} -149 -12 -116 -12 C-88 -12 -86 0 -60 0`, 1.4);
  line("M-116 -12 C-98 -12 -100 -31 -79 -31 M-84 -4 C-72 3 -92 20 -105 20", 1, 0.72);
  line("M60 0 C80 0 88 -12 113 -8 M76 -2 C95 -6 93 17 111 16", 1.3);
  for (const [x, y] of tips) {
    ctx.beginPath();
    ctx.arc(x, y, 2.25, 0, Math.PI * 2);
    ctx.fill();
  }

  // The stem splits into lids. Clear the interior so ink never crosses the pupil.
  const h = 31 * open;
  const lid = new Path2D(`M-60 0 Q0 ${-2 * h} 60 0 Q0 ${2 * h} -60 0Z`);
  ctx.globalCompositeOperation = "destination-out";
  ctx.fill(lid);
  ctx.globalCompositeOperation = "source-over";
  ctx.lineWidth = Math.max(1.25 / unit, 2.1);
  ctx.stroke(lid);
  if (open > 0) {
    ctx.save();
    ctx.clip(lid);
    const dx = pointer.x - eye.x;
    const dy = pointer.y - eye.y;
    const distance = Math.hypot(dx, dy) + eye.unit * 60;
    ctx.translate(17 * dx / distance, 9 * dy / distance);
    ctx.lineWidth = Math.max(0.85 / unit, 1.35);
    ctx.beginPath();
    ctx.arc(0, 0, 25, 0, Math.PI * 2);
    ctx.stroke();
    // One mark per hour of available human attention.
    ctx.beginPath();
    for (let hour = 0; hour < 24; hour++) {
      ctx.moveTo(0, hour % 6 === 0 ? 12 : 15);
      ctx.lineTo(0, 21.5);
      ctx.rotate(Math.PI / 12);
    }
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(0, 0, 11, 0, Math.PI * 2);
    ctx.moveTo(-1, -5);
    ctx.arc(-5, -5, 4, 0, Math.PI * 2);
    ctx.fill("evenodd");
    ctx.restore();
    line(`M-49 ${-h * 0.54} Q0 ${-h * 1.83} 49 ${-h * 0.54}`, 1, 0.65 * open);
    line(`M-38 ${h * 0.92} Q0 ${h * 1.49} 38 ${h * 0.92}`, 1, 0.65 * open);

    ctx.globalAlpha = opacity * open * 0.76;
    ctx.beginPath();
    for (let i = -6; i <= 6; i++) {
      const y = (42 - i * i * 0.5) * open;
      const length = (i % 3 === 0 ? 12 : 5) * open;
      for (const side of [-1, 1]) {
        ctx.moveTo(i * 8, side * y);
        ctx.lineTo(i * (8 + length * 0.15), side * (y + length));
      }
    }
    ctx.stroke();
  }
  ctx.restore();
}
