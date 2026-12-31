const music = document.getElementById('bg-music');
const musicBtn = document.getElementById('music-btn');
let isPlaying = false;

// Loader
window.addEventListener('load', () => {
  setTimeout(() => {
    document.getElementById('loader').classList.add('hidden');
    document.getElementById('main-content').classList.remove('hidden');
    createHearts();

    // Intentamos reproducir la música (puede estar bloqueado por el navegador)
    tryPlayMusic();
  }, 2200);
});

// Botón scroll
document.getElementById('btn-scroll').addEventListener('click', () => {
  document.getElementById('gallery').scrollIntoView({ behavior: 'smooth' });
});

// Control de música
musicBtn.addEventListener('click', () => {
  if (isPlaying) {
    music.pause();
    musicBtn.textContent = '🔇';
    musicBtn.classList.remove('playing');
    isPlaying = false;
  } else {
    music.play().then(() => {
      musicBtn.textContent = '🔊';
      musicBtn.classList.add('playing');
      isPlaying = true;
    }).catch(err => {
      console.log('No se pudo reproducir la música:', err);
    });
  }
});

function tryPlayMusic() {
  // Intentamos reproducir automáticamente
  music.volume = 0.45; // volumen suave (45%)
  music.play().then(() => {
    musicBtn.textContent = '🔊';
    musicBtn.classList.add('playing');
    isPlaying = true;
  }).catch(() => {
    // Si el navegador bloquea el autoplay, dejamos el botón en silenciado
    musicBtn.textContent = '🔇';
    isPlaying = false;
  });
}

// Corazones flotantes
function createHearts() {
  const container = document.getElementById('hearts');
  const hearts = ['❤️', '💕', '💗', '💖', '✨'];

  setInterval(() => {
    const heart = document.createElement('span');
    heart.innerHTML = hearts[Math.floor(Math.random() * hearts.length)];
    heart.style.left = Math.random() * 100 + 'vw';
    heart.style.fontSize = (Math.random() * 20 + 14) + 'px';
    heart.style.animationDuration = (Math.random() * 4 + 5) + 's';
    container.appendChild(heart);

    setTimeout(() => heart.remove(), 9000);
  }, 400);
}