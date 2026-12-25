#!/usr/bin/env node
/**
 * contrast.mjs — dependency-free WCAG contrast ratio checker for any hex pair.
 *
 * Usage:
 *   node scripts/contrast.mjs --fg "#111827" --bg "#ffffff" [--min 4.5]
 */

import { realpathSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

export function parseHex(raw) {
  const clean = raw.trim().replace(/^#/, '');
  const hex = clean.length === 3 ? clean.split('').map((c) => c + c).join('') : clean;
  if (!/^[0-9a-f]{6}$/i.test(hex)) throw new Error(`Invalid hex color: ${raw}`);
  return [
    parseInt(hex.slice(0, 2), 16),
    parseInt(hex.slice(2, 4), 16),
    parseInt(hex.slice(4, 6), 16),
  ];
}

function linearize(channel) {
  const c = channel / 255;
  return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
}

export function luminance(rgb) {
  const [r, g, b] = rgb.map(linearize);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

export function contrastRatio(fgHex, bgHex) {
  const l1 = luminance(parseHex(fgHex));
  const l2 = luminance(parseHex(bgHex));
  const [light, dark] = l1 >= l2 ? [l1, l2] : [l2, l1];
  return (light + 0.05) / (dark + 0.05);
}

function argVal(args, flag) {
  const i = args.indexOf(flag);
  if (i !== -1 && i + 1 < args.length) return args[i + 1];
  const eq = args.find((a) => a.startsWith(`${flag}=`));
  return eq ? eq.slice(flag.length + 1) : null;
}

function isDirectRun() {
  if (!process.argv[1]) return false;
  try {
    return realpathSync(process.argv[1]) === realpathSync(fileURLToPath(import.meta.url));
  } catch {
    return false;
  }
}

if (isDirectRun()) {
  const args = process.argv.slice(2);
  const fg = argVal(args, '--fg');
  const bg = argVal(args, '--bg');
  const min = Number(argVal(args, '--min') ?? 4.5);
  if (!fg || !bg || !Number.isFinite(min) || min <= 0) {
    console.log('Usage: node scripts/contrast.mjs --fg "#111827" --bg "#ffffff" [--min 4.5]');
    process.exit(1);
  }
  const ratio = contrastRatio(fg, bg);
  const ok = ratio >= min;
  console.log(`${ok ? 'OK  ' : 'FAIL'} ${ratio.toFixed(2)}:1  ${fg} on ${bg} (min ${min}:1)`);
  if (!ok) process.exitCode = 1;
}
