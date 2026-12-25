import { useEffect } from 'react';

const clamp = (n: number) => Math.max(0, Math.min(1, n));
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
function ease(n: number) {
  const t = clamp(n);
  return t * t * (3 - 2 * t);
}

export function useOpeningMotion() {
  useEffect(() => {
    const hero = document.getElementById('hero')!;
    const trail = document.querySelector<HTMLElement>('[data-trail]')!;
    const assembly = document.querySelector<HTMLElement>('[data-assembly]')!;
    const glass = document.querySelector<HTMLElement>('[data-glass]')!;
    const dock = document.querySelector<HTMLElement>('[data-dock]')!;
    const film = document.querySelector<HTMLElement>('[data-film]')!;
    const deck = document.querySelector<HTMLElement>('[data-deck]')!;
    const cards = Array.from(deck.querySelectorAll<HTMLElement>('[data-service]'));
    const corners = cards.map(card => card.querySelector<HTMLElement>('[data-corner]')!);
    const path = document.querySelector<HTMLElement>('[data-path]')!;
    const stops = Array.from(path.querySelectorAll<HTMLElement>('[data-stop]'));
    const library = document.querySelector<HTMLElement>('[data-library]')!;
    const seal = library.querySelector<HTMLElement>('[data-seal]')!;
    const examples = Array.from(library.querySelectorAll('details'));
    const bridge = document.querySelector<HTMLElement>('[data-bridge]')!;
    const portrait = document.querySelector<HTMLElement>('[data-portrait]')!;
    const prompt = document.querySelector<HTMLElement>('[data-prompt]')!;
    const contact = prompt.closest('section')!;
    const rule = prompt.parentElement!.parentElement!;
    const main = glass.parentElement!;
    const motion = matchMedia('(prefers-reduced-motion: no-preference)');
    let frame = 0;
    let active = true;
    function draw() {
      frame = 0;
      const h = innerHeight;
      const root = main.getBoundingClientRect();
      const w = root.width;
      const mobile = w <= 768;
      const first = hero.getBoundingClientRect();
      const rail = trail.getBoundingClientRect();
      const stage = assembly.getBoundingClientRect();
      const target = dock.getBoundingClientRect();
      const travel = stage.height - assembly.firstElementChild!.clientHeight;
      const still = !motion.matches;
      const exit = clamp(-first.top / first.height);
      const arrive = ease((h - rail.top) / (h * .32));
      const join = mobile ? clamp((h * .5 - rail.top) / rail.height) : ease((h * .68 - rail.top) / (h * .44));
      const yRail = rail.top + (mobile ? 8 + join * rail.height : 0);
      const depart = ease((h * (mobile ? .5 : .24) - yRail) / (h * .24));
      const approach = clamp((h * 1.1 - target.top) / (h * .72));
      const cross = ease(approach / .57);
      const land = ease((approach - .5) / .5);
      const progress = still ? 1 : clamp((h * .68 - stage.top) / (h * .44 + travel));

      // Follow the rule, clear the heading through the margin, then dock in the sticky grid.
      const edge = mobile ? 15 : Math.min(w * .055, 84);
      const start = mix(mobile ? 25 : w * .105, edge, ease(exit * 2));
      const along = rail.left + (mobile ? 0 : rail.width * join);
      const margin = mobile ? 14 : w - edge;
      const x = mix(mix(mix(start, along, arrive), margin, depart), target.left + target.width / 2, cross);
      const leave = mix(mix(h * (.24 + .29 * ease(exit)), yRail, arrive), h * .47, depart);
      const crossing = mix(leave, target.top - 28, ease(approach / .18));
      const y = mix(crossing, target.top + target.height / 2, land);
      const size = mix(mix(mobile ? 30 : Math.min(128, w * .09), mobile ? 19 : 33, ease(exit * 1.5)), target.width * .6, land);
      const screen = film.getBoundingClientRect();
      const slots = corners.map(el => el.getBoundingClientRect());
      const narrow = w <= 900;
      const gutter = narrow ? 13 : Math.max(22, (w - 1190) / 2);
      const close = still ? 0 : ease((h * .42 - target.top) / (h * .38));
      const fold = narrow ? close : ease((h * 1.18 - screen.top) / (h * .4));
      const enter = still ? 0 : ease((h * .95 - screen.top) / (h * .58));
      const expand = ease((enter - .35) / .65);
      const leaveFilm = still ? 0 : ease((h * .6 - screen.bottom) / (h * .32));
      const split = still ? 1 : ease((progress - .14) / .73) * (1 - fold);
      let centerX = still ? target.left + target.width / 2 : x;
      let centerY = still ? target.top + target.height / 2 : y;
      let width = still ? target.width * .6 : size;
      let height = width;
      let opacity = 1;

      if (!still) {
        // Collapse the stack and unfold the same surface into the film's aspect ratio.
        const aim = ease(enter / .62);
        centerX = mix(mix(centerX, narrow ? gutter : screen.left + screen.width / 2, fold), screen.left + screen.width / 2, aim);
        centerY = mix(mix(centerY, h * .45, fold), screen.top + screen.height / 2, aim);
        width = mix(mix(width, narrow ? 18 : 80, fold), screen.width, expand);
        height = mix(mix(height, narrow ? 18 : 80, fold), screen.height, expand);
        opacity = 1 - ease((expand - .45) / .53);

        // The gold corner leaves the frame and settles on each service in turn.
        if (leaveFilm > 0) {
          width = height = narrow ? 16 : 21;
          centerX = mix(screen.left + 10, gutter, leaveFilm);
          centerY = mix(screen.bottom - 10, h * .42, leaveFilm);
          opacity = leaveFilm;
          slots.forEach((slot, i) => {
            const reach = ease((h * .77 - slot.top) / (h * .35));
            const next = slots[i + 1];
            const lift = next ? ease((h * .93 - next.top) / (h * .2)) : 0;
            centerX = mix(centerX, mix(slot.left + 6, gutter, lift), reach);
            centerY = mix(centerY, mix(slot.top + slot.height / 2, h * .42, lift), reach);
          });
        }
      }
      // Trace the measured stops so wrapped text never shifts the marker off its path.
      const points = stops.map(stop => stop.getBoundingClientRect());
      const firstStop = points[0];
      const lastStop = points[points.length - 1];
      const length = Math.max(1, lastStop.top - firstStop.top);
      const guide = h * .46;
      const draw = still ? 1 : clamp((guide - firstStop.top - 5.5) / length);
      const emblem = seal.getBoundingClientRect();
      const panel = library.getBoundingClientRect();
      const settle = still ? 1 : ease((h * .98 - panel.top) / (h * .58));
      if (!still && leaveFilm === 1) {
        const lastCard = slots[slots.length - 1];
        const release = ease((h * .21 - lastCard.top) / (h * .18));
        const connect = ease((h * .99 - firstStop.top) / (h * .43));
        centerX = mix(mix(centerX, gutter, release), firstStop.left + 5.5, connect);
        centerY = mix(mix(centerY, guide, release), firstStop.top + 5.5 + draw * length, connect);
        const exitPath = ease((guide - lastStop.top) / (h * .29));
        const dockAtLibrary = exitPath * ease((h * .93 - panel.top) / (h * .46));
        centerX = mix(mix(centerX, narrow ? gutter : lastStop.left + 5.5, exitPath), emblem.left + emblem.width / 2, dockAtLibrary);
        centerY = mix(mix(centerY, guide, exitPath), emblem.top + emblem.height / 2, dockAtLibrary);
        width = height = mix(width, 23, dockAtLibrary);
      }
      // Leave the library along its margin, crossing the page on the ecosystem divider.
      const divider = bridge.getBoundingClientRect();
      const photo = portrait.getBoundingClientRect();
      const signal = prompt.getBoundingClientRect();
      const lineY = rule.getBoundingClientRect().top;
      const finish = !still && panel.top < h * .22;
      glass.toggleAttribute('data-ending', finish);
      if (finish) {
        const release = ease((h * .22 - panel.top) / (h * .2));
        const side = Math.max(12, (w - 1160) / 2);
        const channel = narrow ? side : panel.left - 32;
        const follow = ease((h * .88 - divider.top) / (h * .28));
        const traverse = ease((h * .61 - divider.top) / (h * .28));
        const descend = ease((h * .33 - divider.top) / (h * .21));
        centerX = mix(mix(centerX, channel, release), side, traverse);
        centerY = mix(mix(mix(centerY, guide, release), divider.top, follow), guide, descend);

        // The tile opens into four viewfinder corners and folds back into the margin.
        const frameIn = ease((h * .88 - photo.top) / (h * .49));
        const frameOut = ease((h * .09 - photo.top) / Math.min(h * .37, photo.height * .65));
        const frame = frameIn * (1 - frameOut);
        const open = ease(frame / .65);
        const base = mix(23, w < 1200 ? 13 : 18, release);
        centerX = mix(centerX, photo.left + photo.width / 2, frame);
        const toCorner = ease((h * 1.08 - photo.top) / (h * .21)) * (1 - frameOut);
        centerY = mix(mix(centerY, photo.top, toCorner), photo.top + photo.height / 2, frame);
        width = mix(base, photo.width + 14, frame);
        height = mix(base, photo.height + 14, frame);
        const dash = mix(25, 4, ease((frame - .45) / .55));
        portrait.style.setProperty('--focus', String(frameIn));

        // Stretch into a pen stroke over the audit rule, then resolve into an arrow.
        const ink = ease((h * .83 - signal.top) / (h * .42));
        const stroke = Math.sin(Math.PI * ink);
        const arrow = ease((ink - .73) / .27);
        const anchor = ease(ink / .24);
        centerX = mix(centerX, signal.left + 11, ease((ink - .2) / .55));
        centerY = mix(mix(centerY, lineY, anchor), signal.top + 11, arrow);
        width = mix(width, 22, ink) + stroke * Math.min(84, Math.max(0, centerX * 1.45 - 22));
        height = mix(height, 22, ink) * (1 - .86 * stroke);
        contact.style.setProperty('--ink', String(ink));
        glass.style.setProperty('--surface', String((1 - open) * (1 - arrow)));
        glass.style.setProperty('--outline', String(open));
        glass.style.setProperty('--brackets', dash + ' ' + (25 - dash));
        glass.style.setProperty('--offset', String(dash / 2));
        glass.style.setProperty('--arrow', String(arrow));
      } else {
        portrait.style.setProperty('--focus', still ? '1' : '0');
        contact.style.setProperty('--ink', still ? '1' : '0');
      }
      path.style.setProperty('--length', length + 'px');
      path.style.setProperty('--draw', String(draw));
      points.forEach((point, i) => {
        const next = points[i + 1];
        stops[i].parentElement!.toggleAttribute('data-current', !still && point.top <= guide + 28 && (next ? next.top > guide + 28 : point.top > 0));
      });
      // Remeasure the transformed seal after an instant scroll or a viewport jump.
      if (library.style.getPropertyValue('--settle') !== String(settle)) schedule();
      library.style.setProperty('--settle', String(settle));
      examples.forEach((item, i) => item.style.setProperty('--place', String(ease((settle - i * .16) / .5))));
      const scale = width / 200;
      film.style.setProperty('--screen', String(still ? 1 : .72 + .28 * expand));
      film.style.setProperty('--glint', (still ? 100 : -100 + 200 * ease((h * .63 - screen.top) / (h * .5))) + '%');
      film.style.setProperty('--reveal', String(still ? 1 : ease((expand - .35) / .55)));
      cards.forEach((card, i) => {
        const next = slots[i + 1];
        const depth = !still && next ? ease((h * .86 - next.top) / (h * .55)) : 0;
        card.style.setProperty('--depth', String(1 - depth * .052));
      });
      glass.style.opacity = String(opacity);
      hero.style.setProperty('--exit', String(exit));
      trail.style.setProperty('--join', String(still ? 1 : join));
      const step = still ? '' : String(Math.min(2, Math.floor(progress * 3)));
      if (assembly.dataset.step !== step) assembly.dataset.step = step;
      glass.style.transform = `translate3d(${centerX - root.left - 100}px,${centerY - root.top - 100}px,0) scale(${scale},${height / 200})`;
      glass.style.setProperty('--pitch', (still ? 58 : (44 * (1 - arrive) + 58 * land) * (1 - fold)) + 'deg');
      glass.style.setProperty('--spin', (still ? 43 : mix(32 * (1 - arrive) + join * 90 + land * 33 + split * 10, 180, fold)) + 'deg');
      glass.style.setProperty('--shine', (still ? 120 : 95 + exit * 45 + progress * 85) + 'deg');
      glass.style.setProperty('--gap', 79 * split + 'px');
      glass.style.setProperty('--split', String(clamp(split * 6)));
      glass.style.setProperty('--rim', String(Math.min(9, 1.6 / scale)) + 'px');
      glass.style.visibility = 'visible';
    }
    function scroll() {
      if (motion.matches) schedule();
    }
    function schedule() {
      if (active && !frame) frame = requestAnimationFrame(draw);
    }
    const resize = new ResizeObserver(schedule);
    [hero, trail, assembly, film, deck, path, library, bridge, portrait, prompt, main].forEach(el => resize.observe(el));
    // Stop work below the conversation, then resume when scrolling back.
    const opening = new IntersectionObserver(() => {
      active = prompt.getBoundingClientRect().bottom > -200;
      schedule();
    }, { rootMargin: '200px' });
    [hero, trail, assembly, film, deck, path, library, bridge, portrait, prompt].forEach(el => opening.observe(el));
    schedule();
    window.addEventListener('scroll', scroll, { passive: true });
    window.addEventListener('resize', schedule);
    motion.addEventListener('change', schedule);
    return () => {
      opening.disconnect();
      resize.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', scroll);
      window.removeEventListener('resize', schedule);
      motion.removeEventListener('change', schedule);
    };
  }, []);
}
