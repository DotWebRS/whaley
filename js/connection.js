particlesJS('confetti-container', {
    particles: {
        number: { value: 90 },
        color: { value: '#8331b9' },
        shape: { type: 'circle' },
        opacity: { value: 0.5 },
        size: { value: 4 },
        move: {
            enable: true,
            speed: 5,
            direction: 'random',
            random: true,
            straight: false,
            out_mode: 'out',
            bounce: false,
        },
    },
    interactivity: {
        detectsOn: 'canvas',
        events: {
            onhover: { enable: false },
            onclick: { enable: false },
            resize: true,
        },
    },
});

const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 }); // Adjust the threshold value as needed

  // Target elements to observe
  const elementsToReveal = document.querySelectorAll('.hidden');

  // Observe each target element
  elementsToReveal.forEach(element => {
    observer.observe(element);
  });