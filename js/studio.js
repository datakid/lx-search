(() => {
  function paint(selector, url, threshold) {
    const canvas = document.querySelector(selector);
    const image = new Image();
    image.onload = () => {
      const ctx = canvas.getContext('2d');
      ctx.drawImage(image,0,0);
      const frame = ctx.getImageData(0,0,canvas.width,canvas.height);
      const p = frame.data;
      for(let i=0;i<p.length;i+=4){
        const alpha = Math.min(1,Math.max(0,(p[i+2]-20)/(threshold-20)));
        p[i+3]=255*alpha;
        if(alpha>0 && alpha<1) for(let j=i;j<i+3;j++) p[j]/=alpha;
      }
      ctx.putImageData(frame,0,0);
    };
    image.src=url;
  }
  paint('.brand-mark','images/icon-spring.jpg',157);
  paint('.valley canvas','images/flow.jpg',145);
  const field = document.getElementById('search-input');
  const examples = document.querySelector('.examples');
  examples.addEventListener('click', event => {
    const button = event.target.closest('button');
    if (!button) return;
    field.value = button.textContent;
    field.focus({preventScroll:true});
    field.dispatchEvent(new Event('input',{bubbles:true}));
  });
  const small = matchMedia('(max-width:610px)'), placeholder = field.placeholder;
  const compact = matchMedia('(max-width:374px)');
  const resize = () => field.placeholder = compact.matches ? 'Search meds…' : small.matches ? 'Search medications…' : placeholder;
  resize();
  compact.addEventListener('change', resize);
  small.addEventListener('change',resize);
  const toolbar = document.querySelector('.results-toolbar');
  if (toolbar && 'IntersectionObserver' in window) {
    const sentinel = document.createElement('div');
    sentinel.setAttribute('aria-hidden','true');
    sentinel.style.cssText = 'height:1px;margin-bottom:-1px;pointer-events:none';
    toolbar.parentNode.insertBefore(sentinel, toolbar);
    new IntersectionObserver(entries => {
      const entry = entries[0];
      toolbar.classList.toggle('stuck', !entry.isIntersecting && entry.boundingClientRect.top < 0);
    }).observe(sentinel);
  }
})();
