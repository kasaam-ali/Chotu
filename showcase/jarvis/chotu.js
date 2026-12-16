// CHOTU: a little cartoon robot who walks around the desktop instead of the JARVIS orb.
// Drawn with the same cell kit as jarvis.js/people.js (put(x, y, level), levels 0..4 in the LED palette),
// so it plugs into the existing overlay: same mover, bubbles, tools, sizes and acts.
// Walking: when the body moves (dragged by the user, following, or flung) the legs step and the arms
// swing opposite, faster with speed; the face/body flip toward the direction of travel. At rest it
// idles with a soft bob and blinks. Talking animates the mouth with the voice level, listening tilts
// the antenna and opens the ears, thinking shows three dots over the head.
(() => {
  const R = window.Jarvis;
  const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);

  R.chotu = {
    body(k, cx, cy, rad, st) {
      const L = k.L, t = st.t, dt = st.dt ?? 0.016;
      const put = (x, y, lv) => k.put(Math.round(x), Math.round(y), lv); // the kit writes integer cells
      const u = Math.max(0.55, rad / 15); // one robot unit in cells; the robot is ~30 units tall
      // Direction: flip toward travel, keep the last facing at rest.
      if (Math.abs(st.vx ?? 0) > 25) st.face = st.vx > 0 ? 1 : -1;
      const f = st.face ?? 1;
      const speed = st.speed ?? 0;
      const walking = speed > 35 || st.dragging;
      // Step phase advances with distance so feet match the ground speed, not the clock.
      st.phase = (st.phase ?? 0) + (walking ? clamp(speed, 60, 700) * dt * 0.055 : 0);
      const ph = st.phase;
      const step = walking ? Math.sin(ph) : 0;          // leg swing -1..1
      const liftL = walking ? Math.max(0, Math.sin(ph)) : 0;
      const liftR = walking ? Math.max(0, -Math.sin(ph)) : 0;
      const bob = walking ? Math.abs(Math.cos(ph)) * 0.7 : Math.sin(t * 2.1) * 0.35;
      const talk = st.mode === 'talk', listen = st.mode === 'listen', think = st.mode === 'think';
      const voice = talk ? clamp(st.voice ?? 0.45 + 0.35 * Math.abs(Math.sin(t * 11)), 0, 1) : 0;
      const wave = st.act === 'wave' || st.act === 'hype';
      const sleepy = st.sleepy > 0.5;

      // Local coords: x right (before facing flip), y down, origin at body centre. rect fills a block.
      const X = (x) => cx + f * x * u, Y = (y) => cy + (y - bob) * u;
      const rect = (x, y, w, h, lv) => {
        for (let j = 0; j < h * u; j += 0.5) for (let i = 0; i < w * u; i += 0.5)
          put(X(x + i / u), Y(y + j / u), lv);
      };
      const dot = (x, y, r, lv) => {
        for (let j = -r; j <= r; j += 0.5 / u) for (let i = -r; i <= r; i += 0.5 / u)
          if (i * i + j * j <= r * r) put(X(x + i), Y(y + j), lv);
      };
      const limb = (x0, y0, x1, y1, w, lv) => { // a thick line: arms and legs
        const n = Math.max(2, Math.ceil(Math.hypot(x1 - x0, y1 - y0) * u * 2));
        for (let i = 0; i <= n; i++) dot(x0 + (x1 - x0) * i / n, y0 + (y1 - y0) * i / n, w, lv);
      };

      // Ground shadow.
      for (let x = -8; x <= 8; x += 0.5) if (Math.abs(x) < 8 - Math.abs(step) * 1.5) put(cx + x * u, cy + 15.6 * u, 1);

      // Legs first (behind the torso): hips at (+-3, 8), feet step forward/back and lift.
      const hipY = 8, footY = 15;
      limb(-3, hipY, -3 + step * 4.2, footY - liftL * 2.2, 1.15, 2);
      limb(3, hipY, 3 - step * 4.2, footY - liftR * 2.2, 1.15, 2);
      // Shoes.
      rect(-3 + step * 4.2 - 1.6, footY - liftL * 2.2 - 0.4, 3.8, 1.7, L);
      rect(3 - step * 4.2 - 1.6, footY - liftR * 2.2 - 0.4, 3.8, 1.7, L);

      // Arms: swing opposite the legs; wave/hype raises the front arm; listening raises both a little.
      const shY = 1.5;
      const armSwing = walking ? step * 3.4 : Math.sin(t * 2.1) * 0.5;
      limb(-6.4, shY, -8.6 + armSwing, shY + 6.4 - (listen ? 2 : 0), 1.05, 2);
      dot(-8.6 + armSwing, shY + 6.8 - (listen ? 2 : 0), 1.5, 3);
      if (wave) {
        const wob = Math.sin(t * 9) * 1.6;
        limb(6.4, shY, 9.6 + wob, shY - 7.5, 1.05, 2);
        dot(9.6 + wob, shY - 8, 1.6, L);
      } else {
        limb(6.4, shY, 8.6 - armSwing, shY + 6.4 - (listen ? 2 : 0), 1.05, 2);
        dot(8.6 - armSwing, shY + 6.8 - (listen ? 2 : 0), 1.5, 3);
      }

      // Torso: rounded belly with a chest light that pulses with the voice.
      rect(-6, -0.5, 12, 9, 3);
      rect(-6, -0.5, 12, 1.6, L);
      rect(-4.2, 2.2, 8.4, 4.6, 1);
      dot(0, 4.4, 1.5 + voice * 0.9, talk || listen ? L : 3);
      rect(-6, 7.6, 12, 1.4, 2);

      // Head: big rounded square, ears that perk up while listening, antenna with a glowing ball.
      const headY = -13.5, lean = walking ? clamp(speed / 900, 0, 0.5) : 0;
      const hx = lean * 2;
      rect(hx - 9.6, headY + 3.4 - (listen ? 1 : 0), 2, 4.6, 2); // ears
      rect(hx + 7.6, headY + 3.4 - (listen ? 1 : 0), 2, 4.6, 2);
      rect(hx - 8, headY, 16, 12.5, 3);
      rect(hx - 8, headY, 16, 2, L);
      rect(hx - 6.4, headY + 3, 12.8, 7.6, 0); // face screen
      // Antenna: tilts with walking, ball brightens on talk/listen.
      const tilt = (walking ? -step * 1.2 : Math.sin(t * 2.6) * 0.7) + (listen ? 1.4 : 0);
      limb(hx, headY, hx + tilt, headY - 4.4, 0.55, 2);
      dot(hx + tilt, headY - 5.4, 1.5 + voice * 0.7, talk || listen ? L : 3);

      // Eyes: blink with st.open, look toward the cursor, happy arcs, sleepy lines.
      const lookX = clamp(st.look?.[0] ?? 0, -1, 1) * 1.1, lookY = clamp(st.look?.[1] ?? 0, -1, 1) * 0.7;
      const eyeY = headY + 5.6 + lookY;
      for (const s of [-1, 1]) {
        const ex = hx + s * 3.3 + lookX;
        if (sleepy || st.open < 0.35) rect(ex - 1.5, eyeY, 3, 0.8, L);
        else if (st.happy > 0.5) { rect(ex - 1.5, eyeY + 0.6, 1.1, 0.8, L); rect(ex - 0.5, eyeY - 0.5, 1.1, 0.8, L); rect(ex + 0.5, eyeY + 0.6, 1.1, 0.8, L); }
        else dot(ex, eyeY, 1.45, L);
      }
      // Cheeks.
      dot(hx - 5.2, headY + 8.6, 1, 2); dot(hx + 5.2, headY + 8.6, 1, 2);
      // Mouth: opens with the voice, small o while listening, smile at rest, flat when upset.
      const my = headY + 8.8;
      if (talk) rect(hx - 1.6, my - voice * 1.1, 3.2, 0.8 + voice * 2.2, L);
      else if (listen) dot(hx, my + 0.4, 1, L);
      else if (st.act === 'upset') rect(hx - 1.8, my + 0.8, 3.6, 0.8, L);
      else { rect(hx - 2.2, my, 1.2, 0.8, L); rect(hx - 1.1, my + 0.8, 2.2, 0.8, L); rect(hx + 1.1, my, 1.2, 0.8, L); }

      // Thinking: three dots bouncing over the head.
      if (think) for (let i = 0; i < 3; i++)
        dot(hx + (i - 1) * 3.4, headY - 8.6 - Math.abs(Math.sin(t * 5 - i * 0.9)) * 1.6, 1.1, i === Math.floor(t * 3) % 3 ? L : 2);
    },

    // Cursor size: just the little robot head, with a tick at the hotspot so it still reads as a pointer.
    cursor(k, cx, cy, hx, hy, st) {
      const L = k.L, t = st.t;
      const put = (x, y, lv) => k.put(Math.round(x), Math.round(y), lv);
      if (Math.abs(st.vx ?? 0) > 25) st.face = st.vx > 0 ? 1 : -1;
      const f = st.face ?? 1, walking = (st.speed ?? 0) > 35 || st.dragging;
      st.phase = (st.phase ?? 0) + (walking ? clamp(st.speed ?? 80, 60, 700) * (st.dt ?? 0.016) * 0.055 : 0);
      const bob = walking ? Math.abs(Math.cos(st.phase)) * 0.8 : Math.sin(t * 2.1) * 0.3;
      const rect = (x, y, w, h, lv) => { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) put(cx + f * (x + i), cy + y - bob + j, lv); };
      // Tiny stepping feet under the head while it moves.
      if (walking) {
        const s = Math.sin(st.phase) > 0 ? 1 : -1;
        rect(-3 + s * 1.6, 6, 3, 1, L); rect(1 - s * 1.6, 6, 3, 1, L);
      }
      rect(-5, -5, 11, 10, 3); rect(-5, -5, 11, 2, L); rect(-4, -2, 9, 6, 0);
      put(cx + f * 0, cy - 7 - bob, st.mode === 'talk' || st.mode === 'listen' ? L : 3);
      put(cx + f * 0, cy - 6 - bob, 2);
      const sleepy = st.sleepy > 0.5;
      for (const s of [-1, 1]) {
        if (sleepy || st.open < 0.35) rect(s * 2.6 - 1, 0, 2, 1, L);
        else { put(cx + f * s * 2.6, cy - bob, L); put(cx + f * s * 2.6, cy + 1 - bob, L); }
      }
      if (st.mode === 'talk') rect(-1, 3, 3, 2, L); else rect(-2, 3, 5, 1, L);
      const dx = cx - hx, dy = cy - hy, n = Math.hypot(dx, dy) || 1;
      for (let i = 0; i <= 2; i++) put(hx + (dx / n) * i, hy + (dy / n) * i, i === 0 ? L : L - 1);
    },

    // Act read-outs (heart, bolt, alarm...) reuse the JARVIS HUD glyphs when that file is loaded.
    readout(k, gx, gy, icon, a, dur, small) { R.jarvis?.readout?.(k, gx, gy, icon, a, dur, small); },
  };
})();
