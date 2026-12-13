import { useEffect, useRef } from 'react';

const CURSOR_COLOR = '#16866B';
const CURSOR_RGB = '22, 134, 107';

// Cursor head dimensions (14px base diameter + hover/press states)
const BASE_RADIUS = 7; // 14px diameter
const HOVER_RADIUS = 9.5; // 19px diameter on clickable hover
const PRESS_RADIUS = 5.25; // contracted size on mouse press
const PRESS_HOVER_RADIUS = 7.25;
const RADIUS_DAMPING = 18; // frame-rate-independent radius ease (s^-1)

// 24-node exponentially damped fluid ribbon parameters (70% trail intensity)
const NODE_COUNT = 24;
const FOLLOW_DAMPING = 95; // s^-1 per-node exponential damping
const SUBSTEP_INTERVAL = 1 / 240; // ~4.16ms integration substeps for 60Hz–240Hz parity
const MAX_TRAIL_LENGTH = 198; // CSS pixels soft asymptotic cap
const HEAD_RIBBON_THICKNESS = 4.2; // thin continuous ribbon near 14px head (px)
const TIP_RIBBON_THICKNESS = 0.4; // smooth taper to fine tip (px)
const TRAIL_INTENSITY = 0.7; // 70% peak trail alpha emerging from cursor head

const INTERACTIVE_SELECTOR = [
  'a[href]',
  'button',
  '[role="button"]',
  '[role="link"]',
  'summary',
  'select',
  'label[for]',
  'input[type="button"]',
  'input[type="submit"]',
  'input[type="reset"]',
  'input[type="checkbox"]',
  'input[type="radio"]',
  'input[type="range"]',
  'input[type="file"]',
  '.work-bento-card',
  '.cursor-pointer',
  '[data-cursor="pointer"]',
].join(',');

const NATIVE_TEXT_OR_RESIZE_SELECTOR = [
  'input[type="text"]',
  'input[type="email"]',
  'input[type="search"]',
  'input[type="password"]',
  'input[type="url"]',
  'input[type="tel"]',
  'input[type="number"]',
  'textarea',
  '[contenteditable="true"]',
  '.resize',
  '.resize-x',
  '.resize-y',
  '[data-cursor="native"]',
].join(',');

function isInteractiveElement(target) {
  if (!target || typeof target.closest !== 'function') return false;
  const el = target.closest(INTERACTIVE_SELECTOR);
  if (!el) return false;
  if (el.hasAttribute('disabled') || el.getAttribute('aria-disabled') === 'true') {
    return false;
  }
  return true;
}

function shouldYieldToNativeCursor(target) {
  if (!target || typeof target.closest !== 'function') return false;
  if (target.closest(NATIVE_TEXT_OR_RESIZE_SELECTOR)) return true;

  const inlineCursor = target.style?.cursor;
  if (inlineCursor && inlineCursor.includes('resize')) return true;

  return false;
}

function lerp(a, b, t) {
  return a + (b - a) * t;
}

function createNodeChain(x, y) {
  const chain = new Array(NODE_COUNT);
  for (let i = 0; i < NODE_COUNT; i += 1) {
    chain[i] = { x, y };
  }
  return chain;
}

function catmullRomCentripetal(p0, p1, p2, p3, u) {
  const dist01 = Math.max(1e-3, Math.hypot(p1.x - p0.x, p1.y - p0.y));
  const dist12 = Math.max(1e-3, Math.hypot(p2.x - p1.x, p2.y - p1.y));
  const dist23 = Math.max(1e-3, Math.hypot(p3.x - p2.x, p3.y - p2.y));

  const t0 = 0;
  const t1 = t0 + Math.sqrt(dist01);
  const t2 = t1 + Math.sqrt(dist12);
  const t3 = t2 + Math.sqrt(dist23);
  const t = t1 + u * (t2 - t1);

  const a1x = ((t1 - t) / (t1 - t0)) * p0.x + ((t - t0) / (t1 - t0)) * p1.x;
  const a1y = ((t1 - t) / (t1 - t0)) * p0.y + ((t - t0) / (t1 - t0)) * p1.y;

  const a2x = ((t2 - t) / (t2 - t1)) * p1.x + ((t - t1) / (t2 - t1)) * p2.x;
  const a2y = ((t2 - t) / (t2 - t1)) * p1.y + ((t - t1) / (t2 - t1)) * p2.y;

  const a3x = ((t3 - t) / (t3 - t2)) * p2.x + ((t - t2) / (t3 - t2)) * p3.x;
  const a3y = ((t3 - t) / (t3 - t2)) * p2.y + ((t - t2) / (t3 - t2)) * p3.y;

  const b1x = ((t2 - t) / (t2 - t0)) * a1x + ((t - t0) / (t2 - t0)) * a2x;
  const b1y = ((t2 - t) / (t2 - t0)) * a1y + ((t - t0) / (t2 - t0)) * a2y;

  const b2x = ((t3 - t) / (t3 - t1)) * a2x + ((t - t1) / (t3 - t1)) * a3x;
  const b2y = ((t3 - t) / (t3 - t1)) * a2y + ((t - t1) / (t3 - t1)) * a3y;

  return {
    x: ((t2 - t) / (t2 - t1)) * b1x + ((t - t1) / (t2 - t1)) * b2x,
    y: ((t2 - t) / (t2 - t1)) * b1y + ((t - t1) / (t2 - t1)) * b2y,
  };
}

/**
 * Compress trail offsets smoothly via tanh so maximum trail length asymptotically
 * approaches MAX_TRAIL_LENGTH without abrupt truncation or popping.
 */
function buildCompressedControlPoints(nodes) {
  let rawLen = 0;
  for (let i = 1; i < nodes.length; i += 1) {
    rawLen += Math.hypot(nodes[i].x - nodes[i - 1].x, nodes[i].y - nodes[i - 1].y);
  }

  if (rawLen < 1.5) return { controlPts: [], totalLen: 0 };

  const targetLen = MAX_TRAIL_LENGTH * Math.tanh(rawLen / MAX_TRAIL_LENGTH);
  const scale = targetLen / rawLen;

  // Rebuild points from head -> tail, filtering out near-duplicate points
  const forward = [{ x: nodes[0].x, y: nodes[0].y }];
  let prevOutX = nodes[0].x;
  let prevOutY = nodes[0].y;
  let lastKeptX = nodes[0].x;
  let lastKeptY = nodes[0].y;

  for (let i = 1; i < nodes.length; i += 1) {
    const outX = prevOutX + (nodes[i].x - nodes[i - 1].x) * scale;
    const outY = prevOutY + (nodes[i].y - nodes[i - 1].y) * scale;
    prevOutX = outX;
    prevOutY = outY;

    const d = Math.hypot(outX - lastKeptX, outY - lastKeptY);
    if (d >= 0.75 || i === nodes.length - 1) {
      if (d >= 0.35) {
        forward.push({ x: outX, y: outY });
        lastKeptX = outX;
        lastKeptY = outY;
      }
    }
  }

  if (forward.length < 2) return { controlPts: [], totalLen: 0 };

  // Reverse so controlPts[0] = tail tip and controlPts[end] = cursor head
  forward.reverse();
  return { controlPts: forward, totalLen: targetLen };
}

function buildSplineSamples(controlPts) {
  const n = controlPts.length;
  if (n < 2) return [];

  const samples = [{ x: controlPts[0].x, y: controlPts[0].y }];

  for (let i = 0; i < n - 1; i += 1) {
    const p1 = controlPts[i];
    const p2 = controlPts[i + 1];
    const p0 =
      i > 0
        ? controlPts[i - 1]
        : { x: 2 * p1.x - p2.x, y: 2 * p1.y - p2.y };
    const p3 =
      i + 2 < n
        ? controlPts[i + 2]
        : { x: 2 * p2.x - p1.x, y: 2 * p2.y - p1.y };

    const segLen = Math.hypot(p2.x - p1.x, p2.y - p1.y);
    const steps = Math.max(3, Math.min(8, Math.ceil(segLen / 3)));

    for (let s = 1; s <= steps; s += 1) {
      samples.push(catmullRomCentripetal(p0, p1, p2, p3, s / steps));
    }
  }

  return samples;
}

export default function CustomCursor() {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (typeof window === 'undefined' || typeof document === 'undefined') return undefined;

    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const rootEl = document.documentElement;
    if (rootEl.dataset.customCursorMounted === 'true') return undefined;

    const pointerQuery = window.matchMedia('(hover: hover) and (pointer: fine)');
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

    let ctx = null;
    try {
      ctx = canvas.getContext('2d', { alpha: true });
    } catch {
      ctx = null;
    }

    if (!ctx) return undefined;

    const state = {
      enabled: false,
      visible: false,
      yieldingNative: false,
      hovering: false,
      pressed: false,
      headX: -100,
      headY: -100,
      simHeadX: -100,
      simHeadY: -100,
      nodes: createNodeChain(-100, -100),
      currentRadius: BASE_RADIUS,
      targetRadius: BASE_RADIUS,
      lastFrameTime: 0,
      rafId: null,
      width: window.innerWidth,
      height: window.innerHeight,
      dpr: Math.min(window.devicePixelRatio || 1, 2),
    };

    const syncCanvasSize = () => {
      state.width = window.innerWidth;
      state.height = window.innerHeight;
      state.dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.max(1, Math.floor(state.width * state.dpr));
      canvas.height = Math.max(1, Math.floor(state.height * state.dpr));
      ctx.setTransform(state.dpr, 0, 0, state.dpr, 0, 0);
    };

    const clearCanvas = () => {
      ctx.clearRect(0, 0, state.width, state.height);
    };

    const stopLoop = () => {
      if (state.rafId !== null) {
        cancelAnimationFrame(state.rafId);
        state.rafId = null;
      }
      state.lastFrameTime = 0;
    };

    const snapNodesToHead = (x, y) => {
      state.headX = x;
      state.headY = y;
      state.simHeadX = x;
      state.simHeadY = y;
      for (let i = 0; i < NODE_COUNT; i += 1) {
        state.nodes[i].x = x;
        state.nodes[i].y = y;
      }
    };

    const updateTargetRadius = () => {
      if (state.pressed) {
        state.targetRadius = state.hovering ? PRESS_HOVER_RADIUS : PRESS_RADIUS;
      } else {
        state.targetRadius = state.hovering ? HOVER_RADIUS : BASE_RADIUS;
      }
    };

    const drawRibbon = (controlPts, totalLen) => {
      const samples = buildSplineSamples(controlPts);
      if (samples.length < 2) return;

      const count = samples.length;
      const headHalfW = HEAD_RIBBON_THICKNESS * 0.5;
      const tipHalfW = TIP_RIBBON_THICKNESS * 0.5;

      const leftSide = new Array(count);
      const rightSide = new Array(count);

      const tailPt = samples[0];
      const headPt = samples[count - 1];
      let maxDistFromHead = 0;

      for (let i = 0; i < count; i += 1) {
        const pt = samples[i];
        const prev = samples[Math.max(0, i - 1)];
        const next = samples[Math.min(count - 1, i + 1)];

        const tx = next.x - prev.x;
        const ty = next.y - prev.y;
        const tLen = Math.hypot(tx, ty) || 1;
        const nx = -ty / tLen;
        const ny = tx / tLen;

        const progress = i / (count - 1);
        const halfW = tipHalfW + (headHalfW - tipHalfW) * Math.pow(progress, 0.9);

        leftSide[i] = { x: pt.x + nx * halfW, y: pt.y + ny * halfW };
        rightSide[i] = { x: pt.x - nx * halfW, y: pt.y - ny * halfW };

        const dHead = Math.hypot(pt.x - headPt.x, pt.y - headPt.y);
        if (dHead > maxDistFromHead) maxDistFromHead = dHead;
      }

      // Smooth presence fade during final contraction below 14px to avoid flicker
      const lengthFade = Math.min(1, Math.max(0, (totalLen - 1.5) / 14));
      const peakAlpha = TRAIL_INTENSITY * lengthFade;
      const chordDist = Math.hypot(headPt.x - tailPt.x, headPt.y - tailPt.y);

      let fillStyle;
      if (chordDist >= totalLen * 0.52 && chordDist > 4) {
        const grad = ctx.createLinearGradient(tailPt.x, tailPt.y, headPt.x, headPt.y);
        grad.addColorStop(0, `rgba(${CURSOR_RGB}, 0)`);
        grad.addColorStop(0.35, `rgba(${CURSOR_RGB}, ${(peakAlpha * 0.42).toFixed(3)})`);
        grad.addColorStop(1, `rgba(${CURSOR_RGB}, ${peakAlpha.toFixed(3)})`);
        fillStyle = grad;
      } else {
        const grad = ctx.createRadialGradient(
          headPt.x,
          headPt.y,
          1,
          headPt.x,
          headPt.y,
          Math.max(8, maxDistFromHead)
        );
        grad.addColorStop(0, `rgba(${CURSOR_RGB}, ${peakAlpha.toFixed(3)})`);
        grad.addColorStop(0.55, `rgba(${CURSOR_RGB}, ${(peakAlpha * 0.45).toFixed(3)})`);
        grad.addColorStop(1, `rgba(${CURSOR_RGB}, 0)`);
        fillStyle = grad;
      }

      ctx.beginPath();
      ctx.moveTo(leftSide[0].x, leftSide[0].y);
      for (let i = 1; i < count; i += 1) {
        ctx.lineTo(leftSide[i].x, leftSide[i].y);
      }
      for (let i = count - 1; i >= 0; i -= 1) {
        ctx.lineTo(rightSide[i].x, rightSide[i].y);
      }
      ctx.closePath();
      ctx.fillStyle = fillStyle;
      ctx.fill();
    };

    const drawCursorHead = (x, y, radius) => {
      ctx.beginPath();
      ctx.arc(x, y, radius, 0, Math.PI * 2);
      ctx.fillStyle = CURSOR_COLOR;
      ctx.fill();
    };

    const stepPhysics = (dt) => {
      const subSteps = Math.max(1, Math.min(12, Math.ceil(dt / SUBSTEP_INTERVAL)));
      const subDt = dt / subSteps;
      const dampFactor = 1 - Math.exp(-FOLLOW_DAMPING * subDt);
      const startHeadX = state.simHeadX;
      const startHeadY = state.simHeadY;

      for (let s = 1; s <= subSteps; s += 1) {
        const t = s / subSteps;
        state.nodes[0].x = lerp(startHeadX, state.headX, t);
        state.nodes[0].y = lerp(startHeadY, state.headY, t);

        for (let i = 1; i < NODE_COUNT; i += 1) {
          const prev = state.nodes[i - 1];
          const curr = state.nodes[i];
          curr.x += (prev.x - curr.x) * dampFactor;
          curr.y += (prev.y - curr.y) * dampFactor;
        }
      }

      state.simHeadX = state.headX;
      state.simHeadY = state.headY;

      const radiusFactor = 1 - Math.exp(-RADIUS_DAMPING * dt);
      state.currentRadius += (state.targetRadius - state.currentRadius) * radiusFactor;
    };

    const tick = (now) => {
      state.rafId = null;

      if (!state.enabled || !state.visible || state.yieldingNative || document.hidden) {
        state.lastFrameTime = 0;
        clearCanvas();
        return;
      }

      const dt = state.lastFrameTime
        ? Math.min(0.05, Math.max(0.001, (now - state.lastFrameTime) / 1000))
        : 1 / 60;
      state.lastFrameTime = now;

      stepPhysics(dt);

      const { controlPts, totalLen } = buildCompressedControlPoints(state.nodes);

      clearCanvas();
      if (controlPts.length >= 2 && totalLen >= 1.5) {
        drawRibbon(controlPts, totalLen);
      }
      // Render head strictly at actual latest pointer coordinates
      drawCursorHead(state.headX, state.headY, state.currentRadius);

      let maxNodeDist = 0;
      for (let i = 1; i < NODE_COUNT; i += 1) {
        const d = Math.hypot(
          state.nodes[i].x - state.headX,
          state.nodes[i].y - state.headY
        );
        if (d > maxNodeDist) maxNodeDist = d;
      }

      const radiusSettled = Math.abs(state.targetRadius - state.currentRadius) < 0.025;
      const trailSettled = maxNodeDist < 0.15;

      if (!radiusSettled || !trailSettled) {
        state.rafId = requestAnimationFrame(tick);
      } else {
        snapNodesToHead(state.headX, state.headY);
        state.currentRadius = state.targetRadius;
        state.lastFrameTime = 0;
        clearCanvas();
        drawCursorHead(state.headX, state.headY, state.currentRadius);
      }
    };

    const startLoop = () => {
      if (!state.enabled || document.hidden || state.rafId !== null) return;
      state.rafId = requestAnimationFrame(tick);
    };

    const evaluateHoverTarget = (target) => {
      const nextYield = shouldYieldToNativeCursor(target);
      const nextHover = !nextYield && isInteractiveElement(target);

      if (nextYield !== state.yieldingNative) {
        state.yieldingNative = nextYield;
        if (nextYield) clearCanvas();
      }

      if (nextHover !== state.hovering) {
        state.hovering = nextHover;
        updateTargetRadius();
      }
    };

    const handlePointerMove = (e) => {
      if (!state.enabled) return;
      if (e.pointerType && e.pointerType !== 'mouse' && e.pointerType !== 'pen') {
        state.visible = false;
        stopLoop();
        clearCanvas();
        return;
      }

      const x = e.clientX;
      const y = e.clientY;

      if (!state.visible) {
        snapNodesToHead(x, y);
        state.visible = true;
      } else {
        state.headX = x;
        state.headY = y;
      }

      evaluateHoverTarget(e.target);
      startLoop();
    };

    const handlePointerDown = (e) => {
      if (!state.enabled) return;
      if (e.pointerType && e.pointerType !== 'mouse' && e.pointerType !== 'pen') return;

      state.pressed = true;
      if (!state.visible) {
        snapNodesToHead(e.clientX, e.clientY);
        state.visible = true;
      } else {
        state.headX = e.clientX;
        state.headY = e.clientY;
      }

      evaluateHoverTarget(e.target);
      updateTargetRadius();
      startLoop();
    };

    const handlePointerUp = () => {
      if (!state.enabled || !state.pressed) return;
      state.pressed = false;
      updateTargetRadius();
      startLoop();
    };

    const handleMouseLeaveViewport = (e) => {
      if (!e || e.type === 'mouseleave' || (!e.relatedTarget && !e.toElement)) {
        state.visible = false;
        state.pressed = false;
        stopLoop();
        clearCanvas();
      }
    };

    const handleWindowBlur = () => {
      state.visible = false;
      state.pressed = false;
      stopLoop();
      clearCanvas();
    };

    const handleVisibilityChange = () => {
      if (document.hidden) {
        stopLoop();
        clearCanvas();
      } else if (state.visible && !state.yieldingNative) {
        startLoop();
      }
    };

    const handleScroll = () => {
      if (!state.enabled || !state.visible) return;
      const el = document.elementFromPoint(state.headX, state.headY);
      if (el) {
        const prevHover = state.hovering;
        const prevYield = state.yieldingNative;
        evaluateHoverTarget(el);
        if (state.hovering !== prevHover || state.yieldingNative !== prevYield) {
          startLoop();
        }
      }
    };

    const activateCursor = () => {
      if (state.enabled) return;
      syncCanvasSize();
      state.enabled = true;
      rootEl.dataset.customCursorMounted = 'true';
      rootEl.classList.add('custom-cursor-active');

      window.addEventListener('resize', syncCanvasSize, { passive: true });
      window.addEventListener('pointermove', handlePointerMove, { passive: true });
      window.addEventListener('pointerdown', handlePointerDown, { passive: true });
      window.addEventListener('pointerup', handlePointerUp, { passive: true });
      window.addEventListener('pointercancel', handlePointerUp, { passive: true });
      window.addEventListener('blur', handleWindowBlur);
      window.addEventListener('scroll', handleScroll, { passive: true });
      document.addEventListener('mouseout', handleMouseLeaveViewport);
      document.documentElement.addEventListener('mouseleave', handleMouseLeaveViewport);
      document.addEventListener('visibilitychange', handleVisibilityChange);
    };

    const deactivateCursor = () => {
      if (!state.enabled) return;
      state.enabled = false;
      state.visible = false;
      state.pressed = false;
      stopLoop();
      clearCanvas();

      rootEl.classList.remove('custom-cursor-active');
      delete rootEl.dataset.customCursorMounted;

      window.removeEventListener('resize', syncCanvasSize);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('pointerup', handlePointerUp);
      window.removeEventListener('pointercancel', handlePointerUp);
      window.removeEventListener('blur', handleWindowBlur);
      window.removeEventListener('scroll', handleScroll);
      document.removeEventListener('mouseout', handleMouseLeaveViewport);
      document.documentElement.removeEventListener('mouseleave', handleMouseLeaveViewport);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };

    const syncAvailability = () => {
      const supported = pointerQuery.matches && !motionQuery.matches;
      if (supported) {
        activateCursor();
      } else {
        deactivateCursor();
      }
    };

    syncAvailability();
    pointerQuery.addEventListener('change', syncAvailability);
    motionQuery.addEventListener('change', syncAvailability);

    return () => {
      pointerQuery.removeEventListener('change', syncAvailability);
      motionQuery.removeEventListener('change', syncAvailability);
      deactivateCursor();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 w-full h-full pointer-events-none z-[9999]"
    />
  );
}
