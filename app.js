(() => {
  'use strict';
  const $ = (s) => document.querySelector(s),
    $$ = (s) => Array.from(document.querySelectorAll(s));
  const S = NovaStory,
    B = NovaArt,
    C = NOVA,
    audio = Chimes,
    html = document.documentElement;
  const assets = {},
    iconPaths = {
      person:
        '<circle cx="12" cy="7.3" r="4"/><path d="M4.5 21v-1.5c0-3.2 2.5-5.2 5.5-5.2h4c3 0 5.5 2 5.5 5.2V21"/>',
      love: '<path fill="currentColor" stroke="none" d="M12 21.5 3 13C-4 5.5 6-1.9 12 5.6 18-1.9 28 5.5 21 13Z"/>',
      share:
        '<circle cx="18" cy="5" r="3"/><circle cx="5" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m7.8 10.5 7.4-4m-7.4 7 7.4 4"/>',
      copy: '<rect x="8" y="8" width="13" height="13" rx="3"/><path d="M4 15a2 2 0 0 1-1-2V6a3 3 0 0 1 3-3h7a2 2 0 0 1 2 1"/>',
      mute: '<path d="M11.5 3.8 6 8.45H2.5v7.1H6l5.5 4.65ZM16 10l5 5m0-5-5 5"/>',
      sound:
        '<path d="M11.5 3.8 6 8.45H2.5v7.1H6l5.5 4.65ZM15 9c1.8 1.45 1.8 4.55 0 6m3.3-9.2c4 3.2 4 9.2 0 12.4"/>',
      world:
        '<circle cx="12" cy="12" r="9.5"/><ellipse cx="12" cy="12" rx="4.3" ry="9.5"/><path d="M2.5 12h19"/>',
      down: '<path d="m5 9 7 7 7-7"/>',
      lock: '<rect x="4.5" y="10" width="15" height="11" rx="3"/><path d="M7.3 10V7a4.7 4.7 0 0 1 9.4 0v3M12 14v2"/>',
      twinkle:
        '<path d="M10.5 3.8C12 10 12 11 18.6 12.7 12 14 12 15.4 10.5 21.6 9 15.4 9 14 2.3 12.7 9 11 9 10 10.5 3.8Z" fill="currentColor"/><path d="M18.9 1v5.8M16 3.9h5.8M19 17.8v4.4M16.8 20h4.4"/>',
      close: '<path d="m6 6 12 12M6 18 18 6"/>',
      again: '<path d="M3 4v6h6M3 10a9 9 0 1 1 1.4 7"/>',
      drink:
        '<path d="M18.8 14.3a6.8 6.8 0 1 1-13.6 0C5.2 10.6 12 2.2 12 2.2s6.8 8.4 6.8 12.1Z"/><path d="M8.4 14.5a3.4 3.4 0 0 0 3.6 3.4"/>',
      sleep: '<path d="M21 13.5A9.25 9.25 0 1 1 10.5 3 7.85 7.85 0 0 0 21 13.5ZM17.4 2.7v5.2m-2.6-2.6H20"/>',
      travel:
        '<path d="M21.7 2.4c-2-1.9-4.5 1.1-5.6 2.1L13 7.6 4.8 5.7l-2.4 2 6.9 3.9-4.5 5-2.6-.5-1 1.4 3.4 1.9L6.5 23l1.5-1.2-.6-2.7 5-4.5 4.1 7 1.9-2.3-1.9-8.4 3-3c1.3-1.3 3.6-3.8 2.2-5.5Z"/>',
      smile: '<circle cx="12" cy="12" r="9.5"/><path d="M8 14.1q4 5.5 8 0M9 9v1m6-1v1"/>',
      phone: '<rect x="5" y="1.8" width="14" height="20.4" rx="3.5"/><path d="M10.5 18.7h3"/>',
      check: '<path d="m4.4 12.5 4.1 4 11-10"/>',
      pause: '<path d="M7 5v14M17 5v14" stroke-width="4"/>',
      play: '<path d="M6 3 20 12 6 21Z" fill="currentColor"/>',
      next: '<path d="m3 4 12 8-12 8ZM20 4v16"/>',
      warn: '<path d="M10.3 3.6a2 2 0 0 1 3.5 0l8.1 14a2 2 0 0 1-1.8 3H3.9a2 2 0 0 1-1.7-3ZM12 9v4m0 3.4v.3"/>',
      save: '<path d="M12 3v12M7 10l5 5 5-5M4 15v4q0 2 2 2h12q2 0 2-2v-4"/>',
      cup: '<path d="M4 9.4h13V14c0 9-13 9-13 0ZM17 10h2.6c4 0 3.2 6-1 6H17M8 6q-1.7-1.7 0-3.5M13 6q-1.7-1.7 0-3.5"/>',
    };
  const icon = (k) =>
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' +
    iconPaths[k] +
    '</svg>';
  const get = (key, attr, value) => $(key).setAttribute(attr, value);
  $$('[data-icon]').forEach((node) => (node.innerHTML = icon(node.dataset.icon)));
  const field = $('#person'),
    scene = $('#scene'),
    dialog = $('#dialog'),
    transport = $('#transport');
  let lang = Object.hasOwn(S.languages, C.language) ? C.language : 'en',
    user = '',
    dict,
    step = 'home',
    elapsed = -1,
    paused = false,
    answer = '',
    timer,
    lastTime = performance.now(),
    sound = !!C.sound;
  let clock = 0,
    waveAt = -5,
    pointerX = 0,
    pointerY = 0,
    gazeX = 0,
    gazeY = 0,
    rafId = 0,
    artReady = false;
  let pace = Math.min(2, Math.max(0.75, Number(C.pace) || 1));
  const anim = matchMedia('(prefers-reduced-motion: reduce)'),
    sky = $('#sky'),
    art = $('#nova'),
    sk = sky.getContext('2d', { willReadFrequently: true }),
    ct = art.getContext('2d', { willReadFrequently: true });
  // A local score loaded only when sound is requested. Never autoplay on page load.
  let bed;
  function syncMusic(seek = false) {
    if (!sound || !C.music || paused || document.hidden || dialog.open || !$('#languages').hidden) {
      bed?.pause();
      return;
    }
    if (!bed) {
      bed = new Audio('assets/first-sip.mp3');
      bed.preload = 'none';
      bed.loop = true;
    }
    if (seek) {
      try {
        bed.currentTime = elapsed < 0 ? 0 : Math.min(22, 5.5 + elapsed);
      } catch {}
    }
    if (bed.paused) bed.play().catch(() => {});
  }
  let w,
    h,
    artAt = -2,
    skyAt = -2;
  function size() {
    w = window.innerWidth;
    h = window.innerHeight;
    const dpr = Math.min(1, devicePixelRatio || 1);
    sky.width = w * dpr;
    sky.height = h * dpr;
    sk.setTransform(dpr, 0, 0, dpr, 0, 0);
    const width = Math.min(
      1200,
      Math.max(400, Math.ceil(art.clientWidth * Math.min(devicePixelRatio || 1, 2))),
    );
    if (art.width !== width) {
      art.width = width;
      art.height = Math.round(width * 0.48);
    }
    artAt = skyAt = -10;
  }
  function draw(force = false) {
    if (!artReady) return;
    if (force || clock - artAt > (anim.matches ? 999 : 0.029)) {
      gazeX += (pointerX - gazeX) * 0.13;
      gazeY += (pointerY - gazeY) * 0.13;
      ct.setTransform(art.width / 1000, 0, 0, art.height / 480, 0, 0);
      ct.clearRect(0, 0, 1000, 480);
      B.stage(ct, assets, clock, {
        state: step,
        pointerX: gazeX,
        pointerY: gazeY,
        wave: clock - waveAt,
        still: anim.matches,
        typing: document.activeElement === field,
      });
      artAt = clock;
    }
    if (force || clock - skyAt > (anim.matches ? 999 : 0.107)) {
      B.sky(sk, w, h, clock, anim.matches);
      skyAt = clock;
    }
  }
  function loop(t) {
    const dt = Math.max(0, Math.min((t - lastTime) * 0.001, 1));
    lastTime = t;
    if (!(document.hidden || dialog.open || paused || !$('#languages').hidden)) {
      clock += dt;
      if (elapsed >= 0 && elapsed < S.times.invite) {
        elapsed = Math.min(S.times.invite, elapsed + dt / pace);
        render();
      }
      draw();
    }
    rafId = requestAnimationFrame(loop);
  }
  function begin() {
    size();
    draw(true);
    if (!rafId) rafId = requestAnimationFrame(loop);
  }
  function boot() {
    let missing = false;
    Promise.all(
      B.parts.map(
        (key) =>
          new Promise((resolve) => {
            const img = new Image();
            img.onload = () => {
              assets[key] = img;
              resolve();
            };
            img.onerror = () => {
              missing = true;
              resolve();
            };
            img.src = 'assets/' + key + '.webp';
          }),
      ),
    ).then(() => {
      artReady = true;
      begin();
      if (missing) notify('Some artwork could not load. Please refresh.');
    });
  }
  function announce(message) {
    $('#sr').textContent = message;
  }
  function notify(message) {
    clearTimeout(timer);
    const box = dialog.open ? $('#feedback') : $('.toast');
    for (const node of [$('#feedback'), $('.toast')]) {
      if (node !== box) {
        node.hidden = true;
        node.textContent = '';
      }
    }
    box.hidden = false;
    box.textContent = message;
    timer = setTimeout(() => {
      box.hidden = true;
      box.textContent = '';
    }, 2600);
  }
  function setSound(on, feedback) {
    sound = on;
    get('#sound', 'aria-pressed', String(on));
    get('#sound', 'aria-label', dict.sound + ' · ' + (on ? dict.on : dict.off));
    $('#sound i').innerHTML = icon(on ? 'sound' : 'mute');
    if (feedback) {
      if (on) {
        if (!audio.set(true)) {
          setSound(false);
          notify('Audio unavailable');
          return;
        }
        audio.play('ping');
      } else audio.set(false);
      syncMusic(elapsed >= 0);
      notify(on ? dict.audioOn : dict.audioOff);
    }
  }
  function language(code) {
    lang = code;
    html.lang = code === 'mr' ? 'mr' : code === 'hi' ? 'en-IN' : 'en';
    dict = S.words(lang, user, C);
    $$('[data-w]').forEach((x) => (x.textContent = dict[x.dataset.w]));
    $$('[data-label]').forEach((x) => {
      x.setAttribute('aria-label', dict[x.dataset.label]);
      x.title = dict[x.dataset.label];
    });
    $$('#languages button').forEach((x) => x.setAttribute('aria-pressed', x.dataset.lang === code));
    $('#locale span').textContent = { en: 'EN', hi: 'HI', mr: 'मर' }[lang];
    field.placeholder = dict.name;
    $('#handle').textContent = C.creator || '@aoudumber.dev';
    $('#form').classList.remove('invalid');
    setSound(sound, false);
    setLocaleOpen(false);
    render(true);
    draw(true);
  }
  function setLocaleOpen(open) {
    if ($('#languages').hidden === !open) return;
    $('#languages').hidden = !open;
    get('#locale', 'aria-expanded', String(open));
    syncMusic();
  }
  function soundFor(action, i) {
    if (sound) audio.play(action, i);
  }
  function goHome() {
    elapsed = -1;
    answer = '';
    user = '';
    paused = false;
    field.value = '';
    field.removeAttribute('aria-invalid');
    $('#sr').textContent = '';
    items.forEach((el) => (el.querySelector('span').textContent = ''));
    for (const id of ['#tag', '#status', '#for', '#question', '#note']) $(id).textContent = '';
    language(lang);
    syncMusic(true);
    scene.focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }
  function start() {
    const name = S.clean(field.value);
    if (!name || !/[\p{L}\p{N}]/u.test(name)) {
      field.focus();
      $('#form').classList.add('invalid');
      $('#privacy').textContent = dict.err;
      field.setAttribute('aria-invalid', 'true');
      return;
    }
    if (sound) audio.set(true);
    user = name;
    answer = '';
    elapsed = 0;
    paused = false;
    field.blur();
    language(lang);
    syncMusic(true);
    soundFor('start');
    lastTime = performance.now();
    scene.focus({ preventScroll: true });
    window.scrollTo(0, 0);
    announce(dict.hello + ' ' + dict.init);
  }
  const items = ['drink', 'sleep', 'travel', 'smile', 'phone'].map((k, i) => {
    const li = document.createElement('li');
    li.className = 'waiting';
    li.innerHTML = '<i>' + icon(k) + '</i><span></span><i class="check"></i>';
    $('#goals').appendChild(li);
    return li;
  });
  let listState = '';
  function updateControls() {
    if (transport.hidden) return;
    $('#pause i').innerHTML = icon(paused ? 'play' : 'pause');
    $('#pause span').textContent = paused ? dict.resume : dict.pause;
    $('#next span').textContent = step === 'rewrite' ? dict.finish : dict.skip;
  }
  function dateContent() {
    const reply = answer !== '',
      yes = answer === 'yes';
    $('#for').textContent = reply ? dict.yourName : dict.ask + '  ·  ' + user;
    const question = $('#question');
    question.textContent = '';
    if (reply) question.append(yes ? dict.accepted : dict.declined);
    else if (C.invitation) question.textContent = String(C.invitation).slice(0, 50);
    else if (lang === 'en') {
      question.append('Let’s start with ');
      const em = document.createElement('em');
      em.textContent = 'a coffee?';
      question.append(em);
    } else question.append(dict.invite);
    if (answer !== 'no') {
      const ico = document.createElement('i');
      ico.innerHTML = icon('love');
      ico.setAttribute('aria-label', '❤️');
      (question.querySelector('em') || question).append(' ', ico);
    }
    $('#note').textContent = reply
      ? yes
        ? dict.yesnote
        : dict.nonote
      : (C.signatureNote || dict.note) + (C.sender ? '  — ' + C.sender : '');
    $('#answers').hidden = reply;
    $('#result').hidden = !reply;
    $('#reply').hidden = !yes;
    $('#reply span').textContent = navigator.share ? dict.send : dict.copyReply;
    announce([$('#for').textContent, question.textContent, $('#note').textContent].join(' '));
  }
  function render(force = false) {
    const state = answer || S.scene(elapsed),
      change = step !== state;
    if (change || force) {
      step = state;
      html.dataset.step = state;
      $('#home').hidden = state !== 'home';
      $('#output').hidden = !['initial', 'rewrite'].includes(state);
      $('#fault').hidden = state !== 'error';
      $('#date').hidden = !['yes', 'no', 'invite'].includes(state);
      transport.hidden = !['initial', 'rewrite', 'error'].includes(state);
      if (!$('#output').hidden) {
        $('#tag').textContent = state === 'initial' ? dict.hello : dict.before;
        $('#status').textContent = state === 'initial' ? dict.before : dict.after;
      }
      updateControls();
      if (state === 'error') announce(dict.error + ' ' + dict.warning);
      if (!$('#date').hidden) {
        dateContent();
        if (change) {
          paused = false;
          scene.focus({ preventScroll: true });
          window.scrollTo(0, 0);
        }
      }
      if (change && !force && ['error', 'invite', 'no', 'yes'].includes(state)) soundFor(state);
      if (change && state === 'error' && navigator.vibrate && !anim.matches && sound) navigator.vibrate(36);
      listState = '';
      size();
      draw(true);
    }
    if ($('#output').hidden) return;
    let count = (step === 'rewrite' ? S.times.edits : S.times.initial).filter((t) => elapsed >= t).length;
    let key = step + count;
    if (listState === key && !force) return;
    listState = key;
    S.list(elapsed, lang).forEach((item) => {
      const el = items[item.i];
      const changed = el.classList.contains('waiting') || el.classList.contains('changed') !== item.revised;
      if (!item.visible) {
        el.className = 'waiting';
        el.setAttribute('aria-hidden', 'true');
        el.querySelector('span').textContent = '';
        return;
      }
      if (!changed && !force && !change) return;
      el.removeAttribute('aria-hidden');
      el.className = (item.revised ? 'changed' : '') + (elapsed > 0 && changed ? ' incoming' : '');
      const text = el.querySelector('span');
      text.textContent = item.text[0];
      if (item.revised) {
        let b = document.createElement('b');
        b.textContent = item.text[1];
        text.append(b);
      }
      el.lastChild.innerHTML = icon(item.revised ? 'love' : 'check');
      if (!force && changed && item.age < 0.21) {
        soundFor(step, item.i);
        announce(item.text.join(' '));
      }
    });
  }
  function skip() {
    elapsed =
      { initial: S.times.error, error: S.times.rewrite, rewrite: S.times.invite }[step] ?? S.times.invite;
    paused = false;
    render();
    syncMusic(true);
    lastTime = performance.now();
  }
  function showModal(type) {
    const share = type === 'share';
    $('#sharePanel').hidden = !share;
    $('#about').hidden = share;
    $('#feedback').textContent = '';
    get('#dialog', 'aria-labelledby', share ? 'title' : 'aboutHead');
    if (share) {
      const url = baseURL();
      $('#qrArea').hidden = !url;
      const local =
        ['localhost', '127.0.0.1', '[::1]'].includes(location.hostname) ||
        /^(10\.|192\.168\.)/.test(location.hostname);
      $('#access').textContent = !url
        ? dict.local
        : local
          ? dict.network
          : C.privatePreview
            ? dict.private
            : '';
      if (url) {
        $('#link').value = url;
        $('#send').hidden = !navigator.share;
        const canvas = $('#qr');
        canvas.hidden = false;
        try {
          const q = LocalQR.create(url, { errorCorrectionLevel: 'M' }).modules,
            scale = 8;
          canvas.width = canvas.height = scale * (q.size + 8);
          const c = canvas.getContext('2d');
          c.fillStyle = 'white';
          c.fillRect(0, 0, canvas.width, canvas.height);
          c.fillStyle = '#100c26';
          for (let y = 0; y < q.size; y++)
            for (let x = 0; x < q.size; x++)
              if (q.get(y, x)) c.fillRect((4 + x) * scale, (4 + y) * scale, scale, scale);
        } catch {
          canvas.hidden = true;
        }
      }
    }
    dialog.showModal();
    syncMusic();
  }
  function baseURL() {
    try {
      const u = new URL(C.shareURL || location.href);
      if (!['http:', 'https:'].includes(u.protocol) || u.username || u.password) return '';
      return u.origin + u.pathname;
    } catch {
      return '';
    }
  }
  async function copy(text, success) {
    try {
      await navigator.clipboard.writeText(text);
      notify(success);
    } catch {
      const target = document.createElement('textarea');
      target.value = text;
      (dialog.open ? dialog : document.body).append(target);
      target.focus();
      target.select();
      let copied = false;
      try {
        copied = document.execCommand('copy');
      } catch {}
      target.remove();
      if (!copied && dialog.open) $('#link').select();
      notify(copied ? success : dialog.open ? dict.errorCopy : text);
    }
  }
  async function share(reply) {
    const payload = reply ? { text: dict.replyMsg } : { url: baseURL(), title: 'Nova', text: dict.shareMsg };
    const fallback = () => copy(reply ? dict.replyMsg : baseURL(), reply ? dict.replyCopied : dict.copied);
    if (navigator.share) {
      try {
        await navigator.share(payload);
      } catch (e) {
        if (e.name !== 'AbortError') await fallback();
      }
    } else await fallback();
  }
  // Render only to a local canvas. Nothing is uploaded when you save a card.
  async function saveCard() {
    const btn = $('#save');
    btn.disabled = true;
    try {
      await document.fonts.ready;
      if (!artReady || !assets.night) throw Error('art');
      const f = document.createElement('canvas');
      f.width = 1080;
      f.height = 1350;
      const c = f.getContext('2d');
      c.drawImage(assets.night, 0, 0, 1080, 1350);
      c.fillStyle = '#08051c44';
      c.fillRect(0, 0, 1080, 1350);
      c.textAlign = 'center';
      c.textBaseline = 'middle';
      function line(str, y, maxSize, color, face = 'Body', lng = 915) {
        let size = maxSize;
        do {
          c.font = '700 ' + size + 'px ' + face + ',Deva,sans-serif';
          size--;
        } while (c.measureText(str).width > lng && size > 24);
        c.fillStyle = color;
        c.fillText(str, 540, y, lng);
      }
      line('NOVA    /    ' + C.year, 107, 34, '#cabcff', 'Display');
      c.save();
      c.translate(-160, 116);
      c.scale(1.4, 1.4);
      B.stage(c, assets, 0.76, { state: answer || 'invite' });
      c.restore();
      line(dict.yourName, 817, 46, '#e8ceff');
      line(answer === 'yes' ? dict.cardReply : dict.cardNo, 936, 86, '#ffbed8', 'Display');
      line(answer === 'yes' ? C.invitation || dict.invite : dict.nonote, 1040, 49, '#fff8ff');
      if (C.sender) line('— ' + C.sender, 1120, 42, '#fcdbff');
      line(C.creator || 'Nova', 1250, 29, '#eae0fa');
      const blob = await new Promise((res) => f.toBlob(res, 'image/png'));
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'Nova-' + C.year + '.png';
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 40000);
      notify(dict.downloaded);
    } catch {
      notify('Open the hosted version to save a card.');
    } finally {
      btn.disabled = false;
    }
  }
  const on = (id, cb) => $('#' + id).addEventListener('click', cb);
  on('wave', () => {
    waveAt = clock;
    soundFor('ping');
    draw(true);
    if (anim.matches)
      setTimeout(() => {
        waveAt = -1;
        draw(true);
      }, 620);
  });
  on('locale', () => setLocaleOpen($('#languages').hidden));
  $$('[data-lang]').forEach(
    (x) =>
      (x.onclick = () => {
        language(x.dataset.lang);
        $('#locale').focus();
      }),
  );
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.choose')) setLocaleOpen(false);
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !$('#languages').hidden) {
      setLocaleOpen(false);
      $('#locale').focus();
    }
  });
  document.addEventListener('focusin', (e) => {
    if (!e.target.closest('.choose')) setLocaleOpen(false);
  });
  on('sound', () => setSound(!sound, true));
  on('brand', goHome);
  on('share', () => showModal('share'));
  on('info', () => showModal('about'));
  on('close', () => dialog.close());
  dialog.addEventListener('close', () => syncMusic());
  on('copy', () => copy($('#link').value, dict.copied));
  on('send', () => share(false));
  on('reply', () => share(true));
  $('#link').onclick = (e) => e.target.select();
  dialog.addEventListener('click', (e) => {
    if (e.target === dialog && !dialog.matches(':hover')) dialog.close();
  });
  on('pause', () => {
    paused = !paused;
    syncMusic();
    lastTime = performance.now();
    soundFor('tap');
    updateControls();
  });
  on('next', skip);
  on('save', saveCard);
  on('replay', start);
  on('restart', goHome);
  for (const choice of ['yes', 'no'])
    on(choice, () => {
      answer = choice;
      render();
    });
  $('#form').addEventListener('submit', (e) => {
    e.preventDefault();
    start();
  });
  field.addEventListener('input', () => {
    $('#form').classList.remove('invalid');
    field.removeAttribute('aria-invalid');
    $('#privacy').textContent = dict.lock;
    soundFor('type');
  });
  window.addEventListener(
    'pointermove',
    (e) => {
      if (e.pointerType === 'mouse') {
        pointerX = (e.clientX / innerWidth) * 2 - 1;
        pointerY = (e.clientY / innerHeight) * 2 - 1;
      }
    },
    { passive: true },
  );
  window.addEventListener(
    'resize',
    () => {
      size();
      draw(true);
    },
    { passive: true },
  );
  document.addEventListener('visibilitychange', () => {
    lastTime = performance.now();
    syncMusic();
    if (document.hidden) {
      pointerX = pointerY = 0;
    }
  });
  anim.addEventListener?.('change', () => draw(true));
  language(lang);
  begin();
  boot();
})();
