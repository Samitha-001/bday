/* ===========================================================
   EDIT THESE TWO MESSAGES — this is the main thing you'll want
   to personalize.
   =========================================================== */
const letterMessage = `My dearest, happy birthday!

I just wanted to make something small to show you how much you mean to me.
Every memory in that gallery is one I treasure, and I can't wait to make
many more with you.
I love you babe ❤️.`;

const finalMessage = "I love you more than words can say. Happy Birthday My Love! ❤️";


/* ===========================================================
   Below this line is the logic that makes the page work.
   You don't need to change anything here unless you want to.
   =========================================================== */

// --- Helper: switch from one full-screen section to another ---
function showScreen(id) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.getElementById(id).classList.add('active');
}

// --- Screen 1: envelope tap opens it, then moves on ---
// This tap is also the page's first real user interaction, so it's the
// one moment browsers will allow sound to start playing without her
// needing to separately tap the speaker icon afterwards.
const envelope = document.getElementById('envelope');
envelope.addEventListener('click', () => {
  envelope.classList.add('open');
  startMusic();
  setTimeout(() => showScreen('screen-greeting'), 700);
});

// --- Screen 2: tap the cake to "blow out" candles + confetti ---
const cake = document.querySelector('.cake');
let candlesBlown = false;
cake.addEventListener('click', () => {
  if (candlesBlown) return;
  candlesBlown = true;
  document.querySelectorAll('.candle').forEach(c => c.classList.add('blown'));
  launchConfetti();
});

function launchConfetti() {
  const container = document.getElementById('confetti-container');
  const colors = ['#e91e63', '#f8bbd0', '#ff80ab', '#fff176', '#80deea'];
  for (let i = 0; i < 80; i++) {
    const piece = document.createElement('div');
    piece.className = 'confetti-piece';
    piece.style.left = Math.random() * 100 + 'vw';
    piece.style.background = colors[Math.floor(Math.random() * colors.length)];
    piece.style.animationDuration = (2 + Math.random() * 2) + 's';
    piece.style.animationDelay = (Math.random() * 0.5) + 's';
    container.appendChild(piece);
    setTimeout(() => piece.remove(), 5000);
  }
}

document.getElementById('to-gallery').addEventListener('click', () => {
  showScreen('screen-gallery');
  initCarousel(); // only needs to run once, but it's safe to call again
});

document.getElementById('to-letter').addEventListener('click', () => {
  showScreen('screen-letter');
  typeLetter();
});

// --- Screen 3: horizontally rotating photo carousel ---
let carouselStarted = false;
function initCarousel() {
  if (carouselStarted) return; // only set up once
  carouselStarted = true;

  const track = document.getElementById('carousel-track');
  const photos = track.querySelectorAll('.carousel-photo');
  const dotsContainer = document.getElementById('carousel-dots');
  const prevBtn = document.getElementById('carousel-prev');
  const nextBtn = document.getElementById('carousel-next');
  const count = photos.length;
  let index = 0;
  let autoTimer = null;

  // The track needs to be exactly `count` times wider than its visible
  // box, with each photo taking an equal slice, for the sliding to work.
  track.style.width = (count * 100) + '%';
  photos.forEach(p => { p.style.width = (100 / count) + '%'; });

  // Build one dot per photo
  for (let i = 0; i < count; i++) {
    const dot = document.createElement('div');
    dot.className = 'dot' + (i === 0 ? ' active' : '');
    dot.addEventListener('click', () => goTo(i));
    dotsContainer.appendChild(dot);
  }
  const dots = dotsContainer.querySelectorAll('.dot');

  function render() {
    track.style.transform = `translateX(-${index * (100 / count)}%)`;
    dots.forEach((d, i) => d.classList.toggle('active', i === index));
  }

  function goTo(i) {
    index = (i + count) % count;
    render();
    restartAutoplay();
  }

  function next() { goTo(index + 1); }
  function prev() { goTo(index - 1); }

  function restartAutoplay() {
    if (autoTimer) clearInterval(autoTimer);
    autoTimer = setInterval(next, 3000);
  }

  nextBtn.addEventListener('click', next);
  prevBtn.addEventListener('click', prev);

  // Swipe support for touch screens
  let touchStartX = null;
  track.addEventListener('touchstart', (e) => {
    touchStartX = e.touches[0].clientX;
  }, { passive: true });
  track.addEventListener('touchend', (e) => {
    if (touchStartX === null) return;
    const dx = e.changedTouches[0].clientX - touchStartX;
    if (dx > 40) prev();
    else if (dx < -40) next();
    touchStartX = null;
  });

  render();
  restartAutoplay();
}

// --- Screen 4: typewriter effect for the letter ---
let letterTyped = false;
function typeLetter() {
  if (letterTyped) return; // only run once
  letterTyped = true;
  const el = document.getElementById('letter-text');
  let i = 0;
  function tick() {
    if (i <= letterMessage.length) {
      el.textContent = letterMessage.slice(0, i);
      i++;
      setTimeout(tick, 28);
    }
  }
  tick();
}

document.getElementById('to-gift').addEventListener('click', () => {
  showScreen('screen-gift');
});

// --- Screen 5: tap the gift box to reveal the final message ---
const giftBox = document.getElementById('gift-box');
giftBox.addEventListener('click', () => {
  giftBox.classList.add('open');
  const msg = document.getElementById('final-message');
  msg.textContent = finalMessage;
  setTimeout(() => msg.classList.add('show'), 400);
});

// --- Background music: auto-starts on the envelope tap, with a ---
// --- speaker button still there in case she wants to mute it.  ---
const music = document.getElementById('bg-music');
const musicBtn = document.getElementById('music-toggle');
let playing = false;

function startMusic() {
  if (playing) return; // already playing, don't restart it
  music.play().then(() => {
    playing = true;
    musicBtn.textContent = '🔊';
  }).catch(() => {
    // If the browser still blocks it for some reason, or there's no
    // mp3 file yet, this just silently fails and she can tap the
    // speaker button manually instead.
  });
}

musicBtn.addEventListener('click', () => {
  if (playing) {
    music.pause();
    musicBtn.textContent = '🔈';
    playing = false;
  } else {
    startMusic();
  }
});
