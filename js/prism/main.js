/**
 * Prism + light engine orchestrator for skomina.si.
 *
 * Ported from vercel-labs/vgpu (MIT License, Copyright (c) Vercel, Inc.),
 * apps/docs/app/[lang]/(home)/components/prism-background. See LICENSE-vgpu.
 *
 * Pipeline per frame: pointer easing -> lamp + 72-wavelength trace (2D) ->
 * light canvas (#fx) -> WebGL2 glass (#gl) compositing the projected rays. The static image stays
 * visible until a complete WebGL frame has been rendered.
 */

import { buildLayout } from './layout.js';
import { buildCamera, makePlaneProjector } from './camera.js';
import { createInteraction } from './interaction.js';
import { measurePlacement } from './placement.js?v=20261214b';
import { lampForIncidence, traceSpectrum } from './optics.js';
import { createLightRenderer } from './light.js';
import { createGlass } from './glass.js?v=20261214d';

const stage = document.querySelector('.art');
const toggle = document.getElementById('motion-toggle');

function start() {
  const fx = stage.querySelector('#fx');
  const glass = createGlass(stage.querySelector('#gl'), fx, onContextChange);
  if (!glass) return;
  const light = createLightRenderer(fx);
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  let playing = !reduce.matches;
  const interaction = createInteraction({ reduceMotion: () => !playing });
  let layout;
  let visible = false;
  let frameId = 0;
  let last = 0;
  let time = 0;
  let state = interaction.step(0, time, false);

  function schedule() {
    if (!frameId && layout && visible && !document.hidden && !glass.lost) {
      frameId = requestAnimationFrame(frame);
    }
  }

  function onContextChange() {
    if (glass.lost) stage.classList.remove('ready');
    else schedule();
  }

  function frame(now) {
    frameId = 0;
    if (!visible || document.hidden || glass.lost) return;
    if (playing && now - last < 1000 / 30 - 1) {
      schedule();
      return;
    }
    const dt = playing ? Math.min((now - last) / 1000, 0.08) : 0;
    last = now;
    time += dt;
    if (playing) state = interaction.step(dt, time, false);
    const camera = buildCamera(layout, ...state.orbit, 0.30, 0.09);
    const lamp = lampForIncidence(layout, 0.5 + (state.aim[0] - 0.5) * 0.09, 0.44 + (state.aim[1] - 0.5) * 0.5);
    const trace = traceSpectrum(layout, lamp);
    light.draw({ layout, lamp, trace, project: makePlaneProjector(camera, layout), time, dt });
    const ready = glass.render({ layout, camera });
    stage.classList.toggle('ready', ready);
    if (playing && ready) schedule();
  }

  function resize() {
    const next = measurePlacement({ stage });
    if (!next.W || !next.H) return;
    layout = buildLayout({ ...next, devicePixelRatio: Math.min(devicePixelRatio, 1200 / next.W), maxFxDpr: 1 });
    light.resize(layout);
    schedule();
  }

  function setPlaying(enabled) {
    playing = enabled;
    toggle.setAttribute('aria-pressed', String(enabled));
    if (playing) schedule();
    else {
      cancelAnimationFrame(frameId);
      frameId = 0;
      if (!stage.classList.contains('ready')) schedule();
    }
  }
  setPlaying(playing);
  toggle.addEventListener('click', () => setPlaying(!playing));
  reduce.addEventListener('change', () => setPlaying(!reduce.matches));
  new ResizeObserver(resize).observe(stage);
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    schedule();
  }).observe(stage);
  document.addEventListener('visibilitychange', schedule);
  stage.addEventListener('pointermove', (event) => {
    if (!playing || !event.isPrimary) return;
    const rect = stage.getBoundingClientRect();
    interaction.pointer((event.clientX - rect.left) / rect.width, (event.clientY - rect.top) / rect.height, time);
  });
  stage.addEventListener('pointerleave', () => interaction.leave());
}

if (stage && toggle) {
  try {
    start();
  } catch (error) {
    stage.dataset.prismError = error.message;
  }
}
