const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add('show');
  });
}, { threshold: 0.3 });

document.querySelectorAll('.rule').forEach(r => observer.observe(r));

document.querySelectorAll('.rule').forEach(rule => {
  let replaying = false;

  rule.addEventListener('mouseenter', () => {
    if (replaying || !rule.classList.contains('show')) return;
    replaying = true;

    // 1. Jump back to the hidden/offscreen state with no animation
    rule.style.transition = 'none';
    rule.classList.remove('show');

    // 2. Force the browser to apply that state
    void rule.offsetWidth;

    // 3. Restore the transition and slide back in
    rule.style.transition = '';
    rule.classList.add('show');

    // Allow another replay once the animation has finished
    setTimeout(() => { replaying = false; }, 800);
  });
});


document.querySelectorAll('.card').forEach(card => {
  card.setAttribute('tabindex', '0');
  card.setAttribute('role', 'button');
  const flip = () => card.classList.toggle('flipped');

  card.addEventListener('click', e => {
    const li = e.target.closest('.card-back li');
    if (li) { li.classList.toggle('done'); return; }  // check off, don't flip
    flip();
  });
  card.addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); flip(); }
  });
});




