
const nav = document.getElementById('navbar');

function updateNavbarState() {
  nav.classList.toggle('scrolled', window.scrollY > 40);
}

window.addEventListener('scroll', updateNavbarState);
updateNavbarState();
