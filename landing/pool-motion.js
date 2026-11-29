const photo = document.querySelector('.photograph');
const motionPreference = matchMedia('(prefers-reduced-motion: reduce)');

if (photo && CSS.supports('width', '1cqh') && !navigator.connection?.saveData) {
  const shot = photo.querySelector('.shot');
  const layer = photo.querySelector('.motion-layer');
  const toggle = photo.querySelector('.motion-toggle');
  const template = photo.querySelector('#water-motion');
  let offset;
  let frame;
  let lastDraw = 0;
  let paused = false;

  function drawRipple(now) {
    if (now - lastDraw >= 1000 / 24) {
      const cycle = (now % 6000) / 6000;
      const swell = (1 - Math.cos(cycle * 2 * Math.PI)) / 2;
      offset.setAttribute('dx', (swell * 14).toFixed(2));
      offset.setAttribute('dy', (swell * -12).toFixed(2));
      lastDraw = now;
    }
    frame = requestAnimationFrame(drawRipple);
  }

  function showMotion(playing) {
    layer.hidden = !playing;
    if (playing) {
      frame ??= requestAnimationFrame(drawRipple);
    } else if (frame !== undefined) {
      cancelAnimationFrame(frame);
      frame = undefined;
    }
  }

  function updateMotion() {
    if (motionPreference.matches) {
      showMotion(false);
      toggle.hidden = true;
      return;
    }

    if (!offset) {
      layer.append(template.content.cloneNode(true));
      offset = layer.querySelector('feOffset');
    }

    showMotion(!paused && !document.hidden);
    toggle.hidden = false;
    toggle.toggleAttribute('data-paused', paused);
    toggle.setAttribute('aria-label', paused ? 'Play water motion' : 'Pause water motion');
  }

  shot.decode().then(() => {
    toggle.addEventListener('click', () => {
      paused = !paused;
      updateMotion();
    });
    motionPreference.addEventListener('change', updateMotion);
    document.addEventListener('visibilitychange', updateMotion);
    updateMotion();
  }, () => {
    // CSS keeps the original photo available when the effect cannot start.
  });
}
