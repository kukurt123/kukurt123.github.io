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

// Keep anchor headings clear of the navigation when text size changes.
const header = document.querySelector('.site-header');
function updateNavigation() {
  document.documentElement.style.setProperty('--header-height', `${header.getBoundingClientRect().height}px`);
  for (const link of document.querySelectorAll('nav a')) {
    if (link.hash === window.location.hash) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  }
}
window.addEventListener('hashchange', updateNavigation);
window.addEventListener('resize', updateNavigation);
if ('ResizeObserver' in window) new ResizeObserver(updateNavigation).observe(header);
updateNavigation();
