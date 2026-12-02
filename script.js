/* Page interactions and gentle floating-heart decoration */
(() => {
  const heartLayer = document.querySelector('.hearts');
  if (heartLayer && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const addHeart = () => {
      const heart = document.createElement('span');
      heart.className = 'floating-heart';
      heart.textContent = Math.random() > .5 ? '♡' : '♥';
      heart.style.left = `${Math.random() * 100}%`;
      heart.style.fontSize = `${10 + Math.random() * 17}px`;
      heart.style.animationDuration = `${8 + Math.random() * 7}s`;
      heartLayer.appendChild(heart);
      window.setTimeout(() => heart.remove(), 16000);
    };
    for (let i = 0; i < 9; i++) window.setTimeout(addHeart, i * 450);
    window.setInterval(addHeart, 1100);
  }

  const intro = document.getElementById('intro');
  const envelope = document.getElementById('envelope');
  const letter = document.getElementById('letterContent');
  const firstMusic = document.getElementById('firstMusic');

  const openLetter = () => {
    if (!intro || !letter || !letter.classList.contains('hidden')) return;
    envelope?.classList.add('open');
    window.setTimeout(() => {
      intro.classList.add('hidden');
      letter.classList.remove('hidden');
      firstMusic?.play().catch(() => {});
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 650);
  };
  if (envelope) {
    envelope.addEventListener('click', openLetter);
    envelope.addEventListener('keydown', event => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        openLetter();
      }
    });
  }

  const secondMusic = document.getElementById('secondMusic');
  const musicButton = document.getElementById('musicButton');
  if (secondMusic && musicButton) {
    musicButton.addEventListener('click', async () => {
      if (secondMusic.paused) {
        try {
          await secondMusic.play();
          musicButton.textContent = '♫ Pause our song';
        } catch {
          musicButton.textContent = '♫ Tap to play our song';
        }
      } else {
        secondMusic.pause();
        musicButton.textContent = '♫ Play our song';
      }
    });
    secondMusic.addEventListener('ended', () => {
      musicButton.textContent = '♫ Play our song';
    });
  }

  // Stagger gallery cards as they enter the page.
  document.querySelectorAll('.photo-card').forEach((card, index) => {
    card.style.animationDelay = `${Math.min(index * 70, 700)}ms`;
  });
})();
