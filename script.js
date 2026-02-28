const revealElements = document.querySelectorAll('.reveal');

const observer = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.15,
    rootMargin: '0px 0px -40px 0px',
  }
);

revealElements.forEach(element => observer.observe(element));

const sun = document.querySelector('.sun');
window.addEventListener('scroll', () => {
  const offset = Math.min(window.scrollY * 0.08, 30);
  sun.style.transform = `translateY(${offset}px)`;
});
