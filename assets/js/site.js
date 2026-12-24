{
  const button = document.getElementById('ver-correo');
  button.hidden = false;
  button.addEventListener('click', () => {
    // Built only on click, so the address never appears whole in the source.
    const address = ['hola', ['verasativa', 'com'].join('.')].join(String.fromCharCode(64));
    const link = document.createElement('a');
    link.href = 'mailto:' + address;
    link.textContent = address;
    document.getElementById('correo').replaceChildren(link);
    button.hidden = true;
    link.focus();
  });
}
// Loops play only while visible, and never by themselves under reduced motion.
for (const button of document.querySelectorAll('.pause')) {
  button.hidden = false;
  const videos = [...button.parentElement.querySelectorAll('video')];
  let wanted = !matchMedia('(prefers-reduced-motion: reduce)').matches;
  let visible = false;
  const apply = () => {
    for (const video of videos) {
      if (wanted && visible) video.play().catch(() => {});
      else video.pause();
    }
    button.textContent = wanted ? 'Pausar' : 'Ver en movimiento';
  };
  button.addEventListener('click', () => { wanted = !wanted; apply(); });
  new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; apply(); }).observe(button.parentElement);
  apply();
}
// Doors and drawers: whoever you let in gets written down in the drawer that was empty.
{
  const doors = [...document.querySelectorAll('.door')];
  const list = new Intl.ListFormat('es');
  for (const door of doors) door.addEventListener('click', () => {
    const opened = door.getAttribute('aria-pressed') !== 'true';
    door.setAttribute('aria-pressed', opened);
    const open = doors.filter(d => d.getAttribute('aria-pressed') === 'true');
    const drawer = document.getElementById('cajon');
    drawer.classList.toggle('empty', !open.length);
    drawer.querySelector('dd').textContent = open.length ? list.format(open.map(d => d.dataset.name)) : 'vacío';
    document.getElementById('falta').textContent = open.length ? 'Ahora sí, el cajón se llenó con las puertas que abriste.' : 'Falta llenar un cajón. Las puertas saben la respuesta.';
    document.getElementById('puertas').textContent = opened ? door.dataset.say
      : open.length === 1 ? 'Queda 1 puerta abierta.'
      : open.length ? 'Quedan ' + open.length + ' puertas abiertas.'
      : '¿Nadie más? ¿Y quién hace los sueldos?';
  });
}
// Zip: SDM on one side, DPV on the other, and Okio is the slider.
for (const zip of document.querySelectorAll('.zip')) {
  const svg = zip.querySelector('svg');
  const range = zip.querySelector('input');
  const draw = () => {
    const at = 40 + range.value / 100 * 520;
    const gap = x => x <= at ? 0 : 40 * (1 - Math.exp(-(((x - at) / 110) ** 1.5)));
    const edge = side => Array.from({ length: 61 }, (_, i) => `${i * 10} ${65 + side * (3 + gap(i * 10))}`).join('L');
    let teeth = '';
    for (let x = 8, i = 0; x < 600; x += 10, i++) {
      const side = i % 2 ? 1 : -1;
      teeth += `<rect x="${x - 4}" y="${65 + side * (gap(x) + 1) - 8}" width="8" height="16" rx="2.5" fill="#fff" stroke="#0d0d0f" stroke-width="2"/>`;
    }
    svg.innerHTML = `<path d="M0 0H600L${edge(-1).split('L').reverse().join('L')}Z" fill="#702459" stroke="#0d0d0f" stroke-width="3"/>`
      + `<path d="M0 130H600L${edge(1).split('L').reverse().join('L')}Z" fill="#e0a526" stroke="#0d0d0f" stroke-width="3"/>`
      + '<text x="16" y="36" fill="#fff">SDM, cómo se protege</text><text x="16" y="110" fill="#0d0d0f">DPV, cómo se nombra</text>'
      + teeth
      + `<g transform="translate(${at} 65)"><rect x="-6" y="18" width="12" height="42" rx="6" fill="#fff" stroke="#0d0d0f" stroke-width="3"/>`
      + '<circle r="26" fill="#14289a" stroke="#0d0d0f" stroke-width="3"/><circle r="17" fill="#fff"/><circle r="11" fill="#58b7e8"/><circle r="5" fill="#0b1030"/></g>';
  };
  range.addEventListener('input', draw);
  zip.hidden = false;
  draw();
}
// Home portrait: the question is in the photo, the answer is in the headline.
{
  const ask = document.getElementById('quien');
  if (ask) ask.addEventListener('click', () => {
    if (ask.closest('.ad').classList.contains('asked')) return;
    ask.closest('.ad').classList.add('asked');
    ask.firstElementChild.textContent = 'no construido';
    const link = document.createElement('a');
    link.href = '/about/';
    link.textContent = 'te lo cuento yo';
    document.getElementById('nadie').append('Si quieres saber quién es, ', link, '.');
  });
}
