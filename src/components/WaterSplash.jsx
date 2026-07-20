import React, { useRef, useEffect, useCallback } from 'react';

/**
 * WaterSplash — Canvas2D hyper-realistic water droplet system.
 * Inspired by high-speed photography of liquid impacts.
 *
 * Layers:
 * 1. Procedural water pool surface with ripple rings
 * 2. Crown tendril arms (bezier-curved fluid arms shooting upward)
 * 3. Physically-simulated individual droplets (gravity, drag, bounce)
 * 4. Fine airborne mist particles
 * 5. Specular sparkle highlights on each droplet
 */
export default function WaterSplash({ width = 800, height = 600, trigger = 0, continuous = true }) {
  const canvasRef = useRef(null);
  const animRef = useRef(null);
  const stateRef = useRef(null);

  const WATER_Y = height * 0.72; // waterline Y position
  const CX = width / 2;
  const CY = WATER_Y;

  // ── Particle factory ────────────────────────────────────────────
  const createDroplets = useCallback(() => {
    const drops = [];
    const COUNT = 180;
    for (let i = 0; i < COUNT; i++) {
      const angle = Math.random() * Math.PI * 2;
      // Mostly outward/upward cone
      const elev = Math.random() * 0.75 + 0.2; // 0.2..0.95 radians from horizontal
      const speed = (Math.random() ** 0.6) * 520 + 80;

      const vx = Math.cos(angle) * Math.sin(elev) * speed * 0.7;
      const vy = -(Math.cos(elev) * speed + 150); // strong upward
      const vz = Math.sin(angle) * Math.sin(elev) * speed * 0.35; // 3D depth

      // Radius: mix of tiny mist and large drops
      const roll = Math.random();
      const r = roll < 0.55
        ? 1.5 + Math.random() * 2.5   // tiny mist
        : roll < 0.85
          ? 4 + Math.random() * 5      // medium
          : 8 + Math.random() * 10;    // large drops

      // Slight color variation: pure water with hint of blue
      const alpha = 0.55 + Math.random() * 0.45;
      drops.push({
        x: CX + (Math.random() - 0.5) * 60,
        y: CY + (Math.random() - 0.5) * 20,
        vx, vy, vz,
        r,
        life: 1.0,
        maxLife: 0.9 + Math.random() * 1.8,
        elapsed: 0,
        baseAlpha: alpha,
        bounces: 0,
        // Each droplet has a unique shimmer phase
        shimmerPhase: Math.random() * Math.PI * 2,
      });
    }
    return drops;
  }, [CX, CY]);

  // ── Crown tendril factory ───────────────────────────────────────
  const createTendrils = useCallback(() => {
    const tendrils = [];
    const COUNT = 22;
    for (let i = 0; i < COUNT; i++) {
      const angle = (i / COUNT) * Math.PI * 2 + (Math.random() - 0.5) * 0.3;
      const speed = 260 + Math.random() * 300;
      const curve = (Math.random() - 0.5) * 0.5; // slight curve
      tendrils.push({
        angle,
        speed,
        length: 0,
        maxLength: 0.55 + Math.random() * 0.45,
        curve,
        width: 2 + Math.random() * 3.5,
        life: 1.0,
        // How far out from center the tendril starts
        baseR: 30 + Math.random() * 40,
      });
    }
    return tendrils;
  }, []);

  // ── Ripple ring factory ─────────────────────────────────────────
  const createRipples = useCallback(() => {
    return [
      { r: 0, maxR: width * 0.42, life: 1.0, speed: 280, delay: 0 },
      { r: 0, maxR: width * 0.35, life: 1.0, speed: 230, delay: 0.12 },
      { r: 0, maxR: width * 0.28, life: 1.0, speed: 190, delay: 0.22 },
      { r: 0, maxR: width * 0.18, life: 1.0, speed: 150, delay: 0.3 },
    ];
  }, [width]);

  // ── Initialize state ────────────────────────────────────────────
  const initState = useCallback(() => {
    stateRef.current = {
      droplets: createDroplets(),
      tendrils: createTendrils(),
      ripples: createRipples(),
      time: 0,
      phase: 'active', // active | fading | idle
      idleTimer: 0,
    };
  }, [createDroplets, createTendrils, createRipples]);

  // ── Draw a single water droplet ─────────────────────────────────
  const drawDroplet = useCallback((ctx, x, y, r, alpha, shimmer, t) => {
    const pulse = 1 + Math.sin(t * 8 + shimmer) * 0.06;
    const rr = r * pulse;
    if (rr < 0.5) return;

    // Main droplet body — semi-transparent water
    const grad = ctx.createRadialGradient(
      x - rr * 0.3, y - rr * 0.35, rr * 0.05,
      x, y, rr
    );
    grad.addColorStop(0, `rgba(220, 238, 255, ${alpha * 0.9})`);
    grad.addColorStop(0.35, `rgba(180, 215, 248, ${alpha * 0.75})`);
    grad.addColorStop(0.7, `rgba(140, 190, 235, ${alpha * 0.55})`);
    grad.addColorStop(1, `rgba(100, 160, 220, ${alpha * 0.15})`);

    ctx.beginPath();
    ctx.arc(x, y, rr, 0, Math.PI * 2);
    ctx.fillStyle = grad;
    ctx.fill();

    // Top-left specular highlight
    if (rr > 3) {
      const hx = x - rr * 0.32;
      const hy = y - rr * 0.32;
      const hr = rr * 0.28;
      const hGrad = ctx.createRadialGradient(hx, hy, 0, hx, hy, hr);
      hGrad.addColorStop(0, `rgba(255, 255, 255, ${alpha * 1.0})`);
      hGrad.addColorStop(0.5, `rgba(255, 255, 255, ${alpha * 0.6})`);
      hGrad.addColorStop(1, 'rgba(255, 255, 255, 0)');
      ctx.beginPath();
      ctx.arc(hx, hy, hr, 0, Math.PI * 2);
      ctx.fillStyle = hGrad;
      ctx.fill();
    }

    // Tiny sparkle star on large droplets
    if (rr > 7) {
      const sparkBright = 0.7 + Math.sin(t * 12 + shimmer) * 0.3;
      ctx.beginPath();
      ctx.arc(x - rr * 0.2, y - rr * 0.28, rr * 0.12, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255, 255, 255, ${sparkBright * alpha})`;
      ctx.fill();
    }

    // Rim shadow (bottom-right dark edge = depth)
    const rimGrad = ctx.createRadialGradient(x, y, rr * 0.7, x + rr * 0.2, y + rr * 0.25, rr);
    rimGrad.addColorStop(0, 'rgba(0,0,0,0)');
    rimGrad.addColorStop(1, `rgba(30, 80, 140, ${alpha * 0.25})`);
    ctx.beginPath();
    ctx.arc(x, y, rr, 0, Math.PI * 2);
    ctx.fillStyle = rimGrad;
    ctx.fill();
  }, []);

  // ── Draw crown tendril ──────────────────────────────────────────
  const drawTendril = useCallback((ctx, tendril, alpha, t) => {
    const { angle, baseR, length, maxLength, curve, width: w } = tendril;
    const progress = Math.min(length / maxLength, 1);
    if (progress < 0.01) return;

    const armLen = progress * 180;
    const startX = CX + Math.cos(angle) * baseR;
    const startY = CY - 15 + Math.sin(angle) * baseR * 0.4;
    const endX = startX + Math.cos(angle - 0.1) * armLen;
    const endY = startY - armLen * 0.85;

    // Control point for curve
    const cpX = startX + Math.cos(angle + curve) * armLen * 0.4;
    const cpY = startY - armLen * 0.5;

    // Tendril body (tapered, glassy)
    const steps = 12;
    for (let s = 0; s < steps - 1; s++) {
      const t0 = s / steps;
      const t1 = (s + 1) / steps;

      const bx0 = (1 - t0) ** 2 * startX + 2 * (1 - t0) * t0 * cpX + t0 ** 2 * endX;
      const by0 = (1 - t0) ** 2 * startY + 2 * (1 - t0) * t0 * cpY + t0 ** 2 * endY;
      const bx1 = (1 - t1) ** 2 * startX + 2 * (1 - t1) * t1 * cpX + t1 ** 2 * endX;
      const by1 = (1 - t1) ** 2 * startY + 2 * (1 - t1) * t1 * cpY + t1 ** 2 * endY;

      const segAlpha = alpha * (1 - t0 * 0.7);
      const segW = w * (1 - t0 * 0.75);

      ctx.beginPath();
      ctx.moveTo(bx0, by0);
      ctx.lineTo(bx1, by1);
      ctx.strokeStyle = `rgba(190, 225, 255, ${segAlpha * 0.8})`;
      ctx.lineWidth = segW;
      ctx.lineCap = 'round';
      ctx.stroke();
    }

    // Small droplets at tendril tips
    if (progress > 0.6) {
      drawDroplet(ctx, endX, endY, 3 + progress * 4, alpha * 0.8, tendril.angle, t);
    }
  }, [CX, CY, drawDroplet]);

  // ── Draw ripple ring ────────────────────────────────────────────
  const drawRipple = useCallback((ctx, ripple, dt) => {
    const { r, maxR, life, delay } = ripple;
    if (ripple.elapsed < delay) {
      ripple.elapsed = (ripple.elapsed || 0) + dt;
      return;
    }
    if (r >= maxR || life <= 0) return;

    const alpha = life * 0.5;
    const innerR = r - 6;

    // Outer ring
    ctx.beginPath();
    ctx.arc(CX, CY, r, 0, Math.PI * 2);
    ctx.strokeStyle = `rgba(180, 220, 255, ${alpha * 0.7})`;
    ctx.lineWidth = 2.5;
    ctx.stroke();

    // Inner ring (slightly offset)
    if (innerR > 0) {
      ctx.beginPath();
      ctx.arc(CX, CY, innerR, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(140, 200, 255, ${alpha * 0.35})`;
      ctx.lineWidth = 1;
      ctx.stroke();
    }
  }, [CX, CY]);

  // ── Draw water pool surface ─────────────────────────────────────
  const drawWaterSurface = useCallback((ctx, t, splashIntensity) => {
    // Animated undulating water plane with reflection shimmer
    const surfaceGrad = ctx.createLinearGradient(0, CY - 10, 0, height);
    surfaceGrad.addColorStop(0, `rgba(100, 160, 220, ${0.35 + splashIntensity * 0.25})`);
    surfaceGrad.addColorStop(0.3, `rgba(60, 120, 180, 0.55)`);
    surfaceGrad.addColorStop(1, `rgba(30, 70, 140, 0.75)`);

    ctx.fillStyle = surfaceGrad;
    ctx.beginPath();
    ctx.moveTo(0, CY);
    // Undulating wave top edge
    for (let px = 0; px <= width; px += 8) {
      const wave1 = Math.sin(px * 0.025 + t * 2.5) * (4 + splashIntensity * 12);
      const wave2 = Math.sin(px * 0.04 - t * 3.2) * (2 + splashIntensity * 6);
      const py = CY + wave1 + wave2;
      ctx.lineTo(px, py);
    }
    ctx.lineTo(width, height);
    ctx.lineTo(0, height);
    ctx.closePath();
    ctx.fill();

    // Specular reflective sheen on water surface
    const sheenGrad = ctx.createLinearGradient(0, CY - 8, 0, CY + 30);
    sheenGrad.addColorStop(0, `rgba(220, 240, 255, ${0.12 + splashIntensity * 0.25})`);
    sheenGrad.addColorStop(1, 'rgba(180, 210, 255, 0)');
    ctx.fillStyle = sheenGrad;
    ctx.beginPath();
    ctx.moveTo(0, CY);
    for (let px = 0; px <= width; px += 8) {
      const wave1 = Math.sin(px * 0.025 + t * 2.5) * (4 + splashIntensity * 12);
      const wave2 = Math.sin(px * 0.04 - t * 3.2) * (2 + splashIntensity * 6);
      ctx.lineTo(px, CY + wave1 + wave2);
    }
    ctx.lineTo(width, CY + 30);
    ctx.lineTo(0, CY + 30);
    ctx.closePath();
    ctx.fill();
  }, [CX, CY, width, height]);

  // ── Impact flash (bright pulse at the moment of splash) ──────────
  const drawImpactFlash = useCallback((ctx, state) => {
    if (state.time > 0.18) return; // only in the first frames
    const fade = 1 - state.time / 0.18;
    const r = 40 + (1 - fade) * 160;
    const grad = ctx.createRadialGradient(CX, CY, 0, CX, CY, r);
    grad.addColorStop(0, `rgba(255,255,255,${0.55 * fade})`);
    grad.addColorStop(0.4, `rgba(210,235,255,${0.3 * fade})`);
    grad.addColorStop(1, 'rgba(210,235,255,0)');
    ctx.beginPath();
    ctx.arc(CX, CY, r, 0, Math.PI * 2);
    ctx.fillStyle = grad;
    ctx.fill();
  }, [CX, CY]);

  // ── Main render loop ────────────────────────────────────────────
  const render = useCallback((dt) => {
    const canvas = canvasRef.current;
    const state = stateRef.current;
    if (!canvas || !state) return;
    const ctx = canvas.getContext('2d');

    state.time += dt;
    const t = state.time;

    ctx.clearRect(0, 0, width, height);

    // Compute splash intensity from alive droplets
    const aliveCount = state.droplets.filter(d => d.life > 0).length;
    const splashIntensity = Math.min(aliveCount / 80, 1);

    // 1. Water Surface
    drawWaterSurface(ctx, t, splashIntensity);

    // 2. Ripple rings
    for (const ripple of state.ripples) {
      ripple.elapsed = (ripple.elapsed || 0) + dt;
      if (ripple.elapsed >= ripple.delay) {
        const active = ripple.r < ripple.maxR && ripple.life > 0;
        if (active) {
          drawRipple(ctx, ripple, dt);
          ripple.r += ripple.speed * dt;
          ripple.life -= dt * 0.45;
        }
      }
    }

    // 3. Crown Tendrils
    for (const tendril of state.tendrils) {
      if (tendril.life > 0) {
        const alpha = Math.min(tendril.life, 1) * 0.85;
        drawTendril(ctx, tendril, alpha, t);
        tendril.length += dt * tendril.speed;
        if (tendril.length / tendril.maxLength > 1.5) {
          tendril.life -= dt * 1.8;
        }
      }
    }

    // 4. Droplets
    for (const drop of state.droplets) {
      if (drop.elapsed < (drop.delay || 0)) {
        drop.elapsed += dt;
        continue;
      }

      drop.elapsed += dt;
      drop.life -= dt / drop.maxLife;

      const lifeRatio = Math.max(drop.life, 0);
      if (lifeRatio <= 0) continue;

      // Physics
      drop.vy += 620 * dt; // gravity
      drop.vx *= (1 - 0.9 * dt); // air drag x
      drop.vy *= (1 - 0.15 * dt); // air drag y

      drop.x += drop.vx * dt;
      drop.y += drop.vy * dt;

      // Project 3D z to scale
      const zScale = 1 - drop.vz * 0.0003;
      const displayR = drop.r * zScale * (0.3 + lifeRatio * 0.7);

      // Floor bounce
      if (drop.y >= CY - displayR && drop.vy > 0) {
        if (drop.bounces < 2) {
          drop.vy *= -(0.18 + Math.random() * 0.12);
          drop.vx *= 0.6;
          drop.y = CY - displayR;
          drop.life -= 0.3;
          drop.bounces++;
        } else {
          drop.life = 0;
          continue;
        }
      }

      const alpha = lifeRatio * drop.baseAlpha;

      // Motion-blur streak trail for fast, large droplets — this is what
      // sells "high-speed photography" realism vs. flat floating circles.
      const speed = Math.hypot(drop.vx, drop.vy);
      if (displayR > 3 && speed > 250 && drop.bounces === 0) {
        const trailLen = Math.min(speed * 0.012, 26);
        const dirX = drop.vx / speed;
        const dirY = drop.vy / speed;
        const grad = ctx.createLinearGradient(
          drop.x - dirX * trailLen, drop.y - dirY * trailLen,
          drop.x, drop.y
        );
        grad.addColorStop(0, 'rgba(180, 220, 255, 0)');
        grad.addColorStop(1, `rgba(200, 230, 255, ${alpha * 0.35})`);
        ctx.beginPath();
        ctx.moveTo(drop.x - dirX * trailLen, drop.y - dirY * trailLen);
        ctx.lineTo(drop.x, drop.y);
        ctx.strokeStyle = grad;
        ctx.lineWidth = displayR * 0.9;
        ctx.lineCap = 'round';
        ctx.stroke();
      }

      drawDroplet(ctx, drop.x, drop.y, displayR, alpha, drop.shimmerPhase, t);
    }

    // 5. Impact flash
    drawImpactFlash(ctx, state);

    // 6. Idle loop: check if we need to restart
    if (continuous) {
      const anyAlive =
        state.droplets.some(d => d.life > 0) ||
        state.tendrils.some(d => d.life > 0) ||
        state.ripples.some(r => r.r < r.maxR && r.life > 0);

      if (!anyAlive) {
        state.idleTimer += dt;
        if (state.idleTimer > 1.2) {
          initState();
        }
      } else {
        state.idleTimer = 0;
      }
    }
  }, [width, height, CY, drawDroplet, drawTendril, drawRipple, drawWaterSurface, drawImpactFlash, continuous, initState]);

  // ── Animation driver ────────────────────────────────────────────
  useEffect(() => {
    initState();
    let last = performance.now();

    const loop = (now) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      render(dt);
      animRef.current = requestAnimationFrame(loop);
    };

    animRef.current = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(animRef.current);
  }, [initState, render, trigger]);

  return (
    <canvas
      ref={canvasRef}
      width={width}
      height={height}
      style={{ display: 'block', width: '100%', height: '100%' }}
    />
  );
}
