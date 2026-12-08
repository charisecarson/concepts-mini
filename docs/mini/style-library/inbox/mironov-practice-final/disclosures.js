const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

for (const details of document.querySelectorAll('details')) {
  const summary = details.querySelector('summary');
  const answer = details.querySelector('.answer');
  if (!answer || !answer.animate) continue;

  let animation;
  let expanding = details.open;

  summary.addEventListener('click', event => {
    if (reducedMotion.matches) {
      if (animation) {
        animation.cancel();
        animation = undefined;
        details.open = expanding;
      }
      return;
    }

    event.preventDefault();
    const start = answer.getBoundingClientRect().height;
    const opacity = details.open ? getComputedStyle(answer).opacity : 0;
    expanding = animation ? !expanding : !details.open;
    animation?.cancel();
    details.open = true;
    const end = expanding ? answer.scrollHeight : 0;
    const current = answer.animate(
      [
        { height: start + 'px', opacity },
        { height: end + 'px', opacity: expanding ? 1 : 0 }
      ],
      { duration: expanding ? 360 : 280, easing: 'cubic-bezier(.25,.75,.25,1)', fill: 'both' }
    );
    animation = current;
    current.onfinish = () => {
      if (animation !== current) return;
      details.open = expanding;
      current.cancel();
      animation = undefined;
    };
  });
}
