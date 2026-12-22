// Original local synth sounds. Audio begins only after a user action.
globalThis.Chimes = (() => {
  let context,
    master,
    enabled = false;
  function set(on) {
    if (!on) {
      enabled = false;
      if (context) master.gain.setTargetAtTime(0, context.currentTime, 0.016);
      return false;
    }
    try {
      if (!context) {
        const AC = window.AudioContext || window.webkitAudioContext;
        context = new AC();
        master = context.createGain();
        master.connect(context.destination);
      }
      if (context.state === 'suspended') context.resume().catch(() => {});
      enabled = true;
      master.gain.setTargetAtTime(0.25, context.currentTime, 0.014);
      return true;
    } catch {
      return false;
    }
  }
  function note(f, d = 0.38, delay = 0, level = 0.43, tone = 'sine', end = f) {
    if (!enabled || document.hidden || !context) return;
    const at = context.currentTime + delay,
      osc = context.createOscillator(),
      g = context.createGain();
    osc.type = tone;
    osc.frequency.setValueAtTime(f, at);
    osc.frequency.exponentialRampToValueAtTime(end, at + d);
    osc.connect(g);
    g.connect(master);
    g.gain.setValueAtTime(0.0001, at);
    g.gain.exponentialRampToValueAtTime(level, at + 0.009);
    g.gain.exponentialRampToValueAtTime(0.0001, at + d);
    osc.start(at);
    osc.stop(at + d + 0.03);
  }
  const play = (type, i = 0) => {
    if (!enabled) return;
    switch (type) {
      case 'ping':
        note(628, 0.19, 0, 0.38, 'sine', 890);
        note(1192, 0.28, 0.08, 0.24);
        break;
      case 'start':
        [392, 494, 587].forEach((f, j) => note(f, 0.4, 0.075 * j));
        break;
      case 'initial':
        note([392, 494, 587, 660, 784][i], 0.33);
        break;
      case 'error':
        [196, 122, 291, 89, 176].forEach((f, j) => note(f, 0.118, j * 0.065, 0.17, 'triangle', f * 0.57));
        break;
      case 'rewrite':
        note([587, 659, 740, 784, 880][i], 0.55);
        note([880, 988, 1109, 1175, 1319][i], 0.62, 0.067, 0.18);
        break;
      case 'invite':
      case 'yes':
        [330, 494, 587, 740, 988].forEach((f, j) => note(f, 1.4, j * 0.11, 0.32));
        break;
      case 'type':
        note(395 + Math.random() * 63, 0.07, 0, 0.13, 'triangle', 230);
        break;
      case 'no':
        note(392, 0.72);
        note(330, 0.74, 0.21);
        break;
      default:
        note(720, 0.14, 0, 0.25, 'sine', 550);
    }
  };
  return { set, play };
})();
