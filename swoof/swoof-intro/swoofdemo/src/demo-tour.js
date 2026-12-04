// Guided walkthrough of the editor for the static demo: a spotlight on each area with a short explanation.
// It carries its own styles and positions itself inline, so a cached stylesheet can never drop it into the
// page layout (the body is a CSS grid).
(() => {
  const steps = [
    {
      target: '.stage-mat',
      title: 'The stage',
      text: 'This is what your movie shows. Click an object to select it, then drag it to move it. Scroll over the artboard to zoom and middle-drag to pan.',
    },
    {
      target: '.tool-rail',
      title: 'Tools',
      text: 'Select (V), Resize (S) and Rotate (R), then the pen, text, paint tools and shapes. Pick a tool and drag on the stage to draw.',
    },
    {
      target: '.stage-toolbar',
      title: 'Scenes and view',
      text: 'Click the scene name to switch scenes or add one. Each scene has its own timeline and can have a transition into it. Zoom and the grid are on the right.',
    },
    {
      target: '.timeline-panel',
      title: 'Timeline',
      text: 'One row per layer, frames from left to right. Keyframes store poses and Studio tweens between them. Drag the playhead to scrub, and use + to add a layer.',
    },
    {
      target: '#frame-edit',
      title: 'Keyframes and frame actions',
      text: 'Add blank keyframes to hide things, remove keys, or attach frame actions such as stop, play and go to. The example games are built from these and buttons, and play in any browser: no SWF plugin required.',
    },
    {
      target: '.transport',
      title: 'Playback',
      text: 'Play and stop, or step one frame at a time. Space plays; comma and period step backward and forward.',
    },
    {
      target: '#workspace-dock',
      reveal: '#toggle-dock',
      title: 'Properties and Library',
      text: 'Edit the selection: transform, colours, gradients, effects, text, tweens, masks and button actions. With nothing selected you get the scene and stage settings. Library holds symbols, images and sounds.',
    },
    {
      target: '.history-actions',
      title: 'Undo and redo',
      text: 'Every change can be undone with Ctrl/Cmd+Z and redone with Ctrl/Cmd+Shift+Z, so experiment freely.',
    },
    {
      target: '#preview-button',
      title: 'Preview',
      text: 'Run the movie interactively: buttons, keys and sounds work as they would for a viewer. Press Escape to return to editing.',
    },
    {
      target: '#browse-examples',
      title: 'Examples',
      text: 'Open an example to see how it is made. The games keep their logic on a locked "Logic: buttons & keys" layer. Edits stay in this tab: the demo has no saving.',
      finish: 'Open examples',
    },
  ];

  const css = `
.swoof-tour { position: fixed; inset: 0; z-index: 2147483000; font: 14px/1.55 system-ui, -apple-system, "Segoe UI", sans-serif; }
.swoof-tour * { box-sizing: border-box; }
.swoof-tour-shield { position: absolute; inset: 0; }
.swoof-tour-spot { position: fixed; border-radius: 10px; pointer-events: none;
  box-shadow: 0 0 0 3px #8b6cff, 0 0 0 7px rgb(139 108 255 / .28), 0 0 0 9999px rgb(8 10 20 / .42);
  transition: left .3s ease, top .3s ease, width .3s ease, height .3s ease; animation: swoof-tour-pulse 1.8s ease-in-out infinite; }
@keyframes swoof-tour-pulse { 50% { box-shadow: 0 0 0 3px #8b6cff, 0 0 0 11px rgb(139 108 255 / .12), 0 0 0 9999px rgb(8 10 20 / .42); } }
.swoof-tour-card { position: fixed; width: min(340px, calc(100vw - 24px)); padding: 16px 18px 14px; border-radius: 14px;
  background: #1f1d2b; color: #f1eefc; border: 1px solid #4a3f7a;
  box-shadow: 0 20px 50px rgb(0 0 0 / .45), 0 0 0 1px rgb(255 255 255 / .04) inset; transition: left .3s ease, top .3s ease; }
.swoof-tour-arrow { position: absolute; width: 14px; height: 14px; background: #1f1d2b; border: 1px solid #4a3f7a; transform: rotate(45deg); }
.swoof-tour-card[data-side=below] .swoof-tour-arrow { top: -8px; border-right: 0; border-bottom: 0; }
.swoof-tour-card[data-side=above] .swoof-tour-arrow { bottom: -8px; border-left: 0; border-top: 0; }
.swoof-tour-card[data-side=right] .swoof-tour-arrow { left: -8px; border-top: 0; border-right: 0; }
.swoof-tour-card[data-side=left] .swoof-tour-arrow { right: -8px; border-bottom: 0; border-left: 0; }
.swoof-tour-card[data-side=center] .swoof-tour-arrow { display: none; }
.swoof-tour-head { display: flex; align-items: center; justify-content: space-between; margin-bottom: 8px; }
.swoof-tour-step { padding: 2px 9px; border-radius: 999px; background: #3c3457; color: #d9cfff; font-size: 11.5px; font-weight: 700; letter-spacing: .03em; }
.swoof-tour-skip { border: 0; padding: 2px 4px; background: none; color: #a9a3c4; font: inherit; font-size: 12.5px; cursor: pointer; }
.swoof-tour-skip:hover { color: #fff; text-decoration: underline; }
.swoof-tour-card h2 { margin: 0 0 6px; font-size: 18px; font-weight: 750; color: #fff; letter-spacing: -.01em; }
.swoof-tour-card p { margin: 0 0 14px; color: #d4d0e4; }
.swoof-tour-bar { height: 4px; border-radius: 2px; background: #35304a; margin-bottom: 14px; overflow: hidden; }
.swoof-tour-bar i { display: block; height: 100%; background: linear-gradient(90deg, #8b6cff, #c7a8ff); transition: width .3s ease; }
.swoof-tour-actions { display: flex; justify-content: flex-end; gap: 8px; }
.swoof-tour-actions button { padding: 7px 16px; border-radius: 8px; font: inherit; font-weight: 650; cursor: pointer;
  border: 1px solid #514a6e; background: transparent; color: #f1eefc; }
.swoof-tour-actions button:hover:not(:disabled) { background: #2c2840; }
.swoof-tour-actions button:disabled { opacity: .35; cursor: default; }
.swoof-tour-actions .swoof-tour-next { border-color: #7a5cf0; background: #6b4fd8; color: #fff; }
.swoof-tour-actions .swoof-tour-next:hover { background: #7a5cf0; }
.swoof-tour button:focus-visible { outline: 2px solid #c7a8ff; outline-offset: 2px; }
@media (prefers-reduced-motion: reduce) { .swoof-tour-spot, .swoof-tour-card, .swoof-tour-bar i { transition: none; animation: none; } }`;

  let index = 0, root = null, spot = null, card = null, arrow = null, revealed = null;
  const $ = selector => root.querySelector(selector);
  const visible = el => el && el.getClientRects().length > 0 && el.getBoundingClientRect().width > 0;
  const available = step => visible(document.querySelector(step.target)) || (step.reveal && visible(document.querySelector(step.reveal)));

  function build() {
    if (!document.getElementById('swoof-tour-style')) {
      const style = document.createElement('style');
      style.id = 'swoof-tour-style';
      style.textContent = css;
      document.head.append(style);
    }
    root = document.createElement('div');
    root.className = 'swoof-tour';
    // Inline, so the overlay stays out of the page layout even before the styles apply.
    root.style.cssText = 'position:fixed;inset:0;z-index:2147483000';
    root.innerHTML = `
      <div class="swoof-tour-shield"></div>
      <div class="swoof-tour-spot"></div>
      <section class="swoof-tour-card" role="dialog" aria-modal="true" aria-labelledby="swoof-tour-title" aria-describedby="swoof-tour-text">
        <div class="swoof-tour-arrow" aria-hidden="true"></div>
        <div class="swoof-tour-head"><span class="swoof-tour-step"></span><button type="button" class="swoof-tour-skip">Skip tour</button></div>
        <h2 id="swoof-tour-title"></h2>
        <p id="swoof-tour-text"></p>
        <div class="swoof-tour-bar" aria-hidden="true"><i></i></div>
        <div class="swoof-tour-actions">
          <button type="button" class="swoof-tour-back">Back</button>
          <button type="button" class="swoof-tour-next">Next</button>
        </div>
      </section>`;
    document.body.append(root);
    spot = $('.swoof-tour-spot');
    card = $('.swoof-tour-card');
    arrow = $('.swoof-tour-arrow');
    $('.swoof-tour-skip').addEventListener('click', () => end());
    $('.swoof-tour-back').addEventListener('click', () => go(index - 1, -1));
    $('.swoof-tour-next').addEventListener('click', () => next());
    $('.swoof-tour-shield').addEventListener('click', () => next());
  }

  function next() {
    if (index === steps.length - 1) end(steps[index].finish ? 'finish' : '');
    else go(index + 1, 1);
  }

  function go(i, direction = 1) {
    // Skip areas that are not on screen in this layout.
    while (i >= 0 && i < steps.length && !available(steps[i])) i += direction;
    if (i < 0 || i >= steps.length) return direction > 0 ? end() : undefined;
    hideRevealed();
    index = i;
    const step = steps[i];
    if (!visible(document.querySelector(step.target)) && step.reveal) {
      document.querySelector(step.reveal).click();
      revealed = step.reveal;
    }
    $('.swoof-tour-step').textContent = `Step ${i + 1} of ${steps.length}`;
    $('#swoof-tour-title').textContent = step.title;
    $('#swoof-tour-text').textContent = step.text;
    $('.swoof-tour-bar i').style.width = `${(i + 1) / steps.length * 100}%`;
    $('.swoof-tour-back').disabled = i === 0;
    $('.swoof-tour-next').textContent = i === steps.length - 1 ? (step.finish ?? 'Done') : 'Next  →';
    place();
    $('.swoof-tour-next').focus({ preventScroll: true });
  }

  function hideRevealed() {
    if (!revealed) return;
    const toggle = document.querySelector(revealed);
    if (toggle?.getAttribute('aria-expanded') === 'true') toggle.click();
    revealed = null;
  }

  function place() {
    if (!root) return;
    const target = document.querySelector(steps[index].target);
    if (!visible(target)) return;
    const pad = 6, r = target.getBoundingClientRect();
    const vw = innerWidth, vh = innerHeight;
    const box = {
      left: Math.max(4, r.left - pad), top: Math.max(4, r.top - pad),
      right: Math.min(vw - 4, r.right + pad), bottom: Math.min(vh - 4, r.bottom + pad),
    };
    Object.assign(spot.style, { left: `${box.left}px`, top: `${box.top}px`, width: `${box.right - box.left}px`, height: `${box.bottom - box.top}px` });
    // The card goes on the side with the most room, with an arrow pointing at the area.
    const cw = card.offsetWidth, ch = card.offsetHeight, gap = 16;
    const midX = (box.left + box.right) / 2, midY = (box.top + box.bottom) / 2;
    const clampX = x => Math.min(Math.max(12, x), vw - cw - 12), clampY = y => Math.min(Math.max(12, y), vh - ch - 12);
    let side, x, y;
    if (vh - box.bottom >= ch + gap) [side, x, y] = ['below', clampX(midX - cw / 2), box.bottom + gap];
    else if (box.top >= ch + gap) [side, x, y] = ['above', clampX(midX - cw / 2), box.top - ch - gap];
    else if (vw - box.right >= cw + gap) [side, x, y] = ['right', box.right + gap, clampY(midY - ch / 2)];
    else if (box.left >= cw + gap) [side, x, y] = ['left', box.left - cw - gap, clampY(midY - ch / 2)];
    else [side, x, y] = ['center', clampX(midX - cw / 2), clampY(midY - ch / 2)];  // Large areas: over their middle.
    card.dataset.side = side;
    card.style.left = `${x}px`;
    card.style.top = `${y}px`;
    arrow.style.left = arrow.style.top = '';
    if (side === 'below' || side === 'above') arrow.style.left = `${Math.min(cw - 26, Math.max(12, midX - x - 7))}px`;
    else arrow.style.top = `${Math.min(ch - 26, Math.max(12, midY - y - 7))}px`;
  }

  function onKey(event) {
    if (!root) return;
    const keys = { Escape: () => end(), ArrowRight: () => next(), ArrowLeft: () => go(index - 1, -1) };
    if (keys[event.key]) {
      keys[event.key]();
      event.preventDefault();
    }
    // Keep editor shortcuts from acting behind the tour. Buttons still activate with Enter and Space.
    event.stopImmediatePropagation();
    if (event.key === 'Tab') {
      const buttons = [...card.querySelectorAll('button:not(:disabled)')];
      const at = buttons.indexOf(document.activeElement);
      event.preventDefault();
      buttons[(at + (event.shiftKey ? -1 : 1) + buttons.length) % buttons.length].focus();
    }
  }

  function start() {
    if (root) return;
    build();
    addEventListener('keydown', onKey, true);
    addEventListener('resize', place);
    go(0, 1);
  }

  function end(action) {
    if (!root) return;
    hideRevealed();
    removeEventListener('keydown', onKey, true);
    removeEventListener('resize', place);
    root.remove();
    root = null;
    if (action === 'finish') document.getElementById('browse-examples')?.click();
    else document.getElementById('demo-tour')?.focus();
  }

  window.swoofDemoTour = start;
  addEventListener('DOMContentLoaded', () => document.getElementById('demo-tour')?.addEventListener('click', start));
})();
