document.addEventListener('DOMContentLoaded', () => {
  const hero = document.querySelector('.hero-cinema');
  const spotlights = document.querySelector('.spotlights');
  const revealItems = document.querySelectorAll('.reveal');
  const seats = document.querySelectorAll('.seat');
  const navLinks = document.querySelectorAll('.nav-links a');

  // 1. Abertura animada das cortinas ao entrar na página
  requestAnimationFrame(() => {
    setTimeout(() => {
      hero?.classList.add('curtains-open');
    }, 220);
  });

  // 2. Revelação suave do telão
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealItems.forEach((el) => observer.observe(el));
  } else {
    revealItems.forEach((el) => el.classList.add('visible'));
  }

  // 3. Holofote sutil seguindo o cursor no desktop
  window.addEventListener('pointermove', (e) => {
    if (!spotlights || e.pointerType !== 'mouse') return;
    const x = (e.clientX / window.innerWidth) * 100;
    const y = (e.clientY / window.innerHeight) * 100;
    spotlights.style.setProperty('--spot-x', `${x.toFixed(1)}%`);
    spotlights.style.setProperty('--spot-y', `${y.toFixed(1)}%`);
  });

  // 4. Onda animada nas poltronas ao passar o mouse
  seats.forEach((seat, index) => {
    seat.addEventListener('mouseenter', () => {
      seats.forEach((other, i) => {
        const distance = Math.abs(i - index);
        if (distance <= 2) {
          other.style.transform = `translateY(${-6 + distance * 2}px)`;
        }
      });
    });

    seat.addEventListener('mouseleave', () => {
      seats.forEach((other) => {
        other.style.transform = '';
      });
    });
  });

  // 5. Efeito de clique suave nos links do menu antes da navegação
  navLinks.forEach((link) => {
    link.addEventListener('click', () => {
      link.style.transform = 'scale(0.96)';
      setTimeout(() => {
        link.style.transform = '';
      }, 150);
    });
  });
});