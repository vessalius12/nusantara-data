// Canvas chart helpers for Nusantara Data. No library: plain 2D canvas,
// device-pixel-ratio aware, with values drawn on the chart so a screenshot
// stays readable. All charts are deterministic given the same data.
const PALETTE = ['#1f2a5c', '#e4572e', '#d9a441', '#0f766e', '#7c4a8a', '#2e7d32', '#b3261e', '#5b7fa6'];

// Label of a datum: callers use `label`, `year`, or `name`.
const lab = (d) => d.label ?? d.year ?? d.name ?? '';

function setup(canvas) {
  const dpr = window.devicePixelRatio || 1;
  const w = canvas.clientWidth;
  const h = canvas.clientHeight;
  canvas.width = Math.round(w * dpr);
  canvas.height = Math.round(h * dpr);
  const ctx = canvas.getContext('2d');
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, w, h);
  ctx.font = '12px -apple-system, "Segoe UI", Roboto, Arial, sans-serif';
  return { ctx, w, h };
}

function niceMax(values) {
  const m = Math.max(...values.map(Math.abs), 1);
  const pow = Math.pow(10, Math.floor(Math.log10(m)));
  const n = m / pow;
  const step = n <= 1 ? 1 : n <= 2 ? 2 : n <= 5 ? 5 : 10;
  return step * pow;
}

// Vertical bars. data: [{label, value}], valueFmt: (v) => string.
export function barChart(canvas, data, opts = {}) {
  const { ctx, w, h } = setup(canvas);
  const fmt = opts.format || ((v) => String(v));
  const padL = 44, padR = 10, padT = 22, padB = 26;
  const min = opts.min !== undefined ? opts.min : Math.min(0, ...data.map((d) => d.value));
  const max = opts.max !== undefined ? opts.max : niceMax(data.map((d) => d.value));
  const plotW = w - padL - padR;
  const plotH = h - padT - padB;
  const zeroY = padT + plotH * (1 - (0 - min) / (max - min));
  // gridlines
  ctx.strokeStyle = '#e3dcc9'; ctx.fillStyle = '#5b5f6e'; ctx.lineWidth = 1;
  ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
  const ticks = 4;
  for (let i = 0; i <= ticks; i++) {
    const v = min + ((max - min) * i) / ticks;
    const y = padT + plotH * (1 - (v - min) / (max - min));
    ctx.beginPath(); ctx.moveTo(padL, y); ctx.lineTo(w - padR, y); ctx.stroke();
    ctx.fillText(fmt(v), padL - 6, y);
  }
  const slot = plotW / data.length;
  const bw = Math.min(46, slot * 0.62);
  data.forEach((d, i) => {
    const x = padL + slot * i + (slot - bw) / 2;
    const y = padT + plotH * (1 - (d.value - min) / (max - min));
    const barH = zeroY - y;
    ctx.fillStyle = d.color || PALETTE[i % PALETTE.length];
    ctx.fillRect(x, Math.min(y, zeroY), bw, Math.abs(barH));
    ctx.fillStyle = '#23252d'; ctx.textAlign = 'center'; ctx.textBaseline = 'bottom';
    ctx.font = 'bold 12px -apple-system, "Segoe UI", Roboto, Arial, sans-serif';
    ctx.fillText(fmt(d.value), x + bw / 2, (barH >= 0 ? y : zeroY) - 4);
    ctx.font = '12px -apple-system, "Segoe UI", Roboto, Arial, sans-serif';
    ctx.fillStyle = '#5b5f6e'; ctx.textBaseline = 'top';
    ctx.fillText(lab(d), x + bw / 2, h - padB + 6);
  });
  // baseline
  ctx.strokeStyle = '#b9b29a'; ctx.beginPath(); ctx.moveTo(padL, zeroY); ctx.lineTo(w - padR, zeroY); ctx.stroke();
}

// Line chart. data: [{label, value}]. Values drawn at each point.
export function lineChart(canvas, data, opts = {}) {
  const { ctx, w, h } = setup(canvas);
  const fmt = opts.format || ((v) => String(v));
  const padL = 48, padR = 16, padT = 24, padB = 26;
  const values = data.map((d) => d.value);
  const min = opts.min !== undefined ? opts.min : Math.min(...values);
  const max = opts.max !== undefined ? opts.max : niceMax(values);
  const lo = min - (max - min) * 0.08;
  const hi = max + (max - min) * 0.12;
  const plotW = w - padL - padR;
  const plotH = h - padT - padB;
  const X = (i) => padL + (plotW * i) / (data.length - 1);
  const Y = (v) => padT + plotH * (1 - (v - lo) / (hi - lo));
  ctx.strokeStyle = '#e3dcc9'; ctx.fillStyle = '#5b5f6e'; ctx.lineWidth = 1;
  ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
  for (let i = 0; i <= 4; i++) {
    const v = lo + ((hi - lo) * i) / 4;
    ctx.beginPath(); ctx.moveTo(padL, Y(v)); ctx.lineTo(w - padR, Y(v)); ctx.stroke();
    ctx.fillText(fmt(v), padL - 6, Y(v));
  }
  ctx.strokeStyle = opts.color || '#e4572e'; ctx.lineWidth = 2.5; ctx.lineJoin = 'round';
  ctx.beginPath();
  data.forEach((d, i) => { if (i === 0) ctx.moveTo(X(i), Y(d.value)); else ctx.lineTo(X(i), Y(d.value)); });
  ctx.stroke();
  // area tint
  ctx.lineTo(X(data.length - 1), padT + plotH); ctx.lineTo(X(0), padT + plotH); ctx.closePath();
  ctx.fillStyle = (opts.color || '#e4572e') + '22'; ctx.fill();
  data.forEach((d, i) => {
    ctx.fillStyle = opts.color || '#e4572e';
    ctx.beginPath(); ctx.arc(X(i), Y(d.value), 4, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#23252d'; ctx.textBaseline = 'bottom';
    ctx.font = 'bold 12px -apple-system, "Segoe UI", Roboto, Arial, sans-serif';
    // Keep the first/last value labels inside the plot so they never
    // collide with the y-axis tick labels.
    if (i === 0) { ctx.textAlign = 'left'; ctx.fillText(fmt(d.value), X(i) + 8, Y(d.value) - 8); }
    else if (i === data.length - 1) { ctx.textAlign = 'right'; ctx.fillText(fmt(d.value), X(i) - 8, Y(d.value) - 8); }
    else { ctx.textAlign = 'center'; ctx.fillText(fmt(d.value), X(i), Y(d.value) - 8); }
    ctx.font = '12px -apple-system, "Segoe UI", Roboto, Arial, sans-serif';
    ctx.fillStyle = '#5b5f6e'; ctx.textBaseline = 'top'; ctx.textAlign = 'center';
    ctx.fillText(lab(d), X(i), h - padB + 6);
  });
}

// Horizontal bars. data: [{label, value}], sorted desc by caller if wanted.
export function hbarChart(canvas, data, opts = {}) {
  const { ctx, w, h } = setup(canvas);
  const fmt = opts.format || ((v) => String(v));
  const padL = opts.labelWidth || 132, padR = 52, padT = 8, padB = 8;
  const max = opts.max !== undefined ? opts.max : niceMax(data.map((d) => d.value));
  const plotW = w - padL - padR;
  const plotH = h - padT - padB;
  const slot = plotH / data.length;
  const bh = Math.min(22, slot * 0.6);
  data.forEach((d, i) => {
    const y = padT + slot * i + (slot - bh) / 2;
    ctx.fillStyle = '#5b5f6e'; ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
    ctx.fillText(lab(d), padL - 8, y + bh / 2);
    ctx.fillStyle = d.color || PALETTE[i % PALETTE.length];
    ctx.fillRect(padL, y, Math.max(1, (plotW * d.value) / max), bh);
    ctx.fillStyle = '#23252d'; ctx.textAlign = 'left';
    ctx.font = 'bold 12px -apple-system, "Segoe UI", Roboto, Arial, sans-serif';
    ctx.fillText(fmt(d.value), padL + (plotW * d.value) / max + 6, y + bh / 2);
    ctx.font = '12px -apple-system, "Segoe UI", Roboto, Arial, sans-serif';
  });
}

// Donut. data: [{label, value, color}]. Center label drawn in the hole.
export function donutChart(canvas, data, centerLabel) {
  const { ctx, w, h } = setup(canvas);
  const total = data.reduce((s, d) => s + d.value, 0);
  const cx = w / 2, cy = h / 2;
  const r = Math.min(w, h) / 2 - 14;
  const inner = r * 0.62;
  let a = -Math.PI / 2;
  data.forEach((d) => {
    const sweep = (d.value / total) * Math.PI * 2;
    ctx.beginPath(); ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, r, a, a + sweep); ctx.closePath();
    ctx.fillStyle = d.color || PALETTE[0]; ctx.fill();
    a += sweep;
  });
  ctx.beginPath(); ctx.arc(cx, cy, inner, 0, Math.PI * 2);
  ctx.fillStyle = '#fffdf7'; ctx.fill();
  if (centerLabel) {
    ctx.fillStyle = '#1f2a5c'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.font = 'bold 15px -apple-system, "Segoe UI", Roboto, Arial, sans-serif';
    const lines = centerLabel.split('\n');
    lines.forEach((line, i) => ctx.fillText(line, cx, cy + (i - (lines.length - 1) / 2) * 19));
  }
}

export { PALETTE };
