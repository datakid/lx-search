(() => {
  const field = document.getElementById('search-input');
  const examples = document.querySelector('.examples');
  examples.addEventListener('click', event => {
    const button = event.target.closest('button');
    if (!button) return;
    field.value = button.textContent;
    field.focus({ preventScroll: true });
    field.dispatchEvent(new Event('input', { bubbles: true }));
  });
  const sheet = document.createElement('div');
  sheet.className = 'harmonics';
  sheet.setAttribute('aria-hidden','true');
  const lines = [];
  for (let i = 0; i <= 56; i++) {
    const u = i / 56;
    const wave = Math.sin(u * Math.PI);
    lines.push(`<path d="M-20 ${300+u*371} C200 ${305+u*680} 244 ${938-u*260} 506 ${846-u*48+wave*50} S839 ${620+u*400} 1072 ${750+u*52-wave*60} S1280 ${343+u*480} 1460 ${402+u*245}"/>`);
  }
  sheet.innerHTML = `<svg width="100%" height="100%" viewBox="0 0 1440 900" preserveAspectRatio="none"><defs><linearGradient id="ink"><stop stop-color="#6944fa"/><stop offset=".29" stop-color="#9474fa" stop-opacity=".55"/><stop offset=".53" stop-color="#b08cf5" stop-opacity=".35"/><stop offset=".8" stop-color="#7164fa"/><stop offset="1" stop-color="#568cff"/></linearGradient></defs><g fill="none" stroke="url(#ink)" stroke-width=".95">${lines.join('')}</g></svg>`;
  document.body.prepend(sheet);
  const small = matchMedia('(max-width: 610px)');
  const placeholder = field.placeholder;
  const resize = () => field.placeholder = small.matches ? 'Search medications…' : placeholder;
  resize();
  small.addEventListener('change', resize);
})();
