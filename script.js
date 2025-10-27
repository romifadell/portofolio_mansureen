// ScrollReveal Smooth Animations
ScrollReveal({
  reset: false,
  distance: "50px",
  duration: 1200,
  delay: 200
});

ScrollReveal().reveal('.home-content', { origin: 'left' });
ScrollReveal().reveal('.home-image', { origin: 'right' });
ScrollReveal().reveal('.about h2, .about h3', { origin: 'top' });
ScrollReveal().reveal('.about p', { origin: 'bottom', interval: 100 });
ScrollReveal().reveal('.experience h2, .experience p', { origin: 'left', interval: 100 });
ScrollReveal().reveal('.tools img', { origin: 'bottom', interval: 150 });
ScrollReveal().reveal('.contact h2, .social-icons a', { origin: 'bottom', interval: 100 });
