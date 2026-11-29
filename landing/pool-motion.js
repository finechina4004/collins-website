const photo = document.querySelector('.photograph');
const motionPreference = matchMedia('(prefers-reduced-motion: reduce)');

if (photo && CSS.supports('width', '1cqh') && !navigator.connection?.saveData) {
  const shot = photo.querySelector('.shot');
  const layer = photo.querySelector('.motion-layer');
  const toggle = photo.querySelector('.motion-toggle');
  const template = photo.querySelector('#water-motion');
  let ripple;
  let paused = false;

  function updateMotion() {
    if (motionPreference.matches) {
      ripple?.pauseAnimations();
      layer.hidden = true;
      toggle.hidden = true;
      return;
    }

    if (!ripple) {
      const effect = template.content.cloneNode(true);
      const svg = effect.querySelector('svg');
      if (typeof svg.pauseAnimations !== 'function') return;
      layer.append(effect);
      ripple = svg;
    }

    const playing = !paused && !document.hidden;
    layer.hidden = !playing;
    if (playing) ripple.unpauseAnimations();
    else ripple.pauseAnimations();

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
