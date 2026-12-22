// A small jointed puppet. Individual parts are transparent studio renders of our 3D model.
globalThis.NovaArt = (() => {
  const cache = new Map();
  function sprite(key, img, unit) {
    if (!img || typeof document === 'undefined' || unit > 1200) return img;
    const dim = Math.max(44, Math.ceil(unit / 16) * 16),
      id = key + ':' + dim;
    if (cache.has(id)) return cache.get(id);
    const copy = document.createElement('canvas');
    copy.width = copy.height = dim;
    const c = copy.getContext('2d');
    c.imageSmoothingQuality = 'high';
    c.drawImage(img, 0, 0, dim, dim);
    if (cache.size > 30) cache.clear();
    cache.set(id, copy);
    return copy;
  }
  const parts = ['head', 'body', 'left', 'right', 'coffee', 'rocket', 'calendar', 'spark', 'night'];
  const clamp = (t) => Math.min(1, Math.max(0, t)),
    ease = (t) => 1 - (1 - clamp(t)) ** 3;
  const tau = Math.PI * 2;
  function glow(c, x, y, sz, rgb, alpha) {
    const g = c.createRadialGradient(x, y, 0, x, y, sz);
    [0, 0.24, 0.6, 1].forEach((d, i) =>
      g.addColorStop(d, 'rgba(' + rgb + ',' + [alpha, alpha * 0.76, alpha * 0.22, 0][i] + ')'),
    );
    c.fillStyle = g;
    c.fillRect(x - sz, y - sz, sz * 2, sz * 2);
  }
  function star(c, x, y, r, col) {
    c.fillStyle = col;
    c.beginPath();
    c.moveTo(x, y - r);
    for (let i = 0; i < 4; i++) {
      let a = ((i - 1) * Math.PI) / 2,
        b = a + Math.PI / 2;
      c.bezierCurveTo(
        x + Math.cos(a) * r * 0.2,
        y + Math.sin(a) * r * 0.2,
        x + Math.cos(b) * r * 0.2,
        y + Math.sin(b) * r * 0.2,
        x + Math.cos(b) * r,
        y + Math.sin(b) * r,
      );
    }
    c.fill();
  }
  function heart(c, x, y, r, col) {
    c.beginPath();
    c.moveTo(x, y + r * 0.85);
    c.bezierCurveTo(x - 1.72 * r, y - 0.12 * r, x - 0.7 * r, y - 1.44 * r, x, y - 0.65 * r);
    c.bezierCurveTo(x + 0.7 * r, y - 1.44 * r, x + 1.72 * r, y - 0.12 * r, x, y + r * 0.85);
    c.fillStyle = col;
    c.fill();
  }
  function stage(c, A, t, options = {}) {
    let {
      state = 'home',
      pointerX = 0,
      pointerY = 0,
      wave = 10,
      typing = false,
      redraw = 0,
      still = false,
    } = options;
    const happy = ['invite', 'yes', 'rewrite'].includes(state),
      held = ['invite', 'yes'].includes(state),
      oops = state === 'error',
      home = state === 'home',
      play = state === 'initial';
    if (still) t = 0.18;
    const T = t * tau,
      blink = still ? 1 : Math.min(1, Math.abs(((t + 0.5) % 4.73) - 2) / 0.114),
      flash = !still && wave < 1 ? Math.sin(Math.PI * wave) ** 2 : 0;
    const wob = Math.sin(T * 0.344),
      bob = still ? 0 : 7 * wob,
      sine = Math.sin(T * 0.237);
    function pic(key, x, y, size, rot = 0) {
      if (!A[key]) return;
      c.save();
      c.translate(x, y);
      if (rot) c.rotate(rot);
      c.drawImage(sprite(key, A[key], (size * c.canvas.width) / 1000), -size / 2, -size / 2, size, size);
      c.restore();
    }
    function orbit(x, y, rx, ry, rot, k, opacity, col, body) {
      c.save();
      c.translate(x, y);
      c.rotate(rot);
      const g = c.createLinearGradient(-rx, 0, rx, 0);
      [0, 0.21, 0.55, 0.79, 1].forEach((p, i) =>
        g.addColorStop(p, 'rgba(' + col + ',' + [0.08, 0.87, 0.28, 0.91, 0.26][i] * opacity + ')'),
      );
      c.strokeStyle = g;
      c.lineWidth = 1.34;
      c.beginPath();
      c.ellipse(0, 0, rx, ry, 0, 0, tau);
      c.stroke();
      for (let j = 0; j < 3; j++) {
        const a = T * (0.036 + 0.004 * k) + k + j * 2.4,
          px = Math.cos(a) * rx,
          py = Math.sin(a) * ry;
        glow(c, px, py, 20, col, 0.5);
        c.beginPath();
        c.arc(px, py, j == 0 ? 3.7 : 2.4, 0, tau);
        c.fillStyle = '#fffaff';
        c.fill();
      }
      c.restore();
    }
    // Coordinates are authored on a 1000 x 480 stage.
    c.save();
    c.translate(500, 237);
    const rgb = oops ? '255,63,114' : happy ? '255,113,189' : '136,88,255';
    glow(c, 0, 0, 294, rgb, 0.38);
    glow(c, 0, 12, 208, '140,120,255', 0.32);
    if (home) {
      orbit(0, 7, 379, 86, -0.195, 1.4, 0.56, '171,128,255');
      orbit(0, 24, 331, 98, 0.196, 3.457, 0.32, '161,127,255');
      pic('calendar', -267 - 3 * sine + pointerX * 6, -37 + bob * 1.7 + pointerY * 4, 122, 0.07 * sine);
      pic('rocket', 271 + 6 * sine - pointerX * 5, -29 - bob * 1.52 - pointerY * 6, 148, 0.052 * wob);
    } else if (held || state === 'no') {
      for (let i = 0; i < 9; i++) {
        let u = (0.58 + i * 0.618 + t * 0.21) % 1,
          dir = i % 2 ? 1 : -1;
        c.save();
        c.globalAlpha = Math.sin(u * Math.PI);
        let x = (171 + 84 * Math.sin(i * 998) ** 2 + 15 * Math.cos(u * 7 + i)) * dir;
        if (state === 'no') star(c, x, 182 - 365 * u, 17, '#ffe18c');
        else heart(c, x, 183 - 367 * u, 12 + (i % 4) * 4, i % 2 ? '#ff93b6' : '#f9cae9');
        c.restore();
      }
    } else orbit(0, 21, 310, 99, -0.21, 1.35, 0.44, rgb);
    for (const [x, y, r, j] of [
      [-171, -128, 26, 2],
      [163, 93, 37, 0],
      [210, -125, 19, 1],
      [-206, 88, 19, 5],
      [-389, 24, 10, 3],
      [370, -109, 17, 4],
      [-328, -122, 12, 3],
      [302, 104, 9, 1],
      [188, -79, 9, 0],
      [-186, -94, 11, 4],
    ]) {
      if (!home && Math.abs(x) > 300) continue;
      const size = (1 + 0.17 * Math.sin(t * 4 + j)) * r;
      glow(c, x, y, r * 1.65, j % 2 ? '166,112,253' : '255,162,97', 0.36);
      if (r > 18) pic('spark', x, y, size * 1.97, 0.073 * wob);
      else star(c, x, y, size, j % 2 ? '#e3d8ff' : '#ffe3af');
    }
    c.save();
    c.translate(0, 202);
    c.scale(1, 0.145);
    glow(c, 0, 0, 152, rgb, 0.59);
    glow(c, 0, 0, 65, '215,181,255', 0.76);
    c.restore();
    c.translate(0, bob - 18 * flash - 8);
    c.rotate(0.024 * sine - 0.018 + pointerX * 0.035);
    const hand = (s) => {
      const x = s * 62,
        y = 86;
      let angle = held
        ? -0.98
        : s === 1
          ? 0.05 - 0.087 * wob + flash * (1.97 + 0.28 * Math.sin(T * 3.5))
          : 0.01 + 0.082 * wob;
      if (oops) angle = 0.95;
      c.save();
      c.translate(x, y);
      c.rotate(-s * angle);
      pic(s === 1 ? 'right' : 'left', -x, -y, 440);
      c.restore();
    };
    hand(-1);
    hand(1);
    pic('body', 0, 0, 440);
    c.save();
    c.translate(2 * pointerX, -39 + 2 * sine);
    c.rotate(-0.066 + 0.041 * wob + pointerX * 0.078 + (oops ? 0.19 : typing ? 0.08 : 0) - flash * 0.12);
    pic('head', 0, 39, 440);
    glow(c, 0, -145, 35, rgb, 0.82);
    glow(c, 0, -145, 12, '255,211,255', 0.72);
    // face follows the pointer and changes expression per scene
    c.translate(pointerX * 13, 18 + (typing ? 9 : 0) + pointerY * 6);
    const color = oops ? '#ff6e81' : happy ? '#ff94c6' : '#8df2ff';
    c.strokeStyle = color;
    c.lineWidth = 11;
    c.lineCap = 'round';
    c.lineJoin = 'round';
    c.fillStyle = color;
    for (const s of [-1, 1]) {
      c.save();
      c.translate(s * 45, -2);
      glow(c, 0, 0, 48, oops ? '255,44,91' : happy ? '255,73,151' : '38,213,255', 0.36);
      c.shadowBlur = 14;
      c.shadowColor = color;
      c.beginPath();
      if (oops) {
        c.moveTo(-13, -12);
        c.lineTo(13, 12);
        c.moveTo(-13, 12);
        c.lineTo(13, -12);
        c.stroke();
      } else if (held) {
        heart(c, 0, 2, 23, color);
      } else if (
        ((flash > 0.46 || (still && wave === 0)) && s == 1) ||
        state === 'rewrite' ||
        state === 'no'
      ) {
        c.moveTo(-16, 3);
        c.quadraticCurveTo(0, -19, 16, 3);
        c.stroke();
      } else {
        const h = (play ? 14 + 10 * Math.sin(T * 1.2 + s * 0.88) : 21) * blink ** 1.2;
        c.lineWidth = 19;
        c.moveTo(0, -h * 0.67);
        c.lineTo(0, h * 0.67);
        c.stroke();
      }
      c.restore();
      if (!oops) {
        c.beginPath();
        c.ellipse(69 * s, 22, 11, 4.8, 0, 0, tau);
        c.fillStyle = happy ? '#ff7db0' : '#ee94ba';
        c.fill();
      }
    }
    c.beginPath();
    c.lineWidth = 6.2;
    c.shadowBlur = 9;
    c.shadowColor = color;
    if (oops) {
      c.ellipse(0, 15, 9, 10, 0, 0, tau);
    } else {
      c.moveTo(-14, 10);
      c.quadraticCurveTo(0, 25 + flash * 6, 14, 10);
    }
    c.stroke();
    c.restore();
    if (held) {
      c.save();
      c.translate(0, 127);
      c.rotate(0.034 * sine);
      pic('coffee', 4, 0, 194);
      for (let j = -1; j <= 1; j++) {
        let f = (t * 0.73 + 0.31 * j + 10) % 1;
        c.beginPath();
        c.strokeStyle = 'rgba(255,220,240,' + 0.62 * Math.sin(f * Math.PI) + ')';
        c.lineWidth = 3.4;
        c.moveTo(j * 23, -32 - f * 31);
        c.bezierCurveTo(j * 23 + 13, -47 - f * 31, j * 23 - 14, -51 - f * 31, j * 23, -64 - f * 31);
        c.stroke();
      }
      c.restore();
    }
    c.restore();
  }
  function sky(c, w, h, t, reduced = false) {
    c.clearRect(0, 0, w, h);
    for (let i = 0; i < Math.max(21, (w * h) / 14700); i++) {
      let x = ((i * 0.618034 + 0.14) % 1) * w,
        y = (Math.cos(i * 4642.61) * 0.5 + 0.5) * h * 0.83;
      const r = i % 8 === 0 ? 2.64 : 1 + 0.42 * Math.sin(i);
      let a = (0.56 + 0.44 * Math.sin(t * 1.72 + i * 873)) * 0.78;
      c.fillStyle = 'rgba(212,193,255,' + a + ')';
      if (r > 2) star(c, x, y, r, c.fillStyle);
      else {
        c.beginPath();
        c.arc(x, y, r, 0, tau);
        c.fill();
      }
    }
    if (!reduced)
      for (let index = 0; index < 2; index++) {
        let d = (t + index * 5.54) % 11.7;
        if (d < 1.35) {
          const x = w * (index ? 0.54 : 0.94) - d * 255,
            y = h * 0.057 + 125 * d;
          const g = c.createLinearGradient(x, y, x + 105, y - 49);
          g.addColorStop(0, 'rgba(239,225,255,' + 0.81 * Math.sin((Math.PI * d) / 1.35) + ')');
          g.addColorStop(1, 'rgba(180,131,255,0)');
          c.strokeStyle = g;
          c.lineWidth = 1.6;
          c.beginPath();
          c.moveTo(x, y);
          c.lineTo(x + 105, y - 49);
          c.stroke();
        }
      }
  }
  return { parts, stage, sky, glow, star, heart, clamp, ease };
})();
