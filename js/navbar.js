// Works even if navbar is loaded dynamically
document.addEventListener('click', (e) => {
  // open
  const burger = e.target.closest('.navbar__burger');
  if (burger) {
    document.querySelector('.navbar__mobile')?.classList.add('active');
    burger.classList.add('open');
    return;
  }

  // close (overlay, close button, or link)
  if (
    e.target.closest('.navbar__close') ||
    e.target.closest('.navbar__overlay') ||
    e.target.closest('.nav-links-column a')
  ) {
    document.querySelector('.navbar__mobile')?.classList.remove('active');
    document.querySelector('.navbar__burger')?.classList.remove('open');
  }
});
