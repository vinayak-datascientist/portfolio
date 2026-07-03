const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('#site-nav');

menuButton.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
  menuButton.textContent = isOpen ? 'Close' : 'Menu';
});

nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuButton.setAttribute('aria-expanded', 'false');
  menuButton.textContent = 'Menu';
}));

document.querySelectorAll('.role-summary').forEach(button => {
  button.addEventListener('click', () => {
    const role = button.closest('.role');
    const wasOpen = role.classList.contains('open');
    document.querySelectorAll('.role').forEach(item => {
      item.classList.remove('open');
      item.querySelector('.role-summary').setAttribute('aria-expanded', 'false');
      item.querySelector('.role-toggle').textContent = '+';
    });
    if (!wasOpen) {
      role.classList.add('open');
      button.setAttribute('aria-expanded', 'true');
      role.querySelector('.role-toggle').textContent = '−';
    }
  });
});

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: .12 });

document.querySelectorAll('.reveal').forEach(element => observer.observe(element));

const counterObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    const el = entry.target;
    const target = Number(el.dataset.count);
    const start = performance.now();
    const animate = now => {
      const progress = Math.min((now - start) / 900, 1);
      el.textContent = Math.round(target * (1 - Math.pow(1 - progress, 3)));
      if (progress < 1) requestAnimationFrame(animate);
    };
    requestAnimationFrame(animate);
    counterObserver.unobserve(el);
  });
}, { threshold: .7 });

document.querySelectorAll('[data-count]').forEach(counter => counterObserver.observe(counter));
document.querySelector('#year').textContent = new Date().getFullYear();
