document.getElementById('year').textContent = new Date().getFullYear();

// Retire only the worker belonging to the previous root Flutter portfolio.
// Other GitHub Pages projects may have their own registrations on this origin.
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.getRegistrations().then(async (registrations) => {
    for (const registration of registrations) {
      const worker = registration.active || registration.waiting || registration.installing;
      if (worker && new URL(worker.scriptURL).pathname === '/flutter_service_worker.js') {
        await registration.unregister();
        if ('caches' in window) {
          await Promise.all(['flutter-app-cache', 'flutter-temp-cache', 'flutter-app-manifest'].map((name) => caches.delete(name)));
        }
      }
    }
  }).catch(() => { /* The portfolio remains usable if browser storage is unavailable. */ });
}

// Keep anchor destinations clear of the sticky header, including at text zoom.
const header = document.querySelector('.site-header');
const navigationLinks = [...document.querySelectorAll('nav a')];
const sections = navigationLinks.map((link) => document.querySelector(link.hash));
let navigationFrame = 0;

function updateNavigation() {
  navigationFrame = 0;
  const headerHeight = header.getBoundingClientRect().height;
  document.documentElement.style.setProperty('--header-height', `${headerHeight}px`);
  let activeSection = null;
  for (const section of [...sections].sort((a, b) => a.offsetTop - b.offsetTop)) {
    if (section.getBoundingClientRect().top <= headerHeight + 80) activeSection = section;
  }
  if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
    activeSection = document.querySelector('#contact');
  }
  for (const link of navigationLinks) {
    if (activeSection && link.hash === `#${activeSection.id}`) {
      link.setAttribute('aria-current', 'location');
    } else {
      link.removeAttribute('aria-current');
    }
  }
}

function scheduleNavigationUpdate() {
  if (!navigationFrame) navigationFrame = requestAnimationFrame(updateNavigation);
}
window.addEventListener('scroll', scheduleNavigationUpdate, { passive: true });
window.addEventListener('resize', scheduleNavigationUpdate);
if ('ResizeObserver' in window) new ResizeObserver(scheduleNavigationUpdate).observe(header);
updateNavigation();
