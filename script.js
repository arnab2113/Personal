/* =====================================================
   A Question For You — script.js
===================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initAmbientHearts();
  initLoginForm();
  initNoButton();
  initYesButton();
});

/* ---------- Screen transitions ---------- */
function showScreen(id) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.getElementById(id).classList.add('active');
}

/* ---------- Ambient floating hearts in the background ---------- */
function initAmbientHearts() {
  const container = document.getElementById('bgDecor');
  const symbols = ['💗', '💕', '💖', '✨', '💫'];

  function spawnHeart() {
    const heart = document.createElement('span');
    heart.className = 'ambient-heart';
    heart.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    heart.style.left = `${Math.random() * 100}vw`;
    heart.style.fontSize = `${1 + Math.random() * 1.4}rem`;
    const duration = 7 + Math.random() * 6;
    heart.style.animationDuration = `${duration}s`;
    container.appendChild(heart);
    setTimeout(() => heart.remove(), duration * 1000 + 200);
  }

  setInterval(spawnHeart, 700);
  for (let i = 0; i < 6; i++) setTimeout(spawnHeart, i * 200);
}

/* ---------- Login screen ---------- */
let girlfriendName = 'love';

function initLoginForm() {
  const form = document.getElementById('loginForm');
  const usernameInput = document.getElementById('username');

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = usernameInput.value.trim();
    girlfriendName = name.length ? name : 'love';

    document.getElementById('userName').textContent = girlfriendName;
    document.getElementById('celebName').textContent = girlfriendName;

    showScreen('proposal-screen');
  });
}

/* ---------- The "No" button: impossible to click ---------- */
const noTaunts = [
  "Nope! Try again 😜",
  "Not today, my love!",
  "The teddies protect the No button 🧸",
  "Yes is the only right answer 💕",
  "So close! Or... not 😂",
  "Even the bears say Yes!",
  "Catch it if you can 🏃",
  "There's no 'No' in this love story",
  "Access denied 🚫 (to sadness)",
  "Try the other button, it's much friendlier 😊"
];

let dodgeCount = 0;

function initNoButton() {
  const noBtn = document.getElementById('noBtn');
  const yesBtn = document.getElementById('yesBtn');
  const caption = document.getElementById('noCaption');

  function relocate() {
    const margin = 16;
    const btnWidth = noBtn.offsetWidth || 100;
    const btnHeight = noBtn.offsetHeight || 48;
    const maxX = Math.max(window.innerWidth - btnWidth - margin, margin);
    const maxY = Math.max(window.innerHeight - btnHeight - margin, margin);
    noBtn.style.left = `${margin + Math.random() * (maxX - margin)}px`;
    noBtn.style.top = `${margin + Math.random() * (maxY - margin)}px`;
  }

  function dodge(clientX, clientY) {
    dodgeCount++;

    const rect = noBtn.getBoundingClientRect();
    spawnTeddyBurst(clientX ?? rect.left + rect.width / 2, clientY ?? rect.top + rect.height / 2);

    if (noBtn.parentElement !== document.body) {
      // First escape: the button lives inside a backdrop-filter card, which creates
      // its own containing block for fixed-position children. Pin it at its current
      // screen spot, move it out to <body>, THEN let it flee on the next frame —
      // otherwise it would only be able to roam inside the card, not the whole page.
      noBtn.style.position = 'fixed';
      noBtn.style.margin = '0';
      noBtn.style.left = `${rect.left}px`;
      noBtn.style.top = `${rect.top}px`;
      document.body.appendChild(noBtn);
      requestAnimationFrame(relocate);
    } else {
      relocate();
    }

    caption.textContent = noTaunts[Math.floor(Math.random() * noTaunts.length)];

    const yesScale = Math.min(1 + dodgeCount * 0.05, 1.6);
    const noScale = Math.max(1 - dodgeCount * 0.035, 0.55);
    yesBtn.style.transform = `scale(${yesScale})`;
    noBtn.style.transform = `scale(${noScale})`;

    noBtn.blur();
  }

  noBtn.addEventListener('mouseenter', (e) => dodge(e.clientX, e.clientY));
  noBtn.addEventListener('click', (e) => dodge(e.clientX, e.clientY));
  noBtn.addEventListener('focus', () => dodge());
  noBtn.addEventListener('touchstart', (e) => {
    e.preventDefault();
    const touch = e.touches[0];
    dodge(touch ? touch.clientX : undefined, touch ? touch.clientY : undefined);
  }, { passive: false });

  window.addEventListener('resize', () => {
    if (noBtn.style.position === 'fixed') {
      const rect = noBtn.getBoundingClientRect();
      const maxX = window.innerWidth - rect.width - 16;
      const maxY = window.innerHeight - rect.height - 16;
      noBtn.style.left = `${Math.min(rect.left, Math.max(maxX, 16))}px`;
      noBtn.style.top = `${Math.min(rect.top, Math.max(maxY, 16))}px`;
    }
  });
}

function spawnTeddyBurst(x, y) {
  const count = 6 + Math.floor(Math.random() * 4);
  for (let i = 0; i < count; i++) {
    const teddy = document.createElement('span');
    teddy.className = 'teddy-burst';
    teddy.textContent = '🧸';
    teddy.style.left = `${x}px`;
    teddy.style.top = `${y}px`;

    const angle = Math.random() * Math.PI * 2;
    const distance = 60 + Math.random() * 130;
    teddy.style.setProperty('--dx', `${Math.cos(angle) * distance}px`);
    teddy.style.setProperty('--dy', `${Math.sin(angle) * distance}px`);
    teddy.style.fontSize = `${1.1 + Math.random() * 1.2}rem`;

    document.body.appendChild(teddy);
    teddy.addEventListener('animationend', () => teddy.remove());
    setTimeout(() => teddy.remove(), 1300);
  }
}

/* ---------- The "Yes" button ---------- */
function initYesButton() {
  const yesBtn = document.getElementById('yesBtn');
  yesBtn.addEventListener('click', () => {
    showScreen('celebration-screen');
    launchCelebration();
  });
}

function launchCelebration() {
  const colors = ['#ff6fa5', '#ff9ecb', '#6fb3ff', '#a6d4ff', '#ffd166', '#c39bff'];
  const emojis = ['🧸', '💕', '💗', '🎉', '✨', '💍'];

  function burstOnce() {
    for (let i = 0; i < 18; i++) {
      const piece = document.createElement('span');
      piece.className = 'confetti-piece';
      piece.style.left = `${Math.random() * 100}vw`;
      piece.style.animationDuration = `${2.5 + Math.random() * 2}s`;
      piece.style.animationDelay = `${Math.random() * 0.6}s`;

      if (Math.random() < 0.4) {
        piece.textContent = emojis[Math.floor(Math.random() * emojis.length)];
        piece.style.fontSize = `${1.2 + Math.random() * 1.2}rem`;
      } else {
        piece.style.width = '10px';
        piece.style.height = '14px';
        piece.style.background = colors[Math.floor(Math.random() * colors.length)];
        piece.style.borderRadius = '3px';
      }

      document.body.appendChild(piece);
      setTimeout(() => piece.remove(), 5200);
    }
  }

  burstOnce();
  const interval = setInterval(burstOnce, 900);
  setTimeout(() => clearInterval(interval), 4500);
}