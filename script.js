function confetti() {
  const colors = ['#ff7eb6', '#ffd35c', '#7ad7f0', '#b28dff', '#8be28b'];
  for (let i = 0; i < 80; i++) {
    const p = document.createElement('div');
    p.className = 'confetti-piece';
    p.style.left = Math.random() * 100 + 'vw';
    p.style.background = colors[Math.floor(Math.random() * colors.length)];
    p.style.animationDuration = 2 + Math.random() * 3 + 's';
    document.body.appendChild(p);
    setTimeout(() => p.remove(), 5500);
  }
}

function balloons() {
  for (let i = 0; i < 12; i++) {
    const b = document.createElement('div');
    b.className = 'balloon';
    b.textContent = '🎈';
    b.style.left = Math.random() * 90 + 'vw';
    b.style.animationDelay = Math.random() * 1.5 + 's';
    document.body.appendChild(b);
    setTimeout(() => b.remove(), 6000);
  }
}

if (document.querySelector('.hero')) confetti();

const giftBtn = document.getElementById('giftBtn');
if (giftBtn) {
  giftBtn.addEventListener('click', () => {
    document.getElementById('giftMsg').classList.remove('hidden');
    balloons();
    confetti();
  });
}

const blowBtn = document.getElementById('blowBtn');
if (blowBtn) {
  blowBtn.addEventListener('click', () => {
    document.getElementById('flame').classList.add('out');
    document.getElementById('wishMsg').classList.remove('hidden');
    confetti();
  });
}
