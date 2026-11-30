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

// Use the mobile bar height for anchor spacing; the desktop navigation is beside the content.
const profilePanel = document.querySelector('.profile-panel');
const mobileNavigation = document.querySelector('.mobile-nav');
function updateNavigation() {
  const isMobile = window.matchMedia('(max-width: 760px)').matches;
  const height = isMobile ? mobileNavigation.getBoundingClientRect().height : 0;
  document.documentElement.style.setProperty('--nav-height', `${height}px`);
  profilePanel.classList.toggle('is-tall', !isMobile && profilePanel.getBoundingClientRect().height > window.innerHeight - 80);
  for (const link of document.querySelectorAll('nav a')) {
    if (link.hash === (window.location.hash || '#experience')) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  }
}
window.addEventListener('hashchange', updateNavigation);
window.addEventListener('resize', updateNavigation);
if ('ResizeObserver' in window) {
  const observer = new ResizeObserver(updateNavigation);
  observer.observe(profilePanel);
  observer.observe(mobileNavigation);
}
updateNavigation();

const previewDialog = document.querySelector('.screenshot-dialog');
const previewButton = document.querySelector('.preview-button');
previewButton.addEventListener('click', () => {
  previewDialog.showModal();
  document.body.classList.add('preview-open');
});
document.querySelector('.close-preview').addEventListener('click', () => previewDialog.close());
previewDialog.addEventListener('close', () => document.body.classList.remove('preview-open'));
previewDialog.addEventListener('click', (event) => {
  const bounds = previewDialog.getBoundingClientRect();
  if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) previewDialog.close();
});
