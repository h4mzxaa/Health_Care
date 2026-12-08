// Keep the previous page, including the selected department, when opening booking.
for (const link of document.querySelectorAll('a[href="booknow.html"]')) {
  link.addEventListener('click', () => {
    sessionStorage.setItem('previousPage', window.location.href);
  });
}

const menu = document.querySelector('.menu-toggle');
if (menu) {
  const navbar = menu.closest('.navbar');
  document.addEventListener('click', event => {
    if (!navbar.contains(event.target)) menu.checked = false;
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menu.checked) {
      menu.checked = false;
      menu.focus();
    }
  });
}

// Animate once on entry. Content stays visible without JavaScript or observer support.
if ('IntersectionObserver' in window && matchMedia('(prefers-reduced-motion: no-preference)').matches) {
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add('reveal');
      observer.unobserve(entry.target);
    }
  });
  const elements = document.querySelectorAll([
    '.section-title', '.welcome-grid > div', '.service-card', '.feature-card', '.about-block-card',
    '.doctor-card', '.testimonial-card', '.tip-card', '.content-card', '.contact-wrapper > div',
    '.quick-card', '.map-wrap', '.emergency-content', '.faq-container'
  ].join(', '));
  for (const element of elements) {
    const siblings = Array.from(element.parentElement.children);
    element.style.setProperty('--delay', (siblings.indexOf(element) % 3) * 65 + 'ms');
    observer.observe(element);
  }
}
